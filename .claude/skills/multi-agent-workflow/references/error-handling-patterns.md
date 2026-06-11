# Error Handling Patterns — Workflow Failures + Recovery

How to handle failures gracefully without losing progress.

## Failure Categories

### Category 1: Agent Internal Failure
**Symptom**: Agent throws exception, can't complete task
**Examples**:
- API timeout
- Invalid input
- Missing prerequisite

### Category 2: User Input Issue
**Symptom**: Agent waiting for user response, user goes away
**Examples**:
- Approval request not answered
- Required info not provided
- User changes mind mid-workflow

### Category 3: External System Failure
**Symptom**: Dependent service down
**Examples**:
- Vercel deploy fails
- SePay webhook unreachable
- FB API rate limited

### Category 4: Logic Error
**Symptom**: Agent finishes but output is wrong
**Examples**:
- Wrong calculations
- Missing data in output
- Hallucinated information

## Universal Error Handling Pattern

```python
def execute_workflow(workflow):
    completed_steps = []
    failed_step = None

    try:
        for step in workflow.steps:
            try:
                result = run_step(step, context=current_context)
                update_context(result)
                completed_steps.append(step)

            except RetriableError as e:
                # Retry once
                logger.warn(f"Step {step.id} failed: {e}, retrying...")
                result = run_step(step, context=current_context)
                update_context(result)
                completed_steps.append(step)

            except CriticalError as e:
                # Stop workflow, preserve progress
                failed_step = step
                raise WorkflowHaltError(step, e, completed_steps)

    except WorkflowHaltError as e:
        # Generate recovery report
        return generate_recovery_report(e, completed_steps)
```

## Pattern 1: Retry With Backoff

For transient errors (API timeouts, rate limits):

```python
def execute_with_retry(action, max_retries=3, backoff_sec=[5, 15, 60]):
    for attempt in range(max_retries):
        try:
            return action()
        except TransientError as e:
            if attempt < max_retries - 1:
                wait = backoff_sec[attempt]
                logger.info(f"Retry {attempt+1}/{max_retries} in {wait}s")
                time.sleep(wait)
            else:
                raise PermanentError(f"Max retries exceeded: {e}")
```

**Use for**: API calls, network operations, rate-limited endpoints.

## Pattern 2: Checkpoint + Resume

Save progress so workflow can resume from failure point:

```python
def execute_workflow_with_checkpoints(workflow):
    state_file = f"plans/state/{workflow.id}.json"

    # Load previous state if exists
    if os.path.exists(state_file):
        state = json.load(open(state_file))
        last_completed = state['last_completed_step']
        logger.info(f"Resuming from step {last_completed + 1}")
    else:
        state = {'last_completed_step': -1, 'context': {}}

    for i, step in enumerate(workflow.steps):
        if i <= state['last_completed_step']:
            continue  # Skip completed

        try:
            result = run_step(step, state['context'])
            state['context'] = update_context(state['context'], result)
            state['last_completed_step'] = i

            # Save checkpoint
            with open(state_file, 'w') as f:
                json.dump(state, f)

        except Exception as e:
            # Save state before raising
            with open(state_file, 'w') as f:
                json.dump(state, f)
            raise
```

**Use for**: Long workflows (>5 steps), expensive operations.

## Pattern 3: Graceful Degradation

If one agent fails, continue with reduced functionality:

```python
def run_daily_report():
    sources_data = {}

    # Try each source, continue if fails
    try:
        sources_data['ga4'] = pull_ga4()
    except Exception as e:
        logger.warn(f"GA4 failed: {e}")
        sources_data['ga4'] = None

    try:
        sources_data['clarity'] = pull_clarity()
    except Exception as e:
        logger.warn(f"Clarity failed: {e}")
        sources_data['clarity'] = None

    try:
        sources_data['fb_ads'] = pull_fb_ads()
    except Exception as e:
        sources_data['fb_ads'] = None

    # Generate report with available data
    report = generate_report(sources_data)

    # Note missing sources in report
    if any(v is None for v in sources_data.values()):
        report.add_warning("Partial data — some sources unavailable")

    return report
```

**Use for**: Reports, dashboards where partial data > no data.

## Pattern 4: Rollback on Critical Failure

If workflow modifies production state:

```python
def execute_with_rollback(workflow):
    rollback_actions = []

    try:
        for step in workflow.steps:
            # Capture state before action
            state_before = capture_state(step)

            # Execute
            result = run_step(step)

            # Register rollback action
            rollback_actions.append(
                lambda: restore_state(step, state_before)
            )

    except CriticalError as e:
        logger.error(f"Critical failure: {e}, rolling back...")

        # Reverse order rollback
        for rollback in reversed(rollback_actions):
            try:
                rollback()
            except Exception as rb_err:
                logger.error(f"Rollback failed: {rb_err}")
                # Continue rolling back others

        raise
```

**Use for**: Ad campaign changes, deploys, payment changes.

## Pattern 5: User Approval Re-engagement

When user doesn't respond to approval request:

