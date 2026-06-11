# Data Ops — Data Ops Prompt Library

## 🔄 Daily ETL Refresh
```
Data Ops, refresh all data sources 7AM:
- Meta Ads API (hourly delta)
- TikTok API (nếu connected)
- GA4 Data API (yesterday's session)
- SePay archive (last 24h)
Report freshness + quality + anomalies.
```

## 🚨 Pipeline Health Check
```
Data Ops, diagnose pipeline:
- Last successful sync per source
- Error rate 24h
- Data completeness % per critical field
- Recommend fixes for any source &lt;95% health
```

## 🔌 New Source Integration
```
Data Ops, integrate [source name] vào pipeline:
- API auth method
- Required env vars
- Refresh frequency
- Schema map to existing tables
- Dashboard integration plan
```

## 🧹 Data Quality Audit
```
Data Ops, run quality audit on orders archive:
- Duplicate transaction_ids
- Missing required fields
- Outliers (amount &gt;5M hoặc &lt;1K)
- Cross-source mismatches (SePay vs Redis)
Output: issues + auto-fix vs manual flag.
```

## 📊 Aggregation Refresh
```
Data Ops, refresh rolling aggregations:
- 7d/14d/30d metrics
- Cohort tables (monthly join)
- Channel attribution rollup
Push to dashboards + invalidate cache.
```

## 🔍 Discrepancy Investigation
```
Data Ops, investigate discrepancy:
- Source A reports X
- Source B reports Y
- Diff: Z%
Hypothesis cause + recommend reconciliation approach.
```

## 📅 Backfill Historical Data
```
Data Ops, backfill orders archive cho period [start - end]:
- Pull from SePay API (paginated)
- Reconcile with existing archive
- Flag duplicates
- Update Redis + Sheets
```

## 🎯 Custom Aggregation Request
```
Data Ops, build custom aggregation cho Growth Lead's strategy review:
- Cohort: customers joined [month]
- Metrics: M1/M3/M6 retention, LTV, CAC
- Segmentation: by channel + product tier
Output: clean table ready cho Analyst analysis.
```
