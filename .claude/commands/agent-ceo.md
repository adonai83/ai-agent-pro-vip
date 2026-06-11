---
description: 👑 Điều phối multi-agent workflow end-to-end
argument-hint: [request]
---
Generic orchestration command for any business request. Orchestrator decides routing.

<args>$ARGUMENTS</args>

## Actions
- `[any request]` — Orchestrator decides routing based on domain
- `route [request]` — Show routing plan without executing
- `plan [request]` — Generate workflow plan + time estimate

## Process
1. Activate Orchestrator Agent (Agent 9)
2. Parse user intent
3. Use `request-routing` skill → identify primary domain
4. Check prerequisites for chosen agent
5. If multi-agent → use `multi-agent-workflow` skill
6. Execute (with approval at key points)
7. Synthesize outputs into unified response

## Examples
- `/agent-orchestrate Help me launch a new product` — Full launch workflow
- `/agent-orchestrate Why is conversion dropping?` — Diagnosis workflow
- `/agent-orchestrate Show me ad performance` — Single-agent route to Ads
- `/agent-orchestrate route Launch new product` — Show routing plan only
- `/agent-orchestrate plan Quarterly business review` — Generate plan with time estimate

## Tips
- Use for ambiguous or multi-domain requests
- Single-domain requests can skip orchestrator (use specific commands)
- Orchestrator always shows routing decision before executing
- For routine tasks, use dedicated commands (/agent-daily-report, /agent-weekly-review)

## ✅ Next Step

After orchestrator routing:
1. Follow the specific command(s) orchestrator routed to (xem output)
2. **`/agent-daily-report`** — Resume daily ops routine sau khi multi-agent task done
3. **`/agent-weekly-review`** — Document orchestrator decisions trong weekly summary

→ **Master workflow**: **`/agent-orchestrate`** auto-routes to → `/agent-daily-report` / `/agent-weekly-review` / `/agent-anomaly-check` / any agent command

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-orchestrate` là **master command** của toàn bộ Kit — khi anh chị có request phức tạp (ambiguous hoặc multi-domain), Orchestrator Agent decide routing đến đúng specialist agent(s), execute workflow, synthesize output thành 1 response unified.

Orchestrator Agent (Agent 9) tự:
- **Parse intent** của request anh chị
- **Identify domain** (Offer / Attraction / Conversion / Deliver / Insights / Brand / Ads)
- **Check prerequisites** (data, setup, dependencies)
- **Route** đến 1 hoặc nhiều specialist agents
- **Coordinate** multi-agent workflow (nếu cần)
- **Approval gates** ở key decision points
- **Synthesize** outputs thành unified response

### ⏱️ Thời gian

- Single-domain routing: **2-5 phút** (1 agent execute)
- Multi-agent workflow: **30-90 phút** (3-5 agents coordinate)
- Full launch: **2-4 hours** (toàn bộ chain agents)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Request ambiguous, không biết command nào dùng
- Multi-domain task (launch product = Offer + Attraction + Conversion + Deliver)
- Diagnose complex issue (cross-functional debug)
- Strategic question (quarterly review, pivot decision)
- Quick win playbook (Day 1 end-to-end)

❌ **KHÔNG dùng khi:**
- Single domain rõ ràng (dùng `/agent-research`, `/agent-funnel`, `/agent-fb-ads` trực tiếp — nhanh hơn)
- Routine task (`/agent-daily-report`, `/agent-weekly-review` đã có dedicated command)
- Anh chị đã biết chính xác cần gì (skip orchestrator overhead)

### 🚀 Step-by-step walkthrough

**Bước 1: Phát biểu request bằng natural language**

Orchestrator hiểu được request không structured:
```
/agent-orchestrate Anh muốn launch khoá IELTS Speaking 30 ngày tuần sau
```

Hoặc diagnostic:
```
/agent-orchestrate Tại sao conversion rate tuần này drop 30%?
```

Hoặc strategic:
```
/agent-orchestrate Q2 review — anh chị nên scale ad hay launch product mới?
```

**Bước 2: Orchestrator show routing plan trước (mode `route`)**

Nếu muốn xem routing trước khi execute:
```
/agent-orchestrate route Launch new product IELTS Speaking
```

Output:
```
🤖 Orchestrator: Routing plan cho "Launch new product":

PHASE 1 (Day 1): Validation
  → /agent-research dạy IELTS Speaking online
  → /agent-competitor [Maya, NCT, Wesuccess]
  → /agent-offer IELTS Speaking 30 ngày

PHASE 2 (Day 2-3): Marketing assets
  → /agent-funnel lead-magnet-tripwire-core
  → /agent-lead-magnet pdf "5 phrases IELTS 7.0"
  → /agent-sales-page draft
  → /agent-copy PAS [pain → agitate → solution]

PHASE 3 (Day 4-5): Tech setup
  → /agent-landing-page sales-page modern
  → /agent-payment-setup sepay
  → /agent-payment-embed vietqr
  → /agent-notification setup telegram
  → /agent-delivery automation
  → /agent-deploy vercel

PHASE 4 (Day 6-7): Launch
  → /agent-fb-ads setup
  → /agent-content fb,tiktok,ig
  → /agent-daily-report setup

Total time estimate: 18-24 hours work over 7 days
Total agents involved: 5 (Offer, Attraction, Conversion, Deliver, Insights)

