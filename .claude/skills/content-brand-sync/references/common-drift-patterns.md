# Common Brand Drift Patterns

20 most common ways content drifts off-brand. Identify these to prevent / fix systematically.

## Voice Drift Patterns

### 1. Generic Adjective Drift
- **Symptom**: "Innovative, modern, professional" appearing without specifics
- **Why it happens**: Writer takes shortcut when can't articulate brand
- **Fix**: Replace each with specific outcome or example
  - "Innovative" → "7 AI Agent replace cả team marketing"
  - "Modern" → "Built for VN solopreneurs in 2026"
- **Prevention**: Add these to DON'T words list

### 2. Corporate Jargon Drift
- **Symptom**: "Synergy, leverage, optimize, robust" creeping in
- **Why**: Writer learned to "sound professional" in past job
- **Fix**: Use plain language
  - "Leverage" → "Use"
  - "Synergistic" → "Works together"
- **Prevention**: Reading aloud test — if you wouldn't say it, don't write it

### 3. Translation Drift
- **Symptom**: Content reads like translated English ad
- **Why**: Writer thinks Western copy = professional
- **Fix**: Re-write from Vietnamese perspective
- **Prevention**: Always draft in Vietnamese first if VN-first brand

### 4. Formality Drift (Too Formal)
- **Symptom**: "Quý anh chị" in a casual brand
- **Why**: Writer defaults to formal when uncertain
- **Fix**: Use brand-approved address ("anh" or "anh/chị")
- **Prevention**: Specify exact self/customer address in brand voice guide

### 5. Formality Drift (Too Casual)
- **Symptom**: "Ê bro, story là..." in a professional brand
- **Why**: Writer mimics social media trends
- **Fix**: Match brand voice position
- **Prevention**: Test sentences against voice samples

### 6. Person Drift (Self-Address)
- **Symptom**: Mixing "em / tôi / chúng tôi" within same content
- **Why**: Writer doesn't know brand's self-address rule
- **Fix**: Pick ONE and find-replace
- **Prevention**: Brand voice guide explicit on this

### 7. Person Drift (Customer Address)
- **Symptom**: Mixing "anh / bạn / quý khách" within same content
- **Why**: Same as #6
- **Fix**: Same as #6
- **Prevention**: Same as #6

### 8. English Mixing Drift
- **Symptom**: Random English words without clear strategy
- **Why**: Writer doesn't have rule for when to mix
- **Fix**: Set explicit rules (tech terms OK, common words translate)
- **Prevention**: Document approved English terms list

### 9. Generic Voice Drift
- **Symptom**: Content sounds like ANY brand, not yours
- **Why**: Writer follows generic copywriting templates
- **Fix**: Inject archetype-specific vocabulary
- **Prevention**: Brand voice training; voice quiz

---

## Visual Drift Patterns

### 10. Color Approximation Drift
- **Symptom**: Color "close but not exact" — #2563EA instead of #2563EB
- **Why**: Writer picks color by eye, not from system
- **Fix**: Use brand color tokens (CSS variables)
- **Prevention**: Provide color palette as image + hex codes

### 11. Font Fallback Drift
- **Symptom**: Brand font doesn't load, system font shows
- **Why**: Font not embedded or wrong file format
- **Fix**: Self-host font files, ensure load order
- **Prevention**: Test on multiple browsers/devices

### 12. Spacing Drift
- **Symptom**: Inconsistent padding, margins (some 16px, some 24px)
- **Why**: Designer not using grid system
- **Fix**: Snap to spacing system (4px or 8px grid)
- **Prevention**: Document spacing system clearly

### 13. Image Style Drift
- **Symptom**: Mix of stock photos and custom photography
- **Why**: Designer pulls from quick sources
- **Fix**: Build branded asset library
- **Prevention**: Approved image sources list

