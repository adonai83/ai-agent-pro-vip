# Spark Ads Setup Guide

Boost organic TikTok content into ads. Higher ROAS than traditional TikTok ads.

## What are Spark Ads

Spark Ads = take an existing organic TikTok post and boost it as paid ad.

### Why Spark > Traditional Ads

| Metric | Spark Ads | Traditional |
|--------|-----------|-------------|
| CTR | +20-40% higher | baseline |
| CPA | -20-30% lower | baseline |
| ROAS | +30-50% better | baseline |
| Engagement quality | Real likes/comments | Limited |
| Comments persist | Yes (organic comments) | No (cleared) |

### How it works
- Find organic post that's getting traction
- Use Spark Ads to amplify reach
- Post stays on creator's profile
- Engagement (likes, comments) accumulates on original post
- Profile growth + paid traffic

---

## Prerequisites

### 1. TikTok account (Business or Personal)
- Switch to Business: Profile → Settings → Manage account → Switch to Business
- Pick category matching your brand

### 2. TikTok Ads Manager account
- Visit https://ads.tiktok.com
- Sign up
- Verify business

### 3. Spark Ads access enabled
- TikTok Business Center → Assets → Authorize creators
- OR creators authorize via TikTok app

---

## Setting Up Spark Ads

### Path A: Boost Your Own Content

#### Step 1: Find candidate post
Criteria:
- Organic views: 1,000+ (proves resonates)
- Engagement rate: 5%+ (likes/views)
- 3-second view rate: 60%+
- Comments: Positive sentiment
- Relevant to your offer

#### Step 2: Get authorization code
In TikTok app on the post:
- Tap "..." → Share → Ad authorization
- Toggle on "Ads authorization"
- Copy authorization code

#### Step 3: Use in Ads Manager
TikTok Ads Manager → Create Campaign:
- Campaign objective: Conversions
- Ad group setup: target audience, budget
- Ad creation: Use existing post → Paste authorization code
- Add conversion tracking

#### Step 4: Launch
Standard ad approval process (1-24 hours).

### Path B: Boost Creator Content (UGC)

#### Step 1: Find creator
- Vietnamese micro-influencer 5k-50k followers in your niche
- Engaged audience matching your target
- Recent posts performing well

#### Step 2: Negotiate
- DM offering paid collaboration
- Cost: 1-5M VND per video for VN micro-influencer
- Terms: They post organically + give Spark Ads authorization

#### Step 3: Get authorization
- Creator provides Spark Ads code
- You boost as paid ad
- Original post on their profile

#### Path B math:
- Pay creator 2M VND for video
- Spark Ad spend 10M VND
- If ROAS 4x = 40M revenue
- Net profit: 28M
- Cheaper than producing yourself

---

## Spark Ads Strategy

### Step 1: Build organic content pipeline
- Post 3-5 TikToks per week organically
- Test different hooks, angles
- Identify winners (1k+ views, 5%+ engagement)

### Step 2: Boost winners
- After post hits 1k views organically (proven)
- Apply Spark Ads + budget
- Continue to grow paid + organic together

### Step 3: Iterate
- Find pattern of winning organic posts
- Make MORE of those
- Build Spark Ads pipeline (5-10 candidates per month)

### Step 4: Compound effect
- Organic post → Spark Ad → More followers → Better organic reach
- Each Spark Ad builds your channel
- Eventually: organic carries half the load

---

## Best Practices

### 1. Don't Spark Ads everything
- Test organic FIRST
- Only Spark posts with proven engagement
- Spark Ads on low-engagement post = waste

### 2. Test multiple Sparks simultaneously
- 5 Spark candidates × 200k/day = 1M/day testing
- After 5 days, kill bottom 3, scale top 2

### 3. Refresh Spark cycle
- TikTok creative fatigues fast (3-7 days)
- Have 5+ Spark candidates ready monthly
- Rotate: kill old, launch new

### 4. Cross-pollinate with traditional ads
- Use Spark Ads insights (which posts work) to inform new creative
- Don't run ONLY Spark or ONLY traditional — mix

### 5. Use creator's voice, not corporate brand voice
- Spark Ads work because they feel native
- Don't add corporate logos / branding to Spark content
- Let creator's authentic voice carry it

---

## Spark Ads vs UGC Ads

### Spark Ads (post lives on profile)
- Pros: Organic-feeling, comments accumulate, builds profile
- Cons: Tied to creator's account, if they delete, ad gone

### UGC Ads (creator gives raw video file)
- Pros: You own the file, no dependency
- Cons: Doesn't feel as organic, no comment context

### Recommended approach
- Start with Spark Ads (lower friction)
- For top performers, also get raw file for backup
- Have both versions: Spark + traditional UGC ad

---

## Common Spark Ads Mistakes

### Mistake 1: Spark too soon
- Post had 200 views organically → Sparked → wasted budget
- Wait for organic validation (1k+ views minimum)

### Mistake 2: Wrong creator
- Spark Ads from creator whose audience ≠ your target
- Result: high engagement, low conversion
- Vet creator's audience before partnership

### Mistake 3: Over-spending too fast
- 50M/day on single Spark on day 1
- Reset learning, performance drops
- Ramp gradually: 200k → 500k → 1M → 2M

### Mistake 4: Same Spark for too long
- TikTok content fatigues faster than FB
- Refresh every 7-10 days minimum
- Have pipeline of new Spark candidates

### Mistake 5: No conversion tracking
- Spark Ads need TikTok Pixel for proper attribution
- Set up Pixel BEFORE launching Spark Ads

---

## TikTok Pixel Setup

### Step 1: Create Pixel
TikTok Ads Manager → Assets → Events → Web Events → Setup

### Step 2: Install on website
Add to `<head>` of all pages:

```html
<script>
!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://agent-analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
  ttq.load('YOUR_PIXEL_ID');
  ttq.page();
}(window, document, 'ttq');
</script>
```

### Step 3: Track events
Same events as GA4 (purchase, add_to_cart, etc.):

```html
<button onclick="trackPurchase()">Buy Now</button>
<script>
function trackPurchase() {
  ttq.track('CompletePayment', {
    value: 699000,
    currency: 'VND'
  });
}
</script>
```

### Step 4: Verify
- TikTok Events Manager → Test events
- Trigger event on website
- Should see in TikTok dashboard within 5 min

---

## Scaling Spark Ads

### Phase 1: Initial Spark (200k-1M/day)
- 1-3 Spark candidates
- Each 200k-500k/day
- Find winning patterns

### Phase 2: Scale winners (1-5M/day)
- Top Sparks: 1-2M/day each
- Add new audiences (LAL of viewers)
- Refresh weekly

### Phase 3: Volume scaling (5-20M/day)
- Multiple winning Sparks running
- Mix Spark + traditional ads
- Daily new creative pipeline

### Phase 4: Mature (20M+/day)
- 10+ winning Sparks rotated
- Multiple creator partnerships
- Diversified across audiences

---

## Spark Ads Cost Structure

### What you pay
- Ad spend (to TikTok platform)
- Creator fee (if UGC partnership)

### What you don't pay
- TikTok doesn't charge "boost fee" like FB
- Just standard CPM/CPC like any TikTok ad

### Typical VN math
- Spark Ad CPM: 30-80k VND (lower than traditional 60-100k)
- Spark Ad CPC: 4-12k VND
- Spark Ad CPA: 150-300k VND (digital products)
- ROAS: 3-5x typical, up to 8-10x for top Sparks
