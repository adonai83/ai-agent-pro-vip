# Vercel Deployment — Production Patterns

Production-tested deployment patterns with pre-flight checks, rollback procedures, and verification.

## Pre-Flight Checks (Run BEFORE every deploy)

### Vercel-specific checks

```bash
cd "C:/Users/Admin/OneDrive/Desktop/your-project"

# 1. Verify .vercel link exists
ls -la .vercel/project.json
# If missing: vercel link first

# 2. Check Vercel CLI version
vercel --version
# Should be latest (npm i -g vercel@latest if outdated)

# 3. Check what files changed
git status 2>/dev/null
# Or: ls -la *.html

# 4. Validate HTML syntax (basic)
for f in *.html; do
  if ! grep -q "</html>" "$f"; then
    echo "❌ $f missing closing tag"
    exit 1
  fi
done

# 5. Check for TODOs / FIXMEs in production files
grep -l "TODO\|XXX\|FIXME\|console.log" *.html
# Should be empty for production

# 6. Verify tracking pixels present
for f in index.html sales.html checkout.html thank-you.html; do
  if [ -f "$f" ]; then
    echo "Checking $f..."
    grep -q "gtag/js" "$f" && echo "  ✅ GA4" || echo "  ❌ Missing GA4"
    grep -q "clarity.ms" "$f" && echo "  ✅ Clarity" || echo "  ❌ Missing Clarity"
    grep -q "fbevents.js" "$f" && echo "  ✅ Meta Pixel" || echo "  ❌ Missing Meta"
    grep -q "analytics.tiktok.com" "$f" && echo "  ✅ TikTok" || echo "  ❌ Missing TikTok"
  fi
done
```

## Deploy Commands

### Production Deploy (Vercel)

```bash
cd "C:/Users/Admin/OneDrive/Desktop/your-project"

# Production with --yes (avoid interactive prompts)
vercel --prod --yes 2>&1 | tail -20

# Extract Production URL from output
# Look for: "Production: https://..."
```

### Preview Deploy (test first)

```bash
cd "C:/Users/Admin/OneDrive/Desktop/your-project"

# Preview deploy
vercel --yes 2>&1 | tail -10

# Returns: https://your-project-xxx.vercel.app
# Test on preview URL before production
```

### Build Verification

```bash
# Test build locally before deploy
vercel build

# Check for errors
if [ $? -ne 0 ]; then
  echo "❌ Build failed — fix before deploy"
  exit 1
fi
```

## Post-Deploy Verification

### Step 1: Status check
```bash
DEPLOY_URL="https://your-domain.com"

# HTTP status
curl -s -o /dev/null -w "%{http_code}" "$DEPLOY_URL"
# Should return 200
```

### Step 2: Content verification
```bash
# Verify expected content is live
curl -s "$DEPLOY_URL/sales" -A "Mozilla/5.0" | grep "EXPECTED_NEW_TEXT" && echo "✅ Change visible"
```

### Step 3: Performance check
```bash
# Page load time
curl -s -w "Time: %{time_total}s\n" -o /dev/null "$DEPLOY_URL"
# Target: < 1.5s
```

### Step 4: Tracking verification
```bash
# Pixels still in HTML
curl -s "$DEPLOY_URL" -A "Mozilla/5.0" | grep -c "gtag\|fbq\|clarity\|ttq"
# Should be 4+ matches
```

### Step 5: Cross-browser check (manual)
- Open in incognito Chrome → verify
- Test on mobile (real device or DevTools)
- Test on iOS Safari + Android Chrome
- Check Vietnamese characters render correctly

## Rollback Procedures

### Standard rollback
```bash
# 1. List recent deployments
vercel ls your-project | head -10

# 2. Identify previous good deployment
# Look for status "READY" with earlier date

# 3. Promote previous to production
vercel promote PREVIOUS_DEPLOYMENT_URL --scope your-team-scope
```

### Emergency rollback (production broken)

```bash
# Skip approvals, immediate revert
PREV_DEPLOY=$(vercel ls your-project | grep READY | head -2 | tail -1 | awk '{print $2}')
vercel promote "$PREV_DEPLOY"

# Verify rollback
curl -s -o /dev/null -w "%{http_code}" "https://your-domain.com"
# Should be 200
```

### Rollback verification
```bash
# Confirm site loads
curl -s "https://your-domain.com" -A "Mozilla/5.0" | head -10

# Confirm OLD version is back (specific content check)
curl -s "https://your-domain.com" | grep "OLD_VERSION_MARKER"
```

## Apps Script Deploy (clasp)

### Pre-flight for Apps Script

```bash
cd "/path/to/apps-script-project"

# 1. Verify clasp logged in
clasp login --status
# If "Not logged in" → clasp login

# 2. Verify .clasp.json
cat .clasp.json
# Should have scriptId

# 3. Check syntax (basic)
node -c Code.gs 2>&1 || echo "⚠️ Syntax may be off"
```

### Deploy Apps Script

