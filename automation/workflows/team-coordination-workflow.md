# Team Coordination Workflow — Multi-Department Orchestration

> Ops Lead drives operations excellence: handoffs, SLAs, OKR sync, documentation hygiene across teams.

## Workflow Sequence

```
[Cross-Team Initiative Triggered]
    ↓
1. Ops Lead: Map workflow + identify handoff points
    ↓
2. Ops Lead: Define SLAs per stage + assign owners
    ↓
3. Ops Lead: Activate tracking dashboard + alerting
    ↓
4. Ops Lead: Monitor SLA adherence daily, escalate breaches
    ↓
5. Ops Lead: Quarterly OKR sync — align departments on shared metrics
    ↓
6. Ops Lead: Documentation review — runbooks, playbooks, system maps
    ↓
[Operations Health Report → Leadership Weekly]
```

## Multi-Team Handoff Protocols

| Handoff | From → To | SLA | Artifact |
|---------|-----------|-----|----------|
| Lead qualification | Marketing → Sales | 2 business hours | Enriched lead record + scoring rationale |
| Closed Won handoff | Sales → CS | 5 business days | Success plan + contract summary |
| Bug escalation | Support → Eng | P1: 1h / P2: 4h / P3: 24h | Repro steps + impact assessment |
| Feature request | CS → Product | 5 business days | Customer count + revenue impact + use case |
| Incident postmortem | Eng → Stakeholders | 5 business days | RCA doc + action items |
| Onboarding milestone | CS → Account Mgmt | T+90 days | Health score + expansion signals |

### Handoff Quality Gates

```
Every handoff must include:
1. Owner identified (single name, not team)
2. Due date with timezone
3. Definition of done (checklist)
4. Context package (links, prior decisions)
5. Acknowledgment from receiver within SLA
    ↓
Ops Lead audits weekly: handoff completion rate, SLA adherence, rework rate
```

## SLA Tracking Cross-Departmental

| SLA Category | Target | Measurement | Alert Threshold |
|--------------|--------|-------------|-----------------|
| Lead response | <2h | Time from MQL to first contact | >2h |
| Support first response | <1h (P1), <4h (P2) | Ticket timestamp | Approaching breach (75%) |
| Bug fix turnaround | P1 <24h, P2 <5d | Eng JIRA stages | Aging tickets |
| Renewal preparation | T-90 days kickoff | CSM calendar | T-75 days no activity |
| Documentation freshness | <90 days since review | Confluence audit | >120 days stale |

## Quarterly OKR Sync

```
Week 1 of quarter: Department-level OKR drafting
Week 2: Cross-team dependency mapping (Ops Lead facilitates)
Week 3: Conflicts surfaced + resolution sessions
Week 4: Final OKRs published + tracking dashboard live
Mid-quarter: Ops Lead runs 30-min sync per team
End of quarter: Retrospective + scoring (0.0 - 1.0 scale)
    ↓
Pattern detection:
- Teams consistently scoring >0.9: stretch goals too low
- Teams scoring <0.4: scope creep or resource shortage
- Cross-team OKRs failing: handoff or alignment issue
```

## Documentation Maintenance

```
Ops Lead's Documentation Cadence
- Weekly: Triage new documentation requests
- Monthly: Audit 25% of runbook library for freshness
- Quarterly: Full system map review with engineering
- Annually: Process taxonomy + naming convention reset

Stale Doc Triggers
- Process change without doc update → flag PR
- Person leaves owning a runbook → reassignment within 7 days
- Tool deprecation → archive + redirect
- New hire feedback "couldn't find X" → priority gap fix
```

## Telegram Operations Snapshot

```
OPERATIONS HEALTH — [Date]

Handoff Performance (Last 7 Days)
- Marketing → Sales: 94% on-SLA (target 95%) ⚠️
- Sales → CS: 100% on-SLA ✅
- Support → Eng (P1): 88% on-SLA (target 95%) ⚠️

SLA Breaches This Week: 4
- 2x lead response (Friday backlog)
- 1x P1 bug missed by 2h
- 1x renewal kickoff delay

OKR Progress (Quarter Day 45/90)
- Company: 0.52 (on track)
- Sales: 0.61 | CS: 0.58 | Eng: 0.43 (lagging — review)

Documentation Health
- Runbooks stale >120 days: 8 (down from 12)
- New docs published this week: 5

Ops Lead's Top Action: Eng OKR review session Thursday
```

## Failure Handling

- SLA breach trend (3+ weeks) → root cause analysis with owning team
- OKR scoring stuck <0.3 mid-quarter → leadership escalation + scope reset
- Handoff rework rate >15% → redesign protocol + retraining
- Critical runbook missing → emergency draft within 48h

---

Operational excellence compounds: every clean handoff and current runbook saves the next quarter.
