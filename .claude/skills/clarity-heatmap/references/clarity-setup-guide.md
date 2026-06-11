# Microsoft Clarity Setup Guide

Install Clarity in 10 minutes. 100% free, no usage limits, privacy-compliant.

## Why Clarity over Hotjar/FullStory

- **Free forever** — no per-session caps
- **Unlimited sessions** — record every visitor
- **Fast** — script under 30KB
- **GDPR + Vietnam Decree 13/2023 compliant** by default
- **AI insights built-in** — auto-detects rage clicks, dead clicks, JS errors
- **No credit card** for signup

## Setup (10 minutes)

### Step 1: Create Clarity Account
- Visit https://agent-clarity.microsoft.com
- Sign in with Microsoft account (free)
- Click "+ New project"

### Step 2: Project Details
- Name: AI Agent Kit Pro
- Website URL: https://your-domain.com
- Category: Marketing
- Click "Create"

### Step 3: Install Tracking Code
Clarity gives you a snippet:

```html
<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "YOUR_PROJECT_ID");
</script>
```

Paste in `<head>` section of every page you want to track.

### Step 4: For Vercel/Next.js
In `app/layout.tsx` or equivalent:

```tsx
<head>
  <Script
    id="clarity"
    strategy="afterInteractive"
    dangerouslySetInnerHTML={{
      __html: `
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "YOUR_PROJECT_ID");
      `
    }}
  />
</head>
```

### Step 5: Verify Install
- Visit your site
- Wait 2-5 minutes
- Clarity dashboard → "Live" tab → should see your session

---

## Initial Configuration

### Privacy Settings (CRITICAL)

#### Mask sensitive fields
- Settings → Masking
- Add CSS selectors for: passwords, payment forms, personal data inputs
- Default: Clarity masks `<input type="password">` automatically

#### Right of access (compliance)
- Settings → Privacy → enable "Allow data subject requests"
- Display privacy policy link on your site

#### IP anonymization
- Already on by default
- Settings → Privacy → confirm "Disable IP collection"

### Custom Tags

Track segments by adding tags:

```javascript
// Tag user as "buyer"
clarity("set", "user_type", "buyer");

// Tag landing page version
clarity("set", "page_variant", "hero-v2");

// Tag funnel step
clarity("set", "funnel_step", "checkout");
```

Then filter in dashboard: Sessions → Filter by tag.

### User Identification (Optional)
For logged-in users:

```javascript
clarity("identify", user_id, session_id, page_id, user_name);
```

⚠️ Don't pass PII (emails, phone) — use hashed IDs.

---

## Dashboard Overview

### Top Sections

#### 1. Dashboard
- High-level metrics: sessions, average duration, scroll depth
- Top devices, browsers, countries
- Trending pages

#### 2. Recordings
- Watch actual user sessions
- Filter: page, country, device, tags, rage clicks, dead clicks
- Playback speed: 1x to 8x

#### 3. Heatmaps
- Click maps (where users click)
- Scroll maps (how far users scroll)
- Area maps (most engaged areas)

#### 4. Insights
- Auto-generated issues:
  - Rage clicks (frustration)
  - Dead clicks (broken UI)
  - JavaScript errors
  - Quick backs (bounces)

---

## Useful Filters (Save for Daily Use)

### Filter 1: "Bouncers with rage clicks"
- Sessions where user spent <30s AND rage clicked
- Insight: Frustrated quick exits = critical UX issues

### Filter 2: "Converters"
- Sessions that triggered purchase event
- Insight: What converters do (vs bouncers)

### Filter 3: "Long sessions but no conversion"
- Sessions >2min, didn't purchase
- Insight: Engaged but hesitant — what stops them?

### Filter 4: "Mobile only"
- All mobile sessions
- Insight: Mobile-specific UX issues (often hidden on desktop)

### Filter 5: "Specific traffic source"
- Filter by URL parameter ?utm_source=facebook
- Insight: How FB ad traffic behaves vs TikTok

---

## What to Watch in Recordings

### High-priority signals
- ⚠️ **Rage clicks** — user frustrated, hammering same element
- ⚠️ **Dead clicks** — clicking non-clickable element (confusing UI)
- ⚠️ **Excessive scrolling** — looking for something they can't find
- ⚠️ **Form abandonment** — start filling but stop (form too long?)
- ⚠️ **Quick back** — landed and immediately left (page-ad mismatch)

