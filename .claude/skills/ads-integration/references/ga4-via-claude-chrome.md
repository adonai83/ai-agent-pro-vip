# GA4 Access via Claude Chrome Extension

GA4 Data API requires complex OAuth + Google Cloud setup. For VN solopreneur, simpler: use Claude Chrome extension to read GA4 dashboard directly.

## Why This Approach

### Traditional GA4 API setup (complex)
- Create Google Cloud Project
- Enable GA4 Data API
- Create service account with OAuth credentials
- JSON key file handling
- Programmatic API calls

**Time**: 2-4 hours of setup, requires technical comfort
**Better for**: Engineering teams, larger orgs

### Claude Chrome extension (simple)
- Install Chrome extension
- Login to GA4 in normal browser
- Authorize Claude to navigate
- Claude reads dashboard visually
- Translates to data for analysis

**Time**: 15 minutes setup
**Better for**: VN solopreneur, non-technical, fast iteration

---

## What Is Claude Chrome Extension?

Claude Chrome extension is a browser automation tool. It lets Claude:
- Navigate to specific URLs
- Click elements on pages
- Read page content (text, tables, dashboards)
- Take screenshots
- Fill forms
- Execute JavaScript

**For GA4 specifically**: Claude can open your GA4 dashboard, navigate to reports, read the data tables, and analyze them — without you needing to manually export CSVs.

## Installation Steps

### Step 1: Verify Claude subscription
Claude Chrome extension requires active Claude subscription (Pro or higher).

- Visit https://claude.ai
- Check account status

### Step 2: Install Chrome Extension
- Visit https://claude.ai/download (or specific Chrome extension page when available)
- Click "Add to Chrome"
- Approve permissions

### Step 3: Authorize Extension
After install:
- Click Claude extension icon in Chrome toolbar
- Sign in with your Claude account
- Grant permissions:
  - "Read and change data on websites you visit"
  - "Capture browser tab"
  - "Access browser history" (optional, for context)

### Step 4: Test Connection
- Open new tab → visit https://google.com
- Ask Claude (in Claude desktop or web): "What page am I on in Chrome?"
- Claude should respond: "You're on google.com"
- If yes → working ✅

---

## Using Claude Chrome for GA4

### Method 1: Direct Dashboard Reading

