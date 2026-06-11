# COD Reconciliation · Inventory Sync · Returns

## 1. Đối soát COD (chống thất thoát) — quan trọng nhất

COD = ĐVVC thu tiền hộ từ người nhận → giữ vài ngày → chuyển về tài khoản shop. Thất thoát xảy ra âm thầm khi không khớp từng đơn.

**Quy trình đối soát chuẩn:**
```
1. Mỗi đơn COD: ghi rõ số tiền thu hộ kỳ vọng (= giá hàng, hoặc + ship nếu khách trả ship).
2. ĐVVC giao thành công → đánh dấu "đã thu COD".
3. ĐVVC chuyển tiền về (theo phiên đối soát: ngày/tuần) → tải file đối soát.
4. KHỚP từng đơn: tiền về = tiền kỳ vọng − phí ship/COD fee?
5. Cờ lệch: đơn giao thành công nhưng chưa thấy tiền về > 7 ngày → truy ĐVVC NGAY.
```

**Hay thất thoát ở đâu:**
- Đơn giao thành công nhưng tiền "kẹt" ở phiên đối soát kế tiếp → quên truy.
- Phí ship/COD fee trừ không đúng biểu phí.
- Đơn hoàn nhưng vẫn tính COD (hoặc ngược lại).
- Shipper thu sai số tiền (thiếu/thừa).

→ Khuyến nghị: bảng đối soát (đơn · trạng thái · COD kỳ vọng · COD thực về · chênh · ngày). Feed vào **dashboard-builder** + **Finance (P&L theo tiền THỰC về, không phải doanh thu ghi nhận)**.

## 2. Đồng bộ tồn kho (chống over-sell)

Bán đa kênh (FB + TikTok + Shopee) mà kho rời → bán quá số lượng → huỷ đơn → mất uy tín + phạt sàn.

**Nguyên tắc:**
- **1 nguồn tồn kho duy nhất** (hub: Pancake/Sapo/KiotViet) đẩy số lượng ra mọi kênh.
- Trừ kho khi **chốt đơn**, hoàn kho khi **huỷ/hoàn**.
- Cảnh báo sắp hết hàng (ngưỡng tồn tối thiểu) để nhập kịp.
- Hàng đặt trước/không sẵn → tách trạng thái, không cho chốt như hàng sẵn.

## 3. Giảm hoàn / bom hàng

Bom hàng (khách từ chối nhận COD) = mất phí ship 2 chiều + tiền ads + hàng đi-về.

**Bước giảm bom:**
1. **Xác nhận đơn trước khi giao**: đơn COD giá trị cao → nhắn Zalo/gọi xác nhận địa chỉ + cam kết nhận. (CS Lead lo bước này.)
2. **Đặt cọc** cho đơn giá trị lớn / khách mới (chuyển 1 phần qua SePay, phần còn lại COD).
3. **Chặn SĐT bom nhiều lần** (blacklist), ưu tiên prepaid cho khách rủi ro.
4. **Giao nhanh** (bom tăng theo thời gian chờ) → chọn ĐVVC mạnh ở vùng đó.
5. **Mô tả/ảnh đúng sản phẩm** (bom do "khác hình" → giảm bằng content trung thực — phối với Ad Policy Guard tránh claim quá).

**Ngưỡng**: hoàn > 8% → bật xác nhận đơn bắt buộc; vùng nào hoàn cao → đổi ĐVVC hoặc yêu cầu cọc.
