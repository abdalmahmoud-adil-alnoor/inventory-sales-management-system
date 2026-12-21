"use strict";
/* Inventory and Sales Management System, premium live demo.
   Designed and developed by Abdalmahmoud Adil Alnoor Suliman.
   Arabic credit: عبدالمحمود عادل النور سليمان
   All figures are honest demo data in Saudi Riyal. No external libraries. */
const CREDIT_EN = "Abdalmahmoud Adil Alnoor Suliman";
const CREDIT_AR = "عبدالمحمود عادل النور سليمان";
const STORE_KEY = "inventory-sales-demo-v1";
const VAT = 0.15;

const I18N = {
 ar:{app:"نظام إدارة المخزون والمبيعات",tagline:"نقاط بيع ومخزون وفروع وتقارير في منصة واحدة",
  heroTitle:"بيع أسرع. مخزون أذكى. قرارات أوضح.",heroText:"منصة متكاملة لنقاط البيع وإدارة المخزون متعدد الفروع، مع أوامر شراء وتنبيهات نقص المخزون وفواتير ومرتجعات وتقارير ربحية وتصنيف ABC، بالعربية والإنجليزية.",
  demoData:"بيانات تجريبية توضيحية بالريال السعودي",developedBy:"تصميم وتطوير",welcome:"أهلاً بعودتك",
  loginText:"سجل الدخول أو اختر حساباً تجريبياً بنقرة واحدة لاستكشاف النظام كاملاً.",email:"البريد الإلكتروني",
  password:"كلمة المرور",login:"تسجيل الدخول",oneClick:"حسابات تجريبية بنقرة واحدة",admin:"مدير النظام",
  manager:"مدير الفرع",cashier:"أمين الصندوق",invalidLogin:"البريد الإلكتروني أو كلمة المرور غير صحيحة",
  dashboard:"لوحة التحكم",pos:"نقاط البيع",inventory:"المخزون",purchase:"أوامر الشراء",invoices:"الفواتير والمرتجعات",
  customers:"العملاء",suppliers:"الموردون",branches:"الفروع",reports:"التقارير والتحليلات",settings:"الإعدادات",
  logout:"تسجيل الخروج",branch:"الفرع",allBranches:"كل الفروع",search:"ابحث بالاسم أو SKU أو الباركود",
  salesToday:"مبيعات اليوم",ordersToday:"طلبات اليوم",sales30:"مبيعات ٣٠ يوماً",profit30:"ربح ٣٠ يوماً",
  inventoryValue:"قيمة المخزون",units:"وحدة في المخزون",lowStock:"تنبيهات نقص المخزون",openPo:"أوامر شراء مفتوحة",
  avgBasket:"متوسط الفاتورة",products:"منتج",trend:"اتجاه المبيعات",trendSub:"آخر ٣٠ يوماً بالريال السعودي شاملاً الضريبة",
  categorySales:"المبيعات حسب الفئة",recentInvoices:"أحدث الفواتير",topProducts:"أفضل المنتجات",
  viewAll:"عرض الكل",noData:"لا توجد بيانات بعد",sar:"ر.س",all:"الكل",addToCart:"أضف إلى السلة",
  inStock:"في المخزون",outOfStock:"نفد من المخزون",cart:"سلة البيع",customer:"العميل",walkIn:"عميل مباشر",
  discount:"الخصم ٪",subtotal:"المجموع الفرعي",vat:"ضريبة القيمة المضافة ١٥٪",total:"الإجمالي",
  checkout:"إتمام البيع وإصدار الفاتورة",clearCart:"إفراغ السلة",emptyCart:"السلة فارغة. أضف منتجاً أو امسح الباركود.",
  payment:"طريقة الدفع",cash:"نقداً",card:"بطاقة",mada:"مدى",applePay:"Apple Pay",
  barcodeHint:"اكتب SKU أو الباركود واضغط Enter للإضافة السريعة",added:"تمت إضافة المنتج إلى السلة",
  notFound:"لم يتم العثور على المنتج",notEnough:"المخزون غير كافٍ لهذا المنتج",saleDone:"تم البيع بنجاح",
  receipt:"فاتورة بيع",invoiceNo:"رقم الفاتورة",date:"التاريخ",qty:"الكمية",price:"السعر",close:"إغلاق",
  print:"طباعة",loyalty:"نقاط الولاء المكتسبة",thankYou:"شكراً لتسوقكم معنا",
  inventorySub:"ابحث وعدل المخزون وتابع التنبيهات عبر الفروع",addProduct:"إضافة منتج",sku:"SKU",
  product:"المنتج",category:"الفئة",supplier:"المورد",cost:"التكلفة",margin:"هامش الربح",stock:"المخزون",
  reorder:"حد إعادة الطلب",status:"الحالة",healthy:"سليم",low:"منخفض",actions:"إجراءات",
  showLowOnly:"إظهار المنخفض فقط",exportCsv:"تصدير CSV",save:"حفظ",cancel:"إلغاء",
  nameEn:"الاسم بالإنجليزية",nameAr:"الاسم بالعربية",saved:"تم الحفظ بنجاح",
  purchaseSub:"أنشئ أوامر الشراء واستلمها لرفع المخزون تلقائياً",newPo:"أمر شراء جديد",
  orderNo:"رقم الأمر",expected:"الوصول المتوقع",receive:"استلام",received:"تم الاستلام",pending:"قيد الانتظار",
  approved:"معتمد",inTransit:"في الطريق",createPo:"إنشاء أمر الشراء",poCreated:"تم إنشاء أمر الشراء",
  poReceived:"تم استلام أمر الشراء ورفع المخزون",selectProduct:"اختر منتجاً",
  invoicesSub:"راجع الفواتير ونفذ المرتجعات مع إعادة المخزون",returnItem:"مرتجع",processReturn:"تنفيذ المرتجع",
  returnDone:"تم تنفيذ المرتجع وإعادة المخزون",paid:"مدفوعة",partiallyReturned:"مرتجع جزئي",view:"عرض",
  reason:"سبب المرتجع",customersSub:"عملاء وبرنامج ولاء ونقاط",addCustomer:"إضافة عميل",phone:"الجوال",
  visits:"الزيارات",totalSpent:"إجمالي الإنفاق",points:"النقاط",suppliersSub:"شركاء التوريد ومدد التسليم والتقييم",
  leadDays:"مدة التسليم بالأيام",rating:"التقييم",city:"المدينة",contact:"جهة الاتصال",
  branchesSub:"مخزون ومبيعات كل فرع في المملكة",revenue:"الإيرادات",orders:"الطلبات",
  reportsSub:"اتجاهات وأفضل منتجات وتصنيف ABC وهوامش ربح",abc:"تصنيف ABC",abcSub:"A الأعلى إيراداً، ثم B، ثم C",
  margins:"هوامش الربح حسب المنتج",branchSales:"مبيعات الفروع",growth:"نمو الفترة",bestDay:"أفضل يوم",
  locked:"هذه الصفحة متاحة للمدير ومدير النظام",lockedSub:"سجل الدخول بحساب مدير لعرض التقارير والموردين.",
  settingsSub:"البيانات التجريبية والحسابات والتصدير",resetDemo:"إعادة تعيين البيانات التجريبية",
  resetDone:"تمت إعادة تعيين البيانات التجريبية",exportJson:"تصدير نسخة JSON",demoAccounts:"الحسابات التجريبية",
  role:"الدور",unitsSold:"وحدة مباعة",suggested:"الكمية المقترحة للطلب",adjust:"تعديل",
  transferNote:"المخزون موزع على ثلاثة فروع: الرياض وجدة والدمام",language:"English",
  movements:"حركة المخزون",movementSub:"سجل كامل للبيع والشراء والمرتجعات والتعديلات",kind:"النوع",reference:"المرجع",sale:"بيع",purchaseKind:"شراء",returnKind:"مرتجع",adjustment:"تعديل",opening:"افتتاحي",features:"ميزات المنصة",feat1:"نقاط بيع سريعة بالباركود",feat2:"مخزون متعدد الفروع",
  feat3:"تقارير ربحية و ABC",feat4:"عربي وإنجليزي بالكامل",returnHint:"اختر فاتورة ثم نفذ المرتجع، وسيعود المخزون إلى الفرع تلقائياً.",vatNote:"الأسعار قبل الضريبة، وتضاف ١٥٪ عند الدفع"},
 en:{app:"Inventory and Sales Management System",tagline:"POS, inventory, branches and reports in one platform",
  heroTitle:"Sell faster. Stock smarter. Decide clearer.",heroText:"A complete point of sale and multi branch inventory platform with purchase orders, low stock alerts, invoices, returns, profit reports and ABC analysis, in Arabic and English.",
  demoData:"Honest demo data in Saudi Riyal",developedBy:"Designed and developed by",welcome:"Welcome back",
  loginText:"Sign in, or pick a one click demo account to explore the full system.",email:"Email",
  password:"Password",login:"Sign in",oneClick:"One click demo accounts",admin:"Admin",
  manager:"Branch manager",cashier:"Cashier",invalidLogin:"Invalid email or password",
  dashboard:"Dashboard",pos:"Point of sale",inventory:"Inventory",purchase:"Purchase orders",invoices:"Invoices and returns",
  customers:"Customers",suppliers:"Suppliers",branches:"Branches",reports:"Reports and analytics",settings:"Settings",
  logout:"Sign out",branch:"Branch",allBranches:"All branches",search:"Search name, SKU or barcode",
  salesToday:"Sales today",ordersToday:"Orders today",sales30:"Sales, 30 days",profit30:"Profit, 30 days",
  inventoryValue:"Inventory value",units:"units in stock",lowStock:"Low stock alerts",openPo:"Open purchase orders",
  avgBasket:"Average basket",products:"products",trend:"Sales trend",trendSub:"Last 30 days in Saudi Riyal, VAT included",
  categorySales:"Sales by category",recentInvoices:"Latest invoices",topProducts:"Top products",
  viewAll:"View all",noData:"No data yet",sar:"SAR",all:"All",addToCart:"Add to cart",
  inStock:"in stock",outOfStock:"Out of stock",cart:"Sales cart",customer:"Customer",walkIn:"Walk in customer",
  discount:"Discount %",subtotal:"Subtotal",vat:"VAT 15%",total:"Total",
  checkout:"Checkout and issue invoice",clearCart:"Clear cart",emptyCart:"Cart is empty. Add a product or scan a barcode.",
  payment:"Payment method",cash:"Cash",card:"Card",mada:"mada",applePay:"Apple Pay",
  barcodeHint:"Type a SKU or barcode and press Enter for quick add",added:"Product added to cart",
  notFound:"Product not found",notEnough:"Not enough stock for this product",saleDone:"Sale completed",
  receipt:"Sales invoice",invoiceNo:"Invoice number",date:"Date",qty:"Qty",price:"Price",close:"Close",
  print:"Print",loyalty:"Loyalty points earned",thankYou:"Thank you for shopping with us",
  inventorySub:"Search, adjust stock and watch alerts across branches",addProduct:"Add product",sku:"SKU",
  product:"Product",category:"Category",supplier:"Supplier",cost:"Cost",margin:"Profit margin",stock:"Stock",
  reorder:"Reorder level",status:"Status",healthy:"Healthy",low:"Low",actions:"Actions",
  showLowOnly:"Show low only",exportCsv:"Export CSV",save:"Save",cancel:"Cancel",
  nameEn:"Name in English",nameAr:"Name in Arabic",saved:"Saved successfully",
  purchaseSub:"Create purchase orders and receive them to raise stock automatically",newPo:"New purchase order",
  orderNo:"Order number",expected:"Expected arrival",receive:"Receive",received:"Received",pending:"Pending",
  approved:"Approved",inTransit:"In transit",createPo:"Create purchase order",poCreated:"Purchase order created",
  poReceived:"Purchase order received and stock raised",selectProduct:"Select a product",
  invoicesSub:"Review invoices and process returns with stock restored",returnItem:"Return",processReturn:"Process return",
  returnDone:"Return processed and stock restored",paid:"Paid",partiallyReturned:"Partially returned",view:"View",
  reason:"Return reason",customersSub:"Customers, loyalty programme and points",addCustomer:"Add customer",phone:"Phone",
  visits:"Visits",totalSpent:"Total spent",points:"Points",suppliersSub:"Supply partners, lead times and ratings",
  leadDays:"Lead days",rating:"Rating",city:"City",contact:"Contact",
  branchesSub:"Stock and sales for every branch in the Kingdom",revenue:"Revenue",orders:"Orders",
  reportsSub:"Trends, top products, ABC classes and profit margins",abc:"ABC analysis",abcSub:"A earns the most revenue, then B, then C",
  margins:"Profit margin by product",branchSales:"Branch sales",growth:"Period growth",bestDay:"Best day",
  locked:"This page is for managers and admins",lockedSub:"Sign in as a manager to view reports and suppliers.",
  settingsSub:"Demo data, accounts and export",resetDemo:"Reset demo data",
  resetDone:"Demo data has been reset",exportJson:"Export JSON copy",demoAccounts:"Demo accounts",
  role:"Role",unitsSold:"units sold",suggested:"Suggested order qty",adjust:"Adjust",
  transferNote:"Stock is spread across three branches: Riyadh, Jeddah and Dammam",language:"العربية",
  movements:"Stock movements",movementSub:"Full log of sales, purchases, returns and adjustments",kind:"Type",reference:"Reference",sale:"Sale",purchaseKind:"Purchase",returnKind:"Return",adjustment:"Adjustment",opening:"Opening",features:"Platform highlights",feat1:"Fast barcode POS",feat2:"Multi branch inventory",
  feat3:"Profit and ABC reports",feat4:"Full Arabic and English",returnHint:"Pick an invoice, then process the return and stock goes back to the branch automatically.",vatNote:"Prices exclude VAT, 15% is added at checkout"}
};

