---
name: fulfillment-logistics
description: "Set up physical-product fulfillment for Vietnamese sellers: Pancake POS hub + carriers (GHN, GHTK, ViettelPost, J&T, Ahamove), create waybills, reconcile COD, sync multi-channel inventory, reduce returns"
version: 1.0.0
category: deliver
tags: [fulfillment, logistics, shipping, cod, pancake-pos, ghn, ghtk, viettelpost, jt, inventory, vietnam, ecom]
---

# Fulfillment & Logistics Skill

## When to Use This Skill

Activate when a seller ships **physical products** and needs to:
- Connect an order hub + shipping carriers (tạo vận đơn)
- Push orders to carriers (1-click), print labels, track delivery
- Reconcile **COD** (đối soát tiền thu hộ) — the #1 leakage point in VN ecom
- Sync **inventory** across channels (FB/TikTok/Shopee) to avoid over-sell
- Reduce **returns / bom hàng** (refused COD)

> Pairs with `delivery-setup-guide` (digital delivery) and `payment-setup-guide` (prepaid/SePay). This skill covers PHYSICAL + COD.

## The 6-Station Flow

1. **HUB** — pick a central place to manage orders. Default: **Pancake POS** (best for FB/TikTok sellers; manages inbox + orders + 1-click ship). Alternatives: Sapo, KiotViet, Nhanh.vn.
2. **CONNECT CARRIERS** — GHN · GHTK · ViettelPost · J&T · Ahamove. Via Pancake (no separate dev work) or direct API.
3. **CREATE WAYBILL** — push order → carrier picks up → print label → handover.
4. **TRACKING** — auto status updates (in-transit / delivered / returned).
5. **COD RECONCILIATION** — match money the carrier collected & remitted against each order.
6. **INVENTORY + RETURNS** — sync stock; add an order-confirmation step to cut bom hàng.

→ Pancake setup: `references/pancake-pos-integration.md`
→ Carrier APIs (GHN/GHTK/ViettelPost/J&T + COD fields): `references/vn-carriers-api.md`
→ COD reconciliation + inventory + returns: `references/cod-inventory-returns.md`

## Carrier Selection (quick rule)

| Need | Pick |
|---|---|
| Liên tỉnh, phủ rộng | GHN, ViettelPost |
| Nội thành rẻ (HN/HCM) | GHTK |
| Sàn TMĐT | J&T, GHN |
| Nội thành siêu gấp (2-4h) | Ahamove, GrabExpress |

Let Pancake **auto-compare rates** per order and pick cheapest fitting the SLA.

## Decision Thresholds

| Metric | Action |
|---|---|
| Giao thành công < 90% | Đổi ĐVVC ở vùng yếu |
| Hoàn/bom > 8% | Thêm bước xác nhận đơn (Zalo/call) trước khi giao |
| COD chưa đối soát > 7 ngày | Truy ĐVVC ngay — rủi ro thất thoát |
| Xử lý đơn → bàn giao > 24h | Tự động hoá đẩy đơn qua Pancake |

## Golden Rules

1. **Đối soát COD theo từng đơn**, không tin tổng — chênh lệch nhỏ tích lại lớn.
2. **1 nguồn tồn kho** (hub) đẩy ra mọi kênh — tránh over-sell.
3. **Xác nhận đơn COD giá trị cao** trước khi giao (giảm bom).
4. Không hard-code token ĐVVC vào file công khai — để env/secret.

## Coordinates With

- **delivery-setup-guide** (digital) · **payment-setup-guide** (prepaid/SePay)
- **dashboard-builder / revenue-report** — đơn + COD vào dashboard/P&L
- **notification-setup-guide** — Telegram báo đơn mới + trạng thái giao
- **CS Lead** — xác nhận đơn + khiếu nại giao
