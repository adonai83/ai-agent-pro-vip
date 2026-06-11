# Typography Pairing Template

Fill-in template for documenting your brand typography system.

## Project Info

- **Brand**: [Your Brand]
- **Date**: [YYYY-MM-DD]
- **Brand Archetype**: [from brand-discovery]
- **Target Audience**: [persona description]

---

## Font Selection

### Heading Font

- **Font Family**: ______________
- **Google Fonts URL**: https://fonts.google.com/specimen/______
- **Style**: [Sans-serif / Serif / Display / Mono]
- **Vietnamese support**: [Test result — confirmed render of ô, ơ, ư, đ]
- **Weights used**: [400, 600, 700, etc.]
- **Why this font**: [Reasoning based on brand archetype]

### Body Font

- **Font Family**: ______________
- **Google Fonts URL**: https://fonts.google.com/specimen/______
- **Style**: [Sans-serif typically for body]
- **Vietnamese support**: ✅ Confirmed
- **Weights used**: [400, 500]
- **Why this font**: [Reasoning — readability for body]

### Optional: Display/Accent Font

- **Font Family**: ______________
- **Use case**: [Special elements, taglines]
- **Note**: Use sparingly (1-3 places max)

---

## Pairing Rationale

**Why these fonts work together**:
[2-3 sentences explaining the visual harmony]

**Contrast strategy**: [Same family different weights / Different families with complementary styles]

**Inspiration**: [Brand or website whose typography anh admire]

---

## Type Scale

### Desktop (≥ 1024px)

| Element | Size | Line Height | Weight | Tracking | Font |
|---------|------|-------------|--------|----------|------|
| H1 (Hero) | 48-64px | 1.1 | 700 | -0.02em | Heading |
| H2 (Section) | 36-48px | 1.2 | 700 | -0.01em | Heading |
| H3 (Subsection) | 28-32px | 1.3 | 600 | 0 | Heading |
| H4 | 22-24px | 1.4 | 600 | 0 | Heading |
| H5 | 18-20px | 1.5 | 600 | 0 | Body or Heading |
| H6 | 16px | 1.5 | 600 | 0.02em uppercase | Body |
| Body | 16-18px | 1.6 | 400 | 0 | Body |
| Small | 14px | 1.5 | 400 | 0 | Body |
| Caption | 12-13px | 1.4 | 400 | 0.02em | Body |
| Button | 14-16px | 1 | 600 | 0.02em | Body |
| Label | 12-14px | 1.4 | 500 | 0.04em uppercase | Body |

### Tablet (768px-1024px)

[Adjust sizes 80-90% of desktop]

### Mobile (< 768px)

| Element | Size | Line Height |
|---------|------|-------------|
| H1 | 32-40px | 1.2 |
| H2 | 28-32px | 1.3 |
| H3 | 22-24px | 1.4 |
| H4 | 18-20px | 1.4 |
| Body | 14-16px | 1.6 |
| Small | 13px | 1.5 |
| Button | 14-16px | 1 |

---

## CSS Implementation

```css
/* Load fonts */
@import url('https://fonts.googleapis.com/css2?family=[Heading]:wght@600;700&family=[Body]:wght@400;500&display=swap&subset=vietnamese');

/* CSS variables */
:root {
  --font-heading: 'Heading Name', -apple-system, sans-serif;
  --font-body: 'Body Name', -apple-system, sans-serif;

  /* Type scale */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
  --text-5xl: 3rem;      /* 48px */
  --text-6xl: 4rem;      /* 64px */
}

/* Base styles */
body {
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.6;
  color: var(--color-text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

h1 { font-size: var(--text-5xl); }
h2 { font-size: var(--text-4xl); }
h3 { font-size: var(--text-3xl); }
h4 { font-size: var(--text-2xl); }
h5 { font-size: var(--text-xl); }
h6 { font-size: var(--text-base); text-transform: uppercase; letter-spacing: 0.05em; }

/* Mobile-first responsive */
@media (max-width: 768px) {
  h1 { font-size: var(--text-4xl); }
  h2 { font-size: var(--text-3xl); }
  h3 { font-size: var(--text-2xl); }
  h4 { font-size: var(--text-xl); }
}
```