const CATEGORIES = [
 {id:1,en:"Electronics",ar:"إلكترونيات",icon:"◈",color:"#6366f1"},
 {id:2,en:"Grocery",ar:"بقالة",icon:"◉",color:"#10b981"},
 {id:3,en:"Home and Kitchen",ar:"المنزل والمطبخ",icon:"⌂",color:"#f59e0b"},
 {id:4,en:"Beauty and Care",ar:"الجمال والعناية",icon:"✦",color:"#ec4899"},
 {id:5,en:"Office",ar:"المكتب",icon:"▣",color:"#06b6d4"},
 {id:6,en:"Sports",ar:"رياضة",icon:"◎",color:"#8b5cf6"}];
const BRANCHES = [
 {id:1,en:"Riyadh Main",ar:"الرياض الرئيسي",cityEn:"Riyadh",cityAr:"الرياض"},
 {id:2,en:"Jeddah Corniche",ar:"جدة الكورنيش",cityEn:"Jeddah",cityAr:"جدة"},
 {id:3,en:"Dammam Central",ar:"الدمام المركزي",cityEn:"Dammam",cityAr:"الدمام"}];
const SUPPLIERS = [
 {id:1,en:"Najd Trading Co",ar:"شركة نجد للتجارة",contact:"Sara Alotaibi",phone:"+966 11 555 0101",city:"Riyadh",lead:3,rating:4.8},
 {id:2,en:"Red Sea Distribution",ar:"توزيع البحر الأحمر",contact:"Omar Haddad",phone:"+966 12 555 0102",city:"Jeddah",lead:4,rating:4.6},
 {id:3,en:"Gulf Wholesale",ar:"الخليج للجملة",contact:"Lina Mansour",phone:"+966 13 555 0103",city:"Dammam",lead:5,rating:4.7},
 {id:4,en:"Palm Imports",ar:"واردات النخيل",contact:"Khalid Nasser",phone:"+966 11 555 0104",city:"Riyadh",lead:6,rating:4.5},
 {id:5,en:"Desert Rose Supplies",ar:"مستلزمات وردة الصحراء",contact:"Noura Salem",phone:"+966 11 555 0105",city:"Riyadh",lead:2,rating:4.9}];
const RAW_PRODUCTS = [
 ["ELC-1001","Wireless Earbuds Pro","سماعات لاسلكية برو",1,1,145,249,20,86,54,41],
 ["ELC-1002","Smart Watch Series 8","ساعة ذكية الجيل الثامن",1,1,520,899,12,34,22,18],
 ["ELC-1003","USB C Fast Charger 65W","شاحن سريع ٦٥ واط",1,2,38,79,40,8,96,73],
 ["ELC-1004","Bluetooth Speaker Mini","مكبر صوت بلوتوث صغير",1,2,92,169,25,61,44,30],
 ["ELC-1005","Mechanical Keyboard RGB","لوحة مفاتيح ميكانيكية",1,4,180,329,15,27,19,12],
 ["ELC-1006","4K Action Camera","كاميرا حركة ٤K",1,4,430,749,10,16,11,9],
 ["GRC-2001","Saudi Dates Premium 1kg","تمر سعودي فاخر كيلو",2,5,34,59,50,210,164,132],
 ["GRC-2002","Arabic Coffee Beans 500g","بن قهوة عربية ٥٠٠ غرام",2,5,42,74,45,6,88,61],
 ["GRC-2003","Organic Honey 350g","عسل عضوي ٣٥٠ غرام",2,3,68,119,30,74,52,39],
 ["GRC-2004","Extra Virgin Olive Oil 750ml","زيت زيتون بكر ٧٥٠ مل",2,3,39,69,40,118,91,70],
 ["GRC-2005","Basmati Rice 5kg","أرز بسمتي ٥ كيلو",2,3,31,54,60,190,145,121],
 ["GRC-2006","Mixed Nuts Deluxe 400g","مكسرات مشكلة فاخرة",2,5,46,82,35,93,67,48],
 ["HOM-3001","Air Fryer XL 5.5L","قلاية هوائية كبيرة",3,1,210,379,14,29,21,17],
 ["HOM-3002","Espresso Maker Compact","ماكينة إسبريسو مدمجة",3,1,340,599,10,18,13,10],
 ["HOM-3003","Ceramic Dinner Set 16 Pieces","طقم عشاء سيراميك",3,4,120,219,18,42,31,24],
 ["HOM-3004","LED Desk Lamp","مصباح مكتب ليد",3,2,45,89,30,77,58,44],
 ["HOM-3005","Non Stick Pan Set","طقم مقالي غير لاصقة",3,4,96,174,20,5,38,29],
 ["BTY-4001","Vitamin C Serum","سيروم فيتامين سي",4,5,54,109,35,88,63,47],
 ["BTY-4002","Argan Hair Oil","زيت أرغان للشعر",4,5,36,72,40,104,79,55],
 ["BTY-4003","Luxury Oud Perfume 100ml","عطر عود فاخر",4,5,150,289,16,39,28,21],
 ["BTY-4004","Electric Toothbrush","فرشاة أسنان كهربائية",4,2,88,159,25,52,36,27],
 ["OFF-5001","Ergonomic Office Chair","كرسي مكتب مريح",5,4,390,699,8,14,9,7],
 ["OFF-5002","Notebook A5 Pack of 3","دفاتر ملاحظات ثلاثية",5,3,14,29,80,260,198,154],
 ["OFF-5003","Gel Pens Box of 12","علبة أقلام جل",5,3,18,36,70,310,240,181],
 ["SPT-6001","Yoga Mat Pro 6mm","سجادة يوغا احترافية",6,2,52,99,30,66,49,35],
 ["SPT-6002","Adjustable Dumbbell 10kg","دمبل قابل للتعديل",6,4,130,239,15,23,17,13],
 ["SPT-6003","Insulated Bottle 1L","قارورة معزولة لتر",6,2,34,69,45,142,108,83],
 ["SPT-6004","Running Shoes Air Flex","حذاء جري مرن",6,4,190,349,18,31,24,19]];
