---
description: 🚨 Phát hiện anomaly + diagnose root cause
argument-hint: [optional: metric or scope]
---
Investigate anomalies (sales drop, traffic spike, cost surge). Systematic diagnosis + fix.

<args>$ARGUMENTS</args>

## Actions
- `[no args]` — Auto-detect + investigate any active anomaly
- `[metric]` — Investigate specific metric (e.g., "anomaly-check revenue")
- `sales-drop` — Sales dropped, find why
- `traffic-drop` — Traffic dropped
- `cpa-spike` — CPA spiked
- `conversion-drop` — CR dropped
- `quality-drop` — Engagement / bot rate degraded
- `site-broken` — Site issue

## Process
1. Activate Orchestrator Agent
2. Use `anomaly-response` skill
3. SCOPE phase: define exactly what's wrong (5 min)
4. HYPOTHESIZE phase: list likely causes ordered by likelihood (5 min)
5. INVESTIGATE phase: verify each hypothesis using specialist agents
6. ROOT CAUSE phase: pinpoint specific issue
7. FIX phase: apply solution (auto if obvious + pre-approved, else propose)
8. VERIFY phase: confirm metric recovered
9. POST-MORTEM phase: document for prevention
10. Notify via Telegram + save report

## Examples
- `/agent-anomaly-check` — Auto-detect + investigate
- `/agent-anomaly-check sales-drop` — Investigate revenue drop specifically
- `/agent-anomaly-check cpa-spike` — Find why CPA jumped
- `/agent-anomaly-check site-broken` — Vercel / Apps Script issue

## Auto-trigger
Anomaly Response can auto-trigger when:
- KPI deviates > 50% from baseline
- Multiple alarms simultaneously
- Critical threshold breached

## Tips
- Severity matters: Critical (revenue NOW) vs High (today) vs Medium (this week)
- Auto-fix only for OBVIOUS issues (rollback, resume, restore)
- Always verify fix worked (no false recoveries)
- Post-mortem helps prevent recurrence
- Document timeline for accuracy

## ✅ Next Step

After anomaly investigation:
1. **`/agent-optimize [area]`** — Fix root cause của anomaly (sales page / ads / tracking)
2. **`/agent-daily-report`** — Re-run report sau khi fix để verify resolved
3. **`/agent-orchestrate`** — Escalate complex anomalies cần multi-agent workflow

→ **Full workflow chain**: `/agent-daily-report` → **`/agent-anomaly-check`** → `/agent-optimize` → `/agent-daily-report` (verify) → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-anomaly-check` là **emergency response** của anh chị khi metric quan trọng deviation bất thường — CTR drop, CPA spike, conversion missing, traffic crash. Agent diagnose root cause, propose fix, verify recovery.

Orchestrator Agent dùng framework 7 phases:
1. **SCOPE** — Define chính xác cái gì wrong
2. **HYPOTHESIZE** — List nguyên nhân khả thi (ordered by likelihood)
3. **INVESTIGATE** — Verify từng hypothesis qua specialist agents
4. **ROOT CAUSE** — Pinpoint vấn đề cụ thể
5. **FIX** — Auto-apply (nếu obvious) hoặc propose
6. **VERIFY** — Confirm metric đã recover
7. **POST-MORTEM** — Document để prevent recurrence

### ⏱️ Thời gian

**10-30 phút** (depending on severity)
- Critical (revenue NOW): 10 phút auto-fix
- High (today): 20 phút investigate + fix
- Medium (this week): 30 phút deep dive

### 📋 Khi nào dùng

✅ **Dùng khi:**
- `/agent-daily-report` show anomaly section có alarm
- Revenue drop > 30% so với hôm trước
- CPA spike > 50% so với baseline
- CTR/CR sụt đột ngột
- Site bị down hoặc payment fail
- Multiple alarms cùng lúc

❌ **KHÔNG dùng khi:**
- Single-day fluctuation normal (< 20% deviation — đợi 2 ngày confirm trend)
- Planned change (anh chị vừa launch creative mới — đợi 48h learning phase)
- Holiday/weekend natural drop

### 🚀 Step-by-step walkthrough

**Bước 1: Trigger investigation theo scope cụ thể**

Auto-detect mọi anomaly active:
```
/agent-anomaly-check
```

Hoặc target metric cụ thể:
```
/agent-anomaly-check sales-drop      # Revenue giảm
/agent-anomaly-check traffic-drop    # Traffic giảm
/agent-anomaly-check cpa-spike       # CPA tăng
/agent-anomaly-check conversion-drop # CR giảm
/agent-anomaly-check site-broken     # Site issue
```

**Bước 2: SCOPE phase (5 phút) — agent ask anh chị qualify**

```
🤖 Orchestrator: Em detected revenue drop 35% hôm qua. Em hỏi nhanh:

1. Drop bắt đầu lúc nào? (đột ngột hay từ từ?)
2. Channel nào ảnh hưởng nhất? (FB / TikTok / Organic?)
3. Có change gì gần đây không? (creative, landing, price, ad set?)
4. Severity: Critical (cần fix NOW) / High (today) / Medium (this week)?
```

**Bước 3: HYPOTHESIZE phase (5 phút) — agent list nguyên nhân**

```
🤖 Orchestrator: Em list 5 hypothesis theo thứ tự likelihood:

1. [70%] FB Ad fatigue — creative chạy 14+ ngày, CTR drop
2. [60%] Landing page broken — Clarity dead-click rate ▲ 40%
3. [40%] Pixel tracking lost — GA4 events mismatch với FB
4. [30%] Audience saturation — frequency > 4.5
5. [20%] Competitor launch — Maya/NCT vừa drop giá

