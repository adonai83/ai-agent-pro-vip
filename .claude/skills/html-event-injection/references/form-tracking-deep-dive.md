# Form Tracking Deep Dive

Complete form funnel tracking — every micro-conversion from field focus to submission.

## Why Track Form Granularly

Most sites track only "form submit". This misses 80% of insight:
- Where do users abandon? (which field)
- How long do they spend per field?
- Which fields cause friction?
- Mobile vs desktop completion?
- A/B test field order/labels?

Granular tracking = optimize form to maximum conversion.

## Form Tracking Hierarchy

```
1. Form impression (form visible on page)
   ↓
2. Form view (form scrolled into viewport)
   ↓
3. Form start (first field focused)
   ↓
4. Field-level events (focus, change, complete, error)
   ↓
5. Field abandonment (left without completing)
   ↓
6. Form submit attempt (button clicked)
   ↓
7. Form validation pass/fail
   ↓
8. Form complete (server confirmed)
   ↓
9. Conversion event
```

Each step = potential drop-off point.

## Full Implementation Pattern

```javascript
class FormTracker {
  constructor(formEl) {
    this.form = formEl;
    this.formId = formEl.id || formEl.action || 'unnamed';
    this.startTime = null;
    this.fieldTimings = {};
    this.fieldsCompleted = new Set();
    this.fieldsAttempted = new Set();
    this.fieldErrors = {};
    this.formStarted = false;
    this.formCompleted = false;

    this.init();
  }

  init() {
    this.trackImpression();
    this.attachFieldListeners();
    this.attachFormListeners();
    this.trackAbandonment();
  }

  // === IMPRESSION + VIEW ===

  trackImpression() {
    // Form visible in DOM
    trackEvent('form_impression', {
      form_id: this.formId
    });

    // View when scrolled to
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.viewed) {
        this.viewed = true;
        trackEvent('form_view', {
          form_id: this.formId
        });
        obs.disconnect();
      }
    }, { threshold: 0.5 });

    obs.observe(this.form);
  }

  // === FIELD-LEVEL EVENTS ===

  attachFieldListeners() {
    const fields = this.form.querySelectorAll('input, textarea, select');

    fields.forEach(field => {
      // Skip non-data fields
      if (field.type === 'submit' || field.type === 'button') return;

      // FOCUS (entered field)
      field.addEventListener('focus', () => {
        this.handleFieldFocus(field);
      });

      // INPUT (typing)
      field.addEventListener('input', () => {
        this.handleFieldInput(field);
      });

      // BLUR (left field)
      field.addEventListener('blur', () => {
        this.handleFieldBlur(field);
      });

      // CHANGE (final value)
      field.addEventListener('change', () => {
        this.handleFieldChange(field);
      });

      // INVALID (validation failed)
      field.addEventListener('invalid', () => {
        this.handleFieldInvalid(field);
      });
    });
  }

  handleFieldFocus(field) {
    const fieldName = field.name || field.id;

    // Start form tracking on first focus
    if (!this.formStarted) {
      this.formStarted = true;
      this.startTime = performance.now();
      trackEvent('form_start', {
        form_id: this.formId,
        first_field: fieldName
      });
    }

    // Track field attempt
    if (!this.fieldsAttempted.has(fieldName)) {
      this.fieldsAttempted.add(fieldName);
      this.fieldTimings[fieldName] = { start: performance.now() };
    }
  }

  handleFieldInput(field) {
    // Throttle to avoid spam
    clearTimeout(this.inputThrottle);
    this.inputThrottle = setTimeout(() => {
      // Not fired as event — used to track engagement
    }, 1000);
  }

  handleFieldBlur(field) {
    const fieldName = field.name || field.id;
    const value = field.value;
    const isValid = field.checkValidity();

    // Calculate time spent
    const timing = this.fieldTimings[fieldName];
    const timeSpent = timing ? performance.now() - timing.start : 0;

    if (value && isValid) {
      // Field completed successfully
      this.fieldsCompleted.add(fieldName);
      timing.completed = performance.now();

      trackEvent('form_field_complete', {
        form_id: this.formId,
        field_name: fieldName,
        field_type: field.type,
        time_spent_ms: Math.round(timeSpent)
      });

      // Special tracking for email field
      if (field.type === 'email') {
        trackEvent('form_email_captured', {
          form_id: this.formId
        });
      }
    } else if (value && !isValid) {
      // Field has value but invalid
      trackEvent('form_field_error', {
        form_id: this.formId,
        field_name: fieldName,
        error_type: field.validationMessage
      });
    }
    // (Empty field on blur — could mean skipped, don't fire event)
  }

  handleFieldChange(field) {
    // For dropdowns and checkboxes
    if (field.type === 'select-one' || field.type === 'checkbox' || field.type === 'radio') {
      trackEvent('form_field_change', {
        form_id: this.formId,
        field_name: field.name || field.id,
        field_type: field.type,
        value: field.value
      });
    }
  }

  handleFieldInvalid(field) {
    const fieldName = field.name || field.id;
    this.fieldErrors[fieldName] = (this.fieldErrors[fieldName] || 0) + 1;

    trackEvent('form_field_invalid', {
      form_id: this.formId,
      field_name: fieldName,
      error_count: this.fieldErrors[fieldName],
      validation_message: field.validationMessage
    });
  }

  // === FORM SUBMIT ===

  attachFormListeners() {
    this.form.addEventListener('submit', (e) => {
      this.handleSubmit(e);
    });
  }

  handleSubmit(e) {
    const totalTime = this.startTime ? performance.now() - this.startTime : 0;

    // Track submit attempt
    trackEvent('form_submit_attempt', {
      form_id: this.formId,
      total_time_ms: Math.round(totalTime),
      fields_completed: this.fieldsCompleted.size,
      fields_attempted: this.fieldsAttempted.size,
      validation_errors: Object.keys(this.fieldErrors).length
    });

    // Check validity
    if (!this.form.checkValidity()) {
      e.preventDefault();
      trackEvent('form_submit_failed', {
        form_id: this.formId,
        reason: 'validation'
      });
      return;
    }

    // Form is valid, will submit
    this.formCompleted = true;
    this.form.dataset.completed = '1';

    trackEvent('form_complete', {
      form_id: this.formId,
      total_time_ms: Math.round(totalTime),
      fields_completed: this.fieldsCompleted.size
    });
  }

  // === ABANDONMENT ===

  trackAbandonment() {
    window.addEventListener('beforeunload', () => {
      if (this.formStarted && !this.formCompleted) {
        const totalTime = this.startTime ? performance.now() - this.startTime : 0;
        const totalFields = this.form.querySelectorAll('input, textarea, select').length;
        const completionPercent = totalFields > 0
          ? Math.round((this.fieldsCompleted.size / totalFields) * 100)
          : 0;

        trackEvent('form_abandoned', {
          form_id: this.formId,
          time_spent_ms: Math.round(totalTime),
          fields_completed: this.fieldsCompleted.size,
          fields_total: totalFields,
          completion_percent: completionPercent,
          last_field_attempted: Array.from(this.fieldsAttempted).pop(),
          errors_encountered: Object.keys(this.fieldErrors).length
        });
      }
    });
  }
}

// Initialize on all forms
document.querySelectorAll('form').forEach(form => {
  new FormTracker(form);
});
```

