"""Pure analytics helpers. By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان)."""

def money(value):
    return round(float(value or 0) + 1e-9, 2)

def margin_pct(price, cost):
    if not price:
        return 0.0
    return round((price - cost) / price * 100, 2)

def abc_classify(rows):
    """Rows need revenue. A is top 70 percent, B next 20, C the rest."""
    ordered = sorted(rows, key=lambda r: r.get("revenue", 0), reverse=True)
    total = sum(r.get("revenue", 0) for r in ordered) or 1
    running = 0.0
    out = []
    for row in ordered:
        running += row.get("revenue", 0)
        share = running / total * 100
        cls = "A" if share <= 70 or running == row.get("revenue", 0) else ("B" if share <= 90 else "C")
        item = dict(row)
        item["abc"] = cls
        item["revenue_share"] = round(row.get("revenue", 0) / total * 100, 2)
        item["cumulative_share"] = round(share, 2)
        out.append(item)
    return out

def trend_summary(points):
    values = [p["total"] for p in points]
    if not values:
        return {"total": 0, "average": 0, "best": None, "growth_pct": 0}
    half = max(1, len(values) // 2)
    first, second = sum(values[:half]), sum(values[half:])
    growth = round((second - first) / first * 100, 2) if first else 0
    best = max(points, key=lambda p: p["total"])
    return {"total": money(sum(values)), "average": money(sum(values) / len(values)),
            "best": best, "growth_pct": growth}

def reorder_suggestion(qty, reorder_level, daily_sales=0):
    if qty > reorder_level:
        return 0
    return max(reorder_level * 2 - qty, int(daily_sales * 14) - qty, 10)
