# Color Systems Guide

How to build accessible, harmonious color palettes that scale.

## The 60-30-10 Rule

Most successful brands use this distribution:
- **60% dominant color** (backgrounds, primary brand color)
- **30% secondary color** (supporting elements, sections)
- **10% accent color** (CTAs, highlights, attention)

Why it works: prevents visual chaos. More than 3 prominent colors = brain confusion.

## Building Your Palette

### Tier 1: 3 Primary Colors
The foundation. Used on every page.

- **Primary 1**: Main brand color (CTAs, logo, highlights)
- **Primary 2**: Supporting brand color (sections, accents)
- **Primary 3**: Third color (special elements, illustrations)

### Tier 2: 5 Secondary Colors
For variety. Used in specific contexts.

- Light tints of primaries (backgrounds)
- Dark shades of primaries (text on light backgrounds)
- 1-2 contrast colors (complementary or analogous)

### Tier 3: Neutrals (3 colors)
- **White**: #FFFFFF (or near-white #FAFAFA for soft look)
- **Mid-gray**: #6B7280 (secondary text)
- **Near-black**: #1F2937 or #111827 (NOT pure #000000 — too harsh)

## Color Psychology Quick Reference

| Color | Emotions | Best for |
|-------|----------|----------|
| **Red** | Energy, urgency, passion, danger | Food, sale promos, action |
| **Orange** | Friendly, confident, playful | Creative, lifestyle, kids |
| **Yellow** | Optimism, happiness, attention | Cafes, summer brands |
| **Green** | Growth, nature, money, health | Health, finance, eco |
| **Blue** | Trust, calm, professional | Tech, finance, healthcare |
| **Purple** | Luxury, mysterious, creative | Beauty, premium, art |
| **Pink** | Romance, playful, feminine | Beauty, fashion, sweets |
| **Brown** | Reliable, organic, warm | Coffee, leather, traditional |
| **Black** | Sophisticated, powerful | Luxury, fashion, tech |

## Color Harmony Rules

### 1. Monochromatic
- One color + variations (tints + shades)
- Example: navy + sky blue + light blue
- Best for: minimal, clean brands

### 2. Analogous
- 3 colors next to each other on color wheel
- Example: blue + teal + green
- Best for: nature, harmony, calm brands

### 3. Complementary
- 2 colors opposite on color wheel
- Example: blue + orange, purple + yellow
- Best for: high contrast, energetic brands

### 4. Triadic
- 3 colors evenly spaced (120° apart)
- Example: red + yellow + blue
- Best for: vibrant, playful brands

### 5. Split-Complementary
- 1 base + 2 colors adjacent to its complement
- Example: blue + red-orange + yellow-orange
- Best for: more nuanced contrast

## Accessibility (WCAG)

### Contrast Ratios
- **Normal text (16px)**: min 4.5:1
- **Large text (24px+)**: min 3:1
- **UI components**: min 3:1

### Tools to check
- https://webaim.org/resources/contrastchecker/
- https://contrast-ratio.com/

### Common contrast failures
- Light gray on white (#999 on #FFF = 2.85:1 FAIL)
- Light blue on white (#7BB4FF on #FFF = 2.5:1 FAIL)
- Pastel on pastel (almost always fails)

### Recommended safe pairs
- Text #1F2937 on background #FFFFFF (15.9:1 ✅)
- Text #FFFFFF on background #2563EB (5.9:1 ✅)
- Text #111827 on background #F9FAFB (15.7:1 ✅)

## VN Market Color Insights

### Colors that work well
- **Red + gold**: Luck, prosperity, Tet associations — strong for F&B, retail
- **Soft greens**: Wellness, organic, calm (growing trend)
- **Navy blue**: Trustworthy professional services
- **Coral/peach**: Modern, friendly (Gen Z appeal)

### Colors to use carefully
- **All white**: Can feel cold; pair with warm accent
- **Bright neon**: Can look unprofessional in B2B context
- **Forest green + red**: Christmas associations may not fit
- **Black-only**: Funeral connotations if too heavy

### Common VN color mistakes
- Using #FF0000 (pure red) instead of #DC2626 or warmer red (#E11D48)
- Using #00FF00 (toxic green) instead of forest #059669 or muted
- Pure cyan #00FFFF (looks dated)

## Tools for Building Palettes

### Free generators
- **Coolors.co** — quick palette generation
- **Adobe Color** — color wheel + harmony
- **Khroma.co** — AI palette generator
- **Color Hunt** — curated palettes

### Inspiration sources
- **Brand.dev** — see real brand palettes
- **Dribbble** — browse design trends
- **Behance** — designer portfolios
- **Awwwards** — award-winning sites

## CSS Token Template

Once palette decided, export as CSS variables:

```css
:root {
  /* Primary */
  --color-primary: #2563EB;
  --color-primary-light: #60A5FA;
  --color-primary-dark: #1E40AF;

  /* Secondary */
  --color-secondary: #F59E0B;
  --color-secondary-light: #FCD34D;
  --color-secondary-dark: #B45309;

  /* Accent */
  --color-accent: #10B981;

  /* Neutrals */
  --color-text-primary: #1F2937;
  --color-text-secondary: #6B7280;
  --color-text-light: #9CA3AF;
  --color-bg: #FFFFFF;
  --color-bg-soft: #F9FAFB;
  --color-bg-muted: #F3F4F6;
  --color-border: #E5E7EB;

  /* Semantic */
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #DC2626;
  --color-info: #3B82F6;
}
```

## Testing Your Palette

Before finalizing, test in:

1. **Hero section** (large block of primary)
2. **CTA button** (does it stand out?)
3. **Text block** (readable?)
4. **Form input** (clear states?)
5. **Error/success states** (semantic colors distinct?)
6. **Print mode** (looks OK in B&W?)
7. **Mobile** (375px) and Desktop (1440px)
8. **Different OS** (Windows vs Mac — color reproduction varies)
9. **Color-blind simulators** (Sim Daltonism, Chromatic Vision)
10. **Brand context** (does it match archetype?)