## Lightweight Pattern (if class above too much)

```javascript
// Quick form tracking — single form
const form = document.getElementById('checkout-form');

let formStarted = false;
let startTime = null;
const fieldsCompleted = new Set();
const fieldTimings = {};

// FORM START
form.addEventListener('focusin', () => {
  if (!formStarted) {
    formStarted = true;
    startTime = performance.now();
    trackEvent('form_start', { form_id: 'checkout' });
  }
}, { once: true });

// FIELD COMPLETE
form.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('focus', () => {
    fieldTimings[field.name] = performance.now();
  });

  field.addEventListener('blur', () => {
    if (field.value && field.checkValidity()) {
      const timeSpent = performance.now() - (fieldTimings[field.name] || 0);

      fieldsCompleted.add(field.name);
      trackEvent('form_field_complete', {
        form_id: 'checkout',
        field_name: field.name,
        time_spent_ms: Math.round(timeSpent)
      });
    }
  });
});

// FORM COMPLETE
form.addEventListener('submit', () => {
  form.dataset.completed = '1';
  trackEvent('form_complete', {
    form_id: 'checkout',
    total_time_ms: Math.round(performance.now() - startTime),
    fields_completed: fieldsCompleted.size
  });
});

// FORM ABANDONED
window.addEventListener('beforeunload', () => {
  if (formStarted && !form.dataset.completed) {
    const totalFields = form.querySelectorAll('input, textarea').length;
    trackEvent('form_abandoned', {
      form_id: 'checkout',
      completion_percent: Math.round((fieldsCompleted.size / totalFields) * 100)
    });
  }
});
```

