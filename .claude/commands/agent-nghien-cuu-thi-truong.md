---
description: 🎯 Nghiên cứu thị trường — tìm ngách + đối thủ + pain point khách
argument-hint: [niche/keyword]
---
Conduct market research for the specified niche or keyword.

<args>$ARGUMENTS</args>

## Actions
- `[niche]` - Full market research for a niche
- `validate [niche]` - Run niche validation checklist
- `trends [keyword]` - Analyze search trends

## Process
1. Activate Offer Agent
2. Use Market Research skill
3. Apply keyword research + demand validation framework
4. Output: Research summary with go/no-go recommendation

## Examples
- `/agent-research online courses Vietnam` — Research online course market size, demand, and opportunity in Vietnam
- `/agent-research validate dropshipping` — Run validation checklist on dropshipping niche viability
- `/agent-research trends AI tools` — Analyze search trends and growth trajectory for AI tools

## Tips
- Start broad (market size), then narrow down to validate specific sub-niches
- Combine with `/agent-competitor` for a complete market picture before launching
- Best used when entering a new niche or pivoting your offer

## ✅ Next Step

After running this command, the suggested next commands are:
1. **`/agent-competitor [tên đối thủ]`** — Phân tích sâu 1-3 đối thủ chính trong ngách vừa research → tìm gap để định vị offer khác biệt
2. **`/agent-offer [tên sản phẩm]`** — Đóng gói value stack dựa trên insights từ research + competitor

→ **Full workflow chain**: `/agent-research` → **`/agent-competitor`** → `/agent-offer` → `/agent-brand setup` → `/agent-sales-page` → `/agent-copy` → `/agent-payment-setup` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-research` giúp anh chị **validate niche/thị trường** trước khi build sản phẩm — quan trọng nhất trong toàn bộ kit vì sai niche = toàn bộ effort sau đó vô nghĩa.

Offer Agent sẽ analyze:
- **Market size** trong VN (số người target, search volume)
- **Demand level** (đang tăng/giảm/bão hoà)
- **Competition density** (ít/vừa/cao)
- **Profit potential** (giá trung bình, AOV tiềm năng)
- **3 đối thủ chính** (để chạy `/agent-competitor` tiếp)

### ⏱️ Thời gian

**15-30 phút** mỗi lần chạy (depending on niche complexity)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Anh chị mới bắt đầu, chưa biết bán gì
- Có ý tưởng nhưng không chắc thị trường có muốn không
- Muốn pivot sang ngách mới
- Validate trước khi đầu tư thời gian build sản phẩm
- Tìm 5 sub-niches trong 1 ngành rộng

❌ **KHÔNG dùng khi:**
- Đã có khách hàng pay rồi (skip qua `/agent-offer` trực tiếp)
- Chỉ muốn tìm đối thủ cụ thể (dùng `/agent-competitor` thay vào)

### 🚀 Step-by-step walkthrough

**Bước 1: Mở Claude Code trong folder Kit**

```bash
cd "AI Agent KIT"
claude
```

**Bước 2: Gõ command với argument là ngách rộng**

```
/agent-research dạy IELTS online
```

→ Argument có thể là:
- 1 ngành lớn: `dạy tiếng Anh online`
- 1 keyword: `dropshipping`
- 1 customer group: `mẹ bỉm sữa muốn kiếm thêm`

**Bước 3: Offer Agent sẽ ask anh chị 3-5 câu để qualify**

Ví dụ:
> 🤖 Offer Agent: Anh chị có background gì trong ngành này không?
> a) Pro (5+ năm kinh nghiệm)
> b) Intermediate (1-3 năm)
> c) Beginner (mới học)
> d) No experience, chỉ thấy potential

→ Reply số (`a` hoặc `b`) hoặc text mô tả.

**Bước 4: Agent run research framework**

Agent sẽ tự apply:
- **Demand validation** (Google Trends + Keyword research mental model)
- **Profit potential** (CAC vs AOV calculation)
- **Competition mapping** (top players + market gaps)
- **Sub-niche extraction** (5 sub-niches có cơ hội cao nhất)

**Bước 5: Đọc output + chọn 1 sub-niche**

Output có format:
```
📊 RESEARCH REPORT: dạy IELTS online VN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📈 Market Size: 8/10 (Strong demand)
- 150K+ search/month cho "IELTS online" + variants
- Growth +15% YoY (post-COVID online learning boom)