const DEMO_USERS = [
 {email:"admin@demo.sa",password:"Admin123",role:"admin",en:"Admin Demo",ar:"مدير النظام"},
 {email:"manager@demo.sa",password:"Manager123",role:"manager",en:"Manager Demo",ar:"مدير الفرع"},
 {email:"cashier@demo.sa",password:"Cashier123",role:"cashier",en:"Cashier Demo",ar:"أمين الصندوق"}];

function seededRandom(seed){return function(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}}
function seedState(){
 const rnd = seededRandom(42);
 const products = RAW_PRODUCTS.map((p,i)=>({id:i+1,sku:p[0],barcode:"628"+String(i+1).padStart(10,"0"),
  en:p[1],ar:p[2],category:p[3],supplier:p[4],cost:p[5],price:p[6],reorder:p[7],
  stock:{1:p[8],2:p[9],3:p[10]}}));
 const customers = [
  {id:1,en:"Mohammed Alharbi",ar:"محمد الحربي",phone:"+966 55 100 2001",email:"mohammed@demo.sa",points:0,spent:0,visits:0},
  {id:2,en:"Fatima Alzahrani",ar:"فاطمة الزهراني",phone:"+966 55 100 2002",email:"fatima@demo.sa",points:0,spent:0,visits:0},
  {id:3,en:"Yousef Alqahtani",ar:"يوسف القحطاني",phone:"+966 55 100 2003",email:"yousef@demo.sa",points:0,spent:0,visits:0},
  {id:4,en:"Reem Alshammari",ar:"ريم الشمري",phone:"+966 55 100 2004",email:"reem@demo.sa",points:0,spent:0,visits:0},
  {id:5,en:"Hassan Ibrahim",ar:"حسن إبراهيم",phone:"+966 55 100 2005",email:"hassan@demo.sa",points:0,spent:0,visits:0},
  {id:6,en:"Walk In Customer",ar:"عميل مباشر",phone:"",email:"walkin@demo.sa",points:0,spent:0,visits:0}];
 const invoices=[];let no=1;
 for(let day=59;day>=0;day--){
  const date=new Date();date.setDate(date.getDate()-day);
  const count=5+Math.floor(rnd()*5)+([5,6].includes(date.getDay())?3:0);
  for(let k=0;k<count;k++){
   const branch=1+Math.floor(rnd()*3), customer=1+Math.floor(rnd()*6);
   const chosen=new Set();while(chosen.size<1+Math.floor(rnd()*4))chosen.add(1+Math.floor(rnd()*products.length));
   const items=[...chosen].map(id=>{const p=products[id-1];const qty=1+Math.floor(rnd()*3);
    return {product:id,qty,price:p.price,cost:p.cost}});
   const subtotal=items.reduce((s,i)=>s+i.price*i.qty,0);
   const discount=Math.round(subtotal*[0,0,0,.05,.1][Math.floor(rnd()*5)]*100)/100;
   const tax=Math.round((subtotal-discount)*VAT*100)/100;
   const total=Math.round((subtotal-discount+tax)*100)/100;
   const created=new Date(date);created.setHours(9+Math.floor(rnd()*12),Math.floor(rnd()*60));
   invoices.push({id:no,number:"INV-2026-"+String(no).padStart(5,"0"),branch,customer,items,subtotal,
    discount,tax,total,payment:["card","card","cash","mada","applePay"][Math.floor(rnd()*5)],
    status:"paid",created:created.toISOString()});
   const c=customers[customer-1];c.points+=Math.floor(total/10);c.spent+=total;c.visits++;
   no++;
  }
 }
 const purchaseOrders=[
  {id:1,number:"PO-2026-0001",supplier:1,branch:1,status:"received",items:[{product:1,qty:48},{product:13,qty:24}]},
  {id:2,number:"PO-2026-0002",supplier:5,branch:1,status:"received",items:[{product:7,qty:120},{product:8,qty:60}]},
  {id:3,number:"PO-2026-0003",supplier:2,branch:2,status:"inTransit",items:[{product:3,qty:96},{product:25,qty:48}]},
  {id:4,number:"PO-2026-0004",supplier:3,branch:3,status:"pending",items:[{product:11,qty:80},{product:23,qty:120}]},
  {id:5,number:"PO-2026-0005",supplier:4,branch:1,status:"approved",items:[{product:5,qty:36},{product:22,qty:12}]}];
 purchaseOrders.forEach((po,i)=>{po.total=po.items.reduce((s,it)=>s+products[it.product-1].cost*it.qty,0);
  const d=new Date();d.setDate(d.getDate()-(18-i*4));po.created=d.toISOString();
  const e=new Date(d);e.setDate(e.getDate()+5);po.expected=e.toISOString()});
 return {lang:"ar",user:null,view:"dashboard",branch:1,products,customers,invoices,purchaseOrders,
  returns:[],movements:[],cart:[],payment:"card",discount:0,customer:6,category:0,query:"",lowOnly:false};
}
let state;
try{state=JSON.parse(localStorage.getItem(STORE_KEY))||seedState()}catch(e){state=seedState()}
if(!state.products)state=seedState();
if(!state.movements)state.movements=[];
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(state))}
function t(key){return I18N[state.lang][key]||key}
function isAr(){return state.lang==="ar"}
function nameOf(item){return isAr()?item.ar:item.en}
function money(value){return Number(value||0).toLocaleString(isAr()?"ar-SA":"en-US",{minimumFractionDigits:2,maximumFractionDigits:2})+" "+t("sar")}
function num(value){return Number(value||0).toLocaleString(isAr()?"ar-SA":"en-US")}
function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function product(id){return state.products.find(p=>p.id===Number(id))}
function category(id){return CATEGORIES.find(c=>c.id===Number(id))}
function supplier(id){return SUPPLIERS.find(s=>s.id===Number(id))}
function branchName(id){const b=BRANCHES.find(x=>x.id===Number(id));return b?nameOf(b):""}
function customerName(id){const c=state.customers.find(x=>x.id===Number(id));return c?nameOf(c):t("walkIn")}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");
 clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove("show"),2800)}
function margin(p){return p.price?Math.round((p.price-p.cost)/p.price*1000)/10:0}
function stockOf(p,branch){return p.stock[branch||state.branch]||0}
function totalStock(p){return Object.values(p.stock).reduce((s,v)=>s+v,0)}
function lowStockList(){const out=[];state.products.forEach(p=>BRANCHES.forEach(b=>{
 if(stockOf(p,b.id)<=p.reorder)out.push({p,branch:b.id,stock:stockOf(p,b.id),
 suggested:Math.max(p.reorder*2-stockOf(p,b.id),10)})}));return out.sort((a,b)=>a.stock-a.p.reorder-(b.stock-b.p.reorder))}
function canManage(){return state.user&&["manager","admin"].includes(state.user.role)}

