# Event Patterns Cookbook — 30+ Ready-to-Copy

Copy/paste tracking patterns for common scenarios. All use shared `trackEvent()` function.

## Click Events (10 patterns)

### 1. Primary CTA click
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

### 2. Secondary CTA click
```javascript
document.querySelectorAll('.cta-secondary').forEach(btn => {
  btn.addEventListener('click', () => {
    trackEvent('cta_secondary_click', {
      cta_text: btn.textContent.trim(),
      location: btn.closest('section')?.id || 'unknown'
    });
  });
});
```

### 3. FAQ accordion open
```javascript
document.querySelectorAll('.faq-item summary').forEach(item => {
  item.addEventListener('click', () => {
    trackEvent('faq_open', {
      question_id: item.dataset.faqId,
      question_text: item.textContent.substring(0, 50)
    });
  });
});
```

### 4. Tab switch
```javascript
document.querySelectorAll('[data-tab]').forEach(tab => {
  tab.addEventListener('click', () => {
    trackEvent('tab_switch', {
      tab_name: tab.dataset.tab,
      section: tab.closest('[data-section]')?.dataset.section
    });
  });
});
```

### 5. Social share button
```javascript
document.querySelectorAll('.share-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    trackEvent('content_share', {
      platform: btn.dataset.platform,
      content_url: window.location.href
    });
  });
});
```

### 6. External link click
```javascript
document.querySelectorAll('a[href^="http"]:not([href*="' + window.location.hostname + '"])').forEach(link => {
  link.addEventListener('click', () => {
    trackEvent('outbound_link', {
      destination: link.href,
      anchor_text: link.textContent.substring(0, 50)
    });
  });
});
```

### 7. Phone/email click (mailto, tel)
```javascript
document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach(link => {
  link.addEventListener('click', () => {
    const type = link.href.startsWith('mailto:') ? 'email' : 'phone';
    trackEvent('contact_click', { contact_type: type });
  });
});
```

### 8. Download click
```javascript
document.querySelectorAll('a[download], a[href$=".pdf"], a[href$=".zip"]').forEach(link => {
  link.addEventListener('click', () => {
    trackEvent('file_download', {
      file_name: link.download || link.href.split('/').pop(),
      file_type: link.href.split('.').pop()
    });
  });
});
```

### 9. Pricing tier click
```javascript
document.querySelectorAll('[data-pricing-tier]').forEach(tier => {
  tier.addEventListener('click', () => {
    trackEvent('pricing_tier_select', {
      tier_name: tier.dataset.pricingTier,
      tier_price: parseInt(tier.dataset.price),
      currency: 'VND'
    });
  });
});
```

### 10. Image gallery navigation
```javascript
document.querySelectorAll('.gallery-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    trackEvent('gallery_navigate', {
      image_id: thumb.dataset.imageId,
      position: parseInt(thumb.dataset.position)
    });
  });
});
```

---

## Scroll Events (5 patterns)

### 11. Scroll depth milestones (25/50/75/90%)
```javascript
const milestones = [25, 50, 75, 90];
const fired = new Set();

window.addEventListener('scroll', () => {
  const scrollPercent = Math.round(
    (window.scrollY + window.innerHeight) / document.body.offsetHeight * 100
  );

  milestones.forEach(m => {
    if (scrollPercent >= m && !fired.has(m)) {
      trackEvent('scroll_depth', { depth: m });
      fired.add(m);
    }
  });
}, { passive: true });
```

### 12. Section in view (Intersection Observer)
```javascript
const sections = document.querySelectorAll('[data-section-track]');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const sectionKey = `viewed_${entry.target.dataset.sectionTrack}`;
      if (!sessionStorage.getItem(sectionKey)) {
        trackEvent('section_viewed', {
          section_id: entry.target.dataset.sectionTrack,
          section_name: entry.target.dataset.sectionName
        });
        sessionStorage.setItem(sectionKey, '1');
      }
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => obs.observe(s));
```

### 13. Pricing section reached
```javascript
const pricingEl = document.querySelector('#pricing');
if (pricingEl) {
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !sessionStorage.getItem('pricing_viewed')) {
      trackEvent('pricing_section_viewed', {
        page: window.location.pathname
      });
      sessionStorage.setItem('pricing_viewed', '1');
      obs.disconnect();
    }
  }, { threshold: 0.3 });
  obs.observe(pricingEl);
}
```

