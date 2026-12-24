# REST API

Inventory and Sales Management System API, by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).

Base URL in local development: `http://127.0.0.1:8095`

## Authentication

```bash
curl -X POST http://127.0.0.1:8095/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cashier@demo.sa","password":"Cashier123"}'
```

Response contains a signed token and the user profile. Send it on later calls:

```bash
curl http://127.0.0.1:8095/api/dashboard -H "Authorization: Bearer TOKEN"
```

Roles rank cashier, then manager, then admin. Reports, product creation, purchase orders and stock changes need manager or admin. Missing or expired tokens return 401. A valid token with a low role returns 403.

## Checkout example

```bash
curl -X POST http://127.0.0.1:8095/api/checkout \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"branch_id":1,"customer_id":6,"payment":"mada","discount_pct":10,
       "items":[{"product_id":1,"qty":2}]}'
```

The response is the invoice with subtotal, discount, VAT at 15 percent, total in Saudi Riyal, loyalty points and receipt items. Checkout fails with 400 when the cart is empty, stock is insufficient, or the discount is outside 0 to 50 percent.

## Purchase order example

```bash
curl -X POST http://127.0.0.1:8095/api/purchase-orders \
  -H "Authorization: Bearer MANAGER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"supplier_id":1,"branch_id":1,"items":[{"product_id":1,"qty":24}]}'

curl -X POST http://127.0.0.1:8095/api/purchase-orders/6/receive \
  -H "Authorization: Bearer MANAGER_TOKEN" \
  -H "Content-Type: application/json" -d '{}'
```

Receiving raises branch stock and writes purchase movements. Receiving the same order twice returns 400.

## Return example

```bash
curl -X POST http://127.0.0.1:8095/api/returns \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"invoice_id":485,"reason":"Customer request","items":[{"product_id":1,"qty":1}]}'
```

Returns restore branch stock, include VAT in the refund total, and cannot exceed the sold quantity after earlier returns.

## Reports

Manager or admin only:

- `GET /api/reports` full bundle
- `GET /api/reports/trend?days=30`
- `GET /api/reports/top-products?limit=10`
- `GET /api/reports/abc`
- `GET /api/reports/margins`
- `GET /api/reports/categories`
- `GET /api/reports/branches`

All money values are Saudi Riyal. Demo responses are labelled with demo data flags where a summary object is returned.