function analytics(){
 const now=new Date(), today=now.toDateString();
 const since=days=>{const d=new Date();d.setDate(d.getDate()-days);return d};
 const inv30=state.invoices.filter(i=>new Date(i.created)>=since(29));
 const invToday=state.invoices.filter(i=>new Date(i.created).toDateString()===today);
 const profit=inv30.reduce((s,i)=>s+i.items.reduce((a,it)=>a+(it.price-it.cost)*it.qty,0),0);
 const points=[];
 for(let d=29;d>=0;d--){const date=since(d);const key=date.toDateString();
  const dayInv=state.invoices.filter(i=>new Date(i.created).toDateString()===key);
  points.push({label:date.toLocaleDateString(isAr()?"ar-SA":"en-GB",{day:"numeric",month:"short"}),
   total:dayInv.reduce((s,i)=>s+i.total,0),orders:dayInv.length})}
 const byProduct={};
 state.invoices.forEach(i=>i.items.forEach(it=>{const row=byProduct[it.product]||{id:it.product,units:0,revenue:0,profit:0};
  row.units+=it.qty;row.revenue+=it.qty*it.price;row.profit+=it.qty*(it.price-it.cost);byProduct[it.product]=row}));
 const top=Object.values(byProduct).sort((a,b)=>b.revenue-a.revenue);
 const totalRevenue=top.reduce((s,r)=>s+r.revenue,0)||1;let running=0;
 const abc=top.map(r=>{running+=r.revenue;const share=running/totalRevenue*100;
  return {...r,share:r.revenue/totalRevenue*100,cumulative:share,cls:share<=70?"A":share<=90?"B":"C"}});
 const byCategory=CATEGORIES.map(c=>({cat:c,revenue:0,units:0}));
 state.invoices.forEach(i=>i.items.forEach(it=>{const p=product(it.product);if(!p)return;
  const row=byCategory[p.category-1];row.revenue+=it.qty*it.price;row.units+=it.qty}));
 const byBranch=BRANCHES.map(b=>{const list=state.invoices.filter(i=>i.branch===b.id);
  return {branch:b,orders:list.length,revenue:list.reduce((s,i)=>s+i.total,0),
   units:state.products.reduce((s,p)=>s+stockOf(p,b.id),0)}});
 return {salesToday:invToday.reduce((s,i)=>s+i.total,0),ordersToday:invToday.length,
  sales30:inv30.reduce((s,i)=>s+i.total,0),profit30:profit,points,top,abc,
  byCategory:byCategory.sort((a,b)=>b.revenue-a.revenue),byBranch,
  inventoryValue:state.products.reduce((s,p)=>s+totalStock(p)*p.cost,0),
  units:state.products.reduce((s,p)=>s+totalStock(p),0),
  avgBasket:state.invoices.length?state.invoices.reduce((s,i)=>s+i.total,0)/state.invoices.length:0};
}
function trendChart(points){
 const w=760,h=250,pad=34,max=Math.max(...points.map(p=>p.total),1);
 const x=i=>pad+i*(w-pad*2)/(points.length-1), y=v=>h-pad-(v/max)*(h-pad*2);
 const line=points.map((p,i)=>x(i)+","+y(p.total)).join(" ");
 const area=pad+","+(h-pad)+" "+line+" "+(w-pad)+","+(h-pad);
 const dots=points.filter((p,i)=>i%5===0||i===points.length-1)
  .map(p=>{const i=points.indexOf(p);return `<circle cx="${x(i)}" cy="${y(p.total)}" r="4" fill="#6366f1"><title>${esc(p.label)}: ${money(p.total)}</title></circle>`}).join("");
 const labels=points.filter((p,i)=>i%7===0).map(p=>`<text x="${x(points.indexOf(p))}" y="${h-8}" font-size="11" fill="#68708f" text-anchor="middle">${esc(p.label)}</text>`).join("");
 return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t("trend")}">
  <defs><linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#6366f1" stop-opacity=".38"/><stop offset="1" stop-color="#06b6d4" stop-opacity=".04"/></linearGradient></defs>
  ${[0,.25,.5,.75,1].map(f=>`<line x1="${pad}" x2="${w-pad}" y1="${y(max*f)}" y2="${y(max*f)}" stroke="#e5e8f5"/><text x="2" y="${y(max*f)+4}" font-size="10" fill="#68708f">${num(Math.round(max*f/1000))}k</text>`).join("")}
  <polygon points="${area}" fill="url(#trendFill)"/>
  <polyline points="${line}" fill="none" stroke="#6366f1" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}
function bars(rows,labelFn,valueFn,colorFn){
 const max=Math.max(...rows.map(valueFn),1);
 return rows.map(r=>`<div class="bar-row"><span>${esc(labelFn(r))}</span>
  <span class="bar"><i style="width:${Math.max(3,valueFn(r)/max*100)}%;${colorFn?"background:"+colorFn(r):""}"></i></span>
  <b>${money(valueFn(r))}</b></div>`).join("")||`<div class="empty">${t("noData")}</div>`;
}
function kpi(label,value,note,warn){return `<div class="kpi ${warn?"warn":""}"><small>${label}</small><b>${value}</b><span>${note}</span></div>`}

