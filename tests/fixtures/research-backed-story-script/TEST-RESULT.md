# Integrated skill test report

- Date: 2026-12-05
- Skill: `research-backed-story-script`
- Fixture: `plants-breathe`
- Result: **PASS — 16/16 structural and workflow checks**

## What was exercised
1. Research: three institutional sources were retrieved and read; direct quotations, exceptions, source dates, and limitations were recorded.
2. Grounded evidence: four claims (C1–C4) were mapped to sources; exact supporting excerpts were recorded; CAM wording was qualified to avoid overgeneralization.
3. Story Script: a 60-second Persian explainer, story spine, beat timings, three hook variants, visual direction, and claim-linked shot list were produced.
4. Fact audit: every factual narration segment was checked against the dossier and received PASS.

## Automated checks performed
- Registry and manifest validity
- 60-second runtime sum
- Contiguous shot timing
- Unique shot IDs and required fields
- Supported shot scales
- On-screen text reading-speed and hold-time limits
- Three distinct hooks and text caps
- Moving first frame
- Turn position and matching turn shot
- Payoff after turn
- Claim IDs linked to source records
- Source presence for every claim
- Fact-check coverage for C1–C4
- Narration/shotlist timing alignment
- Transition reason rules

All 16 checks passed.

## Limitations
- These checks reproduce the relevant structural rules of the upstream shot-list linter; the upstream Python linter itself was not executed in this environment.
- The Grounded Citations `sources.py` CLI and its `verify --evidence` command were not executed. A manual source ledger and direct quotation checks were used instead.
- The composite skill was authored and tested as a workflow in this environment, but independent Agent Runtime invocation remains unverified.

## Scientific evidence used
- RHS: https://www.rhs.org.uk/advice/understanding-plants/how-plants-breathe
- University of Missouri Extension: https://extension.missouri.edu/publications/mg2
- University of Bern, Institute of Plant Sciences: https://www.ips.unibe.ch/research/cam/background/index_eng.html
