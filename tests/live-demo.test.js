"use strict";
/* Live demo checks. By Abdalmahmoud Adil Alnoor Suliman, عبدالمحمود عادل النور سليمان */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const js = fs.readFileSync(path.join(root, "live-demo/app.js"), "utf8");
const html = fs.readFileSync(path.join(root, "live-demo/index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "live-demo/style.css"), "utf8");
let passed = 0;
function check(name, condition) {
  if (!condition) { console.error("FAIL", name); process.exit(1); }
  passed++; console.log("ok", name);
}
check("credit english", js.includes("Abdalmahmoud Adil Alnoor Suliman") && html.includes("Abdalmahmoud"));
check("credit arabic", js.includes("عبدالمحمود عادل النور سليمان") && html.includes("عبدالمحمود"));
check("no cdn", !/https?:\/\//.test(html) && !html.includes("cdn"));
check("local storage", js.includes("localStorage"));
check("arabic rtl toggle", js.includes('dir=isAr()?"rtl":"ltr"') || js.includes('document.documentElement.dir'));
check("demo accounts", ["admin@demo.sa","manager@demo.sa","cashier@demo.sa"].every(e => js.includes(e)));
check("pos checkout", js.includes("function checkout") && js.includes("showReceipt"));
check("vat 15", js.includes("VAT = 0.15"));
check("barcode search", js.includes("barcodeEnter"));
check("purchase receive", js.includes("receivePo"));
check("returns", js.includes("saveReturn"));
check("abc reports", js.includes("abc") && js.includes("viewReports"));
check("low stock", js.includes("lowStockList"));
check("responsive css", css.includes("@media(max-width:820px)") && css.includes("@media(max-width:560px)"));
check("no em dash in demo", !js.includes("—") && !html.includes("—") && !css.includes("—"));
check("28 products seeded", (js.match(/"(ELC|GRC|HOM|BTY|OFF|SPT)-\d{4}"/g) || []).length >= 28);
check("i18n both languages", js.includes("نظام إدارة المخزون والمبيعات") && js.includes("Inventory and Sales Management System"));
console.log(passed + " live demo checks passed");