function viewDashboard(){
 const a=analytics(), low=lowStockList();
 const half=Math.floor(a.points.length/2);
 const first=a.points.slice(0,half).reduce((s,p)=>s+p.total,0), second=a.points.slice(half).reduce((s,p)=>s+p.total,0);
 const growth=first?((second-first)/first*100).toFixed(1):"0";
 return `<section class="kpis">
  ${kpi(t("salesToday"),money(a.salesToday),num(a.ordersToday)+" "+t("ordersToday"))}
  ${kpi(t("sales30"),money(a.sales30),t("growth")+" "+growth+"%")}
  ${kpi(t("profit30"),money(a.profit30),t("margin")+" "+(a.sales30?(a.profit30/a.sales30*100).toFixed(1):0)+"%")}
  ${kpi(t("inventoryValue"),money(a.inventoryValue),num(a.units)+" "+t("units"))}
  ${kpi(t("lowStock"),num(low.length),t("transferNote"),low.length>0)}
  ${kpi(t("openPo"),num(state.purchaseOrders.filter(p=>p.status!=="received").length),t("purchase"))}
  ${kpi(t("avgBasket"),money(a.avgBasket),num(state.invoices.length)+" "+t("invoices"))}
  ${kpi(t("products"),num(state.products.length),num(state.customers.length)+" "+t("customers"))}
 </section>
 <section class="grid2">
  <div class="card"><h3>${t("trend")}</h3><p class="sub">${t("trendSub")}</p>${trendChart(a.points)}</div>
  <div class="card"><h3>${t("categorySales")}</h3><p class="sub">${t("demoData")}</p>
   ${bars(a.byCategory,r=>nameOf(r.cat),r=>r.revenue,r=>r.cat.color)}</div>
 </section>
 <section class="grid2">
  <div class="card"><div class="card-head"><h3>${t("topProducts")}</h3>
   <button class="btn ghost small" onclick="go('reports')">${t("viewAll")}</button></div>
   <div class="list">${a.top.slice(0,5).map((r,i)=>{const p=product(r.id);return `<div class="list-item">
    <div><b>${num(i+1)}. ${esc(nameOf(p))}</b><small>${p.sku} · ${num(r.units)} ${t("unitsSold")}</small></div>
    <b>${money(r.revenue)}</b></div>`}).join("")}</div></div>
  <div class="card"><div class="card-head"><h3>${t("lowStock")}</h3>
   <button class="btn ghost small" onclick="go('inventory')">${t("viewAll")}</button></div>
   <div class="list">${low.slice(0,5).map(r=>`<div class="list-item">
    <div><b>${esc(nameOf(r.p))}</b><small>${branchName(r.branch)} · ${t("suggested")}: ${num(r.suggested)}</small></div>
    <span class="pill red">${num(r.stock)} / ${num(r.p.reorder)}</span></div>`).join("")||`<div class="empty">${t("healthy")}</div>`}</div></div>
 </section>
 <section class="card"><div class="card-head"><h3>${t("recentInvoices")}</h3>
  <button class="btn ghost small" onclick="go('invoices')">${t("viewAll")}</button></div>
  ${invoiceTable(state.invoices.slice(-8).reverse())}</section>`;
}
function invoiceTable(list){
 if(!list.length)return `<div class="empty">${t("noData")}</div>`;
 return `<div class="table-wrap"><table><thead><tr><th>${t("invoiceNo")}</th><th>${t("customer")}</th>
 <th>${t("branch")}</th><th>${t("date")}</th><th>${t("payment")}</th><th>${t("total")}</th><th>${t("status")}</th><th></th></tr></thead>
 <tbody>${list.map(i=>`<tr><td><b>${i.number}</b></td><td>${esc(customerName(i.customer))}</td><td>${branchName(i.branch)}</td>
 <td>${new Date(i.created).toLocaleDateString(isAr()?"ar-SA":"en-GB")}</td><td>${t(i.payment)||i.payment}</td>
 <td><b>${money(i.total)}</b></td><td><span class="pill ${i.status==="paid"?"green":"amber"}">${t(i.status)}</span></td>
 <td><button class="btn ghost small" onclick="showReceipt(${i.id})">${t("view")}</button></td></tr>`).join("")}</tbody></table></div>`;
}
function filteredProducts(){
 const q=state.query.trim().toLowerCase();
 return state.products.filter(p=>(!state.category||p.category===state.category)&&
  (!q||p.en.toLowerCase().includes(q)||p.ar.includes(q)||p.sku.toLowerCase().includes(q)||p.barcode.includes(q)));
}
function cartTotals(){
 const subtotal=state.cart.reduce((s,item)=>s+product(item.product).price*item.qty,0);
 const discount=Math.round(subtotal*Number(state.discount||0))/100;
 const tax=Math.round((subtotal-discount)*VAT*100)/100;
 return {subtotal,discount,tax,total:Math.round((subtotal-discount+tax)*100)/100};
}
function viewPos(){
 const totals=cartTotals();
 return `<section class="pos"><div>
  <div class="card"><div class="toolbar">
   <input class="search" id="pos-search" placeholder="${t("search")}" value="${esc(state.query)}"
    oninput="state.query=this.value;renderPosGrid()" onkeydown="barcodeEnter(event)">
   <select onchange="state.branch=Number(this.value);state.cart=[];save();render()">
    ${BRANCHES.map(b=>`<option value="${b.id}" ${state.branch===b.id?"selected":""}>${nameOf(b)}</option>`).join("")}</select>
  </div><p class="sub" style="margin:12px 0 0">${t("barcodeHint")} · ${t("vatNote")}</p>
  <div class="chips"><button class="chip ${!state.category?"active":""}" onclick="state.category=0;save();render()">${t("all")}</button>
   ${CATEGORIES.map(c=>`<button class="chip ${state.category===c.id?"active":""}" onclick="state.category=${c.id};save();render()">${c.icon} ${nameOf(c)}</button>`).join("")}</div>
  <div id="pos-grid">${posGrid()}</div></div></div>
  <aside class="card cart"><h3>${t("cart")} · ${branchName(state.branch)}</h3>
   <div class="field"><label>${t("customer")}</label><select onchange="state.customer=Number(this.value);save()">
    ${state.customers.map(c=>`<option value="${c.id}" ${state.customer===c.id?"selected":""}>${esc(nameOf(c))}</option>`).join("")}</select></div>
   <div id="cart-body">${cartBody(totals)}</div>
  </aside></section>`;
}
function posGrid(){
 const list=filteredProducts();
 if(!list.length)return `<div class="empty">${t("notFound")}</div>`;
 return `<div class="products">${list.map(p=>{const c=category(p.category),stock=stockOf(p);
  return `<article class="product"><div class="icon" style="background:${c.color}">${c.icon}</div>
  <h4>${esc(nameOf(p))}</h4><small>${p.sku} · ${p.barcode}</small>
  <small>${nameOf(c)} · <span class="pill ${stock<=p.reorder?"red":"green"}">${num(stock)} ${t("inStock")}</span></small>
  <div class="price">${money(p.price)}</div>
  <button class="btn small" ${stock?"":"disabled"} onclick="addToCart(${p.id})">${stock?t("addToCart"):t("outOfStock")}</button></article>`}).join("")}</div>`;
}
function cartBody(totals){
 totals=totals||cartTotals();
 const items=state.cart.length?state.cart.map(item=>{const p=product(item.product);return `<div class="cart-item">
  <div><b>${esc(nameOf(p))}</b><br><small>${money(p.price)} · ${p.sku}</small>
  <div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><b>${num(item.qty)}</b>
  <button onclick="changeQty(${p.id},1)">+</button></div></div>
  <b>${money(p.price*item.qty)}</b></div>`}).join(""):`<div class="empty">${t("emptyCart")}</div>`;
 return `${items}
  <div class="field"><label>${t("discount")}</label>
   <input type="number" min="0" max="50" value="${state.discount}" onchange="state.discount=Math.min(50,Math.max(0,Number(this.value)||0));save();render()"></div>
  <label style="font-weight:800">${t("payment")}</label>
  <div class="pay-grid">${["cash","card","mada","applePay"].map(pay=>
   `<button class="${state.payment===pay?"active":""}" onclick="state.payment='${pay}';save();render()">${t(pay)}</button>`).join("")}</div>
  <div class="totals"><div><span>${t("subtotal")}</span><b>${money(totals.subtotal)}</b></div>
  <div><span>${t("discount")}</span><b>− ${money(totals.discount)}</b></div>
  <div><span>${t("vat")}</span><b>${money(totals.tax)}</b></div>
  <div class="grand"><span>${t("total")}</span><span>${money(totals.total)}</span></div></div>
  <button class="btn green full" style="margin-top:18px" ${state.cart.length?"":"disabled"} onclick="checkout()">${t("checkout")}</button>
  <button class="btn ghost full" style="margin-top:10px" onclick="state.cart=[];save();render()">${t("clearCart")}</button>`;
}
function renderPosGrid(){const el=document.getElementById("pos-grid");if(el)el.innerHTML=posGrid()}
function barcodeEnter(event){
 if(event.key!=="Enter")return;
 const q=event.target.value.trim().toLowerCase();
 const p=state.products.find(x=>x.sku.toLowerCase()===q||x.barcode===q)||filteredProducts()[0];
 if(p)addToCart(p.id);else toast(t("notFound"));
}
function addToCart(id){
 const p=product(id), item=state.cart.find(x=>x.product===id);
 const qty=item?item.qty+1:1;
 if(qty>stockOf(p)){toast(t("notEnough"));return}
 if(item)item.qty=qty;else state.cart.push({product:id,qty:1});
 save();toast(t("added"));render();
 const search=document.getElementById("pos-search");if(search){search.focus();search.select()}
}
function changeQty(id,delta){
 const item=state.cart.find(x=>x.product===id);if(!item)return;
 const next=item.qty+delta;
 if(next>stockOf(product(id))){toast(t("notEnough"));return}
 if(next<=0)state.cart=state.cart.filter(x=>x.product!==id);else item.qty=next;
 save();render();
}
function checkout(){
 if(!state.cart.length)return;
 for(const item of state.cart)if(item.qty>stockOf(product(item.product))){toast(t("notEnough"));return}
 const totals=cartTotals(), id=state.invoices.length?Math.max(...state.invoices.map(i=>i.id))+1:1;
 const invoice={id,number:"INV-2026-"+String(id).padStart(5,"0"),branch:state.branch,customer:state.customer,
  items:state.cart.map(item=>{const p=product(item.product);return {product:p.id,qty:item.qty,price:p.price,cost:p.cost}}),
  ...totals,payment:state.payment,status:"paid",created:new Date().toISOString()};
 state.cart.forEach(item=>{product(item.product).stock[state.branch]-=item.qty;
  state.movements.push({product:item.product,branch:state.branch,kind:"sale",qty:-item.qty,reference:invoice.number,created:invoice.created})});
 const customer=state.customers.find(c=>c.id===state.customer);
 if(customer){customer.points+=Math.floor(totals.total/10);customer.spent+=totals.total;customer.visits++}
 state.invoices.push(invoice);state.cart=[];state.discount=0;save();
 toast(t("saleDone")+" · "+invoice.number);render();showReceipt(id,true);
}
function showReceipt(id,fresh){
 const i=state.invoices.find(x=>x.id===id);if(!i)return;
 openModal(`<h2>${t("receipt")}</h2><div class="receipt">
  <div style="text-align:center"><div class="logo" style="margin:auto">◈</div>
  <h3>${t("app")}</h3><p>${branchName(i.branch)}<br>${t("developedBy")} <b>${isAr()?CREDIT_AR:CREDIT_EN}</b></p></div>
  <p><b>${t("invoiceNo")}:</b> ${i.number}<br><b>${t("date")}:</b> ${new Date(i.created).toLocaleString(isAr()?"ar-SA":"en-GB")}
  <br><b>${t("customer")}:</b> ${esc(customerName(i.customer))}<br><b>${t("payment")}:</b> ${t(i.payment)}</p>
  <table><thead><tr><th>${t("product")}</th><th>${t("qty")}</th><th>${t("price")}</th><th>${t("total")}</th></tr></thead>
  <tbody>${i.items.map(it=>{const p=product(it.product);return `<tr><td>${esc(nameOf(p))}<br><small>${p.sku}</small></td>
   <td>${num(it.qty)}</td><td>${money(it.price)}</td><td>${money(it.price*it.qty)}</td></tr>`}).join("")}</tbody></table>
  <div class="totals"><div><span>${t("subtotal")}</span><b>${money(i.subtotal)}</b></div>
  <div><span>${t("discount")}</span><b>− ${money(i.discount)}</b></div>
  <div><span>${t("vat")}</span><b>${money(i.tax)}</b></div>
  <div class="grand"><span>${t("total")}</span><span>${money(i.total)}</span></div></div>
  <p style="text-align:center">${t("loyalty")}: <b>${num(Math.floor(i.total/10))}</b><br>${t("thankYou")}<br>
  <small>${t("demoData")} · ${CREDIT_EN} · ${CREDIT_AR}</small></p></div>
  <div class="toolbar" style="margin-top:18px;justify-content:flex-end">
  <button class="btn ghost" onclick="closeModal()">${t("close")}</button>
  <button class="btn" onclick="window.print()">${t("print")}</button></div>`);
}

