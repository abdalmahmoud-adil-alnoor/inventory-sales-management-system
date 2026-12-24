"""SQLite schema and honest demo seed data.

By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).
All seeded names, sales and stock figures are demo data in Saudi Riyal.
"""
import random, sqlite3
from datetime import datetime, timedelta
from .auth import hash_password

SCHEMA = """
CREATE TABLE IF NOT EXISTS branches(id INTEGER PRIMARY KEY, code TEXT UNIQUE, name_en TEXT, name_ar TEXT, city_en TEXT, city_ar TEXT);
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, email TEXT UNIQUE, name_en TEXT, name_ar TEXT, role TEXT, password_hash TEXT, salt TEXT, branch_id INTEGER, active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS categories(id INTEGER PRIMARY KEY, name_en TEXT, name_ar TEXT, icon TEXT, color TEXT);
CREATE TABLE IF NOT EXISTS suppliers(id INTEGER PRIMARY KEY, name_en TEXT, name_ar TEXT, contact TEXT, phone TEXT, email TEXT, city TEXT, lead_days INTEGER, rating REAL);
CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY, sku TEXT UNIQUE, barcode TEXT UNIQUE, name_en TEXT, name_ar TEXT,
 category_id INTEGER, supplier_id INTEGER, cost REAL, price REAL, reorder_level INTEGER, unit_en TEXT, unit_ar TEXT, active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS branch_stock(product_id INTEGER, branch_id INTEGER, qty INTEGER, PRIMARY KEY(product_id,branch_id));
CREATE TABLE IF NOT EXISTS customers(id INTEGER PRIMARY KEY, name_en TEXT, name_ar TEXT, phone TEXT, email TEXT, loyalty_points INTEGER DEFAULT 0, total_spent REAL DEFAULT 0, visits INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS purchase_orders(id INTEGER PRIMARY KEY, number TEXT UNIQUE, supplier_id INTEGER, branch_id INTEGER, status TEXT, total REAL, created_at TEXT, expected_at TEXT);
CREATE TABLE IF NOT EXISTS purchase_items(id INTEGER PRIMARY KEY, po_id INTEGER, product_id INTEGER, qty INTEGER, unit_cost REAL);
CREATE TABLE IF NOT EXISTS invoices(id INTEGER PRIMARY KEY, number TEXT UNIQUE, customer_id INTEGER, branch_id INTEGER, cashier_id INTEGER,
 subtotal REAL, discount REAL, tax REAL, total REAL, payment TEXT, status TEXT, created_at TEXT);
CREATE TABLE IF NOT EXISTS invoice_items(id INTEGER PRIMARY KEY, invoice_id INTEGER, product_id INTEGER, qty INTEGER, price REAL, cost REAL);
CREATE TABLE IF NOT EXISTS returns(id INTEGER PRIMARY KEY, number TEXT UNIQUE, invoice_id INTEGER, branch_id INTEGER, total REAL, reason TEXT, created_at TEXT);
CREATE TABLE IF NOT EXISTS return_items(id INTEGER PRIMARY KEY, return_id INTEGER, product_id INTEGER, qty INTEGER, price REAL);
CREATE TABLE IF NOT EXISTS stock_movements(id INTEGER PRIMARY KEY, product_id INTEGER, branch_id INTEGER, kind TEXT, qty INTEGER, reference TEXT, note TEXT, created_at TEXT, user_id INTEGER);
CREATE TABLE IF NOT EXISTS audit_log(id INTEGER PRIMARY KEY, user_id INTEGER, action TEXT, detail TEXT, created_at TEXT);
"""

BRANCHES = [(1,"RYD","Riyadh Main","الرياض الرئيسي","Riyadh","الرياض"),
 (2,"JED","Jeddah Corniche","جدة الكورنيش","Jeddah","جدة"),
 (3,"DMM","Dammam Central","الدمام المركزي","Dammam","الدمام")]