Approve plan? [yes/edit/cancel]
```

**Bước 3: Reply `yes` hoặc edit từng phase**

```
Anh chị: yes phase 1+2, skip phase 3 (anh đã có sẵn tech), execute phase 4
```

→ Orchestrator skip phase 3, execute còn lại.

**Bước 4: Approval gates ở key points**

Orchestrator pause ở mỗi major decision:
```
🤖 Orchestrator: Phase 1 done. Kết quả:
- Niche: IELTS Speaking 6.5-7.5 cho người đi làm
- Top competitor: Maya (790K)
- Recommended price: 699K (undercut + bonus stack)

Continue phase 2? [yes/no/edit]
```

**Bước 5: Synthesize unified output cuối**

Sau khi tất cả phases done:
```
✅ Launch ready report:
- Product: IELTS Speaking 30 ngày — 699K
- Sales page: https://vercel.app/ielts-speaking
- FB Ads: 3 ad sets ready, budget 5M/day
- Day 1 forecast: 8-15 orders (based on baseline ROAS)

Action items cho anh chị:
1. Record founder video (script đã save tại plans/scripts/founder-video.md)
2. Trigger FB Ads at 8 AM tomorrow
3. Monitor /agent-daily-report — first 3 days critical
```

### 💡 Real-world example

**Input:**
```
/agent-orchestrate Tại sao tuần này revenue drop 35% so với tuần trước?
```

**Conversation flow:**
```
🤖 Orchestrator: Em diagnose multi-domain issue. Route plan:

1. /agent-anomaly-check sales-drop (find immediate cause)
2. /agent-weekly-review ads (analyze 7-day ad performance)
3. /agent-optimize funnel (check landing page CR)

Approve? [yes]

Anh chị: yes

[Phase 1 — 10 phút]
🤖 Anomaly Response: FB Ad winner ROAS dropped 30x → 3x. 
   Cause: Audience saturation + creative fatigue.

[Phase 2 — 15 phút]
🤖 Insights: Weekly review confirm — frequency 5.8 trên winning ad.
   3 bottom ads waste 40% budget.

[Phase 3 — 10 phút]
🤖 Funnel Agent: Landing CR normal (3.5%). Issue 100% ad-side.

✅ SYNTHESIS:
Root cause: Ad saturation, không phải funnel/landing.
Plan:
- Kill 3 bottom ads (save 40% budget)
- Refresh winner creative (3 new hooks ready)
- Add LAL 5% audience để expand reach
- Expected recovery: 5-7 ngày

Approve execute? [yes/no]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Dùng `/agent-orchestrate` cho task single-domain | Slow + overhead, dùng dedicated command nhanh hơn | Nếu biết command cụ thể → dùng trực tiếp (vd: `/agent-research` thay vì `/agent-orchestrate research IELTS`) |
| Approve all phases mà không edit | Có thể execute phase không cần (vd: setup tech khi đã có sẵn) | Always review routing plan với `route` mode trước |
| Bỏ qua approval gates | Mất control, agent có thể spend budget/resources sai | Reply explicit ở mỗi gate, đừng để default |
| Request quá vague ("help me grow business") | Orchestrator không route được, ask lại nhiều câu | Specific request: domain + goal + timeline |
| Không follow synthesis action items | Toàn bộ work waste, không execute kết quả | Sau orchestrate → ngay actions trong synthesis |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Orchestrator không identify được domain | Add context: `/agent-orchestrate [domain] [request]` (vd: ads, funnel, offer) |
| Routing đến sai agent | Override: `/agent-orchestrate route → use Offer Agent only` |
| Multi-agent workflow stuck giữa chừng | Resume: `/agent-orchestrate resume [last-phase]` |
| Approval prompt quá nhiều | Pre-approve: `/agent-orchestrate plan → auto-approve phase 1,2,4` |
| Synthesis output thiếu detail | Re-run với verbose: `/agent-orchestrate [request] --verbose` |

### 🎓 Pro tips

- **Use `route` mode đầu tiên** với task lớn — xem plan trước, edit, mới execute (tiết kiệm 30% time)
- **Single agent? Skip orchestrator** — direct command nhanh hơn 3-5x
- **Save routing plans** vào Notion — workflow library cho lần sau
- **Pre-approve safe actions** — agent execute không hỏi cho actions repeatable
- **Quarterly use** cho strategic review — orchestrator synthesize từ 5 agents thành 1 board-level report

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **Specific agent commands** | Sau khi orchestrator route → execute từng command trong plan |
| **`/agent-daily-report`** | Resume daily ops routine sau khi multi-agent task done |
| **`/agent-weekly-review`** | Document orchestrator decisions trong weekly summary |
| **`/agent-anomaly-check`** | Nếu orchestrator detect anomaly trong synthesis |
| **`/loop`** | Schedule orchestrator recurring (vd: monthly strategic review) |

### 📐 Workflow integration

```
Master Orchestration Flow:
  Anh chị request (any complexity)
       ↓
  /agent-orchestrate [request]  ← anh chị đang ở đây
       ↓
  Parse intent → Identify domain(s)
       ↓
  [Single domain?] ──Yes──→ Direct route to 1 agent
       ↓ No                       ↓
  Multi-agent workflow      [Execute 1 command]
       ↓                          ↓
  Phase 1 → Approval gate    Synthesize
       ↓
  Phase 2 → Approval gate
       ↓
  Phase 3 → Approval gate
       ↓
  ... (up to 5+ phases)
       ↓
  Synthesize unified report
       ↓
  Action items cho anh chị
       ↓
  /agent-daily-report (resume normal ops)
```
