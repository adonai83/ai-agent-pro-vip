# Pancake POS — Order Hub + Carrier Integration

> Pancake POS (pages.fm / pancake.vn) — omnichannel commerce hub phổ biến nhất với seller FB/TikTok VN. Quản inbox + comment + đơn + đẩy vận đơn ở 1 chỗ.

## Vì sao dùng Pancake làm hub

- Gom đơn từ **Facebook/Instagram/TikTok/Shopee/Lazada/website** về 1 nơi.
- **Kết nối sẵn nhiều ĐVVC**: GHN, GHTK, ViettelPost, J&T, Snappy, GrabExpress, VNPost.
- **Đẩy đơn 1-click** sang ĐVVC + **tự so phí ship** chọn rẻ nhất.
- **Tự cập nhật trạng thái** đơn (đang giao / thành công / hoàn).
- Quản kho + báo cáo cơ bản.

## Kết nối ĐVVC trong Pancake (không cần code)

1. Vào **Cấu hình → Đối tác → Đơn vị vận chuyển** (Configuration → Partners → Shipping Unit).
2. Chọn ĐVVC (GHN/GHTK/ViettelPost/J&T...) → **Đăng ký tài khoản ngay trong Pancake** hoặc nối tài khoản ĐVVC sẵn có (nhập token/đăng nhập).
3. Cấu hình **địa chỉ lấy hàng** (kho/nhà), **khối lượng mặc định**, **người trả phí ship**.
4. Bật **tự so phí** để Pancake chọn ĐVVC rẻ nhất mỗi đơn.

## Quy trình đơn → vận đơn (qua Pancake)

```
Khách chốt (inbox/comment/web)
  → Tạo đơn trong Pancake (tên/SĐT/địa chỉ/sản phẩm/COD)
  → "Đẩy sang ĐVVC" (1-click) → Pancake so phí → chọn ĐVVC
  → In label (A5/nhiệt) → dán kiện → shipper lấy
  → Trạng thái tự đồng bộ về Pancake + (nếu nối) dashboard
```

## Khi nào KHÔNG cần Pancake (đi thẳng API)

- Bán trên **website riêng** muốn tự động hoàn toàn → gọi thẳng API ĐVVC (xem `vn-carriers-api.md`).
- Volume rất lớn + cần logic riêng → tích hợp API trực tiếp hoặc qua Nhanh.vn/KiotViet.

## Tài liệu chính chủ (verify trước khi tích hợp)

- Pancake POS: `docs.pos.pages.fm` · Pancake API: `docs.pancake.biz`
- Kết nối ĐVVC: `docs.pos.pages.fm/pos/thiet-lap-shop/van-chuyen/ket-noi-dvvc`

> Lưu ý: token/đăng nhập ĐVVC trong Pancake = thông tin nhạy cảm, không chia sẻ/không commit.
