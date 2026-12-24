# Architecture

Inventory and Sales Management System, by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).

## Layers

| Layer | Files | Responsibility |
| --- | --- | --- |
| Interface | `live-demo/` | Bilingual RTL and LTR app, POS flow, charts, localStorage demo state |
| API | `inventory_sales/server.py` | REST routing, token checks, role gates, static serving |
| Service | `inventory_sales/service.py` | Checkout, VAT, stock, purchase orders, returns, reports |
| Analytics | `inventory_sales/analytics.py` | ABC classes, margins, trend summary, reorder suggestions |
| Data | `inventory_sales/db.py` | SQLite schema and deterministic honest demo seed |
| Auth | `inventory_sales/auth.py` | PBKDF2 password hashing and HMAC signed tokens |

## Data model

Branches, users, categories, suppliers, products, branch stock, customers, purchase orders and items, invoices and items, returns and items, stock movements and an audit log. Stock is stored per product per branch, so the same SKU can be healthy in Jeddah and low in Riyadh.

## Key rules

- Prices exclude VAT. Checkout applies the discount first, then Saudi VAT at 15 percent.
- Checkout validates every line against branch stock before writing the invoice.
- Sales, purchases, returns, adjustments and transfers all write stock movements.
- Returns are capped at sold quantity minus earlier returns.
- Purchase receiving is idempotent in effect: a received order cannot be received again.
- Loyalty points are one point per full 10 SAR of invoice total.
- ABC analysis ranks products by revenue. Class A covers the first 70 percent of cumulative revenue, B the next 20 percent, and C the remainder.
- Low stock means branch quantity at or below the product reorder level. The suggested order quantity refills toward twice the reorder level.

## Live demo parity

The browser demo mirrors the backend seed, VAT rule, stock validation, return cap and role gating. It is a portfolio safe static version, while the Python backend is the multi user source of truth with SQLite persistence.

## Production notes

Before real use, change demo passwords, set the `POS_SECRET` environment variable, serve behind HTTPS, add database backups, and connect payment and receipt printer hardware through dedicated adapters.
