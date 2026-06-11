# Intersection Observer Patterns — Advanced Scroll/Visibility Tracking

Intersection Observer = modern way to track "is element visible". Better than scroll listeners (performance + accuracy).

## Why Intersection Observer

### vs. Scroll listeners
- ❌ Scroll: fires on EVERY scroll pixel (performance disaster)
- ✅ Intersection Observer: fires only when element enters/exits viewport
- ❌ Scroll: hard to detect specific element visibility
- ✅ IO: precise element-level tracking
- ❌ Scroll: main thread blocking
- ✅ IO: passive, off main thread

### vs. getBoundingClientRect()
- ❌ getBoundingClientRect: forces layout recalc (slow)
- ✅ IO: async, no layout cost

## Basic Pattern

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is in viewport
      trackEvent('element_viewed', {
        element_id: entry.target.id
      });

      // Stop observing (one-time event)
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.5  // 50% of element visible
});

// Start observing
document.querySelectorAll('[data-track-view]').forEach(el => {
  observer.observe(el);
});
```

## Options Reference

### threshold
- `0` — fire as soon as 1 pixel visible
- `0.5` — fire when 50% visible (recommended for sections)
- `1.0` — fire when fully visible
- `[0, 0.25, 0.5, 0.75, 1]` — fire at multiple checkpoints

### rootMargin
- `0px` — viewport edge (default)
- `-50px` — fire when element is 50px INSIDE viewport
- `100px 0px` — fire 100px before element enters viewport
- Useful for pre-loading or anticipation events

### root
- `null` — viewport (default)
- specific element — track visibility within scrolling container

## Patterns by Use Case

### Pattern 1: Section view tracking (single fire)

```html
<section id="pricing" data-track-view data-section-name="pricing">
  ...
</section>
```

```javascript
const sections = document.querySelectorAll('[data-track-view]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      trackEvent('section_viewed', {
        section_name: entry.target.dataset.sectionName,
        section_id: entry.target.id
      });
      sectionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));
```

### Pattern 2: Multi-checkpoint tracking

Track when element reaches 25%, 50%, 75%, 100% visibility:

```javascript
const articleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const target = entry.target;
    const ratio = entry.intersectionRatio;

    // Track only fired checkpoints
    const fired = JSON.parse(target.dataset.firedCheckpoints || '[]');

    [0.25, 0.5, 0.75, 1.0].forEach(checkpoint => {
      if (ratio >= checkpoint && !fired.includes(checkpoint)) {
        trackEvent('article_visible', {
          article_id: target.id,
          visibility_percent: Math.round(checkpoint * 100)
        });
        fired.push(checkpoint);
      }
    });

    target.dataset.firedCheckpoints = JSON.stringify(fired);
  });
}, { threshold: [0.25, 0.5, 0.75, 1.0] });
```

### Pattern 3: Time-in-view tracking

Track HOW LONG element is visible:

```javascript
const timeInViewMap = new Map();

const dwellObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.id;

    if (entry.isIntersecting) {
      // Element entered viewport
      timeInViewMap.set(id, performance.now());
    } else {
      // Element left viewport
      const startTime = timeInViewMap.get(id);
      if (startTime) {
        const duration = performance.now() - startTime;

        if (duration > 3000) {  // Only track if > 3 seconds
          trackEvent('section_dwell', {
            section_id: id,
            duration_ms: Math.round(duration)
          });
        }

        timeInViewMap.delete(id);
      }
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-track-dwell]').forEach(el => {
  dwellObserver.observe(el);
});
```

### Pattern 4: Lazy load images (with tracking)

```javascript
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');

      trackEvent('image_loaded', {
        image_alt: img.alt,
        page_section: img.closest('section')?.id
      });

      imageObserver.unobserve(img);
    }
  });
}, {
  rootMargin: '50px 0px'  // Load 50px before visible
});

document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img);
});
```

### Pattern 5: Sticky CTA visibility

Track when sticky CTA appears (after hero scrolled past):

```javascript
const hero = document.querySelector('.hero');
const stickyCTA = document.querySelector('.sticky-cta');

const stickyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      // Hero left viewport — show sticky CTA
      stickyCTA.classList.add('visible');
      trackEvent('sticky_cta_shown', {
        page: window.location.pathname
      });
    } else {
      // Hero visible — hide sticky CTA
      stickyCTA.classList.remove('visible');
    }
  });
}, { threshold: 0 });

stickyObserver.observe(hero);
```

### Pattern 6: Reading progress

For long articles, track reading depth:

```javascript
const article = document.querySelector('article');
const checkpoints = [25, 50, 75, 100];
let lastCheckpoint = 0;

const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    // Calculate reading progress
    const rect = entry.target.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const articleH = entry.target.offsetHeight;

    // How much of article has scrolled past top of viewport
    const scrolledPast = Math.max(0, -rect.top);
    const totalReadable = articleH - viewportH;
    const progress = Math.min(100, Math.round((scrolledPast / totalReadable) * 100));

    checkpoints.forEach(c => {
      if (progress >= c && lastCheckpoint < c) {
        trackEvent('reading_progress', {
          article_id: entry.target.id,
          progress: c
        });
        lastCheckpoint = c;
      }
    });
  });
}, { threshold: [0, 0.25, 0.5, 0.75, 1.0] });

