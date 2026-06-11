---
name: html-event-injection
description: "Inject tracking events into HTML files — click listeners, scroll observers, time-based triggers, form events"
version: 1.0.0
category: tracking
tags: [tracking, html, javascript, events, observer]
---

# HTML Event Injection Skill

## When to Use

Activate when:
- Adding new tracking event to specific page
- Tracking specific user behaviors (clicks, scrolls, time, forms)
- Editing existing HTML to capture missing events
- Building shared tracking layer

## Universal Tracking Function

ALWAYS use this pattern to fire events across 4 platforms simultaneously:

```javascript
function trackEvent(eventName, params = {}) {
  try {
    // GA4 (snake_case)
    if (window.gtag) {
      gtag('event', eventName, params);
    }

    // Meta Pixel (PascalCase)
    const pascalName = eventName.split('_')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join('');

    const fbStandard = ['ViewContent', 'AddToCart', 'InitiateCheckout', 'Purchase', 'Lead', 'CompleteRegistration', 'AddPaymentInfo'];

    if (window.fbq) {
      if (fbStandard.includes(pascalName)) {
        fbq('track', pascalName, params);
      } else {
        fbq('trackCustom', pascalName, params);
      }
    }

    // TikTok Pixel
    const tiktokStandard = ['ViewContent', 'AddToCart', 'InitiateCheckout', 'CompletePayment'];

    if (window.ttq) {
      if (tiktokStandard.includes(pascalName)) {
        ttq.track(pascalName, {
          value: params.value,
          currency: params.currency || 'VND',
          contents: params.item_id ? [{ content_id: params.item_id, content_type: 'product' }] : undefined
        });
      } else {
        ttq.track('ClickButton', { description: eventName });
      }
    }

    // Clarity (custom tag)
    if (window.clarity) {
      const tagValue = typeof params === 'object' ? JSON.stringify(params).substring(0, 200) : String(params);
      clarity('set', eventName, tagValue);
    }
  } catch (e) {
    console.warn('Tracking failed:', eventName, e);
    // Never break the page if tracking fails
  }
}

// Make globally available
window.trackEvent = trackEvent;
```

Save in `assets/tracking.js`, load on every page.

## Event Patterns

### Pattern 1: Click event

```javascript
document.getElementById('buy-button').addEventListener('click', () => {
  trackEvent('cta_buy_click', {
    location: 'sales-page-hero',
    item_id: 'aakp-001',
    value: 699000,
    currency: 'VND'
  });
});
```

### Pattern 2: Page load event

```javascript
window.addEventListener('load', () => {
  trackEvent('view_item', {
    item_id: 'aakp-001',
    item_name: 'AI Agent Kit Pro',
    item_category: 'Digital Product',
    value: 699000,
    currency: 'VND'
  });
});
```

### Pattern 3: Scroll depth (Intersection Observer)

```javascript
// Mark scroll markers in HTML: <div data-scroll-marker="25"></div> etc.

const scrollMarkers = document.querySelectorAll('[data-scroll-marker]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const depth = entry.target.dataset.scrollMarker;

      // Fire once per session per depth
      const sessionKey = `scroll_${depth}_fired`;
      if (!sessionStorage.getItem(sessionKey)) {
        trackEvent('scroll_depth', { depth: parseInt(depth) });
        sessionStorage.setItem(sessionKey, '1');
      }

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

scrollMarkers.forEach(m => observer.observe(m));
```

### Pattern 4: Time-based event

```javascript
// Engaged session: 2 minutes on page
setTimeout(() => {
  if (!sessionStorage.getItem('engaged_session_fired')) {
    trackEvent('engaged_session', {
      duration_seconds: 120,
      page: window.location.pathname
    });
    sessionStorage.setItem('engaged_session_fired', '1');
  }
}, 120000);

// Deep engagement: 5 minutes
setTimeout(() => {
  if (!sessionStorage.getItem('deep_engagement_fired')) {
    trackEvent('deep_engagement', {
      duration_seconds: 300,
      page: window.location.pathname
    });
    sessionStorage.setItem('deep_engagement_fired', '1');
  }
}, 300000);
```

### Pattern 5: Form events

