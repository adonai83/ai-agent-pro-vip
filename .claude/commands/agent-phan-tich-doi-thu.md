---
description: 🔍 Phân tích đối thủ + tìm gap để định vị khác biệt
argument-hint: [competitor name/url]
---
Analyze competitors and find market gaps.

<args>$ARGUMENTS</args>

## Actions
- `[name/url]` - Analyze specific competitor
- `matrix` - Create competitor comparison matrix
- `gaps` - Run gap analysis framework

## Process
1. Activate Offer Agent
2. Use Competitor Analysis skill
3. Apply landscape mapping + gap analysis
4. Output: Competitor matrix + gap opportunities

## Examples
- `/agent-competitor https://example.com` — Deep-dive analysis of a specific competitor's offer, pricing, and positioning
- `/agent-competitor matrix skincare Vietnam` — Build comparison matrix of top skincare brands in Vietnam market
- `/agent-competitor gaps online coaching` — Find unserved segments in the online coaching space

## Tips
- Focus on top 3-5 competitors — more than that dilutes the analysis
- Look for unserved customer segments, not just product gaps
- Combine with `/agent-offer` to position your offer directly against discovered gaps

## ✅ Next Step

After running this command:
1. **`/agent-offer [sản phẩm]`** — Đóng gói value stack dựa trên gap đã tìm được, định vị khác biệt với đối thủ
2. **`/agent-brand setup`** — Định hình brand identity (tên, màu, voice) khác biệt với competitors

→ **Full workflow chain**: `/agent-research` → `/agent-competitor` → **`/agent-offer`** → `/agent-brand setup` → `/agent-sales-page` → `/agent-copy` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-competitor` giúp anh chị **deep-dive vào 1-5 đối thủ chính** trong ngách đã chọn — tìm ra **gap** mà họ chưa làm tốt để định vị offer khác biệt.

Offer Agent sẽ analyze:
- **Offer structure** (sản phẩm chính + bonus + giá)
- **Positioning** (tagline, target customer, USP)
- **Sales page tactics** (hook, social proof, urgency, guarantee)
- **Pricing strategy** (charm pricing, tier structure, AOV)
- **Weakness** (cái họ thiếu = gap cho anh chị)

Đây là bước **bắt buộc** giữa `/agent-research` và `/agent-offer` — không có competitor analysis thì anh chị sẽ build offer "đại trà", dễ bị copy ngược.

### ⏱️ Thời gian

**20-40 phút** (depending vào số competitor — 1 competitor: 10 phút, 5 competitors: 40 phút)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Vừa xong `/agent-research`, có 3-5 competitor names từ output
- Muốn pivot offer hiện tại nhưng không biết khác biệt thế nào
- Trước khi định giá sản phẩm mới (cần benchmark thị trường)
- Khi launch chiến dịch lớn, cần biết đối thủ làm gì để counter
- Update quarterly khi thị trường thay đổi

❌ **KHÔNG dùng khi:**
- Chưa research ngách (làm `/agent-research` trước)
- Đã có offer + đã có khách → focus build (`/agent-sales-page`, `/agent-copy`)
- Phân tích quá 5 competitors (dilute insight, waste time)

### 🚀 Step-by-step walkthrough

**Bước 1: Chuẩn bị danh sách competitor**

Từ output `/agent-research`, anh chị đã có 3 top players. Ví dụ với ngách IELTS online:
- Maya (790K Combo)
- Wesuccess (789K Speaking)
- NCT Academy (799K Full)

**Bước 2: Gõ command với URL hoặc tên cụ thể**

```
/agent-competitor https://maya.vn/combo-ielts
```

Hoặc batch:
```
/agent-competitor matrix IELTS online VN
```

→ Command `matrix` sẽ tự pull 3-5 top players và build comparison table luôn.

**Bước 3: Agent ask qualify questions**

> 🤖 Offer Agent: Em cần thêm context để analyze chính xác:
> 1. Anh chị target band khách hàng nào? (entry / mid / premium)
> 2. Anh chị có sản phẩm hiện tại để so sánh không? Nếu có, giá bao nhiêu?
> 3. Anh chị quan tâm angle nào nhất? (pricing / offer / sales tactic / positioning)

**Bước 4: Agent run gap analysis framework**

Agent sẽ apply:
- **Offer teardown** (parse từng phần của offer competitor)
- **Pricing benchmark** (xác định price band của ngách)
- **Sales page audit** (tactics nào họ dùng — urgency, scarcity, social proof)
- **Gap mapping** (cái họ KHÔNG có = cơ hội cho anh chị)

**Bước 5: Đọc matrix + chọn 1-2 gap để exploit**

Output format:

```
🥊 COMPETITOR ANALYSIS: IELTS Online VN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Đối thủ | Giá | Core offer | Bonus | Gap (cơ hội) |
|---------|-----|------------|-------|--------------|
| Maya    | 790K | 4 kỹ năng | 100 đề | Không có 1-1 mentor |
| Wesuccess | 789K | Speaking only | App practice | Không có community |
| NCT     | 799K | Full + Live | Workbook | Không có 7-day money back |