## Multi-Step Form Tracking

For wizard-style forms:

```javascript
const steps = document.querySelectorAll('.form-step');
let currentStep = 0;

function trackStepView(stepIndex) {
  trackEvent('form_step_view', {
    form_id: 'multi-step',
    step_index: stepIndex,
    step_name: steps[stepIndex].dataset.stepName,
    total_steps: steps.length
  });
}

function trackStepComplete(stepIndex) {
  trackEvent('form_step_complete', {
    form_id: 'multi-step',
    step_index: stepIndex,
    step_name: steps[stepIndex].dataset.stepName,
    completion_percent: Math.round(((stepIndex + 1) / steps.length) * 100)
  });
}

// On next button click
document.querySelectorAll('.next-button').forEach(btn => {
  btn.addEventListener('click', () => {
    trackStepComplete(currentStep);
    currentStep++;
    if (currentStep < steps.length) {
      trackStepView(currentStep);
    }
  });
});

// Initial view
trackStepView(0);
```

## Analysis Recipes

### Recipe 1: Find friction fields (high abandon)

Query GA4:
```
Event: form_abandoned
Group by: last_field_attempted
Sort by: count desc
```

Top fields = causing abandonment → simplify or remove.

### Recipe 2: Average time per field

Query GA4:
```
Event: form_field_complete
Group by: field_name
Average: time_spent_ms
```

Fields taking > 10s = too complex.

### Recipe 3: Error rate per field

Query GA4:
```
Event: form_field_invalid
Group by: field_name
Count: errors per session
```

High error rate = unclear instructions or validation too strict.

### Recipe 4: Completion funnel

```
form_view: 100%
form_start: 60% (40% see but don't engage)
form_field_complete (email): 40% (33% drop)
form_field_complete (last field): 25%
form_complete: 22%
```

### Recipe 5: Mobile vs Desktop comparison

Same metrics, filtered by device. Mobile completion typically 30-50% lower — identify why.

## Common Form Pitfalls

❌ Tracking only submit (lose 80% of insight)
❌ Tracking PII in event params (compliance violation)
❌ Same event name per field (can't differentiate)
❌ Not throttling typing events (massive event count)
❌ Forgetting validation tracking (huge friction point)
❌ Not handling SPA forms (route changes break listeners)

## Form Optimization Loop

```
1. Track granular form events (this guide)
   ↓
2. Analyze drop-off per field
   ↓
3. Hypothesize friction cause
   ↓
4. A/B test fix (remove field, add help text, reorder, etc.)
   ↓
5. Measure improvement
   ↓
6. Repeat
```

Typical optimization: 30-50% completion rate improvement over 3-6 months.
