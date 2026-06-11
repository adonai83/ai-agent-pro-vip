# Brand Build Workflow

Step-by-step: Discovery → Visual Identity → Voice → Sync — build complete brand guideline in 1-2 days.

## Overview
| Field | Value |
|-------|-------|
| Agent | Brand Agent |
| Skills Used | brand-discovery, visual-identity, brand-voice, content-brand-sync |
| Duration | 1-2 days (or 60-90 minutes in one session) |
| Output | Complete Brand Guideline document — source of truth for all other agents |

## Prerequisites
- Business idea or existing business with at least 1 product
- Target customer in mind (or output from Offer Agent)
- (Optional) Existing brand assets to audit/improve

## Why Run This Workflow

Most VN solopreneur brands look "patchwork":
- Logo có 3 version khác nhau
- Color palette random theo mood mỗi tháng
- Tone of voice mỗi platform một kiểu
- Content nhất quán < 30%

This workflow fixes that by building a **single source of truth** — when other agents (Attraction, Conversion, Deliver) produce output, they reference this guideline.

## Workflow Steps

### Step 1: Brand Discovery (30 min)

**Skill**: `brand-discovery`
**Command**: `/agent-brand discovery`

#### Actions
1. Agent asks 5 core questions:
   - Mission: Why does the business exist?
   - Customer: Who are they specifically?
   - Differentiation: What do you do that competitors DON'T?
   - Voice: If brand was a person, who?
   - 3 Words: What does the brand stand for?
2. Map to ONE primary archetype (from 12 Jungian archetypes)
3. Run competitor audit (3-5 competitors)
4. Identify white space (positioning opportunity)
5. Distill brand essence (3-5 words)

#### Deliverable
- Brand Strategy Brief saved at `plans/reports/agent-brand-agent-{YYMMDD}-discovery.md`

#### Quality Check
- [ ] Mission is specific (not "we help businesses grow")
- [ ] One primary archetype identified (not 3+ mixed)
- [ ] Differentiator is testable (not "we provide better quality")
- [ ] Brand essence is memorable (not "innovative + professional + modern")

---

### Step 2: Visual Identity (30-45 min)

**Skill**: `visual-identity`
**Command**: `/agent-visual palette` then `/agent-visual typography` then `/agent-visual logo`

#### Actions
1. Generate 3 color palette concepts based on archetype + target
2. Pick winning palette (3 primary + 5 secondary + 3 neutrals)
3. Document hex codes, RGB, usage notes for each color
4. Recommend 3 typography pairings with Vietnamese diacritical support
5. Pick winning typography (heading + body)
6. Generate 3-5 logo direction concepts (text descriptions or Canva mockups)
7. Define imagery style + mood references (3-5 brand inspirations)
8. Document layout system (spacing, radius, shadow)

#### Deliverable
- Visual Identity Guide saved at `plans/reports/agent-brand-agent-{YYMMDD}-visual.md`
- Color tokens CSS file at `assets/agent-brand/colors.css`

#### Quality Check
- [ ] All text colors pass WCAG AA contrast (4.5:1 min)
- [ ] Fonts tested with Vietnamese characters (ô, ơ, ư, đ)
- [ ] Color palette ≤ 11 total colors
- [ ] Logo direction is simple (sketchable from memory)
- [ ] Mobile-tested at 375px width

---

### Step 3: Brand Voice (30-45 min)

**Skill**: `brand-voice`
**Command**: `/agent-voice samples 5`

