# GA4 CSV Export Instructions

Step-by-step guide to export data from GA4 for analysis by Ads Agent (v1.0 manual).

## Pre-requisites

- GA4 property installed on your site
- Conversion events configured (see `funnel-events-setup.md`)
- At least 7 days of data
- Admin or Editor access to GA4 property

## Quick Export — Acquisition Report

### Step 1: Open GA4
Navigate to https://agent-analytics.google.com → Select your property.

### Step 2: Find Acquisition Report
Left sidebar → Reports → Acquisition → Traffic acquisition

### Step 3: Set date range
Top right corner — date picker:
- Yesterday (for daily ops)
- Last 7 days (for weekly)
- Last 30 days (for monthly)

### Step 4: Customize columns
Click "Edit comparisons" or use default. Required columns:
- Session source / medium
- Sessions
- Engaged sessions
- Engagement rate
- Conversions
- Total revenue

### Step 5: Export
Top right → Share icon → Download file → CSV

### Step 6: Format for Ads Agent
Copy CSV content into agent prompt between markers:

```
[GA4 ACQUISITION DATA]
Date,Source,Medium,Sessions,Conversions,Revenue
2026-05-15,facebook,paid,1230,18,12582000
2026-05-15,tiktok,paid,890,9,6291000
2026-05-15,google,organic,450,12,8392000
[/GA4 ACQUISITION DATA]
```

---

## Funnel Exploration Export

### Step 1: Build funnel
- Reports → Explorations → New exploration
- Technique: Funnel exploration
- Add steps (in order):
  1. page_view (landing page)
  2. scroll (50%+ depth)
  3. view_item (sales page section)
  4. begin_checkout
  5. add_payment_info
  6. purchase

### Step 2: Set date range
Same as above — match scope.

### Step 3: Export
Right click on table → Export → CSV

### Step 4: Format for agent

```
[GA4 FUNNEL DATA]
Step,Step Name,Users,Completion Rate
1,Landing page view,2570,100%
2,Scroll 50%+,1234,48%
3,Sales page view,1024,40%
4,Begin checkout,561,22%
5,Add payment info,495,19%
6,Purchase,454,18%
[/GA4 FUNNEL DATA]
```

---

## Attribution Comparison Export

### Step 1: Navigate
Reports → Advertising → Attribution → Model comparison

### Step 2: Compare models
- First user-initiated touchpoint
- Last user-initiated touchpoint
- Data-driven (recommended)

### Step 3: Export
Same process — CSV download.

### Step 4: Format for agent

```
[GA4 ATTRIBUTION DATA]
Channel,Last-touch revenue,First-touch revenue,Data-driven revenue
facebook/paid,12582000,8392000,10487000
tiktok/paid,6291000,9436000,7864000
google/organic,8392000,5594000,7193000
[/GA4 ATTRIBUTION DATA]
```

---

## Cohort Analysis Export

### Step 1: Build cohort
- Reports → Explorations → New → Cohort exploration

### Step 2: Configure
- Cohort inclusion: First touch
- Return criteria: Purchase event
- Cohort granularity: Weekly
- Date range: Last 12 weeks

### Step 3: Export
Same process.

### Step 4: Format

```
[GA4 COHORT DATA]
Cohort,Week 0,Week 1,Week 4,Week 8,Week 12
2026-W08,100,15,12,8,7
2026-W09,100,18,14,10,9
2026-W10,100,12,9,7,6
[/GA4 COHORT DATA]
```

---

## Tips for Clean Exports

### Time zone
- Set GA4 to Asia/Ho_Chi_Minh (Admin → Property settings → Reporting time zone)
- Otherwise reports off by 12 hours

### Currency
- Set to VND (Admin → Property settings → Currency)
- Otherwise revenue shown in USD (wrong values)

### Filter spam
- Set up filters to exclude bot traffic
- Admin → Data settings → Data filters

### Sampling warning
- GA4 may sample data on large date ranges
- If "this report is based on X% of sessions" warning → reduce date range or upgrade to GA4 360

### Limited rows
- GA4 free max 10,000 rows per export
- For larger datasets, segment by date or source

---

## Automation Options (v2.0 roadmap)

When ready to automate (after 30M+ VND/month ad spend):

### Option A: Google Sheets connector
- GA4 → Sheets via Add-on "GA4 Reports Builder"
- Schedule daily refresh
- Agent pulls from Sheet (still v1.0-ish)

### Option B: GA4 Data API
- Full automation, no manual export
- Requires: GCP project + API enabled + credentials
- Set up Apps Script or Vercel Function for scheduled pulls
- See `ads-optimization-workflow.md` migration section

### Option C: Looker Studio
- Build dashboard, screenshot daily
- Simple but visual
- Not great for agent analysis (text > image)

---

## Common Export Issues

### "Export button greyed out"
- Need at least Viewer permission
- Some reports require Property Admin

### "CSV has weird characters"
- Open in Google Sheets (not Excel) — handles UTF-8 properly
- Or paste directly into agent prompt

### "Numbers don't match SePay"
- Expected — GA4 misses 5-10% due to ad blockers
- If gap > 15%, check tracking implementation

### "Empty cells in CSV"
- Some metrics not available for all rows
- Treat as 0 unless metric explicitly nullable

### "Custom dimensions missing"
- Need to create custom dimensions in GA4 first
- Standard exports only include built-in fields

---

## Recommended Export Cadence

### Daily (5 min)
- Acquisition CSV (yesterday)
- Conversions summary

### Weekly (15 min)
- Acquisition CSV (last 7 days)
- Funnel CSV
- Top pages report

### Monthly (30 min)
- Acquisition CSV (last 30 days)
- Attribution comparison
- Cohort analysis
- LTV report
- Channel performance trend
