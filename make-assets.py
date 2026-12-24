#!/usr/bin/env python3
"""Generate premium preview images.

By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).
Figures come from the honest demo seed in Saudi Riyal.
"""
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from inventory_sales.service import Store

ROOT = Path(__file__).resolve().parent
EN = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
EN_REG = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
AR = "/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf"
AR_REG = "/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf"
BG, PANEL, CARD, INK, MUTED = "#070b1d", "#101735", "#ffffff", "#101735", "#68708f"
BRAND, CYAN, GREEN, AMBER, PINK, RED = "#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#ef4444"

def font(path, size):
    return ImageFont.truetype(path, size)
def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)
def gradient(size, top=(7,11,29), bottom=(19,27,71)):
    img = Image.new("RGB", size, top)
    draw = ImageDraw.Draw(img, "RGBA")
    for y in range(size[1]):
        ratio = y / size[1]
        color = tuple(int(top[i] + (bottom[i]-top[i]) * ratio) for i in range(3))
        draw.line([(0,y),(size[0],y)], fill=color)
    draw.ellipse([-220,-260,620,420], fill=(99,102,241,90))
    draw.ellipse([1150,520,1850,1250], fill=(6,182,212,70))
    draw.ellipse([1250,-260,1750,240], fill=(236,72,153,45))
    return img
def credit(draw, y, dark=True):
    color = "#cbd5ff" if dark else MUTED
    draw.text((80,y), "Designed and developed by Abdalmahmoud Adil Alnoor Suliman", font=font(EN,25), fill=color)
    draw.text((1520,y-4), "عبدالمحمود عادل النور سليمان", font=font(AR,27), fill=color, anchor="ra", direction="rtl", language="ar")

def preview(store):
    dash = store.dashboard(); trend = store.sales_trend(30)["points"]
    top = store.top_products(5); low = store.low_stock()[:4]
    img = gradient((1600,1000)); d = ImageDraw.Draw(img, "RGBA")
    d.text((80,58), "Inventory and Sales System", font=font(EN,50), fill="white")
    d.text((80,128), "POS  ·  Multi branch inventory  ·  Purchase orders  ·  ABC reports", font=font(EN_REG,27), fill="#aeb9e8")
    d.text((1520,66), "نظام إدارة المخزون والمبيعات", font=font(AR,34), fill="white", anchor="ra", direction="rtl", language="ar")
    rounded(d,(80,182,1520,232),25,(255,255,255,28))
    d.text((110,193), "Honest demo data in Saudi Riyal  ·  VAT 15%  ·  Riyadh, Jeddah, Dammam", font=font(EN,23), fill="#e0e7ff")
    kpis = [("Sales 30 days", f"{dash['sales_30d']:,.0f} SAR", BRAND),
            ("Profit 30 days", f"{dash['profit_30d']:,.0f} SAR", GREEN),
            ("Inventory value", f"{dash['inventory_value']:,.0f} SAR", CYAN),
            ("Low stock alerts", str(dash["low_stock_count"]), RED)]
    for i,(label,value,color) in enumerate(kpis):
        x = 80 + i*365
        rounded(d,(x,262,x+335,412),26,CARD)
        d.rounded_rectangle((x,262,x+14,412),radius=7,fill=color)
        d.text((x+36,292),label,font=font(EN,23),fill=MUTED)
        d.text((x+36,332),value,font=font(EN,38),fill=INK)
    rounded(d,(80,442,1010,872),28,CARD)
    d.text((116,472),"Sales trend, last 30 days",font=font(EN,29),fill=INK)
    values=[p["total"] for p in trend]; peak=max(values) or 1
    points=[]
    for i,v in enumerate(values):
        x=130+i*(830/(len(values)-1)); y=800-(v/peak)*240; points.append((x,y))
    d.polygon([(130,800)]+points+[(960,800)],fill=(99,102,241,55))
    d.line(points,fill=BRAND,width=6,joint="curve")
    for x,y in points[::5]:
        d.ellipse([x-7,y-7,x+7,y+7],fill=CYAN,outline="white",width=3)
    d.text((116,822),f"Average basket {dash['average_basket']:,.0f} SAR  ·  {dash['products']} products  ·  {dash['units_in_stock']:,} units",
           font=font(EN_REG,22),fill=MUTED)
    rounded(d,(1040,442,1520,872),28,CARD)
    d.text((1076,472),"Top products",font=font(EN,29),fill=INK)
    y=528
    for i,row in enumerate(top,1):
        d.ellipse([1076,y,1122,y+46],fill=[BRAND,GREEN,AMBER,PINK,CYAN][i-1])
        d.text((1099,y+8),str(i),font=font(EN,23),fill="white",anchor="ma")
        name=row["name_en"][:27]
        d.text((1140,y),name,font=font(EN,21),fill=INK)
        d.text((1140,y+28),f"{row['units']} units  ·  {row['revenue']:,.0f} SAR",font=font(EN_REG,19),fill=MUTED)
        y+=66
    credit(d,912)
    img.save(ROOT/"assets/premium-preview.png")

def features(store):
    img = gradient((1600,1000)); d = ImageDraw.Draw(img,"RGBA")
    d.text((80,58),"One platform for the whole store",font=font(EN,54),fill="white")
    d.text((80,130),"Fast checkout at the till, clear control in the back office",font=font(EN_REG,28),fill="#aeb9e8")
    d.text((1520,58),"منصة واحدة للمتجر كاملاً",font=font(AR,38),fill="white",anchor="ra",direction="rtl",language="ar")
    cards=[("1","Point of sale","Barcode search, cart, discounts, VAT 15%, mada, card, cash and Apple Pay, printable invoice",BRAND),
           ("2","Multi branch stock","Riyadh, Jeddah and Dammam stock, transfers, adjustments and a full movement log",CYAN),
           ("3","Purchase orders","Suppliers, expected arrivals, one click receiving that raises stock automatically",GREEN),
           ("4","Reports that decide","Sales trend, top products, ABC classes, profit margins and branch comparison",AMBER),
           ("5","Customers and loyalty","Customer history, visits, spend and loyalty points earned on every invoice",PINK),
           ("6","Low stock alerts","Reorder levels per product with suggested order quantities before shelves empty",RED)]
    for i,(icon,title,body,color) in enumerate(cards):
        x=80+(i%3)*490; y=220+(i//3)*300
        rounded(d,(x,y,x+450,y+262),28,CARD)
        d.rounded_rectangle((x+30,y+28,x+104,y+102),radius=22,fill=color)
        d.text((x+67,y+42),icon,font=font(EN,38),fill="white",anchor="ma")
        d.text((x+30,y+122),title,font=font(EN,29),fill=INK)
        words,lines,line=body.split(),[],""
        for word in words:
            if len(line+" "+word)>38: lines.append(line); line=word
            else: line=(line+" "+word).strip()
        lines.append(line)
        for j,text in enumerate(lines[:3]):
            d.text((x+30,y+168+j*30),text,font=font(EN_REG,21),fill=MUTED)
    rounded(d,(80,842,1520,892),25,(255,255,255,28))
    d.text((800,854),"Arabic RTL and English  ·  Cashier, manager and admin roles  ·  Python, SQLite and REST API",
           font=font(EN,23),fill="#e0e7ff",anchor="ma")
    credit(d,918)
    img.save(ROOT/"assets/premium-features.png")

if __name__ == "__main__":
    (ROOT/"assets").mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        store = Store(str(Path(tmp)/"assets.db"))
        preview(store); features(store)
    print("Wrote assets/premium-preview.png and assets/premium-features.png")
    print("By Abdalmahmoud Adil Alnoor Suliman")