progressObserver.observe(article);

// Also fire on scroll for fine-grained tracking
window.addEventListener('scroll', () => {
  // Re-check article position
  const rect = article.getBoundingClientRect();
  const articleH = article.offsetHeight;
  const viewportH = window.innerHeight;
  const scrolledPast = Math.max(0, -rect.top);
  const totalReadable = articleH - viewportH;
  const progress = Math.min(100, Math.round((scrolledPast / totalReadable) * 100));

  checkpoints.forEach(c => {
    if (progress >= c && lastCheckpoint < c) {
      trackEvent('reading_progress', {
        article_id: article.id,
        progress: c
      });
      lastCheckpoint = c;
    }
  });
}, { passive: true });
```

### Pattern 7: Pre-CTA section view (predictive intent)

Track when user views section RIGHT BEFORE the CTA — predicts conversion intent:

```html
<section id="pre-cta-section">
  <!-- Value proposition or testimonials -->
</section>

<section id="cta-section">
  <button>Buy Now</button>
</section>
```

```javascript
const preCTASection = document.getElementById('pre-cta-section');

const preIntentObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !sessionStorage.getItem('pre_cta_viewed')) {
    trackEvent('pre_cta_viewed', {
      page: window.location.pathname,
      // High predictor of conversion
      conversion_intent: 'high'
    });
    sessionStorage.setItem('pre_cta_viewed', '1');
    preIntentObserver.disconnect();
  }
}, { threshold: 0.7 });

preIntentObserver.observe(preCTASection);
```

### Pattern 8: Carousel/Slider tracking

Track which slides users see:

```javascript
const slides = document.querySelectorAll('.slide');
const slidesViewed = new Set();

const slideObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !slidesViewed.has(entry.target.id)) {
      slidesViewed.add(entry.target.id);

      trackEvent('slide_viewed', {
        slide_id: entry.target.id,
        slide_position: parseInt(entry.target.dataset.position),
        total_slides: slides.length
      });
    }
  });
}, { threshold: 0.7 });

slides.forEach(s => slideObserver.observe(s));
```

### Pattern 9: Form field visibility

Track if user actually SAW form fields (some fields below fold):

```javascript
const formFields = document.querySelectorAll('form [data-track-visibility]');

const fieldVisibilityObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.visibilityTracked) {
      trackEvent('form_field_visible', {
        field_name: entry.target.name,
        form_id: entry.target.closest('form').id
      });
      entry.target.dataset.visibilityTracked = '1';
    }
  });
}, { threshold: 1.0 });

formFields.forEach(f => fieldVisibilityObserver.observe(f));
```

### Pattern 10: Video player visibility (autoplay control)

```javascript
const videos = document.querySelectorAll('video[data-autoplay-when-visible]');

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const video = entry.target;

    if (entry.isIntersecting) {
      video.play();
      trackEvent('video_autoplay_start', {
        video_id: video.id
      });
    } else {
      video.pause();
      trackEvent('video_autoplay_pause', {
        video_id: video.id,
        current_time: video.currentTime
      });
    }
  });
}, { threshold: 0.5 });

videos.forEach(v => videoObserver.observe(v));
```

## Performance Tips

### Disconnect when done
```javascript
// One-time events: disconnect to free memory
obs.unobserve(target);  // Stop observing specific target
obs.disconnect();        // Stop observing all targets
```

### Throttle if many elements
```javascript
let observerCallbackThrottle;
const observer = new IntersectionObserver((entries) => {
  clearTimeout(observerCallbackThrottle);
  observerCallbackThrottle = setTimeout(() => {
    entries.forEach(entry => {
      // Handle entries
    });
  }, 100);
});
```

### Reuse observer instance
```javascript
// ❌ Don't create new observer per element
elements.forEach(el => {
  new IntersectionObserver(...).observe(el);  // Wasteful
});

// ✅ Single observer for many elements
const sharedObserver = new IntersectionObserver(...);
elements.forEach(el => sharedObserver.observe(el));
```

## Browser Support

- Chrome 51+ (2016)
- Firefox 55+ (2017)
- Safari 12.1+ (2019)
- Edge 79+ (2020)

Polyfill if supporting older browsers:
```html
<script src="https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver"></script>
```

## Debugging

### See observed elements in console
```javascript
const observer = new IntersectionObserver((entries) => {
  console.table(entries.map(e => ({
    target: e.target.id || e.target.className,
    isIntersecting: e.isIntersecting,
    ratio: e.intersectionRatio,
    time: e.time
  })));
});
```

### Visual debugging
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    // Add visual indicator
    entry.target.style.outline = entry.isIntersecting
      ? '2px solid green'
      : '2px solid red';

    // Then fire tracking
    if (entry.isIntersecting) {
      trackEvent(...);
    }
  });
});
```

## Common Mistakes

❌ **Not unobserving after fire** — wastes memory
❌ **Creating observer in loop** — many instances slow page
❌ **Wrong threshold** — `0` fires too eagerly, `1.0` may never fire if element > viewport
❌ **Forgetting passive scroll** — combined with IO can still cause issues
❌ **Tracking every element** — be selective about what's worth tracking
