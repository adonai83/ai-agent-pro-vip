# Vietnamese Typography Fonts Guide

Curated list of Vietnamese-friendly Google Fonts. ALL tested with full diacritical support (ô, ơ, ư, đ, ẫ, ặ, etc.).

## Critical Rule

**Always test fonts with full Vietnamese characters before committing**:
- ô, ơ, ư, đ
- ẫ, ặ, ề, ễ, ọ, ợ
- "Đồng nai, Việt Nam, anh em"

Many beautiful fonts (especially display fonts) have BROKEN Vietnamese diacritics — they render as squares or wrong characters.

## Tier 1: Best Vietnamese Support (Use Confidently)

### Be Vietnam Pro ⭐ Top Pick
- **Designer**: Vietnamese designer, built specifically for VN
- **Weights**: 100-900 (full range)
- **Style**: Modern geometric sans-serif
- **Use case**: Brand identity, headings, body
- **Google Fonts**: https://fonts.google.com/specimen/Be+Vietnam+Pro
- **VN render quality**: 10/10
- **Vibe**: Modern, professional, neutral

### Inter
- **Designer**: Rasmus Andersson (designed for screens)
- **Weights**: 100-900
- **Style**: Neutral geometric sans-serif
- **Use case**: UI, body text, headings
- **Google Fonts**: https://fonts.google.com/specimen/Inter
- **VN render quality**: 9.5/10
- **Vibe**: Tech-forward, clean, universal

### Manrope
- **Designer**: Mikhail Sharanda
- **Weights**: 200-800
- **Style**: Modern geometric sans-serif with personality
- **Use case**: Modern brands, headings, mid-body
- **Google Fonts**: https://fonts.google.com/specimen/Manrope
- **VN render quality**: 9/10
- **Vibe**: Modern, friendly, distinctive

### Roboto / Roboto Flex
- **Designer**: Google
- **Weights**: 100-900
- **Style**: Friendly geometric/humanist sans-serif
- **Use case**: Android-default style, body text
- **Google Fonts**: https://fonts.google.com/specimen/Roboto
- **VN render quality**: 9.5/10
- **Vibe**: Approachable, safe, familiar

### Open Sans
- **Designer**: Steve Matteson
- **Weights**: 300-800
- **Style**: Humanist sans-serif
- **Use case**: Body text, readable at small sizes
- **Google Fonts**: https://fonts.google.com/specimen/Open+Sans
- **VN render quality**: 9/10
- **Vibe**: Friendly, approachable, classic

## Tier 2: Good Vietnamese Support (Use with Light Testing)

### Poppins
- **Style**: Geometric sans-serif, slight playful
- **VN render quality**: 8.5/10
- **Watch out for**: Some thin weights have weaker diacritics
- **Use for**: Modern lifestyle brands

### Mulish
- **Style**: Sans-serif with subtle character
- **VN render quality**: 8.5/10
- **Use for**: Editorial, blog

### Lora
- **Style**: Serif with modern feel
- **VN render quality**: 8/10
- **Use for**: Editorial brands, body text (when serif fits)

### Source Sans Pro
- **Style**: Adobe's professional sans-serif
- **VN render quality**: 9/10
- **Use for**: B2B, professional services

### Nunito / Nunito Sans
- **Style**: Rounded sans-serif, friendly
- **VN render quality**: 8.5/10
- **Use for**: Friendly brands, kid-focused

## Tier 3: Avoid for Vietnamese (Broken Diacritics)

These render Vietnamese poorly — DO NOT USE without thorough testing:

- ❌ Playfair Display (broken diacritics in italic)
- ❌ Old Standard TT
- ❌ Cinzel (broken caps with diacritics)
- ❌ Lobster (display font, weak VN)
- ❌ Many handwritten/script fonts
- ❌ Most "display" fonts without explicit VN support

**Rule of thumb**: If font's design page doesn't show Vietnamese sample text, assume broken.

## Pairing Guide

### Heading + Body Pairs (Tested)

**1. Modern Tech**
- Heading: Inter Bold (700)
- Body: Inter Regular (400)
- Use: Tech, SaaS, AI products

**2. Friendly Professional**
- Heading: Manrope Bold (700)
- Body: Open Sans Regular (400)
- Use: Coaching, education

**3. VN-First Modern**
- Heading: Be Vietnam Pro Bold (700)
- Body: Be Vietnam Pro Regular (400)
- Use: Any VN brand, safe choice

**4. Bold Display + Clean Body**
- Heading: Poppins SemiBold (600)
- Body: Inter Regular (400)
- Use: Modern lifestyle

**5. Editorial**
- Heading: Lora Bold (700)
- Body: Open Sans Regular (400)
- Use: Blog, content-heavy sites

**6. Friendly Round**
- Heading: Nunito Bold (700)
- Body: Nunito Regular (400)
- Use: Kid products, friendly brands

## Type Scale (Mobile-First)

### Heading sizes
```css
h1 { font-size: 48px; line-height: 1.2; }  /* Desktop */
h1 { font-size: 32px; line-height: 1.2; }  /* Mobile */

h2 { font-size: 36px / 28px; }
h3 { font-size: 28px / 24px; }
h4 { font-size: 22px / 20px; }
h5 { font-size: 18px / 16px; }
```

### Body sizes
```css
body { font-size: 16px; line-height: 1.6; }  /* Desktop */
body { font-size: 14px; line-height: 1.6; }  /* Mobile */
small { font-size: 13px; line-height: 1.4; }
caption { font-size: 12px; line-height: 1.4; }
```

## Loading Performance

### Self-host vs Google Fonts CDN

**Self-host** (faster):
- Download font files from Google Fonts
- Convert to WOFF2 (smallest size)
- Host on your Vercel/CDN
- 2-3x faster First Contentful Paint

**Google Fonts CDN** (easier):
- Just paste link tag
- Auto-optimized
- Cached across many sites
- Slightly slower than self-host

Recommendation: Self-host for production, Google Fonts for prototyping.

### Subset for VN
Vietnamese subset is smaller than full Latin+Vietnamese.

Google Fonts link with VN subset:
```html
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap&subset=vietnamese" rel="stylesheet">
```

This loads ~50KB vs ~200KB for full Latin+VN+Cyrillic.

## CSS Implementation

```css
/* In your global CSS */

/* Use system font fallbacks for instant render */
:root {
  --font-heading: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-body: 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.2;
}

body {
  font-family: var(--font-body);
  font-weight: 400;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Vietnamese-specific (optional) */
:lang(vi) {
  /* If you have a font specifically for Vietnamese */
}
```

## Testing Checklist

Before committing to a font pairing:

- [ ] Test with full Vietnamese paragraph
- [ ] Test at 14px (mobile body size)
- [ ] Test at 48px (desktop h1)
- [ ] Test bold + italic combinations
- [ ] Test on Chrome, Safari, Firefox
- [ ] Test on iOS Safari (mobile)
- [ ] Test on Android Chrome
- [ ] Test contrast against your colors
- [ ] Test loading speed (Lighthouse)
- [ ] Check license (Google Fonts = free commercial use)