### 14. Reading progress (for articles/blog)
```javascript
const article = document.querySelector('article');
if (article) {
  const checkpoints = [25, 50, 75, 100];
  const fired = new Set();

  window.addEventListener('scroll', () => {
    const articleRect = article.getBoundingClientRect();
    const articleHeight = article.offsetHeight;
    const scrolled = window.scrollY + window.innerHeight - articleRect.top - articleRect.top;
    const percent = Math.min(100, Math.round((scrolled / articleHeight) * 100));

    checkpoints.forEach(c => {
      if (percent >= c && !fired.has(c)) {
        trackEvent('article_read_progress', { progress: c });
        fired.add(c);
      }
    });
  }, { passive: true });
}
```

### 15. Lazy load triggered (image visible)
```javascript
document.querySelectorAll('img[data-track-view]').forEach(img => {
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      trackEvent('image_viewed', {
        image_alt: img.alt,
        image_src: img.dataset.src || img.src
      });
      obs.disconnect();
    }
  });
  obs.observe(img);
});
```

---

## Time-Based Events (5 patterns)

### 16. Engaged session (2 min)
```javascript
setTimeout(() => {
  if (!sessionStorage.getItem('engaged_session_fired')) {
    trackEvent('engaged_session', {
      duration_seconds: 120,
      page: window.location.pathname
    });
    sessionStorage.setItem('engaged_session_fired', '1');
  }
}, 120000);
```

### 17. Deep engagement (5 min)
```javascript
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

### 18. Quick bounce detection (left within 10s)
```javascript
let bounceTimer = setTimeout(() => {
  // After 10s, no longer a bounce
  bounceTimer = null;
}, 10000);

window.addEventListener('beforeunload', () => {
  if (bounceTimer) {
    trackEvent('quick_bounce', {
      page: window.location.pathname,
      time_on_page_ms: performance.now()
    });
  }
});
```

### 19. Page load performance
```javascript
window.addEventListener('load', () => {
  setTimeout(() => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

    if (pageLoadTime > 0) {
      trackEvent('page_load_performance', {
        load_time_ms: pageLoadTime,
        slow: pageLoadTime > 3000  // > 3s is slow
      });
    }
  }, 0);
});
```

### 20. Tab idle detection
```javascript
let idleTimer;
let isIdle = false;

function resetIdle() {
  if (isIdle) {
    isIdle = false;
  }
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    isIdle = true;
    trackEvent('user_idle', { idle_duration_seconds: 60 });
  }, 60000);
}

['mousemove', 'keydown', 'click', 'scroll'].forEach(evt =>
  document.addEventListener(evt, resetIdle, { passive: true })
);
resetIdle();
```

---

## Form Events (5 patterns)

### 21. Form start (first field focus)
```javascript
const form = document.querySelector('form');
let formStarted = false;