---

## Vietnamese Render Test

Test ALL critical Vietnamese diacritics:

```
Test text:
"Cưới hỏi truyền thống Việt Nam — mâm lễ đầy đủ cho cô dâu chú rể"

Special chars to verify:
ô, ơ, ư, đ
à, á, ả, ã, ạ
è, é, ẻ, ẽ, ẹ
ì, í, ỉ, ĩ, ị
ò, ó, ỏ, õ, ọ
ù, ú, ủ, ũ, ụ
ỳ, ý, ỷ, ỹ, ỵ
```

**Heading font test**: _______ [✅ PASS / ❌ FAIL]
**Body font test**: _______ [✅ PASS / ❌ FAIL]

If FAIL → switch to Vietnamese-friendly font (Be Vietnam Pro, Inter, Manrope, Roboto).

---

## Performance Optimization

### Subset for Vietnamese
Reduces font file size 60-70%:

```html
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap&subset=vietnamese" rel="stylesheet">
```

### Preload critical fonts
```html
<link rel="preload" href="..." as="font" type="font/woff2" crossorigin>
```

### Self-hosting (production)
- Download WOFF2 files
- Host on Vercel/CDN
- Faster than Google Fonts CDN (slightly)

---

## Examples in Context

### Hero section
```
[Heading Font Bold 64px]
HEADLINE GOES HERE

[Body Font Regular 20px]
Subheadline explanation goes here in body font.

[Button: Body Font Bold 16px]
CTA TEXT
```

### Pricing section
```
[Heading Font Bold 32px]
Pricing

[Body Font Bold 56px tabular-nums]
699,000đ

[Body Font Regular 16px]
One-time payment, 3-day money-back guarantee
```

### Email
```
[Heading 28px]
Subject Line Style

[Body 16px]
Body text reads naturally at this size on mobile.
Use plenty of line height (1.6) for readability.

[Body Bold 16px]
Call-to-action button text
```

---

## Recommended Font Pairings for VN

### 1. Be Vietnam Pro (single family)
- Heading: Be Vietnam Pro Bold (700)
- Body: Be Vietnam Pro Regular (400)
- **Vibe**: Modern, Vietnamese-first
- **Best for**: Any VN brand

### 2. Inter + Open Sans
- Heading: Inter Bold (700)
- Body: Open Sans Regular (400)
- **Vibe**: Tech-forward, professional
- **Best for**: Tech, SaaS, modern brands

### 3. Manrope + Inter
- Heading: Manrope Bold (700)
- Body: Inter Regular (400)
- **Vibe**: Modern, distinctive
- **Best for**: Lifestyle, design-forward brands

### 4. Playfair Display + Roboto
- Heading: Playfair Display Bold (700) ⚠️ Test VN render
- Body: Roboto Regular (400)
- **Vibe**: Elegant, editorial
- **Best for**: Lifestyle, fashion (verify VN render first)

### 5. Poppins + Inter
- Heading: Poppins SemiBold (600)
- Body: Inter Regular (400)
- **Vibe**: Friendly, geometric
- **Best for**: Friendly brands

---

## Testing Checklist

- [ ] Test with Vietnamese full paragraph
- [ ] Test at 14px (mobile body)
- [ ] Test at 64px (desktop hero)
- [ ] Test bold + italic combinations
- [ ] Test all weights used
- [ ] Test on Chrome, Safari, Firefox
- [ ] Test iOS Safari
- [ ] Test Android Chrome
- [ ] Test on slow 3G (loading)
- [ ] Test contrast against colors
- [ ] Verify license (Google Fonts = free commercial)

---

## Implementation Steps

1. [ ] Final pair selected
2. [ ] CSS variables defined
3. [ ] Type scale implemented
4. [ ] Test with Vietnamese content
5. [ ] Performance test (Lighthouse)
6. [ ] Document in brand guide
7. [ ] Share with team
8. [ ] Apply to website
9. [ ] Apply to marketing materials
10. [ ] Email template typography
