"""Tests. By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان)."""
import json, tempfile, threading, unittest, urllib.request, urllib.error
from http.server import ThreadingHTTPServer
from pathlib import Path

from inventory_sales.analytics import abc_classify, margin_pct, reorder_suggestion, trend_summary
from inventory_sales.auth import has_role, make_token, read_token
from inventory_sales.server import make_handler
from inventory_sales.service import Store, StoreError

class StoreTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = Store(str(Path(self.tmp.name) / "test.db"))
    def tearDown(self):
        self.tmp.cleanup()

    def test_seed_products_and_branches(self):
        self.assertEqual(len(self.store.products()), 28)
        self.assertEqual(len(self.store.list_simple("branches")), 3)
        self.assertEqual(len(self.store.list_simple("categories")), 6)
        self.assertEqual(len(self.store.list_simple("suppliers")), 5)
    def test_demo_logins_all_roles(self):
        for email, password, role in [("admin@demo.sa","Admin123","admin"),
                                      ("manager@demo.sa","Manager123","manager"),
                                      ("cashier@demo.sa","Cashier123","cashier")]:
            result = self.store.login(email, password)
            self.assertEqual(result["user"]["role"], role)
            self.assertEqual(read_token(result["token"])["role"], role)
    def test_login_rejects_wrong_password(self):
        with self.assertRaises(StoreError):
            self.store.login("admin@demo.sa", "wrong")
    def test_role_hierarchy(self):
        self.assertTrue(has_role({"role":"admin"}, "manager"))
        self.assertTrue(has_role({"role":"manager"}, "cashier"))
        self.assertFalse(has_role({"role":"cashier"}, "manager"))
    def test_token_tamper_rejected(self):
        token = make_token({"id":1,"email":"a@b.sa","role":"admin","name_en":"A"})
        self.assertIsNone(read_token(token + "x"))
    def test_barcode_and_sku_search(self):
        p = self.store.products()[0]
        self.assertEqual(self.store.product_by_code(p["barcode"])["id"], p["id"])
        self.assertEqual(self.store.product_by_code(p["sku"])["id"], p["id"])
        self.assertTrue(self.store.products("تمر"))
        self.assertTrue(self.store.products("Coffee"))
    def test_checkout_vat_discount_and_stock(self):
        before = self.store.product_by_code("ELC-1001", 1)["stock"]
        receipt = self.store.checkout([{"product_id":1,"qty":2}], branch_id=1,
                                      customer_id=1, payment="mada", discount_pct=10)
        self.assertEqual(receipt["subtotal"], 498)
        self.assertEqual(receipt["discount"], 49.8)
        self.assertEqual(receipt["tax"], 67.23)
        self.assertEqual(receipt["total"], 515.43)
        self.assertEqual(self.store.product_by_code("ELC-1001", 1)["stock"], before - 2)
        self.assertEqual(receipt["currency"], "SAR")
    def test_checkout_rejects_empty_cart(self):
        with self.assertRaises(StoreError):
            self.store.checkout([])
    def test_checkout_rejects_oversell(self):
        with self.assertRaises(StoreError):
            self.store.checkout([{"product_id":17,"qty":999}], branch_id=1)
    def test_checkout_rejects_bad_discount(self):
        with self.assertRaises(StoreError):
            self.store.checkout([{"product_id":1,"qty":1}], discount_pct=90)
    def test_loyalty_points_earned(self):
        before = [c for c in self.store.list_simple("customers") if c["id"] == 2][0]["loyalty_points"]
        receipt = self.store.checkout([{"product_id":2,"qty":1}], customer_id=2)
        after = [c for c in self.store.list_simple("customers") if c["id"] == 2][0]["loyalty_points"]
        self.assertEqual(after - before, receipt["loyalty_points"])
        self.assertGreater(receipt["loyalty_points"], 0)
    def test_return_restores_stock(self):
        receipt = self.store.checkout([{"product_id":3,"qty":2}], branch_id=2)
        stock = self.store.product_by_code("ELC-1003", 2)["stock"]
        result = self.store.create_return(receipt["id"], [{"product_id":3,"qty":1}])
        self.assertEqual(self.store.product_by_code("ELC-1003", 2)["stock"], stock + 1)
        self.assertAlmostEqual(result["total"], 79 * 1.15, places=2)
    def test_return_cannot_exceed_sold(self):
        receipt = self.store.checkout([{"product_id":3,"qty":1}], branch_id=2)
        with self.assertRaises(StoreError):
            self.store.create_return(receipt["id"], [{"product_id":3,"qty":5}])
    def test_create_product_and_duplicate_sku(self):
        pid = self.store.create_product({"sku":"NEW-9001","name_en":"Test Item","name_ar":"منتج تجريبي",
            "category_id":1,"supplier_id":1,"cost":10,"price":25,"stock":7})
        self.assertEqual(self.store.product_by_code("NEW-9001")["stock"], 7)
        with self.assertRaises(StoreError):
            self.store.create_product({"sku":"NEW-9001","name_en":"Dup","name_ar":"مكرر",
                "category_id":1,"supplier_id":1,"cost":1,"price":2})
    def test_create_customer_and_supplier(self):
        cid = self.store.create_customer({"name_en":"New Customer","name_ar":"عميل جديد","phone":"+966 55 000 0000"})
        sid = self.store.create_supplier({"name_en":"New Supplier","name_ar":"مورد جديد"})
        self.assertGreater(cid, 6); self.assertGreater(sid, 5)
    def test_purchase_order_receive_raises_stock(self):
        before = self.store.product_by_code("ELC-1001", 1)["stock"]
        po = self.store.create_purchase_order(1, 1, [{"product_id":1,"qty":10}])
        self.assertEqual(po["total"], 1450)
        self.store.receive_purchase_order(po["id"])
        self.assertEqual(self.store.product_by_code("ELC-1001", 1)["stock"], before + 10)
        with self.assertRaises(StoreError):
            self.store.receive_purchase_order(po["id"])
    def test_stock_adjust_and_transfer(self):
        self.store.adjust_stock(1, 1, 5)
        self.assertEqual(self.store.product_by_code("ELC-1001", 1)["stock"], 91)
        self.store.transfer_stock(1, 1, 2, 6)
        self.assertEqual(self.store.product_by_code("ELC-1001", 1)["stock"], 85)
        self.assertEqual(self.store.product_by_code("ELC-1001", 2)["stock"], 60)
        with self.assertRaises(StoreError):
            self.store.adjust_stock(1, 1, -9999)
    def test_low_stock_alerts_with_suggestions(self):
        low = self.store.low_stock()
        self.assertGreaterEqual(len(low), 3)
        self.assertTrue(all(r["suggested_order"] > 0 for r in low))
        skus = {r["sku"] for r in low}
        self.assertIn("ELC-1003", skus)
    def test_dashboard_metrics(self):
        d = self.store.dashboard()
        self.assertEqual(d["products"], 28)
        self.assertEqual(d["branches"], 3)
        self.assertGreater(d["sales_30d"], 0)
        self.assertGreater(d["inventory_value"], 0)
        self.assertEqual(d["vat_rate"], 0.15)
        self.assertTrue(d["demo_data"])
    def test_sales_trend_shape(self):
        trend = self.store.sales_trend(30)
        self.assertEqual(len(trend["points"]), 30)
        self.assertGreater(trend["summary"]["total"], 0)
    def test_top_products_sorted(self):
        top = self.store.top_products(10)
        self.assertEqual(len(top), 10)
        self.assertEqual(top, sorted(top, key=lambda r: r["revenue"], reverse=True))
    def test_abc_report_classes(self):
        abc = self.store.abc_report()
        self.assertEqual(len(abc), 28)
        self.assertEqual(abc[0]["abc"], "A")
        self.assertTrue({r["abc"] for r in abc} <= {"A","B","C"})
    def test_profit_margins(self):
        margins = self.store.profit_margins()
        self.assertEqual(len(margins), 28)
        self.assertTrue(all(0 < m["margin_pct"] < 100 for m in margins))
        self.assertEqual(margins, sorted(margins, key=lambda r: r["margin_pct"], reverse=True))
    def test_category_and_branch_reports(self):
        self.assertEqual(len(self.store.category_sales()), 6)
        branches = self.store.branch_sales()
        self.assertEqual(len(branches), 3)
        self.assertTrue(all(b["revenue"] > 0 for b in branches))
    def test_invoice_detail_and_movements(self):
        receipt = self.store.checkout([{"product_id":1,"qty":1}])
        detail = self.store.invoice_detail(receipt["id"])
        self.assertEqual(detail["items"][0]["sku"], "ELC-1001")
        kinds = {m["kind"] for m in self.store.stock_movements(20)}
        self.assertIn("sale", kinds)
    def test_analytics_helpers(self):
        self.assertEqual(margin_pct(100, 60), 40)
        self.assertEqual(reorder_suggestion(5, 20), 35)
        self.assertEqual(reorder_suggestion(50, 20), 0)
        rows = abc_classify([{"revenue":70},{"revenue":20},{"revenue":10}])
        self.assertEqual([r["abc"] for r in rows], ["A","B","C"])
        summary = trend_summary([{"day":"a","total":10},{"day":"b","total":30}])
        self.assertEqual(summary["total"], 40)

    def test_inventory_csv_export(self):
        text = self.store.inventory_csv()
        lines = text.strip().splitlines()
        self.assertEqual(len(lines), 29)
        self.assertIn("ELC-1001", text)
        self.assertIn("margin_pct", lines[0])
    def test_invoices_csv_export(self):
        text = self.store.invoices_csv()
        self.assertIn("INV-2026-", text)
        self.assertIn("vat_sar", text.splitlines()[0])

class ApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.store = Store(str(Path(cls.tmp.name) / "api.db"))
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(cls.store))
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown(); cls.tmp.cleanup()
    def call(self, path, data=None, token=None):
        req = urllib.request.Request(f"http://127.0.0.1:{self.port}{path}",
            data=json.dumps(data).encode() if data is not None else None,
            headers={"Content-Type":"application/json", **({"Authorization":"Bearer "+token} if token else {})},
            method="POST" if data is not None else "GET")
        try:
            with urllib.request.urlopen(req) as resp:
                return resp.status, json.loads(resp.read())
        except urllib.error.HTTPError as exc:
            return exc.code, json.loads(exc.read())
    def token(self, email, password):
        status, body = self.call("/api/login", {"email":email,"password":password})
        self.assertEqual(status, 200); return body["token"]

    def test_health_and_credit(self):
        status, body = self.call("/api/health")
        self.assertEqual(status, 200)
        self.assertEqual(body["developer"], "Abdalmahmoud Adil Alnoor Suliman")
    def test_api_requires_login(self):
        status, _ = self.call("/api/products")
        self.assertEqual(status, 401)
    def test_cashier_cannot_read_reports(self):
        token = self.token("cashier@demo.sa", "Cashier123")
        status, _ = self.call("/api/reports", token=token)
        self.assertEqual(status, 403)
        status, products = self.call("/api/products?q=ELC-1001", token=token)
        self.assertEqual(status, 200); self.assertEqual(products[0]["sku"], "ELC-1001")
    def test_manager_reports_and_checkout_flow(self):
        token = self.token("manager@demo.sa", "Manager123")
        status, reports = self.call("/api/reports", token=token)
        self.assertEqual(status, 200)
        self.assertIn("abc", reports); self.assertIn("margins", reports)
        status, receipt = self.call("/api/checkout",
            {"items":[{"product_id":1,"qty":1}],"branch_id":1,"customer_id":6,"payment":"card"}, token)
        self.assertEqual(status, 201)
        self.assertAlmostEqual(receipt["total"], 249 * 1.15, places=2)
    def test_static_demo_served(self):
        with urllib.request.urlopen(f"http://127.0.0.1:{self.port}/") as resp:
            html = resp.read().decode()
        self.assertIn("عبدالمحمود عادل النور سليمان", html)

if __name__ == "__main__":
    unittest.main()