🎯 3 GAPS LỚN NHẤT:
1. ⭐ Không ai có 1-1 mentor speaking weekly → premium positioning
2. Không ai có community 500+ học viên active → social proof gap
3. Không ai có 30-day band guarantee → risk reversal gap

→ Recommendation: Build offer với 1-1 mentor weekly + community + 
   guarantee → định vị "premium" tại price band 1.5-2M (gấp 2 đối thủ).
```

### 💡 Real-world example

**Input:**
```
/agent-competitor matrix dropshipping course VN
```

**Conversation flow:**
```
Anh chị: /agent-competitor matrix dropshipping course VN

🤖 Offer Agent: Em sẽ analyze top 3-5 dropshipping courses tại VN.
   3 câu qualify nhanh:
   1. Anh chị target newbie hay intermediate seller?
   2. Có budget ads để demo case study không?
   3. Anh chị quan tâm sản phẩm digital (course) hay full service?

Anh chị:
   1. Newbie hoàn toàn (chưa từng bán online)
   2. Có, 5M test ads/tháng
   3. Course + community

🤖 Offer Agent: Hiểu rồi. Em analyze...
   [thinking 5-10s]
   
   🥊 MATRIX dropshipping VN:
   - Dropship Mastery VN: 2.9M - chuyên Shopee
   - eCom Pro: 4.9M - Amazon FBA
   - Quoc Khanh DS: 1.5M - TikTok Shop only
   
   GAP: Không ai dạy MULTI-PLATFORM (Shopee + TikTok + FB) cho newbie 
   với guarantee. Anh chị có thể build "Newbie Multi-Platform 
   Dropship 30 ngày" giá 999K (undercut #3, value gấp #1).
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Phân tích 10+ competitors | Insight loãng, không actionable, mất 3-4 tiếng | Stick to 3-5 top players (Pareto: 20% competitor = 80% market) |
| Chỉ focus vào giá | Bỏ lỡ gap về offer structure/positioning | Analyze 4 dimensions: offer / pricing / positioning / tactics |
| Copy gap mà không match background | Build sản phẩm mình không deliver được | Cross-check gap với expertise của anh chị trước khi commit |
| Skip gap analysis → vào `/agent-offer` luôn | Offer "đại trà", mất differentiator | Always extract 2-3 gaps cụ thể trước khi `/agent-offer` |
| Đối thủ là global brand (vd: Coursera) | Benchmark sai vì khác market | Chỉ analyze competitor VN hoặc Asia có context tương tự |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Agent báo "Cannot access URL" | Copy nội dung sales page paste vào prompt, hoặc đưa tên + ngách để agent infer |
| Output thiếu pricing detail | Add: `/agent-competitor [url] focus pricing` để agent zoom vào pricing |
| Gap recommendation không feasible | Re-run với constraint: `/agent-competitor [url] solo founder budget under 5M` |
| Quá ít competitor trong ngách (chỉ 1-2) | Đó là **blue ocean signal** — focus định vị first-mover thay vì gap |

### 🎓 Pro tips

- **Buy 1 sản phẩm của top competitor** để xem post-purchase flow của họ — đây là gap lớn nhất ai cũng bỏ qua
- **Screenshot sales page competitor** vào folder reference — agent có thể analyze trực tiếp từ screenshot
- **Track giá quarterly** — nhiều brand tăng/giảm giá theo mùa, anh chị cần biết để timing launch
- **Đừng copy positioning** — đối thủ "premium" thì anh chị "fast/cheap"; đối thủ "fast" thì anh chị "premium/personal"
- **Check social proof velocity** — đếm review/comment trong 30 ngày gần nhất → biết họ đang grow hay decay

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-offer [sản phẩm]`** | Sau gap analysis → đóng gói offer khác biệt |
| **`/agent-research [ngách]`** | Nếu phát hiện ngách quá saturated → research ngách khác |
| **`/agent-brand setup`** | Sau khi xác định positioning → build brand identity differentiate |
| **`/agent-sales-page`** | Khi biết tactics competitor → counter trên sales page của mình |

### 📐 Workflow integration

```
Offer Research Workflow (Day 1):
  /agent-research [ngách]
       ↓
  /agent-competitor [3-5 đối thủ]  ← anh chị đang ở đây
       ↓
  /agent-offer [sản phẩm khác biệt từ gap]
       ↓
  /agent-brand setup
       ↓
  [End Day 1 - Ready để build sales page]
```