function viewInventory(){
 let list=filteredProducts();
 if(state.lowOnly)list=list.filter(p=>stockOf(p)<=p.reorder);
 return `<section class="card"><div class="card-head"><div><h3>${t("inventory")}</h3>
  <p class="sub" style="margin:4px 0 0">${t("inventorySub")} · ${branchName(state.branch)}</p></div>
  <div class="toolbar"><input class="search" placeholder="${t("search")}" value="${esc(state.query)}"
   oninput="state.query=this.value;save();render();restoreFocus(this)">
  <select onchange="state.branch=Number(this.value);save();render()">
   ${BRANCHES.map(b=>`<option value="${b.id}" ${state.branch===b.id?"selected":""}>${nameOf(b)}</option>`).join("")}</select>
  <button class="btn ghost ${state.lowOnly?"":""}" onclick="state.lowOnly=!state.lowOnly;save();render()">${t("showLowOnly")}</button>
  <button class="btn ghost" onclick="exportCsv()">${t("exportCsv")}</button>
  ${canManage()?`<button class="btn" onclick="productForm()">+ ${t("addProduct")}</button>`:""}</div></div>
  <div class="table-wrap"><table><thead><tr><th>${t("product")}</th><th>${t("category")}</th><th>${t("supplier")}</th>
  <th>${t("cost")}</th><th>${t("price")}</th><th>${t("margin")}</th><th>${t("stock")}</th><th>${t("reorder")}</th>
  <th>${t("status")}</th>${canManage()?`<th>${t("actions")}</th>`:""}</tr></thead><tbody>
  ${list.map(p=>{const stock=stockOf(p);return `<tr><td><b>${esc(nameOf(p))}</b><br><small>${p.sku} · ${p.barcode}</small></td>
   <td><span class="pill" style="background:${category(p.category).color}22;color:${category(p.category).color}">${nameOf(category(p.category))}</span></td>
   <td>${esc(nameOf(supplier(p.supplier)))}</td><td>${money(p.cost)}</td><td><b>${money(p.price)}</b></td>
   <td>${num(margin(p))}%</td><td><b>${num(stock)}</b><br><small>${t("allBranches")}: ${num(totalStock(p))}</small></td>
   <td>${num(p.reorder)}</td><td><span class="pill ${stock<=p.reorder?"red":"green"}">${stock<=p.reorder?t("low"):t("healthy")}</span></td>
   ${canManage()?`<td><div class="qty"><button onclick="adjustStock(${p.id},-1)">−</button>
    <button onclick="adjustStock(${p.id},1)">+</button></div></td>`:""}</tr>`}).join("")}
  </tbody></table></div>${list.length?"":`<div class="empty">${t("notFound")}</div>`}</section>`;
}
function restoreFocus(el){const inputs=document.querySelectorAll(".search");const target=inputs[inputs.length-1];
 if(target){target.focus();target.setSelectionRange(target.value.length,target.value.length)}}
function adjustStock(id,delta){
 const p=product(id);const next=stockOf(p)+delta;
 if(next<0){toast(t("notEnough"));return}
 p.stock[state.branch]=next;
 state.movements.push({product:id,branch:state.branch,kind:"adjustment",qty:delta,reference:"ADJ",created:new Date().toISOString()});
 save();render();
}
function productForm(){
 openModal(`<h2>${t("addProduct")}</h2><form onsubmit="saveProduct(event)"><div class="form-grid">
  <div class="field"><label>${t("sku")}</label><input name="sku" required placeholder="NEW-9001"></div>
  <div class="field"><label>${t("stock")}</label><input name="stock" type="number" min="0" value="20" required></div>
  <div class="field"><label>${t("nameEn")}</label><input name="en" required></div>
  <div class="field"><label>${t("nameAr")}</label><input name="ar" required></div>
  <div class="field"><label>${t("category")}</label><select name="category">
   ${CATEGORIES.map(c=>`<option value="${c.id}">${nameOf(c)}</option>`).join("")}</select></div>
  <div class="field"><label>${t("supplier")}</label><select name="supplier">
   ${SUPPLIERS.map(s=>`<option value="${s.id}">${nameOf(s)}</option>`).join("")}</select></div>
  <div class="field"><label>${t("cost")} (${t("sar")})</label><input name="cost" type="number" min="0" step="0.01" required></div>
  <div class="field"><label>${t("price")} (${t("sar")})</label><input name="price" type="number" min="0" step="0.01" required></div>
  <div class="field"><label>${t("reorder")}</label><input name="reorder" type="number" min="0" value="10" required></div>
 </div><div class="toolbar" style="justify-content:flex-end;margin-top:16px">
  <button type="button" class="btn ghost" onclick="closeModal()">${t("cancel")}</button>
  <button class="btn">${t("save")}</button></div></form>`);
}
function saveProduct(event){
 event.preventDefault();const f=new FormData(event.target);
 if(state.products.some(p=>p.sku===f.get("sku"))){toast(t("sku")+" "+f.get("sku"));return}
 const id=Math.max(...state.products.map(p=>p.id))+1;
 state.products.push({id,sku:f.get("sku"),barcode:"628"+String(id).padStart(10,"0"),en:f.get("en"),ar:f.get("ar"),
  category:Number(f.get("category")),supplier:Number(f.get("supplier")),cost:Number(f.get("cost")),
  price:Number(f.get("price")),reorder:Number(f.get("reorder")),
  stock:{1:state.branch===1?Number(f.get("stock")):0,2:state.branch===2?Number(f.get("stock")):0,
         3:state.branch===3?Number(f.get("stock")):0}});
 save();closeModal();toast(t("saved"));render();
}
function exportCsv(){
 const rows=[["SKU","Barcode","Product EN","Product AR","Category","Cost SAR","Price SAR","Riyadh","Jeddah","Dammam"]];
 state.products.forEach(p=>rows.push([p.sku,p.barcode,p.en,p.ar,category(p.category).en,p.cost,p.price,p.stock[1],p.stock[2],p.stock[3]]));
 download(rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n"),"inventory.csv","text/csv");
}
function download(content,filename,type){
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type}));
 a.download=filename;a.click();URL.revokeObjectURL(a.href);
}