form.addEventListener('focusin', () => {
  if (!formStarted) {
    formStarted = true;
    trackEvent('form_start', {
      form_id: form.id || 'unnamed',
      form_action: form.action
    });
  }
});
```

### 22. Field-level completion
```javascript
form.querySelectorAll('input, textarea, select').forEach(field => {
  field.addEventListener('blur', () => {
    if (field.value && field.checkValidity()) {
      trackEvent('form_field_complete', {
        field_name: field.name,
        field_type: field.type || field.tagName.toLowerCase()
      });
    }
  });
});
```

### 23. Email captured (specifically)
```javascript
const emailField = form.querySelector('input[type="email"]');
if (emailField) {
  emailField.addEventListener('blur', () => {
    if (emailField.value && emailField.checkValidity()) {
      trackEvent('form_email_captured', {
        form_id: form.id || 'unnamed'
      });
    }
  });
}
```

### 24. Form abandoned (left without submit)
```javascript
window.addEventListener('beforeunload', () => {
  if (formStarted && !form.dataset.completed) {
    const filled = Array.from(form.querySelectorAll('input, textarea'))
      .filter(f => f.value).length;
    const total = form.querySelectorAll('input, textarea').length;

    trackEvent('form_abandoned', {
      form_id: form.id || 'unnamed',
      fields_filled: filled,
      fields_total: total,
      completion_percent: Math.round((filled / total) * 100)
    });
  }
});
```

### 25. Form complete (submit)
```javascript
form.addEventListener('submit', () => {
  form.dataset.completed = '1';
  trackEvent('form_complete', {
    form_id: form.id || 'unnamed',
    value: 699000,
    currency: 'VND'
  });
});
```

---

## Conversion Events (5 patterns)

### 26. View Item (sales page load)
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

### 27. Add to Cart (with bump)
```javascript
document.querySelectorAll('.bump-checkbox').forEach(bump => {
  bump.addEventListener('change', () => {
    if (bump.checked) {
      trackEvent('add_to_cart', {
        item_id: bump.dataset.bumpId,
        item_name: bump.dataset.bumpName,
        value: parseInt(bump.dataset.bumpPrice),
        currency: 'VND'
      });
    }
  });
});
```

### 28. Begin Checkout
```javascript
document.getElementById('buy-now').addEventListener('click', () => {
  const selectedBumps = Array.from(document.querySelectorAll('.bump-checkbox:checked'));
  const totalValue = 699000 + selectedBumps.reduce((sum, b) =>
    sum + parseInt(b.dataset.bumpPrice), 0
  );

  trackEvent('begin_checkout', {
    items: [
      { item_id: 'aakp-001', price: 699000, quantity: 1 },
      ...selectedBumps.map(b => ({
        item_id: b.dataset.bumpId,
        price: parseInt(b.dataset.bumpPrice),
        quantity: 1
      }))
    ],
    value: totalValue,
    currency: 'VND'
  });
});
```

### 29. Add Payment Info (QR shown)
```javascript
// When VietQR code is displayed
const qrEl = document.querySelector('#payment-qr');
if (qrEl) {
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !sessionStorage.getItem('payment_info_fired')) {
      trackEvent('add_payment_info', {
        payment_type: 'VietQR',
        value: parseInt(qrEl.dataset.amount),
        currency: 'VND'
      });
      sessionStorage.setItem('payment_info_fired', '1');
      obs.disconnect();
    }
  });
  obs.observe(qrEl);
}
```

### 30. Purchase (thank-you page — CRITICAL)
```javascript
window.addEventListener('load', () => {
  const params = new URLSearchParams(window.location.search);
  const txId = params.get('tx');
  const amount = parseInt(params.get('amount')) || 699000;
  const sessionKey = `purchase_${txId}_fired`;

  if (txId && !sessionStorage.getItem(sessionKey)) {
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
    sessionStorage.setItem(sessionKey, '1');
  }
});
```

---

## Special Patterns (5)

### 31. Exit intent
```javascript
let exitFired = false;
document.addEventListener('mouseleave', (e) => {
  if (e.clientY <= 0 && !exitFired) {
    exitFired = true;
    trackEvent('exit_intent_shown', {
      page: window.location.pathname,
      time_on_page_ms: performance.now()
    });
    // Show your exit popup
  }
});
```

### 32. Copy text detection (high-intent)
```javascript
document.addEventListener('copy', () => {
  const selection = window.getSelection().toString();
  if (selection.length > 10) {
    trackEvent('text_copied', {
      length: selection.length,
      page: window.location.pathname
    });
  }
});
```

### 33. Video play (HTML5 video)
```javascript
document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => {
    trackEvent('video_play', {
      video_id: video.id || video.src,
      video_duration: video.duration
    });
  });

  // Watch milestones
  const milestones = [25, 50, 75, 100];
  const fired = new Set();
  video.addEventListener('timeupdate', () => {
    const percent = Math.round((video.currentTime / video.duration) * 100);
    milestones.forEach(m => {
      if (percent >= m && !fired.has(m)) {
        trackEvent(`video_${m}_percent`, { video_id: video.id });
        fired.add(m);
      }
    });
  });
});
```

### 34. Search action
```javascript
const searchForm = document.querySelector('form[role="search"]');
if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    const query = searchForm.querySelector('input').value;
    trackEvent('site_search', {
      search_term: query.substring(0, 100)
    });
  });
}
```

### 35. SPA route change
```javascript
let lastPath = window.location.pathname;

function trackPageView() {
  if (window.location.pathname !== lastPath) {
    lastPath = window.location.pathname;
    trackEvent('page_view', {
      page_path: lastPath,
      page_title: document.title
    });
  }
}

window.addEventListener('popstate', trackPageView);
const origPush = history.pushState;
history.pushState = function(...args) {
  origPush.apply(this, args);
  setTimeout(trackPageView, 0);
};
```

---

## Implementation Tips

1. **Always wrap in try/catch** — tracking errors shouldn't break page
2. **Use sessionStorage gates** — prevent duplicate firing
3. **Test in incognito** — your own visits skew data
4. **Verify with helpers** — Pixel Helper, GA Debugger, Clarity Live
5. **One pattern per use case** — don't over-engineer
6. **Document custom events** — keep canonical catalog updated