→ Em investigate hypothesis #1 + #2 trước (likelihood cao nhất).
```

**Bước 4: INVESTIGATE phase (10 phút) — agent verify từng cái**

Agent dùng specialist agents để check:
- FB Ads Agent → verify CTR/frequency/creative fatigue
- Funnel Agent → verify landing page load + Clarity heatmap
- Tracking Agent → verify Pixel + GA4 events firing

**Bước 5: ROOT CAUSE + FIX phase**

```
🤖 Orchestrator: ✅ ROOT CAUSE confirmed:

Hypothesis #2 win: Landing page broken
- Clarity dead-click rate ▲ 40% trên CTA "Mua ngay"
- Sepay payment iframe load fail trên mobile Chrome
- Issue bắt đầu sau khi anh chị update landing 18/05

🔧 FIX (auto-apply nếu approve):
1. Rollback landing về version cũ (16/05)
2. Re-deploy qua Vercel
3. Test SePay flow manual

Approve auto-fix? [yes/no]
```

**Bước 6: VERIFY phase (sau 30 phút)**

Agent re-check metric sau 30 phút:
```
🤖 Orchestrator: ✅ VERIFY passed:
- Landing rollback successful
- SePay test order completed (200 OK)
- Clarity dead-click rate dropped to baseline
- 3 orders đã processed trong 20 phút sau fix

🎯 Anomaly RESOLVED. Revenue đang recover.
```

**Bước 7: POST-MORTEM (5 phút)**

Agent generate document:
```
📝 POST-MORTEM — Revenue Drop 21/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━
Timeline: 18/05 update landing → 19/05 revenue drop start → 21/05 detect
Root cause: SePay iframe broken trên mobile Chrome (CSP header issue)
Fix: Rollback v3 → v2 + add Chrome mobile to test checklist
Prevention: Add automated SePay flow test trước mỗi deploy
```

### 💡 Real-world example

**Input:**
```
/agent-anomaly-check cpa-spike
```

**Conversation flow:**
```
🤖 Orchestrator: CPA spike confirmed: 165K → 380K (▲ 130%).

SCOPE: Bắt đầu 19/05, ảnh hưởng FB Ads (TikTok normal).
HYPOTHESIZE: 
  #1 [80%] Audience overlap (3 ad sets target cùng LAL)
  #2 [50%] Creative fatigue (winning ad chạy 21 ngày)

INVESTIGATE:
  ✅ Audience overlap = 67% (FB show overlap > 30% là cao)
  ✅ Winning ad frequency = 5.2 (saturation)

ROOT CAUSE: Audience overlap → ads tự bid against nhau
FIX: Merge 3 ad sets → 1 CBO campaign + refresh creative

Approve? [yes/no]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Panic + change 5 thứ cùng lúc | Không biết cái nào fix được, agent không learn được | LUÔN follow framework: 1 hypothesis → 1 fix → verify |
| Skip SCOPE phase, đoán nguyên nhân | Fix sai chỗ, vấn đề tái diễn | Bắt buộc qualify 4 câu trước khi hypothesize |
| Auto-fix khi chưa hiểu rõ | Rollback nhầm, mất data ngày trước đó | Auto-fix CHỈ cho obvious issues (rollback, restart) |
| Không VERIFY sau fix | False recovery — metric tưởng recover nhưng vẫn drop | Re-check sau 30 phút minimum |
| Skip POST-MORTEM | Lỗi tái diễn 2-3 tuần sau | Document EVERY anomaly, build playbook |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Agent không detect được anomaly | Lower threshold: `/agent-anomaly-check setup --threshold 30%` |
| Multiple anomalies cùng lúc, không biết priority | Reply Critical vs High vs Medium — agent prioritize Critical trước |
| Root cause confidence < 50% | Agent sẽ propose A/B test thay vì fix vội — đợi data |
| Fix không recover metric | Re-run với hypothesis tiếp theo: `/agent-anomaly-check --next-hypothesis` |
| Post-mortem quá general | Add detail: `/agent-anomaly-check --post-mortem detailed` |

### 🎓 Pro tips

- **Severity matters** — Critical = revenue NOW, fix ngay không qualify nhiều; Medium = qualify kỹ
- **Don't auto-fix everything** — Save auto-fix cho 3 cases: rollback, restart service, restore config
- **Document timeline chính xác** — When started / detected / fixed — post-mortem mới valuable
- **Build anomaly playbook** sau 5-10 cases — common patterns trong business của anh chị
- **Pre-set auto-rules** sau 2 tháng — agent tự fix recurring issues (vd: ad fatigue → auto refresh)

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-optimize [area]`** | Fix root cause của anomaly (sales page / ads / tracking) |
| **`/agent-daily-report`** | Re-run report sau khi fix để verify resolved |
| **`/agent-orchestrate`** | Escalate complex anomalies cần multi-agent workflow |
| **`/agent-weekly-review`** | Add anomaly vào weekly summary để track pattern |
| **`/agent-fb-ads diagnose`** | Nếu anomaly là FB Ads-specific |

### 📐 Workflow integration

```
Anomaly Response Flow:
  /agent-daily-report → detect anomaly
       ↓
  /agent-anomaly-check [scope]  ← anh chị đang ở đây
       ↓
  SCOPE → HYPOTHESIZE → INVESTIGATE
       ↓
  ROOT CAUSE confirmed
       ↓
  [Auto-fix obvious?] ──Yes──→ Apply fix
       ↓ No                         ↓
  /agent-optimize [area]            VERIFY (sau 30 phút)
       ↓                            ↓
  Manual fix execute       Metric recovered?
       ↓                       ↓ Yes      ↓ No
  VERIFY  ←────────────────────┘     /agent-anomaly-check --next-hypothesis
       ↓
  POST-MORTEM document
       ↓
  /agent-daily-report (resume normal ops)
```
