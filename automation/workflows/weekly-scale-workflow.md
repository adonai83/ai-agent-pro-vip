# 📅 Weekly Scale Workflow — Thứ 2 Mỗi Tuần

> Comprehensive weekly review + scale/kill/test playbook.

## Workflow Sequence

```
[Monday 8AM Cron]
    ↓
1. Data Ops: Pull 7d data + clean
    ↓
2. Analyst: Cohort retention M0/M1/M3
    ↓
3. Ads Lead: Ad-level performance ranking
    ↓
4. CRO Lead: Weekly funnel evolution
    ↓
5. Growth Lead: Synthesize → weekly playbook
    ↓
6. Ads Ops: Validate execution plan + budget envelope
    ↓
[Weekly Playbook PDF + Telegram + Email]
```

## Schedule

```
URL: /api/auto-weekly-optimize?key=YOUR_KEY&brand=BRAND_ID
Cron: 0 1 * * 1   (Monday 8AM VN = 1 UTC)
```

## Output Format

### Weekly Playbook Template

```markdown
# 📅 WEEK [N] PLAYBOOK · [Date Range]

## 📊 Week Summary
| Metric | This Week | Prev Week | Δ |
|--------|-----------|-----------|---|
| Revenue | 14.3M | 12.1M | +18% |
| Spend | 3.2M | 3.5M | -9% |
| ROAS | 4.5x | 3.5x | +29% |
| Orders | 21 | 19 | +11% |
| CPA | 152K | 184K | -17% |

## 🎯 ADS LEAD'S DECISIONS

### SCALE (3 ads)
1. Ad #A — ROAS 5.2x, Freq 1.8 → +30% budget
2. Ad #B — ROAS 4.1x, scaling room → +20% budget
3. Ad #C — emerging winner → +50% budget cap 200K

### KILL (2 ads)
1. Ad #X — ROAS 1.2x 5 days, kill ngay
2. Ad #Y — CTR drop 60% từ peak, fatigue

### TEST (1 new)
- LAL 3% từ 23 buyers + interest stack "Solopreneur VN"

## 🔍 CRO LEAD'S FUNNEL FIX

Top bottleneck: LP View → ATC drop 35%
Quick win: Move testimonials above fold (deploy now)
A/B test (14 days): 8-field form vs 4-field form

## 📊 ANALYST'S CHANNEL ROI

True ROAS this week:
- Meta: 3.4x (reported 4.5x — over-credited 24%)
- TikTok: not connected
- Direct: 12% sales

Recommend: connect TikTok API trong tuần này.

## 🚀 GROWTH LEAD'S WEEKLY PLAYBOOK

Acquisition: Launch TikTok Ads (30% Meta budget)
Conversion: Deploy hero testimonials + form A/B
Retention: Day 7 email sequence active

## 📋 ACTION ITEMS (priority)

| # | Action | Owner | Day |
|---|--------|-------|-----|
| 1 | Scale 3 ads +30% | Ads Ops | Mon AM |
| 2 | Kill 2 ads | Ads Ops | Mon AM |
| 3 | Hero testimonial deploy | CRO Lead | Tue |
| 4 | TikTok API connect | Data Ops | Wed |
| 5 | Launch TikTok test campaign | Ads Ops | Thu |
| 6 | Review Day 7 email | Email Ops | Fri |

Confidence: HIGH (4/4 personas agreed)
Re-evaluate: Next Monday
```

## Confidence Scoring

| Score | Criteria |
|-------|----------|
| **HIGH** | 4/4 personas align + >50 conversions data |
| **MEDIUM** | 3/4 align OR 10-50 conversions |
| **LOW** | Mixed signals OR <10 conversions |

LOW → delay execution, gather more data 1 tuần nữa.

## Delivery

- Telegram: concise summary (mobile-friendly)
- Email: full markdown + PDF attachment
- Google Sheets: action items logged
- Optional: Slack channel mention nếu team

---

🐹 Growth Lead lead. Ads Lead/CRO Lead/Analyst/Ads Ops co-sign actions.