CATEGORIES = [(1,"Electronics","إلكترونيات","◈","#6366f1"),(2,"Grocery","بقالة","◉","#10b981"),
 (3,"Home and Kitchen","المنزل والمطبخ","⌂","#f59e0b"),(4,"Beauty and Care","الجمال والعناية","✦","#ec4899"),
 (5,"Office","المكتب","▣","#06b6d4"),(6,"Sports","رياضة","◎","#8b5cf6")]
SUPPLIERS = [
 (1,"Najd Trading Co","شركة نجد للتجارة","Sara Alotaibi","+966 11 555 0101","orders@najd-demo.sa","Riyadh",3,4.8),
 (2,"Red Sea Distribution","توزيع البحر الأحمر","Omar Haddad","+966 12 555 0102","sales@redsea-demo.sa","Jeddah",4,4.6),
 (3,"Gulf Wholesale","الخليج للجملة","Lina Mansour","+966 13 555 0103","hello@gulf-demo.sa","Dammam",5,4.7),
 (4,"Palm Imports","واردات النخيل","Khalid Nasser","+966 11 555 0104","team@palm-demo.sa","Riyadh",6,4.5),
 (5,"Desert Rose Supplies","مستلزمات وردة الصحراء","Noura Salem","+966 11 555 0105","care@rose-demo.sa","Riyadh",2,4.9)]
# sku, name en, name ar, category, supplier, cost, price, reorder, stock riyadh jeddah dammam
PRODUCTS = [
 ("ELC-1001","Wireless Earbuds Pro","سماعات لاسلكية برو",1,1,145,249,20,86,54,41),
 ("ELC-1002","Smart Watch Series 8","ساعة ذكية الجيل الثامن",1,1,520,899,12,34,22,18),
 ("ELC-1003","USB C Fast Charger 65W","شاحن سريع ٦٥ واط",1,2,38,79,40,8,96,73),
 ("ELC-1004","Bluetooth Speaker Mini","مكبر صوت بلوتوث صغير",1,2,92,169,25,61,44,30),
 ("ELC-1005","Mechanical Keyboard RGB","لوحة مفاتيح ميكانيكية",1,4,180,329,15,27,19,12),
 ("ELC-1006","4K Action Camera","كاميرا حركة ٤K",1,4,430,749,10,16,11,9),
 ("GRC-2001","Saudi Dates Premium 1kg","تمر سعودي فاخر كيلو",2,5,34,59,50,210,164,132),
 ("GRC-2002","Arabic Coffee Beans 500g","بن قهوة عربية ٥٠٠ غرام",2,5,42,74,45,6,88,61),
 ("GRC-2003","Organic Honey 350g","عسل عضوي ٣٥٠ غرام",2,3,68,119,30,74,52,39),
 ("GRC-2004","Extra Virgin Olive Oil 750ml","زيت زيتون بكر ٧٥٠ مل",2,3,39,69,40,118,91,70),
 ("GRC-2005","Basmati Rice 5kg","أرز بسمتي ٥ كيلو",2,3,31,54,60,190,145,121),
 ("GRC-2006","Mixed Nuts Deluxe 400g","مكسرات مشكلة فاخرة",2,5,46,82,35,93,67,48),
 ("HOM-3001","Air Fryer XL 5.5L","قلاية هوائية كبيرة",3,1,210,379,14,29,21,17),
 ("HOM-3002","Espresso Maker Compact","ماكينة إسبريسو مدمجة",3,1,340,599,10,18,13,10),
 ("HOM-3003","Ceramic Dinner Set 16 Pieces","طقم عشاء سيراميك",3,4,120,219,18,42,31,24),
 ("HOM-3004","LED Desk Lamp","مصباح مكتب ليد",3,2,45,89,30,77,58,44),
 ("HOM-3005","Non Stick Pan Set","طقم مقالي غير لاصقة",3,4,96,174,20,5,38,29),
 ("BTY-4001","Vitamin C Serum","سيروم فيتامين سي",4,5,54,109,35,88,63,47),
 ("BTY-4002","Argan Hair Oil","زيت أرغان للشعر",4,5,36,72,40,104,79,55),
 ("BTY-4003","Luxury Oud Perfume 100ml","عطر عود فاخر",4,5,150,289,16,39,28,21),
 ("BTY-4004","Electric Toothbrush","فرشاة أسنان كهربائية",4,2,88,159,25,52,36,27),
 ("OFF-5001","Ergonomic Office Chair","كرسي مكتب مريح",5,4,390,699,8,14,9,7),
 ("OFF-5002","Notebook A5 Pack of 3","دفاتر ملاحظات ثلاثية",5,3,14,29,80,260,198,154),
 ("OFF-5003","Gel Pens Box of 12","علبة أقلام جل",5,3,18,36,70,310,240,181),
 ("SPT-6001","Yoga Mat Pro 6mm","سجادة يوغا احترافية",6,2,52,99,30,66,49,35),
 ("SPT-6002","Adjustable Dumbbell 10kg","دمبل قابل للتعديل",6,4,130,239,15,23,17,13),
 ("SPT-6003","Insulated Bottle 1L","قارورة معزولة لتر",6,2,34,69,45,142,108,83),
 ("SPT-6004","Running Shoes Air Flex","حذاء جري مرن",6,4,190,349,18,31,24,19),
]
CUSTOMERS = [
 ("Mohammed Alharbi","محمد الحربي","+966 55 100 2001","mohammed@demo.sa"),
 ("Fatima Alzahrani","فاطمة الزهراني","+966 55 100 2002","fatima@demo.sa"),
 ("Yousef Alqahtani","يوسف القحطاني","+966 55 100 2003","yousef@demo.sa"),
 ("Reem Alshammari","ريم الشمري","+966 55 100 2004","reem@demo.sa"),
 ("Hassan Ibrahim","حسن إبراهيم","+966 55 100 2005","hassan@demo.sa"),
 ("Walk In Customer","عميل مباشر","","walkin@demo.sa")]
