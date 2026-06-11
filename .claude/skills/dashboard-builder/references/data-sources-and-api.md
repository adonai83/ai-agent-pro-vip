# Dashboard Data Sources, API Contract & Security

## Data contract (what each endpoint returns)

All endpoints require `?key=` and return **401** if invalid.

### `GET /api/orders/list?key=`
```json
{
  "todayRevenue": 2940000, "todayCount": 3,
  "last7dRevenue": 14700000, "totalRevenue": 128000000,
  "orders": [
    { "name": "Nguyễn A", "phone": "09xx", "email": "a@x.com",
      "amount": 979000, "products": ["kit-pro"],
      "status": "paid", "createdAt": 1780995699943 }
  ]
}
```

### `GET /api/ads/stats?key=&date_preset=last_7d&account=all`
```json
{ "campaign": { "spend": 3200000, "roas": 3.4, "cpa": 145000, "aov": 1020000 } }
```

### `GET /api/admin?action=<x>&key=`
Flexible admin actions:
- `action=expenses` → `{ items:[{name,amount,category,type,date}], total30d }`
- `action=data-health` → `{ orders:ok, ads:ok, kv:ok, lastSync }`
- `action=course-leads` → free-course lead list

## Storage schema (Upstash Redis / KV — recommended)

| Key pattern | Value |
|---|---|
| `order:<phone>:<ts>` | JSON order object |
| `orders:index` | sorted set by createdAt (for fast list) |
| `expense:<id>` | JSON expense |
| `crm:<phone>` | `{ status, tags[], note, totalSpent, orderCount }` |

> Orders are written by the **SePay webhook** (`/api/webhook/sepay`) + **save-pending-order**. Dashboard only READS.

## Required env vars (set on Vercel — never in HTML)

```
ORDERS_VIEW_KEY=<random-long-string>      # the dashboard gate key
KV_REST_API_URL=...                       # Upstash Redis
KV_REST_API_TOKEN=...
META_ACCESS_TOKEN=...                      # for /api/ads/stats (optional)
META_AD_ACCOUNT_ID=act_...
```

## Auth pattern (server-side gate)

```js
// in every /api/* handler
export default async function handler(req, res) {
  const key = req.query.key || req.headers['x-view-key'];
  if (key !== process.env.ORDERS_VIEW_KEY) return res.status(401).json({ error: 'unauthorized' });
  // ... return data
}
```

Client: store key in `localStorage` after first valid entry; append `?key=` to every fetch. The **API is the gate** — HTML is public, data is not.

## Security checklist

- [ ] `ORDERS_VIEW_KEY` is long + random (not "admin123")
- [ ] Key compared **server-side** in every API route
- [ ] `<meta name="robots" content="noindex,nofollow">` on the dashboard
- [ ] No secrets/tokens hardcoded in the HTML or committed to repo
- [ ] Ad spend comes from ONE source (API **or** manual, never both → double count)
- [ ] Rotate the key if it leaks; consider per-viewer keys for teams
