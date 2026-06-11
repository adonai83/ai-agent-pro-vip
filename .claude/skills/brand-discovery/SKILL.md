---
name: brand-discovery
description: "Extract brand DNA — mission, values, archetype, positioning — via guided interview and competitor audit"
version: 1.0.0
category: brand
tags: [brand, strategy, discovery, positioning]
---

# Brand Discovery Skill

## When to Use This Skill

Activate when:
- Starting a new brand from scratch
- Rebranding existing business
- User wants to clarify brand positioning
- Before any visual/agent-voice work (foundation)
- Diagnosing "patchwork brand" symptoms

## Brand Discovery Framework

### Phase 1: Guided Interview (5 core questions)

Ask user in this exact order:

1. **Mission**: "Why does your business exist? Not what you sell — WHY?"
2. **Customer**: "Describe your ideal customer in 3 sentences. Who do they envy? What do they fear?"
3. **Differentiation**: "What do you do that competitors DON'T do? Be specific."
4. **Voice**: "If your brand was a person, would they be: formal or casual? Serious or playful? Pick a real person as reference."
5. **3 Words**: "Pick 3 words to describe your brand. Not 4. Not 'innovative, professional, modern' — be specific."

### Phase 2: 12 Brand Archetype Mapping

Map user's brand to ONE primary archetype (avoid mixing more than 2):

| Archetype | Core Desire | Example Brands |
|-----------|-------------|----------------|
| **Innocent** | Safety, simplicity | Coca-Cola, Dove |
| **Sage** | Truth, wisdom | Google, Harvard |
| **Explorer** | Freedom, discovery | Patagonia, Jeep |
| **Outlaw** | Disruption, rebellion | Harley-Davidson |
| **Magician** | Transformation | Disney, Apple |
| **Hero** | Courage, mastery | Nike, Adidas |
| **Lover** | Intimacy, beauty | Chanel, Tiffany |
| **Jester** | Joy, fun | Old Spice, Mailchimp |
| **Everyman** | Belonging | IKEA, Target |
| **Caregiver** | Service, compassion | UNICEF, Johnson's |
| **Ruler** | Control, prestige | Mercedes, Rolex |
| **Creator** | Self-expression | LEGO, Adobe |

### Phase 3: Competitor Audit

Identify 3-5 competitors. For each, document:
- Brand position (in 1 sentence)
- Visual style (colors, fonts, imagery)
- Voice (formal/casual, serious/playful)
- What they do well
- White space (what they MISS)

### Phase 4: Differentiation Map

Plot competitors on 2 axes (user picks axes relevant to category):
- Y-axis: e.g., Premium ↔ Affordable
- X-axis: e.g., Serious ↔ Playful

Find empty quadrant → that's positioning opportunity.

### Phase 5: Brand Essence Distillation

Compress everything into 3-5 word brand essence.

Examples:
- Apple: "Think Different"
- Nike: "Just Do It"
- For VN solopreneur: "Hệ thống thay thế team"

## Reference Files

- `references/brand-archetypes-deep-dive.md` — Full 12 archetypes with extended descriptions
- `references/competitor-audit-template.md` — Step-by-step competitor audit framework
- `references/discovery-interview-questions.md` — 30+ questions for deep brand discovery

## Best Practices

1. **One archetype, max two**: Brands trying to be "Hero + Jester + Sage" feel confused. Pick one primary.

2. **Differentiation > Positioning**: Don't just say "we're better quality" — that's vague. Say "we're the only X that does Y for Z."

3. **Specificity wins**: Avoid "innovative, professional, modern" — these mean nothing. Use "irreverent, data-obsessed, founder-led."

4. **Discovery before design**: Never build visual identity or voice without finishing discovery. Visual without strategy = patchwork.

5. **Test with target customer**: Run brand essence by 3-5 actual target customers. If they don't get it, revise.

## Output Format

### Brand Strategy Brief
```markdown
# Brand Strategy: [Brand Name]

## Brand DNA
- **Mission**: [1 sentence]
- **Vision**: [1 sentence]
- **Values**: [3-5 core values]
- **Archetype**: [primary] + [optional secondary]

## Target Customer
- **Primary persona**: [description]
- **Their envy**: [who they aspire to be]
- **Their fear**: [what keeps them awake]

## Positioning
- **Category**: [where you compete]
- **Differentiator**: [unique angle vs competitors]
- **Brand Essence**: [3-5 words]

## Competitor Audit
[Table with 3-5 competitors]

## Differentiation Map
[2-axis chart showing empty positioning]

## Brand Promise
[1-2 sentences — what we promise customers]
```

## Vietnamese Market Considerations

- VN buyers value relationships → emphasize trust/family values
- Authority signals matter → mention founder credentials, customer count
- Avoid Western-only archetypes (Outlaw can backfire) — Sage, Caregiver, Hero perform well
- "Anh/chi" in brand voice often correct (not always — depends on archetype)

## Integration Notes

Outputs feed directly into:
- `visual-identity` skill (Phase 2 of brand build)
- `brand-voice` skill (Phase 3)
- All other agents' context (master brand reference)
