"""REST API and static server. By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان)."""
import json, mimetypes, re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse
from .auth import has_role, read_token
from .service import Store, StoreError

ROOT = Path(__file__).resolve().parent.parent
STATIC = ROOT / "live-demo"

def make_handler(store):
    class Handler(BaseHTTPRequestHandler):
        server_version = "InventorySales/1.0"
        def log_message(self, *args):
            pass
        def send_json(self, data, status=200):
            body = json.dumps(data, ensure_ascii=False).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("X-Developer", "Abdalmahmoud Adil Alnoor Suliman")
            self.end_headers(); self.wfile.write(body)
        def body(self):
            length = int(self.headers.get("Content-Length", 0))
            return json.loads(self.rfile.read(length) or b"{}")
        def user(self):
            auth = self.headers.get("Authorization", "")
            return read_token(auth[7:]) if auth.startswith("Bearer ") else None
        def require(self, role="cashier"):
            user = self.user()
            if not user:
                self.send_json({"error":"Login required"}, 401); return None
            if not has_role(user, role):
                self.send_json({"error":"Your role cannot do this"}, 403); return None
            return user
        def do_GET(self):
            parsed = urlparse(self.path); path = parsed.path; q = parse_qs(parsed.query)
            one = lambda k, d="": q.get(k, [d])[0]
            try:
                if path == "/api/health":
                    return self.send_json({"ok":True,"service":"Inventory and Sales Management System",
                        "developer":"Abdalmahmoud Adil Alnoor Suliman","demo_data":True})
                if not path.startswith("/api/"):
                    return self.serve_static(path)
                user = self.require("cashier")
                if not user: return
                routes = {
                    "/api/me": lambda: user,
                    "/api/dashboard": store.dashboard,
                    "/api/products": lambda: store.products(one("q"), int(one("branch","1")),
                        int(one("category")) if one("category") else None),
                    "/api/branches": lambda: store.list_simple("branches"),
                    "/api/categories": lambda: store.list_simple("categories"),
                    "/api/suppliers": lambda: store.list_simple("suppliers"),
                    "/api/customers": lambda: store.list_simple("customers"),
                    "/api/invoices": lambda: store.invoices(int(one("limit","50"))),
                    "/api/purchase-orders": store.purchase_orders,
                    "/api/stock-movements": lambda: store.stock_movements(int(one("limit","80"))),
                    "/api/low-stock": lambda: store.low_stock(int(one("branch")) if one("branch") else None),
                    "/api/reports": store.reports,
                    "/api/reports/trend": lambda: store.sales_trend(int(one("days","30"))),
                    "/api/reports/top-products": lambda: store.top_products(int(one("limit","10"))),
                    "/api/reports/abc": store.abc_report,
                    "/api/reports/margins": store.profit_margins,
                    "/api/reports/categories": store.category_sales,
                    "/api/reports/branches": store.branch_sales,
                }
                if path in ("/api/export/inventory.csv", "/api/export/invoices.csv"):
                    if not has_role(user, "manager"):
                        return self.send_json({"error":"Manager role required for export"}, 403)
                    text = store.inventory_csv() if "inventory" in path else store.invoices_csv()
                    body = text.encode("utf-8-sig")
                    self.send_response(200)
                    self.send_header("Content-Type", "text/csv; charset=utf-8")
                    self.send_header("Content-Disposition", f'attachment; filename="{path.rsplit("/",1)[-1]}"')
                    self.send_header("Content-Length", str(len(body)))
                    self.end_headers(); self.wfile.write(body); return
                if path in routes:
                    if path.startswith("/api/reports") and not has_role(user, "manager"):
                        return self.send_json({"error":"Manager role required for reports"}, 403)
                    return self.send_json(routes[path]())
                match = re.fullmatch(r"/api/invoices/(\d+)", path)
                if match:
                    return self.send_json(store.invoice_detail(int(match.group(1))))
                match = re.fullmatch(r"/api/products/code/(.+)", path)
                if match:
                    product = store.product_by_code(match.group(1), int(one("branch","1")))
                    return self.send_json(product or {"error":"Product not found"}, 200 if product else 404)
                return self.send_json({"error":"Not found"}, 404)
            except (StoreError, ValueError) as exc:
                return self.send_json({"error":str(exc)}, 400)
        def do_POST(self):
            path = urlparse(self.path).path
            try:
                data = self.body()
                if path == "/api/login":
                    return self.send_json(store.login(data.get("email",""), data.get("password","")))
                manager_routes = ("/api/products","/api/suppliers","/api/purchase-orders","/api/stock/adjust","/api/stock/transfer")
                receive = re.fullmatch(r"/api/purchase-orders/(\d+)/receive", path)
                user = self.require("manager" if path in manager_routes or receive else "cashier")
                if not user: return
                if path == "/api/checkout":
                    return self.send_json(store.checkout(data.get("items",[]), int(data.get("branch_id",1)),
                        int(data.get("customer_id",6)), data.get("payment","card"),
                        float(data.get("discount_pct",0)), user["id"]), 201)
                if path == "/api/products":
                    return self.send_json({"id":store.create_product(data)}, 201)
                if path == "/api/customers":
                    return self.send_json({"id":store.create_customer(data)}, 201)
                if path == "/api/suppliers":
                    return self.send_json({"id":store.create_supplier(data)}, 201)
                if path == "/api/purchase-orders":
                    return self.send_json(store.create_purchase_order(int(data["supplier_id"]),
                        int(data.get("branch_id",1)), data.get("items",[])), 201)
                if receive:
                    return self.send_json(store.receive_purchase_order(int(receive.group(1)), user["id"]))
                if path == "/api/returns":
                    return self.send_json(store.create_return(int(data["invoice_id"]), data.get("items",[]),
                        data.get("reason","Customer return"), user["id"]), 201)
                if path == "/api/stock/adjust":
                    return self.send_json(store.adjust_stock(int(data["product_id"]), int(data.get("branch_id",1)),
                        int(data["delta"]), data.get("note","Manual adjustment"), user["id"]))
                if path == "/api/stock/transfer":
                    return self.send_json(store.transfer_stock(int(data["product_id"]), int(data["from_branch"]),
                        int(data["to_branch"]), int(data["qty"]), user["id"]))
                return self.send_json({"error":"Not found"}, 404)
            except (StoreError, ValueError, KeyError) as exc:
                return self.send_json({"error":str(exc)}, 400)
        def serve_static(self, path):
            name = "index.html" if path in ("/","") else path.lstrip("/")
            target = (STATIC / name).resolve()
            if STATIC.resolve() not in target.parents and target != STATIC.resolve():
                return self.send_json({"error":"Not found"}, 404)
            if not target.is_file():
                target = STATIC / "index.html"
            body = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mimetypes.guess_type(target.name)[0] or "text/html")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers(); self.wfile.write(body)
    return Handler

def serve(host="127.0.0.1", port=8095, db_path="data/store.db"):
    store = Store(db_path)
    server = ThreadingHTTPServer((host, port), make_handler(store))
    print(f"Inventory and Sales Management System by Abdalmahmoud Adil Alnoor Suliman")
    print(f"Open http://{host}:{port}  Demo admin admin@demo.sa / Admin123")
    server.serve_forever()
