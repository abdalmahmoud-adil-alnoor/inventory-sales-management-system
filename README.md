# Inventory and Sales Management System

## نظام إدارة المخزون والمبيعات

A premium point of sale and inventory platform for Saudi retail, built with a Python standard library backend, SQLite, a REST API, and a self contained browser live demo. The interface is fully bilingual with Arabic RTL and an English toggle.

Designed and developed by **Abdalmahmoud Adil Alnoor Suliman**.

تصميم وتطوير **عبدالمحمود عادل النور سليمان**.

Project page: [English project page](https://abdalmahmoud-adil.pages.dev/en/projects/inventory-sales-management-system/) · [Arabic project page](https://abdalmahmoud-adil.pages.dev/ar/projects/inventory-sales-management-system/) · [Portfolio](https://abdalmahmoud-adil.pages.dev/en/)

## Honest demo data

Every seeded product, customer, supplier, invoice and stock figure is demo data created for this project. Amounts are in Saudi Riyal. Prices exclude VAT, and Saudi VAT at 15 percent is added at checkout after any discount.

Backend seed snapshot, generated deterministically on first run:

| Metric | Value |
| --- | ---: |
| Products | 28 |
| Categories | 6 |
| Branches | 3, Riyadh, Jeddah and Dammam |
| Suppliers | 5 |
| Customers | 6 |
| Demo invoices, 60 days | 484 |
| Purchase orders | 5 |
| Units in stock | 5,508 |
| Inventory value at cost | 350,005 SAR |
| Sales, last 30 days | 300,722.01 SAR |
| Gross profit, last 30 days | 120,135 SAR |
| Average basket | 1,304.12 SAR |
| Low stock alerts | 8 |
| ABC classes | A 9, B 8, C 11 |
| Top product | Smart Watch Series 8, 87 units, 78,213 SAR revenue |

Sales today and the exact invoice dates move with the calendar because the seed is generated relative to the run date. The totals above are the deterministic seed snapshot verified during development.

## Features, 30 in total

1. Secure login with hashed passwords and signed tokens.
2. Three roles: cashier, manager and admin, enforced in the API and the interface.
3. One click demo accounts for every role.
4. Full Arabic RTL interface with an English toggle.
5. Fast POS with barcode and SKU quick add by pressing Enter.
6. Product search by Arabic name, English name, SKU or barcode.
7. Category chips and a visual product grid with live branch stock.
8. Cart with quantity controls and stock validation before checkout.
9. Percentage discounts, capped at 50 percent.
10. Saudi VAT at 15 percent, calculated after discount.
11. Cash, card, mada and Apple Pay payment methods.
12. Printable bilingual invoice with developer credit.
13. Products with SKU, barcode, cost, price, reorder level and margin.
14. Six categories and five suppliers with lead times and ratings.
15. Multi branch stock across Riyadh, Jeddah and Dammam.
16. Low stock alerts with suggested order quantities.
17. Purchase orders with pending, approved, in transit and received states.
18. One click purchase receiving that raises branch stock automatically.
19. Stock movement log for opening stock, sales, purchases, returns, adjustments and transfers.
20. Manual stock adjustment and branch to branch transfer in the API.
21. Customers with visits, total spend and loyalty points.
22. Returns that restore stock and cannot exceed the sold quantity.
23. Invoice history with status, payment method and receipt view.
24. Dashboard KPIs for sales, profit, inventory value, alerts and average basket.
25. Sales trend chart for the last 30 days, drawn without external libraries.
26. Top products by revenue, units and profit.
27. ABC analysis by cumulative revenue share.
28. Profit margin ranking for every product.
29. Category sales and branch sales comparison.
30. CSV inventory export, JSON demo export, REST API, CLI and a responsive localStorage live demo with no CDN.

## Demo accounts

| Role | Email | Password | Access |
| --- | --- | --- | --- |
| Admin | admin@demo.sa | Admin123 | Everything |
| Manager | manager@demo.sa | Manager123 | Reports, suppliers, purchase orders, stock |
| Cashier | cashier@demo.sa | Cashier123 | POS, inventory view, invoices, customers |

These are public demo credentials for the seeded demo data only. Change them and set a strong secret before any real deployment.

## Quick start, live demo

Open `live-demo/index.html` in a browser. No server, build step or internet connection is needed. Pick a demo account with one click, then try this flow:

1. Open Point of sale and type `ELC-1001`, then press Enter.
2. Add a second product from the grid and set a 10 percent discount.
3. Choose mada and complete checkout. The invoice shows VAT and loyalty points.
4. Open Inventory and confirm the branch stock dropped.
5. Open Invoices and process a return. Stock goes back to the branch.
6. Sign in as manager and open Reports for trend, ABC and margins.
7. Switch language in the top bar to flip between Arabic RTL and English.

Demo state is stored in the browser localStorage. Use Settings to reset the demo data or export a JSON copy.

## Quick start, backend

Python 3.10 or newer. There are no third party dependencies.

```bash
cd inventory-sales-management-system
python3 app.py serve --port 8095
```

Then open `http://127.0.0.1:8095`. The same premium interface is served, and the REST API is available under `/api`.

Other commands:

```bash
python3 app.py seed
python3 app.py dashboard
python3 app.py low-stock
python3 app.py reports
```

## REST API

Login first, then send the returned token as a Bearer token.

```bash
curl -X POST http://127.0.0.1:8095/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"manager@demo.sa","password":"Manager123"}'
```

Main endpoints:

| Method | Endpoint | Role | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | Service status and developer credit |
| POST | `/api/login` | Public | Login and token |
| GET | `/api/dashboard` | Cashier | KPI summary |
| GET | `/api/products?q=ELC-1001&branch=1` | Cashier | Search products with branch stock |
| GET | `/api/products/code/6280000000001` | Cashier | Barcode lookup |
| POST | `/api/checkout` | Cashier | POS checkout with discount and VAT |
| GET | `/api/invoices` | Cashier | Invoice history |
| POST | `/api/returns` | Cashier | Process a return |
| GET | `/api/low-stock` | Cashier | Low stock alerts |
| GET | `/api/purchase-orders` | Cashier | Purchase orders with items |
| POST | `/api/purchase-orders` | Manager | Create a purchase order |
| POST | `/api/purchase-orders/6/receive` | Manager | Receive stock |
| POST | `/api/products` | Manager | Create a product |
| POST | `/api/stock/adjust` | Manager | Adjust stock |
| POST | `/api/stock/transfer` | Manager | Transfer between branches |
| GET | `/api/reports` | Manager | Full report bundle |
| GET | `/api/reports/trend?days=30` | Manager | Sales trend |
| GET | `/api/reports/top-products` | Manager | Top products |
| GET | `/api/reports/abc` | Manager | ABC analysis |
| GET | `/api/reports/margins` | Manager | Profit margins |
| GET | `/api/reports/categories` | Manager | Category sales |
| GET | `/api/reports/branches` | Manager | Branch comparison |
| GET | `/api/export/inventory.csv` | Manager | Inventory CSV download |
| GET | `/api/export/invoices.csv` | Manager | Invoices CSV download |

See `docs/API.md` for request examples and `docs/ARCHITECTURE.md` for the design.

## Project structure

```text
inventory-sales-management-system/
  app.py                  CLI: serve, seed, dashboard, low-stock, reports
  inventory_sales/
    auth.py               Password hashing, signed tokens, role hierarchy
    db.py                 SQLite schema and deterministic demo seed
    service.py            POS, stock, purchase, returns and reports logic
    analytics.py          ABC, margin, trend and reorder helpers
    server.py             REST API and static file server
  live-demo/
    index.html            Self contained demo shell
    style.css             Premium responsive design, RTL aware
    app.js                Bilingual app, POS flow, charts, localStorage state
  tests/
    test_system.py        33 Python tests
    live-demo.test.js     17 live demo checks
  assets/
    premium-preview.png   1600 by 1000 preview with credit
    premium-features.png  1600 by 1000 feature board with credit
  docs/
    API.md
    ARCHITECTURE.md
  make-assets.py          Regenerates the preview images from seed metrics
```

## Tests

```bash
python3 -m unittest discover -s tests -v
node tests/live-demo.test.js
```

Verified results: **33 Python tests passed** and **17 live demo checks passed**, 50 checks in total. Coverage includes login for all roles, token tampering, barcode search, VAT and discount maths, oversell protection, loyalty points, returns, purchase receiving, transfers, low stock alerts, dashboard metrics, trend, top products, ABC, margins, category and branch reports, API authorization and static demo serving.

## Design notes

- Backend uses only the Python standard library, so it runs anywhere Python runs.
- SQLite keeps deployment simple while the service layer stays database honest with transactions per operation.
- The live demo mirrors the backend rules, including VAT, stock validation and role gating, so the portfolio demo behaves like the real system.
- Charts are hand drawn SVG. There is no CDN, no tracking and no external font.
- Visible interface text avoids underscores and em dashes, per the developer style rule.

## Developer

**Abdalmahmoud Adil Alnoor Suliman** · **عبدالمحمود عادل النور سليمان**

Data scientist and developer based in Riyadh, Saudi Arabia. Portfolio: https://abdalmahmoud-adil.pages.dev

## License

MIT License. Copyright (c) 2026 Abdalmahmoud Adil Alnoor Suliman. See `LICENSE`.
