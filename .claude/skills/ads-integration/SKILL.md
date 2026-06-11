---
name: ads-integration
description: "Two-layer integration for Ads Agent — (1) Install tracking pixels on user's site, (2) Set up API tokens / Claude Chrome extension to read analytics data. Gates the optimization workflow: agent does not analyze until both layers are validated."
version: 1.0.0
category: ads
tags: [tracking, integration, ga4, clarity, facebook-ads, tiktok-ads, api-tokens, chrome-extension]
---

# Ads Integration Skill

## Why This Skill Exists

Ads Agent analyzes data from GA4, Microsoft Clarity, Facebook Ads, and TikTok Ads. But before analysis is possible, TWO layers must be in place:

### Layer 1: Tracking
Install pixels/scripts on the user's site so data flows INTO each platform.
- GA4 tracking code → captures sessions, conversions
- Microsoft Clarity → captures session recordings, heatmaps
- Facebook Pixel → captures FB ad attribution
- TikTok Pixel → captures TikTok ad attribution

### Layer 2: Integration (Data Access)
Give Claude access to READ data from each platform.
- Clarity → API token
- Facebook Ads → Marketing API token
- TikTok Ads → Marketing API token
- GA4 → Claude in Chrome browser extension (reads dashboard directly)

**Both layers required**. Without tracking, no data exists. Without integration, Claude can't read the data.

## When to Use This Skill

Activate when:
- User asks for ads analysis but tracking unclear
- User asks `/agent-integration` command
- Before any `/agent-fb-ads optimize`, `/agent-tiktok-ads optimize`, `/agent-ga4`, `/agent-clarity` command runs
- User reports "Ads Agent gives generic advice" (likely no real data access)
- New user setup — first time using Ads Agent

## The Gate Protocol

**Before any ads analysis**, agent MUST:

```
STEP 1: Check tracking status
├── Ask: "Anh đã cài tracking trên site chưa?"
├── If NO → Guide through tracking install (Layer 1)
└── If YES → proceed to Step 2

STEP 2: Verify tracking is working
├── Ask: "Em check tracking validation rồi đúng không?"
├── If NO → Run validation checks
└── If YES → proceed to Step 3

STEP 3: Check integration status
├── Ask: "Anh đã có API tokens hoặc Claude Chrome extension setup chưa?"
├── If NO → Guide through token setup (Layer 2)
└── If YES → proceed to Step 4

STEP 4: Validate data access
├── Test: pull sample data from each platform
├── If FAIL → debug integration
└── If PASS → READY for analysis

STEP 5: Confirm with user
├── "Tracking ✅ Integration ✅ — em bắt đầu phân tích nhé?"
└── If user confirms → run requested analysis
```

**Never skip this gate.** Generic advice without real data is worthless and damages trust.

## Two-Layer Architecture

```
┌─────────────────────────────────────────────┐
│  LAYER 1: TRACKING (Pixels on User's Site)   │
│                                                │
│  Sales page ─────┐                            │
│  Landing page ───┼──→ GA4 tracking script    │
│  Checkout ───────┼──→ Microsoft Clarity script│
│  Thank you ──────┼──→ Facebook Pixel         │
│                  └──→ TikTok Pixel            │
│                                                │
│  Data flows INTO platforms                     │
└─────────────────────────────────────────────┘
            ↓
┌─────────────────────────────────────────────┐
│  LAYER 2: INTEGRATION (Data Access)          │
│                                                │
│  GA4 ─────────→ Claude Chrome extension      │
│                 (reads dashboard directly)     │
│                                                │
│  Clarity ─────→ API token + Project ID        │
│  FB Ads ──────→ Marketing API access token    │
│  TikTok Ads ──→ Marketing API access token   │
│                                                │
│  Claude can now READ from platforms            │
└─────────────────────────────────────────────┘
            ↓
┌─────────────────────────────────────────────┐
│  LAYER 3: AGENT ANALYSIS                      │
│                                                │
│  /agent-fb-ads optimize  → reads → recommends      │
│  /agent-tiktok-ads ...   → reads → recommends      │
│  /agent-ga4 funnel       → reads → identifies     │
│  /agent-clarity audit    → reads → suggests fixes  │
└─────────────────────────────────────────────┘
```

## Reference Files