#### Actions
1. Position brand on 4 voice spectrums (formal↔casual, serious↔playful, expert↔friendly, reserved↔bold)
2. Define tone variations by context (hero, sales page, social, email, support)
3. Build vocabulary lists (15+ DO words, 15+ DON'T words)
4. Set sentence structure rules (length, voice, person, contractions)
5. Decide Vietnamese-English mixing strategy
6. Generate channel-specific voice modulations (FB, IG, TikTok, LinkedIn, email)
7. Write 4 sample paragraphs in brand voice (different contexts)
8. Create Voice Quiz (10 samples on-brand vs off-brand for QA)

#### Deliverable
- Brand Voice Guide saved at `plans/reports/agent-brand-agent-{YYMMDD}-voice.md`

#### Quality Check
- [ ] Voice positioned on all 4 spectrums (not "we're all 5/10")
- [ ] Vocabulary lists have specific words (not generic "professional")
- [ ] Sample paragraphs sound natural when read aloud
- [ ] Vietnamese mixing strategy is consistent
- [ ] Voice quiz has clear right/wrong examples

---

### Step 4: Sync Brand to Other Agents (15-30 min)

**Skill**: `content-brand-sync`
**Command**: `/agent-brand-check [recent content]`

#### Actions
1. Audit 5-10 pieces of existing content (if any)
2. Score each on 4 axes (voice, visual, message, channel)
3. Identify drift patterns
4. Update CLAUDE.md context with brand reference path
5. Test brand-check command on new content from other agents
6. Set up ongoing brand QA habit (run brand-check before publishing)

#### Deliverable
- Brand Audit Report saved at `plans/reports/agent-brand-agent-{YYMMDD}-audit.md`
- Updated CLAUDE.md with brand reference

#### Quality Check
- [ ] Other agents can reference brand guideline
- [ ] Brand-check produces actionable rewrite suggestions (not just flags)
- [ ] Drift patterns documented for ongoing monitoring
- [ ] Team/anh knows when to run brand-check (pre-publication)

---

## Success Criteria

After workflow complete, anh has:
- ✅ Brand Strategy Brief (1 page)
- ✅ Visual Identity Guide (2-3 pages)
- ✅ Brand Voice Guide (2-3 pages)
- ✅ Color tokens ready for landing pages (CSS file)
- ✅ Other agents producing on-brand output consistently
- ✅ Brand-check process for QA

## Next Steps After This Workflow

1. **Apply brand to existing materials**:
   - Update sales page colors/fonts (Conversion Agent)
   - Audit recent social posts (Attraction Agent)
   - Update landing pages (Deliver Agent)
2. **Brand consistency monitoring**:
   - Weekly brand-check on top 10 published pieces
   - Monthly audit sweep
   - Quarterly brand guideline review (refresh if drift > 30%)
3. **Train team** (if hiring writers/designers):
   - Share Brand Voice Guide
   - Run voice quiz with new hires
   - Build brand onboarding doc

## Tips for Vietnamese Brands

### Cultural considerations
- Family + community values often align with archetype work
- "Anh/chị" address ≠ formal — depends on archetype (Caregiver = warm anh/chị; Outlaw = bold "ê")
- Avoid Western "Outlaw" archetype if target is conservative business owner
- Recommended archetypes for VN SME audience: **Sage** (expert), **Caregiver** (helper), **Hero** (winner), **Magician** (transformer)

### Typography priorities
1. **Be Vietnam Pro** — free, perfect VN support
2. **Manrope** — modern, good VN
3. **Inter** — clean, universal
4. **Roboto** — readable, safe choice
- ❌ Avoid: Playfair Display (broken diacritics), Old Standard TT

### Common branding pitfalls in VN
- Direct translation from Western brands → loses meaning
- Generic VN proverbs in slogan → feels lazy
- Over-formal "Quý anh chị" → distant unless brand is luxury/B2B-formal
- Mixing English jargon when VN equivalent exists → alienates

## Common Mistakes to Avoid

1. **Skipping discovery**: Building visual/agent-voice without brand DNA = patchwork
2. **Multiple archetypes**: "We're Hero + Sage + Jester" = confused. Pick ONE primary.
3. **Generic adjectives**: "Innovative, modern, professional" — these mean nothing. Be specific.
4. **No testing**: Brand essence sounds great to founder but customers don't get it. Test with 5-10 actual target customers.
5. **One-time event**: Brand isn't "built once". Run audit every 90 days.

## Troubleshooting

- **"Brand sounds generic"**: Discovery questions not deep enough. Re-run with more specific answers.
- **"Designer hates color palette"**: Designer designs FOR brand strategy, not against it. Educate on why palette was chosen.
- **"Voice feels inauthentic"**: Brand voice trying to be aspirational but doesn't match founder personality. Adjust to founder's natural tone.
- **"Content writers keep drifting"**: Brand guideline too abstract. Add more specific examples + voice quiz.

## Files Generated

```
plans/reports/
├── brand-agent-{date}-discovery.md
├── brand-agent-{date}-visual.md
├── brand-agent-{date}-voice.md
└── brand-agent-{date}-audit.md

assets/agent-brand/
├── colors.css
├── typography.css
├── logo-mockups/ (if generated)
└── voice-quiz.md
```

## Integration with Other Workflows

- **Run BEFORE**: Attraction & Content workflow (content needs voice)
- **Run BEFORE**: Conversion & Sales workflow (copy needs tone rules)
- **Run BEFORE**: Delivery Automation workflow (landing pages need colors/fonts)
- **Re-run AFTER**: 90 days of execution (audit + refine)
