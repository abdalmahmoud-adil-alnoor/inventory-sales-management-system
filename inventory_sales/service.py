"""Business service layer.

By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).
Saudi VAT is 15 percent. Currency is Saudi Riyal.
"""
import csv, io
from datetime import datetime, timedelta
from .analytics import abc_classify, margin_pct, money, reorder_suggestion, trend_summary
from .auth import hash_password, make_token, verify_password
from .db import connect, init_db

VAT_RATE = 0.15

class StoreError(ValueError):
    pass

class Store:
    def __init__(self, path="data/store.db"):
        self.path = path
        init_db(path)

    def conn(self):
        return connect(self.path)

    @staticmethod
    def rows(cur):
        return [dict(r) for r in cur.fetchall()]

    def login(self, email, password):
        with self.conn() as c:
            user = c.execute("SELECT * FROM users WHERE email=? AND active=1", (email.strip().lower(),)).fetchone()
            if not user or not verify_password(password, user["password_hash"], user["salt"]):
                raise StoreError("Invalid email or password")
            data = {k: user[k] for k in ("id","email","name_en","name_ar","role","branch_id")}
            return {"token": make_token(data), "user": data}

    def list_simple(self, table):
        allowed = {"branches","categories","suppliers","customers"}
        if table not in allowed:
            raise StoreError("Unknown list")
        with self.conn() as c:
            return self.rows(c.execute(f"SELECT * FROM {table} ORDER BY id"))

    def products(self, query="", branch_id=1, category_id=None):
        q = f"%{query.strip()}%"
        sql = """SELECT p.*, c.name_en category_en, c.name_ar category_ar, c.icon, c.color,
                 s.name_en supplier_en, s.name_ar supplier_ar,
                 COALESCE(bs.qty,0) stock,
                 (SELECT COALESCE(SUM(qty),0) FROM branch_stock WHERE product_id=p.id) total_stock
                 FROM products p JOIN categories c ON c.id=p.category_id
                 JOIN suppliers s ON s.id=p.supplier_id
                 LEFT JOIN branch_stock bs ON bs.product_id=p.id AND bs.branch_id=?
                 WHERE p.active=1 AND (p.name_en LIKE ? OR p.name_ar LIKE ? OR p.sku LIKE ? OR p.barcode LIKE ?)"""
        args = [branch_id, q, q, q, q]
        if category_id:
            sql += " AND p.category_id=?"; args.append(category_id)
        sql += " ORDER BY c.id, p.name_en"
        with self.conn() as c:
            out = self.rows(c.execute(sql, args))
        for p in out:
            p["margin_pct"] = margin_pct(p["price"], p["cost"])
            p["low_stock"] = p["stock"] <= p["reorder_level"]
            p["stock_value"] = money(p["stock"] * p["cost"])
        return out

    def product_by_code(self, code, branch_id=1):
        found = self.products(code, branch_id)
        exact = [p for p in found if code in (p["sku"], p["barcode"])]
        return (exact or found or [None])[0]

    def create_product(self, data):
        required = ["sku","name_en","name_ar","category_id","supplier_id","cost","price"]
        if any(data.get(k) in (None,"") for k in required):
            raise StoreError("Missing product fields")
        if float(data["price"]) <= 0 or float(data["cost"]) < 0:
            raise StoreError("Prices must be positive")
        barcode = data.get("barcode") or f"628{abs(hash(data['sku'])) % 10**10:010d}"
        with self.conn() as c:
            try:
                cur = c.execute("""INSERT INTO products(sku,barcode,name_en,name_ar,category_id,supplier_id,cost,price,reorder_level,unit_en,unit_ar)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?)""",
                    (data["sku"], barcode, data["name_en"], data["name_ar"], data["category_id"], data["supplier_id"],
                     data["cost"], data["price"], data.get("reorder_level",10), data.get("unit_en","piece"), data.get("unit_ar","قطعة")))
            except Exception as exc:
                raise StoreError("SKU or barcode already exists") from exc
            pid = cur.lastrowid
            for branch in (1,2,3):
                qty = int(data.get(f"stock_{branch}", data.get("stock",0) if branch == 1 else 0))
                c.execute("INSERT INTO branch_stock VALUES(?,?,?)", (pid, branch, qty))
            return pid

    def create_customer(self, data):
        if not data.get("name_en"):
            raise StoreError("Customer name is required")
        with self.conn() as c:
            cur = c.execute("INSERT INTO customers(name_en,name_ar,phone,email) VALUES(?,?,?,?)",
                            (data["name_en"], data.get("name_ar",""), data.get("phone",""), data.get("email","")))
            return cur.lastrowid

    def create_supplier(self, data):
        if not data.get("name_en"):
            raise StoreError("Supplier name is required")
        with self.conn() as c:
            cur = c.execute("INSERT INTO suppliers(name_en,name_ar,contact,phone,email,city,lead_days,rating) VALUES(?,?,?,?,?,?,?,?)",
                (data["name_en"], data.get("name_ar",""), data.get("contact",""), data.get("phone",""),
                 data.get("email",""), data.get("city","Riyadh"), data.get("lead_days",3), data.get("rating",4.5)))
            return cur.lastrowid

    def checkout(self, items, branch_id=1, customer_id=6, payment="card", discount_pct=0, cashier_id=3):
        if not items:
            raise StoreError("Cart is empty")
        if not 0 <= float(discount_pct) <= 50:
            raise StoreError("Discount must be between 0 and 50 percent")
        now = datetime.now().isoformat(timespec="seconds")
        with self.conn() as c:
            lines, subtotal = [], 0.0
            for item in items:
                pid, qty = int(item["product_id"]), int(item["qty"])
                if qty <= 0:
                    raise StoreError("Quantity must be positive")
                p = c.execute("SELECT * FROM products WHERE id=? AND active=1", (pid,)).fetchone()
                if not p:
                    raise StoreError(f"Product {pid} not found")
                stock = c.execute("SELECT qty FROM branch_stock WHERE product_id=? AND branch_id=?", (pid, branch_id)).fetchone()
                available = stock["qty"] if stock else 0
                if qty > available:
                    raise StoreError(f"Only {available} in stock for {p['name_en']}")
                subtotal += p["price"] * qty
                lines.append((p, qty))
            discount = money(subtotal * float(discount_pct) / 100)
            tax = money((subtotal - discount) * VAT_RATE)
            total = money(subtotal - discount + tax)
            count = c.execute("SELECT COUNT(*) c FROM invoices").fetchone()["c"] + 1
            number = f"INV-2026-{count:05d}"
            cur = c.execute("""INSERT INTO invoices(number,customer_id,branch_id,cashier_id,subtotal,discount,tax,total,payment,status,created_at)
                VALUES(?,?,?,?,?,?,?,?,?,'paid',?)""",
                (number, customer_id, branch_id, cashier_id, money(subtotal), discount, tax, total, payment, now))
            invoice_id = cur.lastrowid
            receipt_items = []
            for p, qty in lines:
                c.execute("INSERT INTO invoice_items(invoice_id,product_id,qty,price,cost) VALUES(?,?,?,?,?)",
                          (invoice_id, p["id"], qty, p["price"], p["cost"]))
                c.execute("UPDATE branch_stock SET qty=qty-? WHERE product_id=? AND branch_id=?", (qty, p["id"], branch_id))
                c.execute("INSERT INTO stock_movements(product_id,branch_id,kind,qty,reference,note,created_at,user_id) VALUES(?,?, 'sale',?,?,?,?,?)",
                          (p["id"], branch_id, -qty, number, "POS sale", now, cashier_id))
                receipt_items.append({"product_id":p["id"],"sku":p["sku"],"name_en":p["name_en"],"name_ar":p["name_ar"],
                                      "qty":qty,"price":p["price"],"line_total":money(p["price"]*qty)})
            points = int(total // 10)
            c.execute("UPDATE customers SET loyalty_points=loyalty_points+?, total_spent=total_spent+?, visits=visits+1 WHERE id=?",
                      (points, total, customer_id))
            c.execute("INSERT INTO audit_log(user_id,action,detail,created_at) VALUES(?,'checkout',?,?)", (cashier_id, number, now))
            return {"id":invoice_id,"number":number,"branch_id":branch_id,"customer_id":customer_id,"payment":payment,
                    "subtotal":money(subtotal),"discount":discount,"tax":tax,"vat_rate":VAT_RATE,"total":total,
                    "loyalty_points":points,"created_at":now,"items":receipt_items,"currency":"SAR"}

    def invoices(self, limit=50):
        with self.conn() as c:
            return self.rows(c.execute("""SELECT i.*, cu.name_en customer_en, cu.name_ar customer_ar,
                b.name_en branch_en, b.name_ar branch_ar FROM invoices i
                LEFT JOIN customers cu ON cu.id=i.customer_id JOIN branches b ON b.id=i.branch_id
                ORDER BY i.id DESC LIMIT ?""", (limit,)))

    def invoice_detail(self, invoice_id):
        with self.conn() as c:
            inv = c.execute("SELECT * FROM invoices WHERE id=?", (invoice_id,)).fetchone()
            if not inv:
                raise StoreError("Invoice not found")
            items = self.rows(c.execute("""SELECT ii.*, p.sku,p.name_en,p.name_ar FROM invoice_items ii
                JOIN products p ON p.id=ii.product_id WHERE ii.invoice_id=?""", (invoice_id,)))
            return {**dict(inv), "items": items}

    def create_return(self, invoice_id, items, reason="Customer return", user_id=3):
        if not items:
            raise StoreError("Return items are required")
        now = datetime.now().isoformat(timespec="seconds")
        with self.conn() as c:
            inv = c.execute("SELECT * FROM invoices WHERE id=?", (invoice_id,)).fetchone()
            if not inv:
                raise StoreError("Invoice not found")
            total, lines = 0.0, []
            for item in items:
                pid, qty = int(item["product_id"]), int(item["qty"])
                sold = c.execute("SELECT COALESCE(SUM(qty),0) q, MAX(price) price FROM invoice_items WHERE invoice_id=? AND product_id=?",
                                 (invoice_id, pid)).fetchone()
                already = c.execute("""SELECT COALESCE(SUM(ri.qty),0) q FROM return_items ri
                    JOIN returns r ON r.id=ri.return_id WHERE r.invoice_id=? AND ri.product_id=?""", (invoice_id, pid)).fetchone()["q"]
                if qty <= 0 or qty > sold["q"] - already:
                    raise StoreError("Return quantity exceeds sold quantity")
                total += qty * sold["price"] * (1 + VAT_RATE)
                lines.append((pid, qty, sold["price"]))
            count = c.execute("SELECT COUNT(*) c FROM returns").fetchone()["c"] + 1
            number = f"RET-2026-{count:04d}"
            cur = c.execute("INSERT INTO returns(number,invoice_id,branch_id,total,reason,created_at) VALUES(?,?,?,?,?,?)",
                            (number, invoice_id, inv["branch_id"], money(total), reason, now))
            rid = cur.lastrowid
            for pid, qty, price in lines:
                c.execute("INSERT INTO return_items(return_id,product_id,qty,price) VALUES(?,?,?,?)", (rid, pid, qty, price))
                c.execute("UPDATE branch_stock SET qty=qty+? WHERE product_id=? AND branch_id=?", (qty, pid, inv["branch_id"]))
                c.execute("INSERT INTO stock_movements(product_id,branch_id,kind,qty,reference,note,created_at,user_id) VALUES(?,?,'return',?,?,?,?,?)",
                          (pid, inv["branch_id"], qty, number, reason, now, user_id))
            c.execute("UPDATE invoices SET status='partially returned' WHERE id=?", (invoice_id,))
            return {"id":rid,"number":number,"invoice_id":invoice_id,"total":money(total),"reason":reason}

    def purchase_orders(self):
        with self.conn() as c:
            orders = self.rows(c.execute("""SELECT po.*, s.name_en supplier_en, s.name_ar supplier_ar,
                b.name_en branch_en, b.name_ar branch_ar FROM purchase_orders po
                JOIN suppliers s ON s.id=po.supplier_id JOIN branches b ON b.id=po.branch_id ORDER BY po.id DESC"""))
            for order in orders:
                order["items"] = self.rows(c.execute("""SELECT pi.*, p.sku,p.name_en,p.name_ar FROM purchase_items pi
                    JOIN products p ON p.id=pi.product_id WHERE pi.po_id=?""", (order["id"],)))
            return orders

    def create_purchase_order(self, supplier_id, branch_id, items):
        if not items:
            raise StoreError("Purchase order needs items")
        now = datetime.now()
        with self.conn() as c:
            total, lines = 0.0, []
            for item in items:
                p = c.execute("SELECT * FROM products WHERE id=?", (item["product_id"],)).fetchone()
                if not p:
                    raise StoreError("Product not found")
                qty = int(item["qty"]); cost = float(item.get("unit_cost", p["cost"]))
                if qty <= 0:
                    raise StoreError("Quantity must be positive")
                total += qty * cost; lines.append((p["id"], qty, cost))
            count = c.execute("SELECT COUNT(*) c FROM purchase_orders").fetchone()["c"] + 1
            number = f"PO-2026-{count:04d}"
            cur = c.execute("INSERT INTO purchase_orders(number,supplier_id,branch_id,status,total,created_at,expected_at) VALUES(?,?,?,'pending',?,?,?)",
                (number, supplier_id, branch_id, money(total), now.isoformat(timespec="seconds"),
                 (now+timedelta(days=4)).isoformat(timespec="seconds")))
            for pid, qty, cost in lines:
                c.execute("INSERT INTO purchase_items(po_id,product_id,qty,unit_cost) VALUES(?,?,?,?)", (cur.lastrowid, pid, qty, cost))
            return {"id":cur.lastrowid,"number":number,"total":money(total),"status":"pending"}

    def receive_purchase_order(self, po_id, user_id=2):
        now = datetime.now().isoformat(timespec="seconds")
        with self.conn() as c:
            po = c.execute("SELECT * FROM purchase_orders WHERE id=?", (po_id,)).fetchone()
            if not po:
                raise StoreError("Purchase order not found")
            if po["status"] == "received":
                raise StoreError("Purchase order already received")
            for item in c.execute("SELECT * FROM purchase_items WHERE po_id=?", (po_id,)):
                c.execute("INSERT INTO branch_stock VALUES(?,?,?) ON CONFLICT(product_id,branch_id) DO UPDATE SET qty=qty+excluded.qty",
                          (item["product_id"], po["branch_id"], item["qty"]))
                c.execute("INSERT INTO stock_movements(product_id,branch_id,kind,qty,reference,note,created_at,user_id) VALUES(?,?,'purchase',?,?,?,?,?)",
                          (item["product_id"], po["branch_id"], item["qty"], po["number"], "Purchase received", now, user_id))
            c.execute("UPDATE purchase_orders SET status='received' WHERE id=?", (po_id,))
            return {"id":po_id,"number":po["number"],"status":"received"}

    def adjust_stock(self, product_id, branch_id, delta, note="Manual adjustment", user_id=2):
        now = datetime.now().isoformat(timespec="seconds")
        with self.conn() as c:
            row = c.execute("SELECT qty FROM branch_stock WHERE product_id=? AND branch_id=?", (product_id, branch_id)).fetchone()
            current = row["qty"] if row else 0
            if current + int(delta) < 0:
                raise StoreError("Stock cannot go below zero")
            c.execute("INSERT INTO branch_stock VALUES(?,?,?) ON CONFLICT(product_id,branch_id) DO UPDATE SET qty=qty+excluded.qty",
                      (product_id, branch_id, int(delta)))
            c.execute("INSERT INTO stock_movements(product_id,branch_id,kind,qty,reference,note,created_at,user_id) VALUES(?,?,'adjustment',?,'ADJ',?,?,?)",
                      (product_id, branch_id, int(delta), note, now, user_id))
            return {"product_id":product_id,"branch_id":branch_id,"qty":current+int(delta)}

    def transfer_stock(self, product_id, from_branch, to_branch, qty, user_id=2):
        if from_branch == to_branch or int(qty) <= 0:
            raise StoreError("Choose two different branches and a positive quantity")
        self.adjust_stock(product_id, from_branch, -int(qty), "Transfer out", user_id)
        try:
            return self.adjust_stock(product_id, to_branch, int(qty), "Transfer in", user_id)
        except Exception:
            self.adjust_stock(product_id, from_branch, int(qty), "Transfer rollback", user_id)
            raise

    def stock_movements(self, limit=80):
        with self.conn() as c:
            return self.rows(c.execute("""SELECT m.*, p.sku,p.name_en,p.name_ar,b.name_en branch_en,b.name_ar branch_ar
                FROM stock_movements m JOIN products p ON p.id=m.product_id JOIN branches b ON b.id=m.branch_id
                ORDER BY m.id DESC LIMIT ?""", (limit,)))

    def low_stock(self, branch_id=None):
        products = []
        for branch in ([branch_id] if branch_id else [1,2,3]):
            for p in self.products("", branch):
                if p["low_stock"]:
                    p = dict(p); p["branch_id"] = branch
                    p["suggested_order"] = reorder_suggestion(p["stock"], p["reorder_level"])
                    products.append(p)
        return sorted(products, key=lambda x: x["stock"] - x["reorder_level"])

    def dashboard(self):
        with self.conn() as c:
            today = datetime.now().date().isoformat()
            one = lambda sql, args=(): c.execute(sql, args).fetchone()[0] or 0
            return {
                "sales_today": money(one("SELECT SUM(total) FROM invoices WHERE date(created_at)=?", (today,))),
                "orders_today": one("SELECT COUNT(*) FROM invoices WHERE date(created_at)=?", (today,)),
                "sales_30d": money(one("SELECT SUM(total) FROM invoices WHERE created_at>=date('now','-29 days')")),
                "profit_30d": money(one("""SELECT SUM((ii.price-ii.cost)*ii.qty) FROM invoice_items ii
                    JOIN invoices i ON i.id=ii.invoice_id WHERE i.created_at>=date('now','-29 days')""")),
                "products": one("SELECT COUNT(*) FROM products WHERE active=1"),
                "customers": one("SELECT COUNT(*) FROM customers"),
                "suppliers": one("SELECT COUNT(*) FROM suppliers"),
                "branches": one("SELECT COUNT(*) FROM branches"),
                "inventory_value": money(one("SELECT SUM(bs.qty*p.cost) FROM branch_stock bs JOIN products p ON p.id=bs.product_id")),
                "units_in_stock": one("SELECT SUM(qty) FROM branch_stock"),
                "low_stock_count": len(self.low_stock()),
                "open_purchase_orders": one("SELECT COUNT(*) FROM purchase_orders WHERE status!='received'"),
                "returns_total": money(one("SELECT SUM(total) FROM returns")),
                "average_basket": money(one("SELECT AVG(total) FROM invoices")),
                "currency": "SAR", "vat_rate": VAT_RATE,
                "demo_data": True,
                "developer": "Abdalmahmoud Adil Alnoor Suliman",
            }

    def sales_trend(self, days=30):
        with self.conn() as c:
            rows = self.rows(c.execute("""SELECT date(created_at) day, ROUND(SUM(total),2) total, COUNT(*) orders
                FROM invoices WHERE created_at>=date('now',?) GROUP BY day ORDER BY day""", (f"-{int(days)-1} days",)))
        by_day = {r["day"]: r for r in rows}
        points = []
        for offset in range(int(days)-1, -1, -1):
            day = (datetime.now().date() - timedelta(days=offset)).isoformat()
            points.append(by_day.get(day, {"day":day,"total":0,"orders":0}))
        return {"points": points, "summary": trend_summary(points)}

    def top_products(self, limit=10):
        with self.conn() as c:
            return self.rows(c.execute("""SELECT p.id,p.sku,p.name_en,p.name_ar,c.name_en category_en,c.name_ar category_ar,
                SUM(ii.qty) units, ROUND(SUM(ii.qty*ii.price),2) revenue,
                ROUND(SUM(ii.qty*(ii.price-ii.cost)),2) profit
                FROM invoice_items ii JOIN products p ON p.id=ii.product_id JOIN categories c ON c.id=p.category_id
                GROUP BY p.id ORDER BY revenue DESC LIMIT ?""", (limit,)))

    def abc_report(self):
        return abc_classify(self.top_products(100))

    def profit_margins(self):
        rows = []
        for p in self.products("", 1):
            rows.append({"id":p["id"],"sku":p["sku"],"name_en":p["name_en"],"name_ar":p["name_ar"],
                         "category_en":p["category_en"],"cost":p["cost"],"price":p["price"],
                         "margin_pct":p["margin_pct"],"profit_per_unit":money(p["price"]-p["cost"])})
        return sorted(rows, key=lambda r: r["margin_pct"], reverse=True)

    def category_sales(self):
        with self.conn() as c:
            return self.rows(c.execute("""SELECT c.name_en,c.name_ar,c.color,SUM(ii.qty) units,
                ROUND(SUM(ii.qty*ii.price),2) revenue FROM invoice_items ii
                JOIN products p ON p.id=ii.product_id JOIN categories c ON c.id=p.category_id
                GROUP BY c.id ORDER BY revenue DESC"""))

    def branch_sales(self):
        with self.conn() as c:
            return self.rows(c.execute("""SELECT b.id,b.name_en,b.name_ar,b.city_en,b.city_ar,
                COUNT(i.id) orders, ROUND(COALESCE(SUM(i.total),0),2) revenue,
                (SELECT COALESCE(SUM(qty),0) FROM branch_stock WHERE branch_id=b.id) units
                FROM branches b LEFT JOIN invoices i ON i.branch_id=b.id GROUP BY b.id ORDER BY revenue DESC"""))

    def reports(self):
        return {"dashboard":self.dashboard(), "trend":self.sales_trend(30),
                "top_products":self.top_products(10), "abc":self.abc_report(),
                "margins":self.profit_margins(), "categories":self.category_sales(),
                "branches":self.branch_sales(), "low_stock":self.low_stock()}

    def inventory_csv(self):
        output = io.StringIO(); writer = csv.writer(output)
        writer.writerow(["sku","barcode","name_en","name_ar","category_en","supplier_en","cost_sar","price_sar","margin_pct","riyadh","jeddah","dammam","total_stock"])
        stocks = {}
        with self.conn() as c:
            for row in c.execute("SELECT product_id, branch_id, qty FROM branch_stock"):
                stocks.setdefault(row["product_id"], {})[row["branch_id"]] = row["qty"]
        for p in self.products("", 1):
            branch_stock = stocks.get(p["id"], {})
            writer.writerow([p["sku"],p["barcode"],p["name_en"],p["name_ar"],p["category_en"],p["supplier_en"],
                             p["cost"],p["price"],p["margin_pct"],branch_stock.get(1,0),branch_stock.get(2,0),
                             branch_stock.get(3,0),p["total_stock"]])
        return output.getvalue()

    def invoices_csv(self, limit=1000):
        output = io.StringIO(); writer = csv.writer(output)
        writer.writerow(["number","created_at","customer_en","branch_en","payment","subtotal_sar","discount_sar","vat_sar","total_sar","status"])
        for inv in self.invoices(limit):
            writer.writerow([inv["number"],inv["created_at"],inv["customer_en"],inv["branch_en"],inv["payment"],
                             inv["subtotal"],inv["discount"],inv["tax"],inv["total"],inv["status"]])
        return output.getvalue()