**Setup once**:
1. Open Chrome (where extension is installed)
2. Login to https://agent-analytics.google.com
3. Stay logged in (don't logout)

**Daily use**:
1. Ask Claude: "Read my GA4 acquisition report for last 7 days"
2. Claude navigates Chrome to GA4 → Reports → Acquisition
3. Claude reads the table data
4. Returns analysis

**Example Claude commands**:
- "Pull GA4 funnel report yesterday"
- "Check GA4 realtime tab"
- "Compare last week vs this week in GA4"
- "Show me conversion rate by source last 30 days"

### Method 2: Screenshot + Analysis

For visual reports (charts, heatmaps):
1. Claude navigates to GA4 report
2. Captures screenshot
3. Analyzes chart visually
4. Translates to insights

Useful for:
- Charts that don't translate well to text
- Visualizations beyond raw numbers
- Comparing reports side-by-side

### Method 3: Data Export Trigger

For larger datasets:
1. Claude navigates to GA4 report
2. Clicks "Share → Download → CSV"
3. CSV downloads to your machine
4. Claude reads CSV content
5. Analyzes

---

## Workflow Integration

### Daily Workflow (with Claude Chrome)

```
1. Anh opens Chrome with extension active
2. Anh asks: "Run daily ads optimization"
3. Claude:
   a. Opens GA4 dashboard tab
   b. Navigates to Acquisition report
   c. Reads yesterday's data
   d. Opens Clarity tab → pulls insights via API
   e. Opens FB Ads Manager → reads campaign data via API
   f. Opens TikTok Ads Manager → reads via API
   g. Combines all data
   h. Returns optimization report
4. Anh implements recommendations
```

**Time**: 5-10 minutes total (vs 30-60 min manual)

### Weekly Workflow

```
Monday morning:
1. Anh asks: "Run weekly ads strategy review"
2. Claude pulls 7-day data from all 4 platforms
3. Combines into strategy report
4. Suggests creative briefs for next week
5. Anh reviews + approves
```

---

## Security & Privacy

### What extension can access
- Tabs you have open (when active)
- Page content of those tabs
- Cookies/sessions (uses your existing logins)

### What it can't access
- Other applications
- Files outside Chrome
- Passwords (stored in Chrome password manager)
- Incognito tabs (unless explicitly authorized)

### Best practices
1. Use **separate Chrome profile** for business
   - One profile for personal Gmail
   - One profile for business + analytics
   - Extension only active in business profile

2. **Don't share screen** while extension active
   - Claude may navigate, take screenshots
   - Sensitive data could be exposed

3. **Logout when done**
   - Logout of GA4 when not actively using
   - Or close Chrome session

4. **Audit history**
   - Periodically review what Claude accessed
   - Chrome history shows extension navigations

---

## Limitations

### What works well
- Reading standard GA4 reports
- Navigating to specific reports
- Comparing date ranges
- Pulling specific metrics
- Cross-referencing across reports

### What's less reliable
- Custom Explorations (complex UI)
- Newer GA4 features (UI changes break automation)
- Very long pages (may need scrolling)
- Reports with heavy JavaScript (slower)

### Workarounds
- For complex Explorations: export CSV manually, then Claude analyzes
- For new features: paste data directly to Claude
- For long pages: use specific filters to narrow data

---

## Setup Verification

After install, test these 5 scenarios:

### Test 1: Realtime
- Anh visits site in incognito (to generate session)
- Ask Claude: "What does GA4 Realtime show?"
- Expected: Claude reports active users count

### Test 2: Yesterday's traffic
- Ask: "Pull GA4 acquisition data for yesterday"
- Expected: Table with sources, sessions, conversions

### Test 3: Funnel report
- Ask: "Show me the funnel from landing to purchase"
- Expected: Step-by-step drop-off percentages

### Test 4: Attribution
- Ask: "Compare last-touch vs first-touch attribution for last 7 days"
- Expected: Comparison table

### Test 5: Custom report
- Ask: "Build a report comparing FB vs TikTok performance"
- Expected: Claude creates filter, reads data, presents comparison

If all 5 work → integration ready ✅

---

## Alternative: Manual CSV Export (No Extension)

If Claude Chrome extension not available, fallback to manual:

### Daily routine
1. Anh opens GA4 → exports yesterday's acquisition CSV (3 min)
2. Paste CSV content to Claude with command:
   ```
   /agent-ga4 daily

   [GA4 ACQUISITION DATA]
   ... paste CSV ...
   [/GA4 ACQUISITION DATA]
   ```
3. Claude analyzes and recommends

### Time comparison
- Manual export: 5-10 min/day
- Chrome extension: 1-2 min/day

For solopreneur scale, both work. Extension is convenience, not necessity.

---

## Hybrid Approach (Recommended)

Use both methods:

**Daily ops**: Chrome extension (fast iteration)
**Weekly deep-dive**: CSV export (more reliable for complex reports)
**Monthly archive**: CSV export (saved for historical reference)

This gives you:
- Speed of automation
- Reliability of manual export
- Historical records

---

## Cost

| Component | Cost |
|-----------|------|
| Claude subscription | $20/month (Pro) or higher |
| Chrome extension | Included with Claude |
| GA4 access | Free |
| **Total** | **$20/month** |

For solopreneur saving 30-60 min/week on data pulls, ROI is positive even at modest spending.

---

## Troubleshooting

### "Claude can't see my Chrome"
- Extension not installed or not authorized
- Try: extension icon → Sign out → Sign in again

### "Claude reads wrong data"
- GA4 may have date filter set differently
- Anh manually verifies first time, then trust subsequent reads

### "Extension doesn't navigate"
- Some pages block automation
- Try refreshing GA4 dashboard

### "Slow performance"
- GA4 reports take 5-15 seconds to load
- Claude waits for page render
- Be patient on complex reports

### "Authorization expired"
- Sign in to Claude extension again
- Or restart Chrome

---

## Comparison: Approaches for GA4 Data Access

| Approach | Setup time | Cost | Reliability | Best for |
|----------|------------|------|-------------|----------|
| **Manual CSV export** | 0 min | Free | High | Beginners, occasional use |
| **Claude Chrome ext** | 15 min | $20/mo | High | Daily power users |
| **GA4 Data API** | 2-4 hours | Free* | Highest | Engineering teams |
| **Looker Studio** | 1 hour | Free | Medium | Visual dashboards |

*GCP project has free tier; advanced features paid.

For VN solopreneur scale: **Manual CSV + Chrome extension hybrid** is optimal.

---

## Future Roadmap

### v2.0 — Full API integration
When user spend reaches ~30M VND/month:
- Set up proper GA4 Data API
- Server-side data pulling (Apps Script or Vercel)
- Automated daily reports
- Cross-platform data warehouse

For now, manual + extension covers 95% of needs at $0-20/month.

---

## Next Step

Once Chrome extension confirmed working → `integration-readiness-gate.md` to complete final gate before running Ads Agent analysis.
