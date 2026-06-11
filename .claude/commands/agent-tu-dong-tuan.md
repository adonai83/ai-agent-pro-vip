---
description: 📅 Weekly optimize Monday — scale/kill/test decisions với confidence score
argument-hint: "[brand-id]"
---

# /auto-weekly-optimize [brand-id]

> **Premium command** — Thứ 2 mỗi tuần, AI senior team review 7 ngày qua và quyết định scale/kill/test.

## Workflow

1. Pull 7-day data tất cả channels
2. Ads Lead analyze ad-level: scale/kill/test classification
3. CRO Lead audit funnel: identify top bottleneck
4. Analyst validate channel ROI: true attribution
5. Growth Lead synthesize: weekly playbook for coming week

## Output

```
📅 WEEKLY OPTIMIZE — Week [N] 2026

7-day Summary
Spend X | Revenue Y | ROAS Z | Orders N

═════════════════════════════════════
🎯 ADS LEAD'S DECISIONS
═════════════════════════════════════
SCALE (3 ads): [list with +budget %]
KILL (2 ads): [list with reason]
TEST (1 new): [LAL 3% + creative angle]

═════════════════════════════════════
🔍 CRO LEAD'S FUNNEL FIX
═════════════════════════════════════
Top bottleneck: [Step X] losing N%
Quick win: [1 deploy now]
A/B test: [2-week test, sample N]

═════════════════════════════════════
📊 ANALYST'S CHANNEL ROI
═════════════════════════════════════
True ROAS by channel:
- Meta: X.X (vs reported Y.Y)
- TikTok: Z.Z (vs reported W.W)
Action: shift N% budget from [low] to [high]

═════════════════════════════════════
🚀 GROWTH LEAD'S WEEKLY PLAYBOOK
═════════════════════════════════════
Acquisition focus: [1 thing this week]
Conversion focus: [1 thing this week]
Retention focus: [1 thing this week]

═════════════════════════════════════
📋 ACTION ITEMS (priority order)
═════════════════════════════════════
[1] [Highest ROI/effort — do Monday]
[2] [Tuesday]
[3] [Wednesday-Thursday]
[4] [Review Friday]

Confidence score: [HIGH/MEDIUM/LOW]
Re-evaluate: Next Monday
```

## Setup Schedule

cron-job.org URL:
```
https://your-domain.com/api/auto-weekly-optimize?key=YOUR_KEY&brand=BRAND_ID
```
Schedule: `0 1 * * 1` (Monday 8AM VN = 1 UTC)

## Manual Trigger

```
/auto-weekly-optimize society-automation
```

Claude sẽ:
1. Pull 7-day data
2. Run 4 persona deep analyses (Ads Lead + CRO Lead + Analyst + Growth Lead)
3. Output weekly playbook ready to execute
4. Send concise summary to Telegram

## Confidence Score Rules

- **HIGH**: All 4 personas agree + data sufficient (>50 conversions)
- **MEDIUM**: 3/4 agree OR data limited (10-50 conversions)
- **LOW**: Mixed signals OR data sparse (<10 conversions)

→ Anh chị có thể delay execution nếu LOW, gather more data 1 tuần nữa.

## Integration Required

Same as `/auto-daily-ops` plus:
- ✅ Sheet access (logging weekly metrics history)
- ⚙️ Slack webhook (optional, team review)

## Next Step

Sau khi weekly playbook approve:
- Trigger individual actions: `/auto-creative-refresh`, `/auto-audience-expand`
- Monitor progress qua `/auto-daily-ops` mỗi sáng
- Re-evaluate next Monday vs forecast

---

🐹 Growth Lead lead this command. Co-sign từ Ads Lead + CRO Lead + Analyst.