```python
def request_approval(action, timeout_minutes=30):
    notify_user(f"Approval needed: {action.summary}")

    response = wait_for_response(timeout_seconds=timeout_minutes * 60)

    if response is None:
        # Timeout — send reminder
        notify_user("⚠️ Awaiting your approval. Reply 'yes' to proceed.")
        response = wait_for_response(timeout_seconds=timeout_minutes * 60)

        if response is None:
            # Second timeout — abort
            log_abort(action, reason="No user response after 2 reminders")
            notify_user("Aborted. Run command again when ready.")
            return None

    return response
```

**Use for**: High-stakes decisions, user authorization gates.

## Common Failure Recovery Procedures

### Failure: "FB API rate limited"
```python
try:
    response = call_fb_api(endpoint)
except RateLimitError as e:
    wait_time = e.retry_after_seconds
    logger.info(f"Rate limited. Waiting {wait_time}s")
    time.sleep(wait_time)
    return call_fb_api(endpoint)  # Retry
```

### Failure: "Vercel deploy failed"
```python
try:
    deploy_result = vercel_deploy()
except VercelError as e:
    # Check if specific error
    if e.code == 'BUILD_FAILED':
        return run_diagnostic_then_alert(e)
    elif e.code == 'AUTH_FAILED':
        return refresh_token_and_retry()
    else:
        return alert_user_for_manual_intervention(e)
```

### Failure: "Agent A output incomplete"
```python
def validate_agent_output(agent, output, required_fields):
    missing = [f for f in required_fields if f not in output]

    if missing:
        # Try re-running with explicit ask
        logger.warn(f"Agent {agent} missing: {missing}")
        return run_agent(agent, f"Re-run focusing on: {missing}")

    return output
```

### Failure: "Tracking event won't fire after deploy"
```python
def verify_tracking_post_deploy(events):
    failed_events = []

    for event in events:
        result = test_event_fires(event)
        if not result.success:
            failed_events.append(event)

    if failed_events:
        # Specific diagnostic
        for event in failed_events:
            diagnose_tracking_event(event)
            # Likely causes: pixel removed, script syntax error, etc.
```

## Error Communication to User

When error occurs, message user clearly:

```markdown
## ⚠️ Workflow Issue

**What happened**: [Specific failure]
**Where**: Step [X] of [workflow name]
**Why**: [Root cause if known]

### What's done (preserved)
- ✅ [Completed step 1]
- ✅ [Completed step 2]

### What's blocked
- ⚠️ [Failed step] — [why]
- ⏸️ [Subsequent steps] — waiting

### Recovery options
1. **Auto-retry**: Em try again ([action])
2. **Skip + continue**: Move past, complete later
3. **Manual intervention**: [Specific user action needed]
4. **Abort workflow**: Stop, undo if possible

Anh chọn option mấy?
```

## Anti-Patterns to AVOID

### ❌ Silent failure
```python
# BAD
try:
    do_thing()
except:
    pass  # Hide error

# GOOD
try:
    do_thing()
except Exception as e:
    logger.error(f"Failed: {e}")
    notify_user(e)
    raise
```

### ❌ Cascade failure
```python
# BAD: All agents fail because one failed
for agent in agents:
    agent.run()  # If one fails, exception propagates, others don't run

# GOOD: Continue with others
for agent in agents:
    try:
        agent.run()
    except Exception as e:
        logger.warn(f"{agent} failed, continuing: {e}")
```

### ❌ Losing context on failure
```python
# BAD: Context lost when error thrown
def workflow():
    context = build_context()  # 30 min work
    do_risky_thing()  # Throws here, context lost
    use_context()  # Never reached

# GOOD: Persist context
def workflow():
    context = build_context()
    save_context(context)  # Persist BEFORE risky action
    try:
        do_risky_thing()
    except Exception as e:
        # Context is saved, can resume later
        raise
```

### ❌ Vague error messages
```python
# BAD: "Something went wrong"
# GOOD: "Vercel deploy failed: build error in sales.html line 234, missing closing tag"
```

## Recovery Runbook Template

For each common failure, document:

```markdown
# Failure: [Name]

## Symptoms
- [Observable signal]
- [Another signal]

## Likely causes (ordered by probability)
1. [Most likely] — [verify by ...]
2. [Second] — [verify by ...]

## Recovery steps
1. [Step 1: assess scope]
2. [Step 2: try [recovery action]]
3. [Step 3: verify recovery]

## Prevention
- [How to prevent in future]
- [Monitoring/alert to add]

## Example occurrence
- Date: YYYY-MM-DD
- Resolution: [What worked]
```

Save to `plans/runbooks/`.

## Monitoring Errors

Track error frequency by:
- Agent
- Failure category
- Resolution time

If specific failure recurs > 3x:
1. Update runbook
2. Add preventive check
3. Consider architectural change

## Continuous Improvement

After each error:
1. **Immediate fix**: Resolve current
2. **Root cause analysis**: Why happened
3. **Process improvement**: How to prevent
4. **Update runbook**: Capture learning
5. **Share knowledge**: Notify team

This compounds over time. After 6 months, most common errors have automated recovery.