```bash
# Push code changes
clasp push

# Create new deployment
clasp deploy --description "Update vN — added webhook validation"

# Or update existing deployment
clasp deploy -i DEPLOYMENT_ID --description "Patch — fixed bug X"
```

### Verify Apps Script deploy
```bash
# Test deployed endpoint
DEPLOYMENT_URL="https://script.google.com/macros/s/.../exec"

# Test specific action
curl -s "$DEPLOYMENT_URL?action=health"
# Should return: {"status":"ok",...}
```

### Apps Script rollback
```bash
# List versions
clasp versions

# Redeploy specific version
clasp deploy -V VERSION_NUMBER -i DEPLOYMENT_ID
```

## Deploy Workflow (Full)

```
1. Tracking Agent / other edits files locally
   ↓
2. User says "deploy"
   ↓
3. Deploy Agent: Pre-flight checks
   - Files actually changed?
   - HTML syntax valid?
   - Pixels present?
   - No TODOs?
   ↓
4. Deploy Agent: Show what's deploying
   "Will deploy:
   - sales.html (+45 lines, -12 lines)
   - index.html (+30 lines, -8 lines)

   Pixels verified: ✅ All 4
   Build size: 240KB

   Proceed? [y/n]"
   ↓
5. User approves
   ↓
6. Deploy Agent: Execute
   - Preview deploy first (10s)
   - Verify preview URL works
   - User approves production push
   - Production deploy
   ↓
7. Post-deploy verify
   - Status 200?
   - Expected content visible?
   - Pixels still firing?
   - Performance OK?
   ↓
8. Report:
   "## Deploy Complete
    Target: Production
    Files: 2 (sales.html, index.html)
    ✅ Pre-flight: All passed
    ✅ Deploy: Completed in 9s
    ✅ URL: https://your-domain.com
    ✅ Verification: Live + tracking active

    Deployment ID: dpl_xxx
    Inspector: https://vercel.com/...

    Action: Monitor next 24h for issues"
```

## Permission Model

### Auto-execute
- ✅ Pre-flight checks (read-only)
- ✅ Build verification
- ✅ Preview file diffs
- ✅ Status checks of live site

### Require user approval
- ❌ Run `vercel --prod`
- ❌ Run `clasp push`
- ❌ Promote/rollback
- ❌ Delete deployments
- ❌ Multi-file changes simultaneously

### Emergency exception
If user says "rollback NOW" or "production is broken":
- Skip approvals
- Immediately execute rollback
- Verify recovery
- Notify user with new active URL
- THEN investigate root cause

## Anti-patterns to AVOID

❌ Deploying without pre-flight checks
❌ Deploying without showing diff first
❌ Skipping post-deploy verification
❌ Running `vercel --prod` without --yes flag (will prompt)
❌ Deploying on weekends without explicit approval
❌ Multiple deploys per hour (confusion)
❌ Hardcoded URLs in code (use env vars)
❌ Committing .env files to git

## Common Errors & Fixes

### "Project not linked"
```bash
vercel link
# Follow prompts to link to existing or create new project
```

### "Build failed"
- Check error message in output
- Run `vercel build` locally
- Fix locally before retrying deploy

### "Domain not configured"
- Vercel dashboard → Project → Settings → Domains
- Add custom domain
- Update DNS records at registrar

### "Custom domain not propagating"
- Wait 5-10 minutes after DNS change
- Verify DNS: `dig your-domain.com`
- Vercel auto-issues SSL cert (may take 24h)

### "Apps Script deploy failed"
- Verify clasp logged in: `clasp login --status`
- Check quota (Google API limits)
- Try `clasp logout && clasp login`

## Best Practices

1. **Preview before production** — always test preview URL first
2. **Pre-flight checks** — never skip
3. **One change at a time** — easier to debug if something breaks
4. **Document deploys** — message describing what changed
5. **Monitor 24h after deploy** — catch issues early
6. **Backup before risky deploys** — commit to Git first
7. **Schedule deploys** — avoid Friday afternoon (no support over weekend)

## Output Format

```markdown
## Deploy Report

**Target**: Vercel Production
**Files changed**: 2 (sales.html, index.html)
**Initiated by**: [user / scheduled]
**Time**: YYYY-MM-DD HH:MM

### Pre-flight
✅ Files changed: 2
✅ HTML syntax: valid
✅ Pixels: 4/4 present
✅ Build size: 240KB
✅ No TODOs/FIXMEs

### Deploy
✅ Preview: https://preview-url.vercel.app (verified 200 OK)
✅ Production: https://your-domain.com (verified 200 OK)
⏱ Total time: 12 seconds

### Post-deploy verification
✅ Status: 200
✅ Content: Expected text visible
✅ Performance: 1.2s load time
✅ Tracking: All 4 pixels firing
✅ Mobile: tested OK
✅ Vietnamese chars: rendering correctly

### Deployment IDs
- Production: dpl_xxx
- Inspector: https://vercel.com/team/project/deployments/...

### Action
None (monitor next 24h for issues via /agent-daily-report)
```
