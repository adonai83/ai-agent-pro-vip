# VN Carriers — API tạo vận đơn + COD

> Dùng khi tích hợp THẲNG (website/app riêng) thay vì qua Pancake. Mỗi ĐVVC cần đăng ký tài khoản + lấy token ở trang developer của họ. **Để token trong env/secret, không commit.**

## GHN — Giao Hàng Nhanh

- **Tạo đơn**: `POST https://dev-online-gateway.ghn.vn/shiip/public-api/v2/shipping-order/create` (prod: `online-gateway.ghn.vn`)
- **Headers**: `Token: <API_TOKEN>`, `ShopId: <SHOP_ID>`, `Content-Type: application/json`
- **COD**: field `cod_amount` (số tiền thu hộ). Có `insurance_value`, `service_type_id`, `to_district_id`/`to_ward_code` (lấy từ API địa chỉ GHN).
- Mạnh: liên tỉnh, phủ rộng, đối soát rõ. Docs: `api.ghn.vn`.

## GHTK — Giao Hàng Tiết Kiệm

- **Tạo đơn**: `POST https://services.giaohangtietkiem.vn/services/shipment/order/?ver=1.5`
- **Headers**: `Token: <API_TOKEN>`, `Content-Type: application/json`
- **COD**: field `pick_money` (mặc định 0 = chỉ thu phí ship; >0 = thu hộ tiền hàng + ship từ người nhận). `is_freeship`, `pick_address`, `value` (giá trị bảo hiểm).
- Mạnh: giá rẻ, nội thành HN/HCM. Docs: `pro-docs.ghtk.vn/3-shipping_api/`.

## ViettelPost

- Có Open API (đăng nhập lấy token → tạo đơn `createOrder`). Mạnh vùng sâu/xa, bưu cục toàn quốc, COD ổn. Tích hợp trực tiếp hoặc qua Nhanh.vn/AfterShip.

## J&T Express

- RESTful Shipping API (qua J&T VN hoặc connector như AfterShip/Nhanh.vn). Mạnh sàn TMĐT, tốc độ ổn định.

## Ahamove

- API giao **nội thành siêu nhanh** (2-4h), theo chuyến (bike/truck). Hợp đồ ăn/hoa/hàng gấp. COD hỗ trợ.

## Pattern chung tạo đơn (pseudo)

```js
// Ví dụ GHN — KHÔNG hard-code token
const res = await fetch('https://online-gateway.ghn.vn/shiip/public-api/v2/shipping-order/create', {
  method: 'POST',
  headers: { 'Token': process.env.GHN_TOKEN, 'ShopId': process.env.GHN_SHOP_ID, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    to_name, to_phone, to_address, to_ward_code, to_district_id,
    weight, length, width, height,
    service_type_id: 2,            // chuẩn
    payment_type_id: 1,            // ai trả ship
    cod_amount: orderTotal,        // COD thu hộ
    required_note: 'KHONGCHOXEMHANG' // hoặc CHOXEMHANGKHONGTHU
  })
});
```

## So sánh nhanh COD field

| ĐVVC | Field COD | Ghi chú |
|---|---|---|
| GHN | `cod_amount` | + `insurance_value` |
| GHTK | `pick_money` | 0 = chỉ thu ship |
| ViettelPost | `MoneyCollection` (tuỳ version) | qua Open API |
| J&T | `cod` (tuỳ connector) | thường qua connector |

## Khuyến nghị

- Mới bắt đầu / không có dev → **dùng Pancake** (khỏi đụng API).
- Có dev + website riêng → tích hợp **GHN + GHTK** trước (docs công khai tốt nhất), thêm ViettelPost/J&T sau.
- LUÔN test bằng tài khoản sandbox/đơn nội bộ trước khi chạy thật.
- Verify endpoint/field ở docs chính chủ (API ĐVVC thay đổi theo version).
