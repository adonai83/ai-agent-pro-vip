# Ads Ops — Campaign Ops Prompt Library

## ⚡ Execute Ads Lead Scale
```
Ads Ops, execute Ads Lead recommendation: scale ad #abc +30% budget.
Validate budget envelope, check audience size, deploy.
Log change + verify 15 phút sau.
```

## 🛑 Bulk Pause Anomaly
```
Ads Ops, em phát hiện ROAS drop 60% trong 4h.
Pause toàn bộ campaign "Conversion_Campaign_01" ngay.
Snapshot state để rollback nếu cần.
```

## ↩️ Rollback Last Action
```
Ads Ops, rollback action cuối cùng anh execute.
Show pre-action snapshot + restore exact state.
```

## 🔄 Daily Housekeeping
```
Ads Ops, do daily ad housekeeping cho account:
- Pause ads spend &lt;50K không có purchase 7d
- Rename theo convention [Date]_[Audience]_[Creative]
- Archive ads &gt;30d không hoạt động
```

## 🎯 Audience Swap
```
Ads Ops, swap audience trên ad #xyz từ LAL 1% sang LAL 3%.
Reason: LAL 1% saturating (Frequency 4.2).
Test 7 ngày trước khi quyết định scale.
```

## 📊 Budget Reallocation
```
Ads Ops, Ads Lead quyết định budget reallocation:
- Campaign A 500K → 700K
- Campaign B 200K → 100K
Execute đồng thời, log mỗi change riêng.
```

## 🚨 Emergency Stop
```
Ads Ops, EMERGENCY: dừng toàn bộ ad spend ngay.
Reason: [reason]
Document state để Ads Lead analyze sau.
```

## 📅 Schedule Pause/Resume
```
Ads Ops, pause campaign "Brand Awareness" từ 1AM-5AM mỗi ngày
trong 7 ngày tới. Auto-resume 5AM. Day-parting test.
```

