# Changelog — AI Agent Kit Pro PREMIUM

## v2.4 (2026-06) — Ebook Author + full 979K consistency (30 agents)

### ✨ Agent mới (→ 30 agents)
- **📕 #30 Ebook Author (Iris)** — `/agent-ebook`: đóng gói kiến thức/kinh nghiệm thành **ebook BÁN ĐƯỢC** — chốt lời hứa → outline bán được → viết chương (hook→dạy→ví dụ→takeaway→bài tập) → xuất PDF/EPUB → bìa (`/agent-image`) → định giá + sales page → giao tự động. Skill `ebook-builder` + reference cấu trúc chương & recipe xuất file.

### 🔧 Nhất quán & giá bán
- Bán **trọn bộ 30 nhân viên AI @ 979K** (ngưng bán bản "9 agent"). Đồng bộ số liệu mọi nơi: **30 agents · 44 skills · 56 commands · v2.4** (landing + checkout + start-here + bonuses + OTO + trang hướng dẫn + hoc + prompt-vault + bản EN).
- **Fix bug bonus trong email giao hàng**: email Kit Pro giờ liệt kê đủ **5 bonus (tổng 6.170.000đ)** kèm vị trí từng file (ZIP/Telegram).
- Đồng bộ nhãn sản phẩm trong webhook (Business / PREMIUM Bundle) → 30 agents.

> Ghi chú: `catchup.md` + `WORKLOG.md` là công cụ continuity NỘI BỘ khi build kit — KHÔNG đóng gói cho khách (vì vậy bản bán = 56 commands, không tính `/catchup`).

---

## v2.3 (2026-06) — Customer-led expansion (29 agents)

### 🧭 Next-Step Guidance (toàn hệ thống)
- **Mọi agent giờ kết thúc bằng block "Bước tiếp theo"**: nhận định khách đang ở đâu + việc nên làm tiếp + lệnh + **prompt copy-paste điền sẵn**. Giải pháp gốc cho khách low-tech "không biết làm gì tiếp" + tự surface tính năng (ảnh/video/ngành/giao vận) đúng lúc. (rule trong `CLAUDE.md`)

### ✨ 3 Agent mới (→ 29 agents)
- **🧭 #27 Concierge (Mia)** — `/start`: hỏi 2-3 câu đời thường → chỉ chính xác việc cần làm + prompt copy sẵn. Cửa vào cho người MỚI / chưa rành công nghệ.
- **📦 #28 Fulfillment & Logistics (Logan)** — `/agent-fulfillment`: giao vận **hàng vật lý** — Pancake POS + GHN/GHTK/ViettelPost/J&T/Ahamove, tạo vận đơn, **đối soát COD**, quản kho đa kênh, giảm bom hàng. (mở kit sang người bán hàng vật lý/ecom). Skill `fulfillment-logistics` + 3 reference (Pancake, API ĐVVC, COD/kho/hoàn).
- **🎬 #29 Video Producer (Theo)** — `/agent-video`: làm video HOÀN CHỈNH end-to-end (script→hình/B-roll→voiceover Việt→ghép→xuất) cho Reels/TikTok/Shorts. Skill `video-production`. (khác `agent-video-captions` chỉ ra script).

### 🔧 Mở rộng & nhất quán
- **/biz-adapt generic**: adapt được **BẤT KỲ ngành nào** khách nêu (không giới hạn 5 vertical mẫu) — không đẻ 1 agent/ngành.
- **Trả lời "có làm ảnh/video/automation/ngành... không?"**: tất cả ĐÃ CÓ trong kit — Next-Step Guidance + Concierge tự dẫn khách tới đúng tính năng.
- Đồng bộ số liệu mọi nơi: **29 agents · 43 skills · 55 commands · v2.3**.

### 🔒 Hygiene bản bán
- Loại file nội bộ: `fanpage-auto-reply-scripts.md`, `audit-optimization/` (build tooling).
- Genericize `brand-guide-example.md` → thương hiệu mẫu hư cấu (không lộ chiến lược/giá thật).
- Scrub tên campaign thật → generic. Quét xác nhận: KHÔNG có secret/dữ liệu thật (số TK, key, token, SĐT).

---

## v2.2 — Specialist agents + consistency
- 2 agent: **Dashboard Builder** (`/agent-dashboard`) + **Ad Policy Guard** (`/agent-policy-check`).
- Bổ sung 4 prompt-library thiếu (Sales/Account/Ops/BD) → mọi agent có intake.
- Fix trùng số thứ tự (#22), đồng bộ count.

## v2.0.0 — Premium base
- 9 basic + 4 senior strategic + 6 senior operations + 6 automation commands + industry templates.
