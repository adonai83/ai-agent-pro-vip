# Color Palette Template

Fill-in-the-blanks template for documenting your brand color system.

## Project Info

- **Brand Name**: [Your Brand]
- **Date**: [YYYY-MM-DD]
- **Designer**: [Name]
- **Brand Archetype**: [from brand-discovery]

---

## Color Strategy

**Color theory**: [Monochromatic / Analogous / Complementary / Triadic / Split-Complementary]

**Emotional anchor**: [3-5 emotions colors should evoke]

**Cultural considerations**: [VN market specifics — red for luck, gold for premium, etc.]

---

## Primary Colors (3)

### Primary 1: [Descriptive Name]
- **Hex**: #______
- **RGB**: (___, ___, ___)
- **HSL**: (___°, ___%, ___%)
- **Usage**: Main brand color, primary CTAs, logo
- **Psychology**: [Why this color]
- **Where to use**: [Specific elements]

### Primary 2: [Descriptive Name]
- **Hex**: #______
- **RGB**: (___, ___, ___)
- **HSL**: (___°, ___%, ___%)
- **Usage**: Supporting brand color, sections
- **Psychology**: [Reasoning]
- **Where to use**: [Elements]

### Primary 3: [Descriptive Name]
- **Hex**: #______
- **RGB**: (___, ___, ___)
- **Usage**: Third color (accents, special)
- **Psychology**: [Reasoning]
- **Where to use**: [Elements]

---

## Secondary Colors (5)

### Secondary 1: [Name]
- **Hex**: #______
- **Usage**: [Backgrounds, soft accents, etc.]

### Secondary 2: [Name]
- **Hex**: #______
- **Usage**: [Description]

### Secondary 3: [Name]
- **Hex**: #______
- **Usage**: [Description]

### Secondary 4: [Name]
- **Hex**: #______
- **Usage**: [Description]

### Secondary 5: [Name]
- **Hex**: #______
- **Usage**: [Description]

---

## Neutrals

### White
- **Hex**: #FFFFFF (pure) or #FAFAFA (warm)
- **Usage**: Backgrounds, content areas

### Gray-100 (Lightest)
- **Hex**: #F7F7F7
- **Usage**: Light section dividers

### Gray-500 (Medium)
- **Hex**: #6B7280
- **Usage**: Secondary text, subdued elements

### Gray-900 (Darkest, not pure black)
- **Hex**: #1F2937 or #111827
- **Usage**: Primary text, headings

⚠️ **Avoid pure #000000** — too harsh. Use #1F2937 instead.

---

## Semantic Colors

### Success
- **Hex**: #10B981 (green)
- **Usage**: Success messages, confirmation, positive metrics

### Warning
- **Hex**: #F59E0B (amber)
- **Usage**: Cautions, important notes

### Error
- **Hex**: #DC2626 (red)
- **Usage**: Errors, validation failures, critical alerts

### Info
- **Hex**: #3B82F6 (blue)
- **Usage**: Informational messages, tooltips

---

## Color Usage Matrix

| Element | Color | Hex |
|---------|-------|-----|
| Primary CTA button | [Color name] | #_____ |
| Secondary button | [Color name] | #_____ |
| Hero background | [Color name] | #_____ |
| Page background | White | #FFFFFF |
| Body text | Gray-900 | #_____ |
| Headings | Gray-900 or Primary 1 | #_____ |
| Links | Primary 1 | #_____ |
| Visited links | Primary 1 dark | #_____ |
| Borders | Gray-300 | #_____ |
| Hover state | [Color] | #_____ |
| Selected state | [Color] | #_____ |
| Disabled state | Gray-400 | #_____ |
| Success state | Success | #_____ |
| Warning state | Warning | #_____ |
| Error state | Error | #_____ |
| Info state | Info | #_____ |
| Quote background | [Color] | #_____ |
| Card background | White or Gray-100 | #_____ |
| Footer background | Gray-900 | #_____ |
| Footer text | White | #_____ |

---

## CSS Custom Properties

```css
:root {
  /* Primary */
  --color-primary: #______;
  --color-primary-light: #______;
  --color-primary-dark: #______;

  --color-secondary: #______;
  --color-secondary-light: #______;
  --color-secondary-dark: #______;

  --color-accent: #______;

  /* Semantic */
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #DC2626;
  --color-info: #3B82F6;

  /* Neutrals */
  --color-text: #1F2937;
  --color-text-secondary: #6B7280;
  --color-text-light: #9CA3AF;
  --color-bg: #FFFFFF;
  --color-bg-soft: #F9FAFB;
  --color-bg-muted: #F3F4F6;
  --color-border: #E5E7EB;
}

/* Dark mode (optional) */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0F172A;
    --color-text: #F1F5F9;
    /* ... etc */
  }
}
```

---

## Accessibility Check

### Contrast ratios (WCAG AA minimum 4.5:1 for text)

| Foreground | Background | Ratio | Status |
|-----------|------------|-------|--------|
| Body text (#1F2937) | White (#FFFFFF) | 15.9:1 | ✅ PASS |
| Primary text | White | _____ | ☐ Check |
| Link color | White | _____ | ☐ Check |
| White | Primary CTA | _____ | ☐ Check |
| Disabled text | White | _____ | ☐ Check |

Tools: https://webaim.org/resources/contrastchecker/

### Color blindness check
Test palette in: https://www.color-blindness.com/coblis-color-blindness-simulator/

- Protanopia (red-blind)
- Deuteranopia (green-blind)
- Tritanopia (blue-blind)

Adjust if critical info gets lost.

---

## Visual Examples

### Hero section
```
Background: [Color name] (#_____)
Headline color: [Color] (#_____)
Subheadline: [Color] (#_____)
CTA bg: [Color] (#_____)
CTA text: White
```

### Pricing card
```
Card bg: White
Border: [Color]
Heading: [Color]
Price text: [Color] (large, bold)
Feature list: Gray-700
Featured badge: [Accent]
CTA: [Primary]
```

### Email design
```
Header: [Color]
Body bg: White
Body text: Gray-800
Link: [Primary]
Footer: Gray-100
Footer text: Gray-500
```

---

## Color Palette Inspiration Sources

Reference brands whose colors anh admire:

1. **[Brand 1]**: [URL] — what anh likes
2. **[Brand 2]**: [URL]
3. **[Brand 3]**: [URL]

---

## Versioning

- **v1.0**: Initial palette ([date])
- **v1.1**: Adjusted Primary 1 lighter ([date])

When updating palette, increment version + document why.

---

## Tools Used

- [ ] Coolors.co — palette generation
- [ ] Adobe Color — color wheel
- [ ] Khroma.co — AI palette generator
- [ ] Contrast checker (webaim.org)
- [ ] Color blindness simulator

---

## Implementation Checklist

- [ ] Save hex codes in design system (Figma / Notion / etc.)
- [ ] Apply CSS variables in code
- [ ] Generate color tokens file
- [ ] Document in brand guide
- [ ] Share with team / designers
- [ ] Update website + marketing materials
- [ ] Test on mobile + desktop
- [ ] Verify Vietnamese diacritics render in text