### Engagement signals
- ✅ **Smooth scroll to CTA** — page guiding well
- ✅ **Long session + multiple page views** — engaged user
- ✅ **Click on CTA** — converted (good!)

---

## Heatmap Interpretation

### Click Heatmap Patterns

**Pattern: Lots of clicks on logo**
- Meaning: Users want to "go home" or restart
- Fix: Make logo clearly clickable, link to homepage

**Pattern: Clicks on text/images that aren't clickable**
- Meaning: Users think it's a button — confusing design
- Fix: Either make it clickable or remove "clickable" affordances (underline, hover effect)

**Pattern: Clicks scattered evenly across page**
- Meaning: No clear hierarchy — user doesn't know where to focus
- Fix: Strong visual hierarchy, clear primary CTA

**Pattern: Clicks concentrated on one area**
- Meaning: That's working — but check it's not over-concentrated (everyone clicks one thing, nothing else)
- Fix: Generally good. If only 1 thing gets clicks, simplify rest of page.

### Scroll Heatmap Patterns

**Pattern: Sharp drop at specific section**
- Meaning: That section turned users off
- Fix: Restructure that section or move it lower

**Pattern: 90%+ reach hero, 30% reach below fold**
- Meaning: Hero doesn't compel scrolling
- Fix: Add scroll cues, more compelling hero promise

**Pattern: 50%+ reach final CTA**
- Meaning: Page is well-paced, holds attention
- Fix: Optimize final CTA conversion now

---

## Integrating with GA4

Clarity has GA4 integration:

### Setup
- Clarity → Settings → Integrations → Google Analytics 4
- Enter Measurement ID
- Authorize

### What you get
- Filter Clarity recordings by GA4 events
- Watch sessions for users who triggered "purchase" or "begin_checkout"
- Cross-reference funnel data with behavior

### Example query
"Show me Clarity recordings of users who triggered begin_checkout but didn't purchase"
→ See actual hesitation/abandonment behavior

---

## Performance Impact

### Page speed
- Script size: <30KB (after gzip)
- Loads async (doesn't block render)
- Lighthouse impact: usually <1-3 points

### Storage
- All sessions stored on Microsoft servers (free)
- Retention: 30 days (default)
- Settings → Data retention → extend if needed

---

## Privacy Compliance Checklist

For Vietnamese law (Decree 13/2023):

- [ ] Display cookie consent banner
- [ ] Privacy policy explains Clarity usage
- [ ] Mask all PII fields
- [ ] Don't pass user emails/phones via custom tags
- [ ] Provide opt-out mechanism
- [ ] IP anonymization enabled (default)
- [ ] Data deletion request process documented

### Cookie banner snippet
```html
<div id="cookie-banner" hidden>
  <p>Website này dùng cookies để cải thiện trải nghiệm. <a href="/privacy">Xem chính sách</a></p>
  <button onclick="acceptCookies()">Đồng ý</button>
  <button onclick="declineCookies()">Từ chối</button>
</div>

<script>
function acceptCookies() {
  document.getElementById('cookie-banner').hidden = true;
  // Clarity already running — opt-in fine
}

function declineCookies() {
  // Stop Clarity from collecting
  clarity("consent", false);
  document.getElementById('cookie-banner').hidden = true;
}
</script>
```

---

## Common Setup Issues

### "No sessions appearing"
- Wait 5-10 minutes after install
- Check script in page source (View source → find "clarity")
- Visit site in incognito to bypass ad blockers
- Check Clarity dashboard → "Live" tab

### "Recordings cut off mid-session"
- Browser tab closed or refresh
- Session timeout (default 30 min idle)

### "All my own visits showing"
- Add IP exclusion: Settings → Filters → Exclude my IP
- Or use Clarity Chrome extension to mark sessions as "me"

### "Recordings are short / no behavior"
- Possible bot traffic
- Filter: Sessions → exclude "Bots"
- Add bot filter rules in dashboard

---

## Cadence

### Daily (5 min)
- Check Insights tab for new issues
- Watch 1-2 sessions of yesterday's converters

### Weekly (30 min)
- Heatmap review of top 3 pages
- Watch 10 sessions: 5 converters + 5 bouncers
- Compare patterns

### Monthly (1 hour)
- Full UX audit
- Cross-reference with GA4 funnel
- Generate action list for landing page improvements
