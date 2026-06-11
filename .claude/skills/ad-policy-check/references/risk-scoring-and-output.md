# Risk Scoring, Report Template & Account Rescue

## 1. Thang chấm rủi ro

| Mức | Tiêu chí | Hành động |
|---|---|---|
| 🔴 **Cao** | Prohibited; Personal Attributes trực diện; claim cấm (chữa khỏi/thu nhập đảm bảo/before-after sức khoẻ); cloaking; thiếu thông tin pháp lý bắt buộc | **BẮT BUỘC sửa** trước public. Nếu account-level → có thể khoá vĩnh viễn |
| 🟡 **Trung bình** | Restricted cần điều kiện (rượu/tài chính/sức khoẻ thiếu disclaimer/giấy phép); vùng xám claim; thiếu disclosure TikTok; pricing chưa rõ | Sửa hoặc bổ sung điều kiện (giấy phép, disclaimer, nhãn, minh bạch giá) |
| 🟢 **Thấp** | Tuân thủ theo policy hiện hành | Giữ nguyên |

**Quy tắc khi mơ hồ** → nâng lên 🟡 (an toàn hơn tiếc). Ưu tiên rủi ro **account-level** > **ad-level**.

## 2. Mỗi phát hiện phải có

1. **Trích nguyên văn** câu/chi tiết vi phạm
2. **Nền tảng** dính (FB/TikTok/Google/Web — có thể nhiều)
3. **Policy** bị chạm (tên cụ thể, vd "Meta Personal Attributes")
4. **Bản viết lại an toàn** (rewrite giữ được sức bán nhưng tuân thủ)

## 3. Report Template

```markdown
# 🛡️ Ad Policy Report — [tên/URL] · rà ngày [date]

## Verdict tổng: 🔴/🟡/🟢
[1-2 câu]. Public được chưa? **[CÓ / CHƯA — còn N mục 🔴]**

## Bảng phát hiện
| # | Mức | Nền tảng | Trích vi phạm | Policy | Bản sửa an toàn |
|---|-----|----------|---------------|--------|-----------------|
| 1 | 🔴 | Meta | "Bạn đang nợ nần?" | Personal Attributes | "Giải pháp quản lý tài chính cá nhân" |
| 2 | 🟡 | TikTok | (video brand, chưa bật nhãn) | Commercial Disclosure 2025 | Bật Branded Content toggle |

## Verdict theo nền tảng
- Facebook/IG: 🔴/🟡/🟢 — [note]
- TikTok: 🔴/🟡/🟢 — [note]
- Google: 🔴/🟡/🟢 — [note]
- Website/Landing: 🔴/🟡/🟢 — [note]

## Checklist trước khi public
- [ ] Sửa hết mục 🔴
- [ ] Bổ sung disclaimer/giấy phép cho mục 🟡 (nếu giữ)
- [ ] Landing: contact + privacy + refund + cookie consent
- [ ] Nội dung landing khớp ad, không cloaking
- [ ] (TikTok) bật disclosure + nhãn AI nếu có

## (Nếu account đã bị khoá) Hướng kháng cáo
[xem mục 5]
```

## 4. VN-specific — nguyên nhân khoá account hay gặp (ngoài content)

Content sạch vẫn có thể bị khoá vì hành vi tài khoản. Cảnh báo khách:
- **Cloaking / 2 phiên bản trang** → ban vĩnh viễn, không cứu được.
- **Tài khoản/BM "mua lại" hoặc đi mượn** lịch sử xấu → dễ bay theo.
- **Đổ tiền sốc vào account/pixel mới** (0 → vài triệu/ngày ngay) → flag bất thường. Nên warm-up.
- **Trùng IP/thẻ/đối tượng với account đã bị ban** → liên đới.
- **Pixel/domain chưa verify** hoặc nhiều account dùng chung 1 pixel bừa.
- **Tỷ lệ phản hồi tiêu cực cao** (ẩn ad, report) → giảm reach + flag.
- **Thanh toán lỗi/charge-back** nhiều.

→ Khuyến nghị: domain verification, warm-up ngân sách, 1 pixel/1 domain, giữ feedback score tốt, không dùng lại tài sản đã ban.

## 5. Account Rescue — kháng cáo

**Bước chung**:
1. Đọc **đúng lý do** nền tảng báo (dán nguyên văn) — đừng đoán.
2. Tìm & **sửa nguyên nhân gốc** trong content/landing/hành vi TRƯỚC khi kháng cáo (kháng cáo khi chưa sửa = trượt + giảm cơ hội lần sau).
3. Gửi kháng cáo qua đúng kênh, lời lẽ ngắn gọn, nhận trách nhiệm + nêu đã sửa gì.

**Theo nền tảng**:
- **Meta**: Account Quality (facebook.com/accountquality) → request review. Nếu BM disable → kháng qua Business Support Home. Đừng spam nhiều lần/ngày.
- **TikTok**: TikTok Ads Manager → phần thông báo vi phạm → Appeal. Bổ sung giấy phép nếu là ngành restricted.
- **Google**: trong tài khoản, mục Policy manager → "Request review" cho từng ad/asset, hoặc liên hệ support cho suspension cấp account.

**Lưu ý**: Ad Policy Guard KHÔNG hứa "chắc chắn mở lại" — quyết định cuối thuộc nền tảng. Vai trò là tối đa hoá cơ hội bằng cách sửa đúng gốc + kháng cáo chuẩn.
