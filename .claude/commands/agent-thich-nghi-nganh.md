---
description: 🎯 Biz Adapt — tailor toàn bộ kit content cho specific industry vertical
argument-hint: "[industry]"
---

# /biz-adapt [industry]

> **Industry Adaptation Engine** — re-skin TOÀN BỘ kit (30 agents + 44 skills + templates) cho **BẤT KỲ ngành nào** anh chị nêu. KHÔNG giới hạn ở vài vertical mẫu — chỉ cần gõ tên ngành của anh chị, em tự dựng buyer journey + objection + channel mix + pricing + voice cho ngành đó.

## Quick Examples

```
/biz-adapt spa & thẩm mỹ viện       → vertical spa/làm đẹp
/biz-adapt mỹ phẩm / skincare       → D2C beauty
/biz-adapt mẹ & bé                  → mom & baby
/biz-adapt thời trang local brand   → fashion
/biz-adapt khoá học online          → course creator
/biz-adapt phòng khám / nha khoa    → clinic (cần booking)
/biz-adapt [BẤT KỲ ngành nào của anh chị] → em tự adapt
```

> 5 template ngành dựng sẵn (F&B · Real Estate · Agency · SaaS · Course) nằm trong `automation/templates/industries/`. Ngành khác → em tạo mới on-the-fly theo cùng khung.

## Workflow

1. **Confirm vertical** — anh chị specify niche + sub-niche + region (VN / SEA / global)
2. **Pull industry context** — typical buyer journey, objection list, channel mix, AOV range
3. **Rewrite skill templates** — copy, sales-page, funnel, lead-magnet swap to vertical voice
4. **Adapt agent personas** — Sales Ops/Account Lead/Ops Lead pitch examples align với vertical pain points
5. **Localize VN examples** — pricing in VND, SePay flows, Zalo touchpoints, Vietnamese case studies
6. **Output adapted kit** trong `outputs/{industry}-kit/` folder ready-to-deploy

## Output Format

```
🎯 BIZ ADAPT — [Industry Vertical]

📦 Adapted Assets Generated
✅ Skill templates re-skinned theo ngành
✅ Agent persona examples updated theo pain ngành
✅ 12 sales page blueprints (vertical)
✅ 8 lead magnet templates
✅ 6 funnel maps (industry-specific)

🎤 Vertical Voice Profile
Tone: [trustworthy / playful / premium]
Lexicon: [10 industry terms baked in]
Buyer pain: [top 5 mapped]

💡 Industry Quick-Wins
1. [Common funnel pattern]
2. [Highest-ROI lead magnet type]
3. [Best converting offer structure]

📁 Output Location
outputs/[industry]-kit/
├── commands/ (18 adapted)
├── skills/ (18 re-skinned)
├── templates/ (vertical-ready)
└── README.md (deploy guide)

→ Test với /landing-page hoặc /sales-page action [industry-product]
```

## Integration với Other Agents

- **Offer Agent** — runs `/research` + `/competitor` on vertical first
- **Attraction Agent** — adapts funnels + content cho vertical channel mix
- **Conversion Agent** — re-writes objection handlers vertical-specific
- **Deliver Agent** — adjusts payment + delivery flows (e.g. dental needs booking, F&B needs POS)
- **Insights Agent** — sets vertical KPI benchmarks (e.g. dental LTV vs wedding one-shot)

## Next Step Recommendations

Sau khi `/biz-adapt` complete:
- `/research [adapted-niche]` — validate sub-niche với fresh data
- `/landing-page [vertical-product] [style]` — build first vertical landing page
- `/sales-pipeline weekly` — run Sales Ops + Account Lead trên vertical-adapted CRM
- `/agent-ops onboarding-flow` — Ops Lead SOP vertical-specific operations