- **`references/tracking-installation-guide.md`** — Install all 4 tracking pixels on site
- **`references/tracking-validation-checklist.md`** — Verify everything captures data
- **`references/pixel-codes-library.md`** — All ready-to-copy pixel snippets (Meta, TikTok, GA4, Clarity + Conversions API + GTM)
- **`references/api-token-setup-guide.md`** — Get tokens for Clarity, FB, TikTok
- **`references/ga4-via-claude-chrome.md`** — Use Claude in Chrome extension for GA4
- **`references/integration-readiness-gate.md`** — Full gate protocol with checks

## Approach for VN Solopreneur

### Recommended path (simplest)
1. **Day 1**: Install all 4 tracking pixels (1-2 hours)
2. **Day 2**: Run validation tests (30 min)
3. **Day 3**: Get API tokens (1 hour)
4. **Day 4**: Install Claude Chrome extension for GA4 (15 min)
5. **Day 5**: First analysis run with full data access

### What it costs
- Tracking pixels: **0đ** (all free)
- API tokens: **0đ** (free tier sufficient for most)
- Claude Chrome extension: depends on Claude subscription
- **Total infra cost**: 0-500k/month

## Quality Standards

Before considering integration "complete":

- [ ] All 4 pixels installed and firing
- [ ] Test purchase tracked in all 4 platforms
- [ ] API tokens stored securely (not in code, not in git)
- [ ] Claude Chrome extension authorized for GA4
- [ ] Sample data pull successful for each platform
- [ ] Numbers reconcile (GA4 ≈ FB ≈ SePay within 10-15%)
- [ ] User confirms understanding of what each platform tracks
- [ ] User aware of token rotation schedule (90 days for security)

## Integration with Other Skills

### Activates this skill
- `fb-ads-optimizer` — before any FB analysis
- `tiktok-ads-optimizer` — before any TikTok analysis
- `ga4-integration` — before any GA4 query
- `clarity-heatmap` — before any Clarity insight pull
- `ads-creative-generator` — before generating data-driven briefs

### Provides data TO
- All Ads Agent sub-skills
- `optimization-advisor` skill (cross-platform insights)
- `revenue-report` skill (attribution)

## Vietnamese Market Considerations

### What's free for VN solopreneur
- GA4 (free up to 10M events/month)
- Microsoft Clarity (free forever)
- Facebook Pixel (free, included with FB Business)
- TikTok Pixel (free, included with TikTok Ads)
- Claude Chrome extension (with Claude subscription)

### What's not free
- GA4 Data API at high volume (very rare for VN solopreneur)
- TikTok Marketing API approval (free but lengthy approval process)
- FB Marketing API approval (similar)

### VN-specific tips
- Test trackers with Vietnam IP (VPN to US can throw off data)
- VN ad blockers more common → 10-15% data loss expected
- Some banking apps strip UTM params → can affect attribution
- Test on Zalo in-app browser separately (often broken)

## Common Mistakes to Avoid

1. **Skipping tracking installation** — agent gives advice based on no data
2. **Hardcoding tokens in code** — major security risk
3. **Not validating tracking before launching ads** — first 30 days of ad spend lost
4. **Forgetting to set up cookie consent** — VN Decree 13/2023 compliance
5. **Using FB Pixel ID for TikTok** — common copy-paste error
6. **Not testing purchase event** — most critical event, easy to mis-implement
7. **Token rotation neglect** — security risk, eventual expiry breaks integration

## Quick Status Check

User can ask agent any time: "Integration status?"

Agent responds with:
```
🟢 Tracking installed:
   - GA4: ✅ (validated [date])
   - Clarity: ✅ (validated [date])
   - FB Pixel: ✅ (validated [date])
   - TikTok Pixel: ✅ (validated [date])

🟢 Integration ready:
   - GA4: ✅ Claude Chrome ext authorized
   - Clarity: ✅ API token configured
   - FB Ads: ✅ API token configured
   - TikTok Ads: ✅ API token configured

✅ Ready for analysis — anh chạy /agent-fb-ads optimize?
```

OR

```
🟡 Setup incomplete:
   - Tracking: 3/4 installed (TikTok pending)
   - Integration: 2/4 ready (FB + TikTok tokens missing)

Em cần:
1. Anh cài TikTok Pixel (xem tracking-installation-guide)
2. Anh get FB Marketing API token (xem api-token-setup-guide)
3. Anh get TikTok Marketing API token

Anh muốn em guide từng bước không?
```