```javascript
const form = document.getElementById('checkout-form');
const emailInput = form.querySelector('input[name="email"]');

// Form start (first interaction)
let formStarted = false;
form.addEventListener('focusin', () => {
  if (!formStarted) {
    formStarted = true;
    trackEvent('form_start', { form_id: 'checkout-form' });
  }
});

// Email captured (specifically)
emailInput.addEventListener('blur', () => {
  if (emailInput.value && emailInput.checkValidity()) {
    trackEvent('form_email_captured', { form_id: 'checkout-form' });
  }
});

// Form complete
form.addEventListener('submit', () => {
  trackEvent('form_complete', {
    form_id: 'checkout-form',
    value: 699000,
    currency: 'VND'
  });
});

// Form abandoned (page exit with form started but not completed)
window.addEventListener('beforeunload', () => {
  if (formStarted && !form.dataset.completed) {
    trackEvent('form_abandoned', { form_id: 'checkout-form' });
  }
});
```

### Pattern 6: Exit intent

```javascript
let exitFired = false;
document.addEventListener('mouseleave', (e) => {
  // Mouse leaves through top of viewport
  if (e.clientY <= 0 && !exitFired) {
    exitFired = true;
    trackEvent('exit_intent_shown', { page: window.location.pathname });
    // Show exit popup
    showExitPopup();
  }
});
```

### Pattern 7: Purchase confirmation (CRITICAL)

```javascript
// On thank-you page: /thank-you?tx=ABC123&amount=699000
window.addEventListener('load', () => {
  const params = new URLSearchParams(window.location.search);
  const txId = params.get('tx');
  const amount = parseInt(params.get('amount')) || 699000;
  const sessionFired = sessionStorage.getItem(`purchase_${txId}_fired`);

  if (txId && !sessionFired) {
    trackEvent('purchase', {
      transaction_id: txId,
      value: amount,
      currency: 'VND',
      items: [{
        item_id: 'aakp-001',
        item_name: 'AI Agent Kit Pro',
        price: amount,
        quantity: 1
      }]
    });

    // Mark fired (prevent duplicate on refresh)
    sessionStorage.setItem(`purchase_${txId}_fired`, '1');
  }
});
```

### Pattern 8: SPA (Single Page App) route change

```javascript
// For React/Vue/Vanilla SPAs
let lastPath = window.location.pathname;

function trackPageView() {
  const currentPath = window.location.pathname;
  if (currentPath !== lastPath) {
    lastPath = currentPath;
    trackEvent('page_view', { page_path: currentPath });
  }
}

// Hook into router (varies by framework)
window.addEventListener('popstate', trackPageView);

// For pushState
const originalPushState = history.pushState;
history.pushState = function(...args) {
  originalPushState.apply(this, args);
  setTimeout(trackPageView, 0);
};
```

## Reference Files

- `references/event-patterns-cookbook.md` — 30+ ready-to-copy patterns
- `references/intersection-observer-patterns.md` — Advanced scroll/visibility tracking
- `references/form-tracking-deep-dive.md` — Full form funnel implementation
- `references/spa-tracking-guide.md` — React/Vue/SPA tracking

## Best Practices

1. **Use shared `trackEvent()` function** — single source of truth, easier to update
2. **Wrap in try/catch** — never break page if tracking fails
3. **Throttle high-frequency events** — use sessionStorage or debounce
4. **Test in incognito** — your own visits skew analytics
5. **Use semantic naming** — `cta_buy_click` not `button1_click`
6. **Snake_case for GA4** — `view_item` not `viewItem` or `view-item`
7. **No PII in params** — use hashed user_id instead
8. **Currency = VND** for all commerce events
9. **Verify before deploy** — Pixel Helper / GA Debugger / Clarity Live

## Anti-patterns to AVOID

❌ Direct platform calls (fbq, gtag, ttq, clarity directly) — use trackEvent()
❌ Synchronous fetch in tracker — blocks page render
❌ Tracking on every mousemove / scroll pixel — performance disaster
❌ Inline tracking in HTML attributes — hard to maintain
❌ Event names with spaces or special chars — breaks GA4
❌ PII in event params — compliance violation
❌ Skip session-throttling — inflated event counts

## Output Format

When generating tracking code:

```markdown
## Tracking Implementation: [Event Name]

### File to edit
`[file path]`

### Where to insert
[Specific element or location in file]

### Code
```javascript
[Full tracking code with comments]
```

### Verification
1. Open [page] in incognito
2. Trigger [specific action]
3. Check:
   - GA4 Realtime: event appears with correct params?
   - Meta Pixel Helper: green with event name?
   - TikTok Pixel Helper: event captured?
   - Clarity Live: session active?

### Privacy review
- ✅ No PII in params
- ✅ Currency = VND
- ✅ Throttled per session
- ✅ Try/catch wrapped
```

## Integration Notes

- Inputs from: Tracking Agent (defines what to track)
- Outputs to: Deploy Agent (deploys HTML changes)
- Coordinates with: Ads Agent (uses these events for optimization)
- Verifies via: tracking-validation-checklist.md (in ads-integration skill)