DEMO_USERS = [
 ("admin@demo.sa","Admin Demo","مدير النظام","admin","Admin123",1),
 ("manager@demo.sa","Manager Demo","مدير الفرع","manager","Manager123",1),
 ("cashier@demo.sa","Cashier Demo","أمين الصندوق","cashier","Cashier123",1)]

def connect(path):
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys=ON")
    return conn

def init_db(path):
    conn = connect(path)
    conn.executescript(SCHEMA)
    if conn.execute("SELECT COUNT(*) c FROM products").fetchone()["c"] == 0:
        seed(conn)
    conn.commit(); conn.close()

def seed(conn):
    rng = random.Random(42)
    conn.executemany("INSERT INTO branches VALUES(?,?,?,?,?,?)", BRANCHES)
    conn.executemany("INSERT INTO categories VALUES(?,?,?,?,?)", CATEGORIES)
    conn.executemany("INSERT INTO suppliers VALUES(?,?,?,?,?,?,?,?,?)", SUPPLIERS)
    for email, en, ar, role, password, branch in DEMO_USERS:
        digest, salt = hash_password(password)
        conn.execute("INSERT INTO users(email,name_en,name_ar,role,password_hash,salt,branch_id) VALUES(?,?,?,?,?,?,?)",
                     (email, en, ar, role, digest, salt, branch))
    for i, (sku, en, ar, cat, sup, cost, price, reorder, *stocks) in enumerate(PRODUCTS, 1):
        barcode = f"628{i:010d}"
        conn.execute("INSERT INTO products VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1)",
                     (i, sku, barcode, en, ar, cat, sup, cost, price, reorder, "piece", "قطعة"))
        for branch, qty in enumerate(stocks, 1):
            conn.execute("INSERT INTO branch_stock VALUES(?,?,?)", (i, branch, qty))
            conn.execute("INSERT INTO stock_movements(product_id,branch_id,kind,qty,reference,note,created_at,user_id) VALUES(?,?,?,?,?,?,?,1)",
                         (i, branch, "opening", qty, "OPENING", "Demo opening stock", datetime.now().isoformat(timespec="seconds")))
    for en, ar, phone, email in CUSTOMERS:
        conn.execute("INSERT INTO customers(name_en,name_ar,phone,email) VALUES(?,?,?,?)", (en, ar, phone, email))
    # Purchase orders in several states
    now = datetime.now()
    po_specs = [(1,1,"received",-18),(5,1,"received",-11),(2,2,"in transit",-3),(3,3,"pending",-1),(4,1,"approved",-2)]
    for idx, (sup, branch, status, days) in enumerate(po_specs, 1):
        items = [p for p in enumerate(PRODUCTS, 1) if p[1][4] == sup][:4]
        total = 0; lines = []
        for pid, p in items:
            qty = rng.choice([24, 36, 48, 60]); total += qty * p[5]; lines.append((pid, qty, p[5]))
        cur = conn.execute("INSERT INTO purchase_orders(number,supplier_id,branch_id,status,total,created_at,expected_at) VALUES(?,?,?,?,?,?,?)",
            (f"PO-2026-{idx:04d}", sup, branch, status, round(total,2),
             (now+timedelta(days=days)).isoformat(timespec="seconds"),
             (now+timedelta(days=days+5)).isoformat(timespec="seconds")))
        for pid, qty, cost in lines:
            conn.execute("INSERT INTO purchase_items(po_id,product_id,qty,unit_cost) VALUES(?,?,?,?)", (cur.lastrowid, pid, qty, cost))
    # Honest demo sales history for the last 60 days
    invoice_no = 1
    for day in range(59, -1, -1):
        date = now - timedelta(days=day)
        weekend_boost = 3 if date.weekday() in (4, 5) else 0
        for _ in range(rng.randint(5, 9) + weekend_boost):
            branch = rng.choices([1,2,3], weights=[5,3,2])[0]
            customer = rng.randint(1, 6)
            chosen = rng.sample(range(1, len(PRODUCTS)+1), rng.randint(1, 4))
            subtotal = 0; lines = []
            for pid in chosen:
                p = PRODUCTS[pid-1]; qty = rng.randint(1, 3)
                subtotal += p[6] * qty; lines.append((pid, qty, p[6], p[5]))
            discount = round(subtotal * rng.choice([0,0,0,0.05,0.10]), 2)
            tax = round((subtotal-discount) * 0.15, 2)
            total = round(subtotal-discount+tax, 2)
            created = date.replace(hour=rng.randint(9,21), minute=rng.randint(0,59)).isoformat(timespec="seconds")
            cur = conn.execute("INSERT INTO invoices(number,customer_id,branch_id,cashier_id,subtotal,discount,tax,total,payment,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                (f"INV-2026-{invoice_no:05d}", customer, branch, 3, round(subtotal,2), discount, tax, total,
                 rng.choice(["card","card","cash","apple pay","mada"]), "paid", created))
            for pid, qty, price, cost in lines:
                conn.execute("INSERT INTO invoice_items(invoice_id,product_id,qty,price,cost) VALUES(?,?,?,?,?)",
                             (cur.lastrowid, pid, qty, price, cost))
            conn.execute("UPDATE customers SET loyalty_points=loyalty_points+?, total_spent=total_spent+?, visits=visits+1 WHERE id=?",
                         (int(total//10), total, customer))
            invoice_no += 1
    conn.execute("INSERT INTO audit_log(user_id,action,detail,created_at) VALUES(1,'seed','Demo data created',?)",
                 (now.isoformat(timespec="seconds"),))
