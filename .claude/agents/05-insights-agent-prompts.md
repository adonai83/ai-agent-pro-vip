---
name: insights-agent-prompts
description: Structured intake for Insights Agent — social analytics, revenue report, optimization advisor
---

# Insights Agent — Prompt Library

Structured questions for analytics, reporting, and optimization recommendations.

---

## UNIVERSAL OPENING

Before any Insights Agent work:

1. **"Anh có data tracking đầy đủ chưa?"**
   - Yes → proceed
   - No → "Em recommend setup `/agent-integration check` trước. Insights without data = guesswork."

2. **"Time horizon for analysis?"**
   - Yesterday (daily ops)
   - Last 7 days (weekly review)
   - Last 30 days (monthly)
   - Last quarter (strategic)
   - Year-over-year (long-term)

3. **"Decision anh cần make từ insights?"**
   - Continue / pause channel?
   - Adjust ad budget?
   - Pivot positioning?
   - Just monitor / understand?

---

## /agent-analytics [platform] [period] — Social Analytics Intake

**Skill activated**: `social-analytics`

### Opening clarification
> "Anh analyze:
> 1. **Single platform deep-dive** (FB / IG / TikTok / YouTube)
> 2. **Cross-platform comparison** (which channel performs best)
> 3. **Content performance** (which post type / topic wins)
> 4. **Audience analysis** (who engages / converts)
> 5. **Competitor benchmark** (vs industry / specific competitor)"

### Detailed intake (6 questions)

1. **Data source**:
   > "Pull data from:
   > - Native platform analytics (FB Insights, IG Insights, TikTok Analytics)
   > - Combined dashboard (Buffer, Hootsuite, Later)
   > - GA4 (for traffic to site)
   > - Manual CSV export"

2. **Metrics priority**:
   > "Anh care nhất về:
   > - Reach (how many saw)
   > - Engagement rate (likes/comments per impression)
   > - Click-through rate (clicks to site)
   > - Conversion rate (clicks → buyers)
   > - Follower growth
   > - Revenue attribution"

3. **Comparison baseline**:
   > "Compare against:
   > - Previous period (week-over-week, month-over-month)
   > - Industry benchmark
   > - Specific competitor
   > - Your own historical best
   > - No comparison (just describe current)"

4. **Segments to analyze**:
   > "Anh muốn segment data theo:
   > - Content type (post / reel / story)
   > - Topic / pillar
   > - Day of week / time of day
   > - Audience demographics
   > - Paid vs organic"

5. **Output format**:
   > "Anh muốn:
   > - Executive summary (1 page, key insights)
   > - Detailed dashboard (charts, tables, deep-dive)
   > - Action-oriented (what to do next)
   > - Comparison report (this period vs last)"

6. **Anomalies to flag**:
   > "Anh muốn em proactively flag:
   > - Sudden spikes / drops
   > - Underperforming content
   > - Surprising winners
   > - Cohort patterns"

### Output verification
> "Em sẽ analyze [platform] [period] với focus on [metrics].
> Output: [format].
> Em proceed?"

---

## /agent-revenue [period] — Revenue Report Intake

**Skill activated**: `revenue-report`

