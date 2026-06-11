---
name: brand-voice
description: "Define brand voice personality, tone variations, vocabulary do/don't lists, and channel-specific voice modulation"
version: 1.0.0
category: brand
tags: [brand, voice, tone, copy, vocabulary]
---

# Brand Voice Skill

## When to Use This Skill

Activate when:
- Brand Discovery complete (have archetype + essence)
- Need consistent voice across content, copy, customer service
- Diagnosing "voice drift" (sounds different on each platform)
- Onboarding new team members to write in brand voice
- Auditing existing content for voice consistency

**Prerequisite**: Output from `brand-discovery` skill

## Voice Framework

### 1. Voice Personality Spectrum (4 axes)

Position brand on each axis from 1 (left) to 10 (right):

```
Formal ─────●─────── Casual
            5

Serious ────────●─── Playful
                8

Expert ──●────────── Friendly
          3

Reserved ───────●─── Bold
                7
```

Most brands land 3-8 on each axis. Extremes are rare and intentional.

### 2. Tone Variations by Context

Same brand voice, different tone based on context:

| Context | Tone Adjustment | Example |
|---------|------------------|---------|
| Hero/Headlines | Bold, confident | "7 AI Agent thay thế team marketing" |
| Educational | Patient, clear | "Đây là 3 bước anh cần làm..." |
| Sales pages | Persuasive, empathetic | "Anh đang stuck ở đâu?" |
| Customer support | Warm, helpful | "Em hiểu anh đang gặp vấn đề..." |
| Social posts | Conversational, native to platform | "Confession: 12 tháng trước em cũng stuck như anh" |
| Email | Personal, like-a-friend | "Hi anh, em viết email này riêng cho anh" |

### 3. Vocabulary Lists

**DO use** (10+ items):
- Words that match archetype
- Industry-relevant terms (kept simple)
- Words that resonate with target

**DON'T use** (10+ items):
- Corporate jargon (synergy, leverage, paradigm)
- Generic adjectives (innovative, modern, professional)
- Off-brand emotional tones

### 4. Sentence Structure Rules

- **Length preference**: short and punchy / flowing and descriptive / mix
- **Voice**: active vs passive (active wins 90% of time)
- **Person**: 1st (tôi/em) / 2nd (anh/chị) / 3rd (it varies)
- **Contractions**: yes (sounds natural) or no (more formal)

### 5. Vietnamese-English Mixing

For VN brands, define:
- **Always Vietnamese**: emotional words, family terms, cultural references
- **English OK**: tech terms (API, dashboard, ROI), industry standards
- **Forbidden English**: terms that have clear VN equivalents

### 6. Channel-Specific Voice Modulation

Same brand, slight adjustments per platform:

- **Facebook**: Storytelling, longer-form, emoji moderate
- **Instagram**: Visual-first, captions support image
- **TikTok**: Short hooks, native VN slang OK, emoji liberal
- **LinkedIn**: More expert tone (shift toward "expert" axis)
- **Email**: Most personal, can be longer
- **Sales page**: Most persuasive, structured

## Reference Files

- `references/voice-personality-axes.md` — Deep dive into 4 axes + examples
- `references/vocabulary-templates.md` — Pre-built do/don't lists by archetype
- `references/voice-samples-by-archetype.md` — Sample paragraphs in 12 archetypes

## Best Practices

1. **Voice is consistent. Tone varies.** Brand voice is your personality (doesn't change). Tone is how you adjust personality for context.

2. **Specific over generic**: "We use words like 'real talk' and avoid corporate-speak" beats "We're casual and friendly."

3. **Test with team**: Anyone writing for brand should be able to pass "voice quiz": given 5 phrases, identify which are on-brand vs off-brand.

4. **Read aloud test**: If a sentence sounds unnatural spoken, it's wrong for brand voice. Especially important for Vietnamese.

5. **Archetype anchors voice**: Hero brands sound confident. Sage brands sound thoughtful. Jester brands sound witty. Don't fight your archetype.

6. **Avoid contradictions**: A brand can't be both "edgy outlaw" AND "trustworthy caregiver" in same paragraph. Pick lane.

## Output Format

```markdown
# Brand Voice Guide: [Brand Name]

## Voice Personality

Positioned on 4 spectrums:

```
Formal 1 ─────●────── 10 Casual
              7

Serious 1 ────────●── 10 Playful
                  6

Expert 1 ───●──────── 10 Friendly
            4

Reserved 1 ──────●─── 10 Bold
                 8
```

**Voice summary**: [1 sentence — e.g., "Casual but expert, confident but not arrogant, with playful edge"]

## Tone Variations

[Table with 6+ contexts]

## Vocabulary

### DO use (15+ items)
- [word/phrase]: [why it fits]

### DON'T use (15+ items)
- [word/phrase]: [why off-brand]

## Sentence Structure
- **Length**: [short and punchy / mix / flowing]
- **Voice**: [active / passive mix]
- **Person**: [1st / 2nd / 3rd]
- **Contractions**: [yes / no]

## Vietnamese-English Mixing
- **Always Vietnamese**: [list]
- **English OK**: [list]
- **Forbidden**: [list with VN alternatives]

## Channel-Specific Voice

### Facebook
[2-3 sentences describing voice on FB + 1 sample]

### Instagram
[same]

### TikTok
[same]

### LinkedIn
[same]

### Email
[same]

### Sales Page
[same]

## Voice in Practice

### Sample paragraph 1: Educational tone
[200 words in brand voice — explaining a concept]

### Sample paragraph 2: Sales tone
[150 words — sales page section]

### Sample paragraph 3: Casual social post
[80 words — FB or IG post]

### Sample paragraph 4: Customer support
[100 words — responding to objection]

## Voice Quiz (for QA)

Test sample — identify on-brand vs off-brand:

1. "Leveraging our innovative AI solutions..." → ❌ Corporate jargon
2. "Em build kit này vì em từng stuck như anh..." → ✅ Personal, casual
3. "Synergistic optimization..." → ❌ Off-brand
[etc — 8-10 samples]
```

## Vietnamese Market Considerations

### Common voice pitfalls in VN market
- Translating Western direct sales tone → feels pushy
- Overuse English jargon → alienates non-tech audience
- Too formal "Quý anh chị" → distant, transactional
- Too casual "ê bro" → unprofessional for B2B

### What works for VN
- "Anh/chị" as default address (warm but respectful)
- Story-driven openers (vs. feature lists)
- Family/community references
- Specific numbers + concrete examples
- Founder-led voice (vs. faceless brand)

## Integration Notes

Outputs feed into:
- `content-creation` skill (writes in this voice)
- `copywriting` skill (sales copy uses these rules)
- `objection-handler` skill (FAQ tone matches)
- `content-brand-sync` skill (QA against this guide)