💰 Profit Potential: 7/10
- Avg AOV: 2-8M VND/khoá
- LTV nếu add upsell: 15-25M
- Conversion từ free trial → paid: 8-12%

🥊 Competition: 6/10 (Saturated nhưng có gap)
- Top players: Maya (790K Combo), Wesuccess (789K), NCT (799K)
- Gap: Speaking-only intensive 30-day (chưa ai làm tốt)

🎯 5 SUB-NICHES OPPORTUNITY:
1. ⭐ IELTS Speaking 7.0 trong 30 ngày (gap thật, ít competitor)
2. IELTS Writing Task 2 mastery (high pain point)
3. IELTS for Mom (mẹ bỉm học tranh thủ - blue ocean)
...

→ Recommendation: Anh chị có background giáo viên IELTS 3+ năm → 
   chọn #1 (Speaking 7.0 30 ngày) — anh chị có thể differentiate được.
```

### 💡 Real-world example

**Input:**
```
/agent-research dạy IELTS online
```

**Conversation flow:**
```
Anh chị: /agent-research dạy IELTS online

🤖 Offer Agent: Em đã hiểu anh chị muốn research ngách IELTS online tại VN.
   Để output chính xác hơn, em hỏi nhanh 3 câu:
   
   1. Background: Anh chị từng dạy IELTS chưa? (Pro/Intermediate/Beginner)
   2. Target band: Anh chị muốn target học viên band nào? (4.0-5.5 / 6.0-6.5 / 7.0+)
   3. Budget khách: Anh chị nghĩ khách trả nhiều nhất bao nhiêu? (500K-1M / 1-3M / 3-10M)

Anh chị: 
   1. Pro - 5 năm dạy speaking
   2. 6.5-7.5 (intermediate to advanced)
   3. 2-5M

🤖 Offer Agent: Perfect. Em research ngay với context đó...
   [3-5 giây thinking...]
   
   📊 RESEARCH REPORT...
   [output đầy đủ như format trên]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Argument quá rộng (`/agent-research kinh doanh`) | Agent không có data cụ thể, recommend chung chung | Narrow xuống ngách cụ thể: `/agent-research bán quần áo online cho Gen Z` |
| Không trả lời câu qualify | Agent dùng default assumption (thường sai) | Luôn trả lời 3-5 câu qualify để output chính xác |
| Skip qua `/agent-competitor` sau khi research | Build offer "đại trà", dễ bị copy | Sau research → CHẠY `/agent-competitor` 3 top players → mới `/agent-offer` |
| Chọn sub-niche #1 mà không match background | Build sản phẩm không deliver được | Đọc kỹ recommendation — agent prioritize match anh chị, không phải "biggest opportunity" |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Agent báo "Cannot research without context" | Provide thêm: location (VN/global), audience age, problem they face |
| Output quá general (không actionable) | Add context: `/agent-research dạy IELTS online cho người đi làm 25-35 tuổi tại HN/HCM` |
| Recommendation không match background của anh chị | Re-run với detail background hơn ở câu qualify |

### 🎓 Pro tips

- **Spend 30 phút làm 3 lần research** với 3 ngách khác nhau → so sánh → chọn ngách win nhất
- **Save research output** vào Notion/Sheet để reference lại sau
- **Re-run quarterly** — market thay đổi nhanh, validate lại mỗi quý
- **Cross-check** kết quả research với Facebook Group / Reddit của ngách đó — verify pain point có thật không
- **Đừng skip qualify questions** — output quality phụ thuộc 80% vào câu trả lời qualify

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-competitor [tên]`** | Sau khi chọn được sub-niche → analyze 3 đối thủ chính |
| **`/agent-offer [sản phẩm]`** | Sau khi research + competitor → package offer khác biệt |
| **`/agent-funnel`** | Nếu chưa biết bán theo flow nào (lead magnet → tripwire → core) |
| **`/agent-brand setup`** | Nếu là ngách mới hoàn toàn, cần brand identity riêng |

### 📐 Workflow integration

```
Day 1 Quick Win Playbook:
  /agent-research [ngách]  ← anh chị đang ở đây
       ↓
  /agent-competitor [3 đối thủ]
       ↓
  /agent-offer [tên sản phẩm]
       ↓
  /agent-brand setup
       ↓
  [end of Day 1]
```