function viewMovements(){
 const rows=state.movements.slice(-80).reverse();
 return `<section class="card"><h3>${t("movements")}</h3><p class="sub">${t("movementSub")}</p>
  ${rows.length?`<div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("product")}</th>
  <th>${t("branch")}</th><th>${t("kind")}</th><th>${t("qty")}</th><th>${t("reference")}</th></tr></thead><tbody>
  ${rows.map(m=>`<tr><td>${new Date(m.created).toLocaleString(isAr()?"ar-SA":"en-GB")}</td>
   <td><b>${esc(nameOf(product(m.product)))}</b><br><small>${product(m.product).sku}</small></td>
   <td>${branchName(m.branch)}</td><td><span class="pill ${m.qty>=0?"green":"amber"}">${t(m.kind)}</span></td>
   <td><b>${m.qty>0?"+":""}${num(m.qty)}</b></td><td>${esc(m.reference)}</td></tr>`).join("")}
  </tbody></table></div>`:`<div class="empty">${t("noData")}</div>`}</section>`;
}
function viewPurchase(){
 return `<section class="card"><div class="card-head"><div><h3>${t("purchase")}</h3>
  <p class="sub" style="margin:4px 0 0">${t("purchaseSub")}</p></div>
  ${canManage()?`<button class="btn" onclick="poForm()">+ ${t("newPo")}</button>`:""}</div>
  <div class="table-wrap"><table><thead><tr><th>${t("orderNo")}</th><th>${t("supplier")}</th><th>${t("branch")}</th>
  <th>${t("product")}</th><th>${t("expected")}</th><th>${t("total")}</th><th>${t("status")}</th><th></th></tr></thead><tbody>
  ${state.purchaseOrders.slice().reverse().map(po=>`<tr><td><b>${po.number}</b></td>
   <td>${esc(nameOf(supplier(po.supplier)))}</td><td>${branchName(po.branch)}</td>
   <td>${po.items.map(it=>esc(nameOf(product(it.product)))+" × "+num(it.qty)).join("<br>")}</td>
   <td>${new Date(po.expected).toLocaleDateString(isAr()?"ar-SA":"en-GB")}</td><td><b>${money(po.total)}</b></td>
   <td><span class="pill ${po.status==="received"?"green":po.status==="pending"?"amber":"pink"}">${t(po.status)}</span></td>
   <td>${canManage()&&po.status!=="received"?`<button class="btn green small" onclick="receivePo(${po.id})">${t("receive")}</button>`:""}</td></tr>`).join("")}
  </tbody></table></div></section>`;
}
function poForm(){
 openModal(`<h2>${t("newPo")}</h2><form onsubmit="savePo(event)">
  <div class="field"><label>${t("supplier")}</label><select name="supplier">
   ${SUPPLIERS.map(s=>`<option value="${s.id}">${nameOf(s)}</option>`).join("")}</select></div>
  <div class="field"><label>${t("branch")}</label><select name="branch">
   ${BRANCHES.map(b=>`<option value="${b.id}">${nameOf(b)}</option>`).join("")}</select></div>
  <div class="field"><label>${t("selectProduct")}</label><select name="product">
   ${state.products.map(p=>`<option value="${p.id}">${esc(nameOf(p))} (${p.sku})</option>`).join("")}</select></div>
  <div class="field"><label>${t("qty")}</label><input name="qty" type="number" min="1" value="48" required></div>
  <div class="toolbar" style="justify-content:flex-end"><button type="button" class="btn ghost" onclick="closeModal()">${t("cancel")}</button>
  <button class="btn">${t("createPo")}</button></div></form>`);
}
function savePo(event){
 event.preventDefault();const f=new FormData(event.target);
 const id=Math.max(0,...state.purchaseOrders.map(p=>p.id))+1;
 const pid=Number(f.get("product")),qty=Number(f.get("qty"));
 const expected=new Date();expected.setDate(expected.getDate()+4);
 state.purchaseOrders.push({id,number:"PO-2026-"+String(id).padStart(4,"0"),supplier:Number(f.get("supplier")),
  branch:Number(f.get("branch")),status:"pending",items:[{product:pid,qty}],
  total:product(pid).cost*qty,created:new Date().toISOString(),expected:expected.toISOString()});
 save();closeModal();toast(t("poCreated"));render();
}
function receivePo(id){
 const po=state.purchaseOrders.find(p=>p.id===id);if(!po||po.status==="received")return;
 po.items.forEach(it=>{product(it.product).stock[po.branch]+=it.qty;
  state.movements.push({product:it.product,branch:po.branch,kind:"purchaseKind",qty:it.qty,reference:po.number,created:new Date().toISOString()})});
 po.status="received";save();toast(t("poReceived"));render();
}
function viewInvoices(){
 return `<section class="card"><div class="card-head"><div><h3>${t("invoices")}</h3>
  <p class="sub" style="margin:4px 0 0">${t("invoicesSub")}</p></div>
  <span class="pill">${num(state.returns.length)} ${t("returnItem")}</span></div>
  ${invoiceTable(state.invoices.slice(-40).reverse())}
  <p class="sub">${t("returnHint")}</p>
  <div class="toolbar"><select id="return-invoice">${state.invoices.slice(-20).reverse()
   .map(i=>`<option value="${i.id}">${i.number} · ${money(i.total)}</option>`).join("")}</select>
  <button class="btn amber" onclick="returnForm()">${t("processReturn")}</button></div></section>`;
}
function returnForm(){
 const invoice=state.invoices.find(i=>i.id===Number(document.getElementById("return-invoice").value));
 if(!invoice)return;
 openModal(`<h2>${t("returnItem")} · ${invoice.number}</h2><form onsubmit="saveReturn(event,${invoice.id})">
  <div class="field"><label>${t("product")}</label><select name="product">
   ${invoice.items.map(it=>`<option value="${it.product}">${esc(nameOf(product(it.product)))} × ${num(it.qty)}</option>`).join("")}</select></div>
  <div class="field"><label>${t("qty")}</label><input name="qty" type="number" min="1" value="1" required></div>
  <div class="field"><label>${t("reason")}</label><input name="reason" value="${isAr()?"طلب العميل":"Customer request"}"></div>
  <div class="toolbar" style="justify-content:flex-end"><button type="button" class="btn ghost" onclick="closeModal()">${t("cancel")}</button>
  <button class="btn amber">${t("processReturn")}</button></div></form>`);
}
function saveReturn(event,invoiceId){
 event.preventDefault();const f=new FormData(event.target);
 const invoice=state.invoices.find(i=>i.id===invoiceId);
 const pid=Number(f.get("product")),qty=Number(f.get("qty"));
 const line=invoice.items.find(it=>it.product===pid);
 const already=state.returns.filter(r=>r.invoice===invoiceId&&r.product===pid).reduce((s,r)=>s+r.qty,0);
 if(!line||qty>line.qty-already){toast(t("notEnough"));return}
 product(pid).stock[invoice.branch]+=qty;invoice.status="partiallyReturned";
 state.movements.push({product:pid,branch:invoice.branch,kind:"returnKind",qty,reference:invoice.number,created:new Date().toISOString()});
 state.returns.push({id:state.returns.length+1,invoice:invoiceId,product:pid,qty,
  total:Math.round(line.price*qty*(1+VAT)*100)/100,reason:f.get("reason"),created:new Date().toISOString()});
 save();closeModal();toast(t("returnDone"));render();
}
function viewCustomers(){
 return `<section class="card"><div class="card-head"><div><h3>${t("customers")}</h3>
  <p class="sub" style="margin:4px 0 0">${t("customersSub")}</p></div>
  <button class="btn" onclick="customerForm()">+ ${t("addCustomer")}</button></div>
  <div class="grid3">${state.customers.map(c=>`<div class="list-item"><div>
   <b>${esc(nameOf(c))}</b><small>${esc(c.phone||c.email)}<br>${t("visits")}: ${num(c.visits)} · ${t("points")}: ${num(c.points)}</small></div>
   <b>${money(c.spent)}</b></div>`).join("")}</div></section>`;
}
function customerForm(){
 openModal(`<h2>${t("addCustomer")}</h2><form onsubmit="saveCustomer(event)"><div class="form-grid">
  <div class="field"><label>${t("nameEn")}</label><input name="en" required></div>
  <div class="field"><label>${t("nameAr")}</label><input name="ar" required></div>
  <div class="field"><label>${t("phone")}</label><input name="phone" placeholder="+966 5x xxx xxxx"></div>
  <div class="field"><label>${t("email")}</label><input name="email" type="email"></div></div>
  <div class="toolbar" style="justify-content:flex-end"><button type="button" class="btn ghost" onclick="closeModal()">${t("cancel")}</button>
  <button class="btn">${t("save")}</button></div></form>`);
}
function saveCustomer(event){
 event.preventDefault();const f=new FormData(event.target);
 state.customers.push({id:Math.max(...state.customers.map(c=>c.id))+1,en:f.get("en"),ar:f.get("ar"),
  phone:f.get("phone"),email:f.get("email"),points:0,spent:0,visits:0});
 save();closeModal();toast(t("saved"));render();
}
function viewSuppliers(){
 if(!canManage())return lockedView();
 return `<section class="card"><h3>${t("suppliers")}</h3><p class="sub">${t("suppliersSub")}</p>
  <div class="grid3">${SUPPLIERS.map(s=>`<div class="list-item"><div><b>${esc(nameOf(s))}</b>
   <small>${t("contact")}: ${esc(s.contact)}<br>${esc(s.phone)} · ${esc(s.city)}<br>
   ${t("leadDays")}: ${num(s.lead)} · ${t("rating")}: ${num(s.rating)} ★</small></div>
   <span class="pill green">${num(state.products.filter(p=>p.supplier===s.id).length)} ${t("products")}</span></div>`).join("")}</div></section>`;
}
function viewBranches(){
 const a=analytics();
 return `<section class="grid3">${a.byBranch.map(r=>`<div class="card"><h3>${nameOf(r.branch)}</h3>
  <p class="sub">${isAr()?r.branch.cityAr:r.branch.cityEn}</p>
  <div class="totals"><div><span>${t("revenue")}</span><b>${money(r.revenue)}</b></div>
  <div><span>${t("orders")}</span><b>${num(r.orders)}</b></div>
  <div><span>${t("stock")}</span><b>${num(r.units)} ${t("units")}</b></div>
  <div><span>${t("lowStock")}</span><b>${num(lowStockList().filter(x=>x.branch===r.branch.id).length)}</b></div></div>
  <button class="btn ghost full" style="margin-top:16px" onclick="state.branch=${r.branch.id};go('inventory')">${t("inventory")}</button></div>`).join("")}</section>
  <section class="card"><h3>${t("branchSales")}</h3><p class="sub">${t("branchesSub")}</p>
  ${bars(a.byBranch,r=>nameOf(r.branch),r=>r.revenue)}</section>`;
}
function lockedView(){
 return `<section class="card locked"><div class="big">◈</div><h3>${t("locked")}</h3><p class="sub">${t("lockedSub")}</p></section>`;
}
function viewReports(){
 if(!canManage())return lockedView();
 const a=analytics();
 const best=a.points.reduce((m,p)=>p.total>m.total?p:m,a.points[0]);
 return `<section class="grid2"><div class="card"><h3>${t("trend")}</h3><p class="sub">${t("trendSub")}</p>
   ${trendChart(a.points)}<div class="legend"><span>${t("bestDay")}: <b>${esc(best.label)} · ${money(best.total)}</b></span></div></div>
  <div class="card"><h3>${t("categorySales")}</h3><p class="sub">${t("demoData")}</p>
   ${bars(a.byCategory,r=>nameOf(r.cat),r=>r.revenue,r=>r.cat.color)}</div></section>
 <section class="card"><h3>${t("topProducts")}</h3><p class="sub">${t("reportsSub")}</p>
  <div class="table-wrap"><table><thead><tr><th>#</th><th>${t("product")}</th><th>${t("unitsSold")}</th>
  <th>${t("revenue")}</th><th>${t("profit30")}</th></tr></thead><tbody>
  ${a.top.slice(0,10).map((r,i)=>`<tr><td>${num(i+1)}</td><td><b>${esc(nameOf(product(r.id)))}</b><br><small>${product(r.id).sku}</small></td>
   <td>${num(r.units)}</td><td><b>${money(r.revenue)}</b></td><td>${money(r.profit)}</td></tr>`).join("")}</tbody></table></div></section>
 <section class="grid2"><div class="card"><h3>${t("abc")}</h3><p class="sub">${t("abcSub")}</p>
   <div class="list">${a.abc.slice(0,12).map(r=>`<div class="list-item"><div><b>${esc(nameOf(product(r.id)))}</b>
    <small>${num(r.share.toFixed(1))}% · ${money(r.revenue)}</small></div>
    <span class="pill ${r.cls==="A"?"green":r.cls==="B"?"amber":"pink"}">${r.cls}</span></div>`).join("")}</div></div>
  <div class="card"><h3>${t("margins")}</h3><p class="sub">${t("vatNote")}</p>
   <div class="list">${state.products.slice().sort((x,y)=>margin(y)-margin(x)).slice(0,12).map(p=>
    `<div class="list-item"><div><b>${esc(nameOf(p))}</b><small>${money(p.cost)} → ${money(p.price)}</small></div>
     <span class="pill green">${num(margin(p))}%</span></div>`).join("")}</div></div></section>
 <section class="card"><h3>${t("branchSales")}</h3><p class="sub">${t("branchesSub")}</p>
  ${bars(a.byBranch,r=>nameOf(r.branch),r=>r.revenue)}</section>`;
}
function viewSettings(){
 return `<section class="grid2"><div class="card"><h3>${t("settings")}</h3><p class="sub">${t("settingsSub")}</p>
  <div class="list">
   <div class="list-item"><div><b>${t("demoData")}</b><small>${num(state.products.length)} ${t("products")} · ${num(state.invoices.length)} ${t("invoices")}</small></div></div>
   <div class="list-item"><div><b>${t("developedBy")}</b><small>${CREDIT_EN}<br>${CREDIT_AR}</small></div></div>
  </div><div class="toolbar" style="margin-top:18px">
   <button class="btn ghost" onclick="exportJson()">${t("exportJson")}</button>
   <button class="btn amber" onclick="resetDemo()">${t("resetDemo")}</button></div></div>
  <div class="card"><h3>${t("demoAccounts")}</h3><p class="sub">${t("oneClick")}</p>
   <div class="list">${DEMO_USERS.map(u=>`<div class="list-item"><div><b>${esc(nameOf(u))}</b>
    <small>${u.email} · ${u.password}</small></div><span class="role-pill ${u.role}">${t(u.role)}</span></div>`).join("")}</div></div></section>`;
}
function exportJson(){download(JSON.stringify(state,null,2),"inventory-sales-demo.json","application/json")}
function resetDemo(){
 const lang=state.lang,user=state.user;state=seedState();state.lang=lang;state.user=user;save();
 toast(t("resetDone"));render();
}
function openModal(html){
 document.getElementById("modal-root").innerHTML=
  `<div class="modal-back" onclick="if(event.target===this)closeModal()"><div class="modal">${html}</div></div>`;
}
function closeModal(){document.getElementById("modal-root").innerHTML=""}

