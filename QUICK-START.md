# ⚡ Quick Start — 15 phút để chạy command đầu tiên

> Hướng dẫn nhanh nhất để anh start dùng AI Agent Kit Pro.

---

## ✅ Yêu cầu

- Máy tính (Windows / Mac / Linux)
- Internet
- Google account
- 15 phút

---

## Bước 1: Cài Claude Code (5 phút)

1. Truy cập **https://claude.ai/download**
2. Tải Claude Code cho hệ điều hành của anh
3. Cài đặt như cài app bình thường
4. Mở app
5. Đăng nhập bằng Google account (hoặc email)

**Free version OK** để bắt đầu. Pro ($20/tháng) cho heavy use sau.

---

## Bước 2: Mở folder AI Agent KIT (2 phút)

1. Giải nén file `.zip` anh tải về
2. Trong Claude Code:
   - Click **File** → **Open Project**
   - Chọn folder `AI Agent KIT`
3. Claude Code đọc `CLAUDE.md` → biết tất cả 30 agents

Anh sẽ thấy:
- Sidebar trái: folder `.claude/agents/`, `.claude/skills/`, `.claude/commands/`, `workflows/`, `plans/`
- File `CLAUDE.md` xuất hiện đầu tiên — em sẽ "biết" toàn bộ kit

---

## Bước 3: Test command đầu tiên (3 phút)

Trong Claude Code, gõ câu lệnh:

```
/agent-research khóa học làm IG Reels chuyên nghiệp
```

Đợi 2-3 phút. Anh sẽ thấy em:
1. Hỏi anh 6 câu hỏi cụ thể (intake)
2. Trả lời → em research thị trường
3. Output: Market analysis + target audience + competitor list

**Đây là khoảnh khắc "Wow" — anh thấy kit thực sự work.**

---

## Bước 4: Khám phá các agents (5 phút)

Thử các commands khác:

```bash
# Khám phá brand
/agent-brand discovery

# Tạo content
/agent-content facebook reel

# Build sales page
/agent-sales-page outline khóa học IG Reels 990K

# Funnel architecture
/agent-funnel design lead-magnet-to-sale
```

Mỗi command kích hoạt 1 agent + skill cụ thể.

---

## 🎯 Workflow đầu tiên anh nên chạy

### Tuần 1: Brand Build
```
/agent-brand full
```
→ Build brand guideline trong 60-90 phút.
→ Output dùng cho TẤT CẢ content sau này.

### Tuần 2: Sales Page
```
/agent-sales-page full [tên sản phẩm] [giá]
```
→ Sales page hoàn chỉnh trong 30-60 phút.

### Tuần 3: Setup Payment + Tracking
Đọc: `plans/reports/deliver-agent-260518-manual-setup-checklist.md`
→ Setup SePay + Telegram + Apps Script (1-2 tiếng active).

### Tuần 4: Launch
Đọc: `plans/playbooks/24-hour-launch-day.md` (sẽ có khi anh tới đó).

---

## 📂 Khám phá structure

### `.claude/agents/` folder
9 AI agents, mỗi cái có 2 file:
- `0X-name-agent.md` — System prompt (mission của agent)
- `0X-name-agent-prompts.md` — Intake questions (em hỏi anh gì)

Đọc 1-2 file để hiểu agents.

### `.claude/commands/` folder
35 slash commands, mỗi cái là 1 file `.md`.
Khi anh gõ `/agent-research`, Claude đọc `.claude/commands/agent-research.md` → biết phải làm gì.

### `.claude/skills/` folder
37 skill folders. Mỗi skill có:
- `SKILL.md` — Main instructions
- `references/` — Deep-dive content
- `templates/` — Fill-in templates

Đây là "knowledge base" sâu nhất của kit.

### `workflows/` folder
7 end-to-end workflows:
- Step-by-step cho 1 mục tiêu cụ thể
- Ví dụ: `offer-research-workflow.md` từ research đến package offer trong 1-2 ngày

### `plans/reports/` folder
6 deliverables em đã build sẵn:
- ✅ Sales page blueprint (cho anh tham khảo)
- ✅ Delivery system (Apps Script code ready)
- ✅ Email sequences (6 emails sau khi khách mua)
- ✅ Manual setup checklist (anh follow để setup)
- ✅ Funnel architecture
- ✅ Offer package (cho sản phẩm AI Agent Kit Pro chính)

---

## 🚨 Common Issues

### "Claude Code không tìm thấy CLAUDE.md"
- Đảm bảo anh `Open Project` ở folder gốc `AI Agent KIT/`
- Không phải subfolder

### "Em không hiểu command"
- Gõ chính xác slash command (`/agent-research`, không phải `/Research`)
- Refresh Claude Code (Ctrl+R)

### "Output em ngắn quá / vague"
- Em cần intake đầy đủ. Trả lời chi tiết khi em hỏi.
- Skip questions = generic output.

### "Em không biết bắt đầu workflow nào"
- Mở `workflows/offer-research-workflow.md`
- Bắt đầu từ đó — research là foundation cho mọi thứ.

---

## 💡 Tips cho người mới

1. **Bắt đầu small**: Đừng làm full launch ngay. Test `/agent-research` rồi `/agent-offer` trước.

2. **Đọc workflow tương ứng**: Trước khi chạy `/agent-sales-page`, đọc `conversion-sales-workflow.md`.

3. **Save outputs**: Mọi output em tạo sẽ trong `plans/reports/` — đừng xóa.

4. **Iterate**: Output đầu tiên không hoàn hảo. Refine 2-3 vòng.

5. **Onboarding page**: Mở `society-automation.com/start-here` — lộ trình 60 phút step-by-step có rescue support nếu stuck.

---

## 🎯 Goal trong 30 ngày đầu

- ✅ Tuần 1: Brand guideline + first content batch
- ✅ Tuần 2: Sales page + payment setup
- ✅ Tuần 3: Launch ads + first 10 sales
- ✅ Tuần 4: Optimize + scale → first 50-100 sales

Realistic. Achievable. Anh follow workflows → it works.

---

## 📞 Cần hỗ trợ?

- **Email**: support@society-automation.com
- **Telegram community**: founding members group (chỉ 100 khách đầu)
- **Reply email**: 4-hour response time
- **Onboarding page**: `/start-here` có rescue modal sau 60 phút stuck

---

## 🚀 Bắt đầu ngay

1. ✅ Cài Claude Code
2. ✅ Open AI Agent KIT folder
3. ✅ Gõ `/agent-research [niche của anh]`
4. ✅ Trả lời intake questions
5. ✅ Nhận output → wow moment

**Đó là kit. Welcome to AI Agent Kit Pro.** 🎉

→ Mở `README.md` để xem chi tiết.
→ Mở `plans/playbooks/24-hour-launch-day.md` để launch trong 24h.