### 14. Logo Misuse
- **Symptom**: Stretched, recolored, or oddly placed logo
- **Why**: Lazy implementation
- **Fix**: Use only approved logo files; document don'ts
- **Prevention**: Logo usage guide

---

## Message Drift Patterns

### 15. Off-Target Persona Drift
- **Symptom**: Content speaks to wrong audience (enterprise tone in SME content)
- **Why**: Writer not aligned on target persona
- **Fix**: Rewrite with target in mind
- **Prevention**: Persona card prominent in brand kit

### 16. Positioning Drift
- **Symptom**: Premium brand uses "cheap" language; or vice versa
- **Why**: Writer doesn't know positioning
- **Fix**: Rewrite to match position
- **Prevention**: Position statement in brand guide

### 17. Value Prop Drift
- **Symptom**: One piece says "speed", another "comprehensive" — no consistency
- **Why**: No primary value prop established
- **Fix**: Pick ONE primary value prop, all content reinforces
- **Prevention**: Value prop hierarchy document

### 18. Promise Drift
- **Symptom**: Each piece makes different promise
- **Why**: Writer creates new angle each time
- **Fix**: Tie all content to ONE brand promise
- **Prevention**: Brand promise prominent; every piece echoes it

---

## Channel Drift Patterns

### 19. Format Drift
- **Symptom**: Long-form content on Twitter; short-form on blog
- **Why**: Writer doesn't adapt to platform
- **Fix**: Re-format for platform
- **Prevention**: Channel-specific length guidelines

### 20. Context Drift
- **Symptom**: Sales tone in customer support; support tone in ads
- **Why**: Writer uses same tone everywhere
- **Fix**: Match tone to context
- **Prevention**: Tone variations table in brand voice guide

---

## How to Detect Drift Patterns

### Audit Workflow
1. Pull last 20-30 pieces of content
2. Score each on 4 axes (voice, visual, message, channel)
3. Note which axis has lowest score
4. Identify common issue across pieces with same low axis
5. That's your top drift pattern

### Frequency analysis
| Pattern | % of content affected | Severity |
|---------|------------------------|----------|
| Pattern 1 | 60% | High |
| Pattern 2 | 30% | Medium |
| Pattern 3 | 15% | Medium |
| Pattern 4 | 8% | Low |

Focus first on patterns affecting 30%+ of content.

---

## Systematic Fixes (Not Just One-Off)

### When drift > 30%, fix process, not just content

**Option 1: Update brand guideline**
- Maybe brand voice is too abstract
- Add more examples + voice quiz
- Make rules more specific

**Option 2: Train writers**
- 1-hour brand voice workshop
- Share drift patterns + examples
- Run voice quiz exercises

**Option 3: Add QA gate**
- Brand-check command required before publish
- 1 brand QA reviewer for high-stakes content
- Pre-publication checklist

**Option 4: Better templates**
- Build content templates with brand voice baked in
- Reduce blank-page paralysis
- Easier to write on-brand when starting from template

---

## Tracking Drift Over Time

### Brand Health Dashboard (monthly)

```markdown
## Brand Health — [Month]

### Composite scores
- Voice: 7.8 (up from 7.2 last month) ↗️
- Visual: 9.1 (consistent) →
- Message: 8.5 (down from 9.0) ↘️
- Channel: 7.0 (consistent) →

### Top 3 drift patterns this month
1. Generic adjectives (40% of content) — Voice
2. Off-target persona (25%) — Message
3. Format drift (20%) — Channel

### Trending
- ↗️ Voice improving — voice quiz training working
- ↘️ Message degrading — new writer didn't get persona briefing
- → Visual stable — design system locked in

### Actions for next month
- Train new writer on persona
- Reinforce "no generic adjectives" rule
- Update content templates with format hints
```

### Quarterly brand audit
- Full sweep of 50+ pieces
- Identify trends quarter-over-quarter
- Update brand guideline if needed
- Refresh voice samples (with current language)