const NAV=[["dashboard","▦"],["pos","◈"],["inventory","▣"],["movements","⇄"],["purchase","⇥"],["invoices","▤"],
 ["customers","◎"],["suppliers","⬡"],["branches","⌂"],["reports","↗"],["settings","⚙"]];
function go(view){state.view=view;state.query="";save();render();window.scrollTo({top:0,behavior:"smooth"})}
function toggleLang(){state.lang=isAr()?"en":"ar";save();render()}
function loginAs(email){
 const user=DEMO_USERS.find(u=>u.email===email);if(!user)return;
 state.user={email:user.email,role:user.role,en:user.en,ar:user.ar};state.view="dashboard";save();render();
}
function submitLogin(event){
 event.preventDefault();const f=new FormData(event.target);
 const user=DEMO_USERS.find(u=>u.email===String(f.get("email")).trim().toLowerCase()&&u.password===f.get("password"));
 if(!user){toast(t("invalidLogin"));return}
 loginAs(user.email);
}
function logout(){state.user=null;state.cart=[];save();render()}
function renderLogin(){
 const a=analytics();
 return `<main class="login"><section class="hero">
  <div class="top-actions"><button class="lang-btn" onclick="toggleLang()">${t("language")}</button></div>
  <span class="badge">◈ ${t("demoData")}</span>
  <h1>${t("app")}<br><span>${t("heroTitle")}</span></h1>
  <p>${t("heroText")}</p>
  <div class="hero-stats">
   <div><b>${num(state.products.length)}</b><small>${t("products")}</small></div>
   <div><b>${num(BRANCHES.length)}</b><small>${t("branches")}</small></div>
   <div><b>${num(state.invoices.length)}</b><small>${t("invoices")}</small></div>
   <div><b>15%</b><small>${t("vat")}</small></div>
  </div>
  <div class="legend" style="color:#cbd5ff"><span>✓ ${t("feat1")}</span><span>✓ ${t("feat2")}</span>
   <span>✓ ${t("feat3")}</span><span>✓ ${t("feat4")}</span></div>
  <p class="credit">${t("developedBy")} <b>${CREDIT_EN}</b><br><b>${CREDIT_AR}</b></p>
 </section>
 <section class="login-card"><div class="top-actions"><button class="lang-btn" onclick="toggleLang()">${t("language")}</button></div>
  <div class="logo">◈</div><h2>${t("welcome")}</h2><p>${t("loginText")}</p>
  <form onsubmit="submitLogin(event)">
   <div class="field"><label>${t("email")}</label><input name="email" type="email" required placeholder="admin@demo.sa"></div>
   <div class="field"><label>${t("password")}</label><input name="password" type="password" required placeholder="Admin123"></div>
   <button class="btn full">${t("login")}</button></form>
  <p style="font-weight:800;margin:22px 0 0">${t("oneClick")}</p>
  <div class="demo-accounts">${DEMO_USERS.map(u=>`<button onclick="loginAs('${u.email}')">
   <span><b>${esc(nameOf(u))}</b><small>${u.email} · ${u.password}</small></span>
   <span class="role-pill ${u.role}">${t(u.role)}</span></button>`).join("")}</div>
  <p style="text-align:center;margin-top:20px"><small>${t("developedBy")} ${CREDIT_EN}<br>${CREDIT_AR}</small></p>
 </section></main>`;
}
function render(){
 document.documentElement.lang=state.lang;
 document.documentElement.dir=isAr()?"rtl":"ltr";
 document.title=t("app")+" | "+CREDIT_EN;
 const app=document.getElementById("app");
 if(!state.user){app.innerHTML=renderLogin();return}
 const views={dashboard:viewDashboard,pos:viewPos,inventory:viewInventory,movements:viewMovements,purchase:viewPurchase,
  invoices:viewInvoices,customers:viewCustomers,suppliers:viewSuppliers,branches:viewBranches,
  reports:viewReports,settings:viewSettings};
 const subtitles={dashboard:t("tagline"),pos:t("barcodeHint"),inventory:t("inventorySub"),movements:t("movementSub"),
  purchase:t("purchaseSub"),invoices:t("invoicesSub"),customers:t("customersSub"),
  suppliers:t("suppliersSub"),branches:t("branchesSub"),reports:t("reportsSub"),settings:t("settingsSub")};
 app.innerHTML=`<div class="shell"><aside class="sidebar">
  <div class="brand"><div class="logo">◈</div><div><b>${t("app")}</b>
   <small>${t("developedBy")} ${isAr()?CREDIT_AR:CREDIT_EN}</small></div></div>
  <nav class="nav">${NAV.map(([view,icon])=>`<button class="${state.view===view?"active":""}"
   onclick="go('${view}')"><span class="ico">${icon}</span>${t(view)}</button>`).join("")}</nav>
  <div class="side-user"><b>${esc(nameOf(state.user))}</b><small>${esc(state.user.email)}</small>
   <span class="role-pill ${state.user.role}">${t(state.user.role)}</span>
   <button class="btn ghost full small" style="margin-top:14px" onclick="logout()">${t("logout")}</button></div>
 </aside>
 <main class="main"><header class="topbar"><div><h1>${t(state.view)}</h1><p>${subtitles[state.view]} · ${t("demoData")}</p></div>
  <div class="toolbar">
   <select onchange="state.branch=Number(this.value);save();render()" aria-label="${t("branch")}">
    ${BRANCHES.map(b=>`<option value="${b.id}" ${state.branch===b.id?"selected":""}>${nameOf(b)}</option>`).join("")}</select>
   <button class="btn ghost" onclick="toggleLang()">${t("language")}</button>
   <button class="btn" onclick="go('pos')">+ ${t("pos")}</button>
   <button class="btn ghost" onclick="logout()">${t("logout")}</button>
  </div></header>
  ${(views[state.view]||viewDashboard)()}
  <footer class="footer">${t("app")} · ${t("demoData")}<br>
   ${t("developedBy")} <b>${CREDIT_EN}</b> · <b>${CREDIT_AR}</b></footer>
 </main></div>`;
}
render();
