# Plan: <issue key> <title>

**Goal:** <one sentence: the outcome, not the implementation>
**Mode:** Standard | Orchestrated · **Playbook:** <name>
**Branch:** <work branch> from `origin/<integration branch>`

## Problem
<what is wrong or missing, and why it matters now>

## Scope
<in: what this change does> · <out: what it explicitly leaves alone>

## Context
<what exists today and where (paths); similar code to reuse; constraints from docs/ADRs>

## Approach
<the chosen design, starting from the data shape; one rejected alternative and why, only if a reviewer would ask>

## Affected
<modules and files; contracts, schemas or public interfaces touched (each is a plan gate trigger)>

## Acceptance criteria
<numbered, each observable and testable; each becomes a red test or a named check>
1.
2.

## Test strategy
<per criterion: layer, test location and scenarios (happy path, failure, edge cases); TDD exemptions with reason>

## Risks
<security, performance, compatibility, migration; what would make this plan wrong>

## Rollout and observability
<only when risky: feature flag or kill switch defaulting off, rollback path, the events or metrics that show it works; i18n, privacy (LGPD) and data requirements when they apply; none → write "none">

## Tasks
<Standard: one line. Orchestrated: one row per task>

| ID | Task | Owns (files) | Depends on |
|---|---|---|---|

## Open questions
<only those that change the solution; none → write "none">