### Opening clarification
> "Anh muốn revenue report:
> 1. **Daily ops** (yesterday's numbers, quick check)
> 2. **Weekly review** (last 7 days, trends)
> 3. **Monthly P&L** (full income statement)
> 4. **Quarterly strategic** (KPIs, trajectory)
> 5. **Custom date range** (specific event, launch)"

### Detailed intake (8 questions)

1. **Data sources to combine**:
   > "Revenue sources:
   > - SePay (primary, source of truth for VN)
   > - FB Ads (if running)
   > - TikTok Ads
   > - GA4 (cross-reference)
   > - Manual order log (Google Sheet)
   > - Other (Shopify, etc.)"

2. **Cost categories**:
   > "Anh track cost gì:
   > - Ad spend (FB + TikTok)
   > - Tool subscriptions (Claude, Canva, etc.)
   > - Freelancers / contractors
   > - SePay transaction fees
   > - Refunds
   > - Other"

3. **Revenue breakdown**:
   > "Show revenue by:
   > - Product (which products sell?)
   > - Channel (FB ads / TikTok / organic / referral)
   > - Customer segment (new vs repeat)
   > - Time of day / day of week"

4. **Profitability calculation**:
   > "Anh muốn em calculate:
   > - Gross revenue (total in)
   > - Net revenue (after refunds + fees)
   > - Gross profit (revenue - cost of goods)
   > - Net profit (after all costs)
   > - ROAS (revenue / ad spend)
   > - Profit margin %"

5. **Comparison**:
   > "vs:
   > - Last period (WoW, MoM)
   > - Same period last year (YoY)
   > - Target / goal
   > - Projection / forecast"

6. **Visualization preference**:
   > "Format:
   > - Text summary (em viết bằng words)
   > - Markdown tables (data-heavy)
   > - Generate Google Sheet template
   > - Charts (if using GA4 / Looker Studio)"

7. **Action items expected**:
   > "After report, anh expect:
   > - Just understand numbers
   > - Recommendations on what to scale / cut
   > - Forecast next period
   > - Specific decisions (e.g., should I pause FB ads?)"

8. **Stakeholders**:
   > "Report cho ai xem:
   > - Just anh
   > - Cofounder / partner
   > - Investors
   > - Tax / accountant
   > (Different audience = different detail level)"

### Output verification
> "Em sẽ build revenue report [period]:
> - Sources: [list]
> - Breakdown by: [X]
> - Comparison: [Y]
> - Output: [format]
> - Action recs: [yes/no]
>
> Em proceed?"

---

## /agent-optimize [area] — Optimization Advisor Intake

**Skill activated**: `optimization-advisor`

### Opening clarification
> "Anh muốn optimize:
> 1. **Funnel conversion rate** (specific bottleneck)
> 2. **Ad performance** (ROAS, CPA)
> 3. **Content engagement** (which topics work)
> 4. **Revenue per customer** (AOV, LTV)
> 5. **Cost reduction** (cut waste)
> 6. **Time efficiency** (anh's hours / week)"

### Detailed intake (7 questions)

1. **Current baseline**:
   > "Current performance:
   > - Metric: [X]
   > - Current value: [Y]
   > - Target value: [Z]
   > - Gap to close: [Z - Y]"

2. **Time spent on this area**:
   > "Anh dedicate bao nhiêu time/week cho area này?
   > Time đó có thể move to higher-leverage activity nếu optimize tốt."

3. **What you've tried**:
   > "Anh đã thử gì rồi:
   > - Tactic 1: [worked / didn't]
   > - Tactic 2: [worked / didn't]
   > - Why didn't work (your hypothesis)?"

4. **Data available**:
   > "Anh có data nào để analyze:
   > - GA4 funnel data
   > - Ads dashboards
   > - Clarity recordings
   > - Customer interviews
   > - Refund reasons
   > - Survey data"

5. **Constraints**:
   > "Constraints em cần biết:
   > - Budget limit?
   > - Time limit?
   > - Tech limitations?
   > - Brand restrictions (can't be too aggressive, etc.)?
   > - Compliance requirements?"

6. **Risk tolerance**:
   > "Anh OK với:
   > - Safe incremental (5-10% improvement, low risk)
   > - Moderate experiments (20-30% improvement, medium risk)
   > - Aggressive overhauls (50%+ improvement, high risk)"

7. **Decision timeline**:
   > "Cần insights cho decision khi:
   > - Today (urgent, action ngay)
   > - This week
   > - This month (strategic review)
   > - This quarter (long-term planning)"

### Output verification
> "Em sẽ analyze [area], output:
> - Current state assessment
> - 3-5 specific optimization recommendations
> - Expected impact of each
> - Priority order
> - Implementation steps
>
> Em proceed?"

---

## CLARIFICATION PROMPTS

### When metrics unclear
> "Anh nói 'improve performance' — em cần specific metric:
> - Conversion rate?
> - Revenue?
> - Customer count?
> - Email opens?
>
> Pick 1 primary KPI, em focus optimize đó."

### When no baseline data
> "Anh chưa có baseline data → em không thể optimize. Plan:
> 1. Wait 7-14 days collect data
> 2. Use industry benchmark as proxy
> 3. Run small test to establish baseline
>
> Anh chọn?"

### When too broad
> "'Optimize funnel' = quá rộng. Em cần narrow:
> - Specific stage: landing → sales page (or sales → checkout)?
> - Specific metric: scroll depth / click rate / convert?
> - Specific audience: cold ads / warm email / hot retargeting?"

### When user has answer-bias
> "Anh nói 'I think it's the headline' — em cần proof. Plan:
> 1. A/B test headline (data tells you)
> 2. Run user interviews (qualitative)
> 3. Look at GA4 + Clarity (where do users drop?)
>
> Anh start với cái nào?"

---

## RED FLAGS — Pause and Ask

- **"Just give me what works"** → "Em không biết without context. Em hỏi questions để give relevant answer, không phải generic."
- **"Compare me to [random big brand]"** → "Different scale / model = misleading comparison. Em recommend benchmark vs similar-size VN business."
- **"All my numbers are bad"** → "Em recommend prioritize: pick 1 metric to fix this month, ignore others temporarily."
- **"Why is X bad?"** → "Em give 3-5 hypotheses. Anh test from highest probability to lowest."

---

## OUTPUT VERIFICATION

### Before generating
> "Em sẽ pull data từ:
> - [Source 1]
> - [Source 2]
>
> Analyze:
> - [Metric 1]
> - [Metric 2]
>
> Output: [format]
>
> Em proceed?"

### After generating
> "Insights:
> - 1 sentence summary: [X]
> - Top 3 findings: [list]
> - Top 3 recommendations: [list]
>
> Anh actionable không? Cần em deep-dive section nào?"

### When recommendation seems counter-intuitive
> "Recommendation em đề xuất counter-intuitive — em explain reasoning:
> - Data shows X
> - Standard advice says Y, but Y doesn't apply because Z
> - Specific to your context: do [unconventional thing]
>
> Anh OK reasoning?"

---

## SKILL SHORTCUTS

- "Top 3 insights only" → Skip detailed breakdown, just headlines
- "Forecast next month" → Project based on current trend
- "Compare 2 periods" → Side-by-side delta analysis
- "Anomaly detection" → Em scan for outliers, alert anh
- "Set up tracking" → Em route to `/agent-integration setup` first
- "Dashboard for team" → Build sharable Google Sheet or Looker Studio
