---
name: research-backed-story-script
description: Produce scientifically accurate FARACHI explainer scripts by chaining source-grounded research, evidence-backed citations, story-first scripting, and a final claim audit.
version: 1.0.0
user-invocable: true
---

# FARACHI Research-Backed Story Script

This is an orchestration skill that combines three existing workflows; it does not replace or rewrite their source skills.

## Upstream skills and responsibilities

1. **Research** — discover and evaluate evidence, read primary sources/full text where available, search for counterevidence and exceptions, distinguish observations from inference, and record uncertainty.
   Source: https://github.com/markusstrasser/skills/tree/main/research
2. **Grounded Citations** — maintain a source ledger, attach verbatim evidence to each important source, cite claims inline, and verify citation IDs/coverage.
   Source: https://github.com/NousResearch/hermes-agent/tree/main/skills/research/grounded-citations
3. **Story Script** — turn an approved evidence dossier into a story spine, beats, narration/script, three hooks, shot list, honesty pass, rubric review, and storyboard handoff.
   Source: https://github.com/ANVEAI/motion-pack/tree/main/skills/story-script

Read the upstream SKILL.md files and the relevant references before substantial use. Do not claim that a skill's executable scripts or Agent Runtime were run unless they actually were.

## Pipeline contract

### Stage A — Research brief
- Resolve the audience, learning objective, video format, duration, and central question.
- Convert the question into testable claims. Split compound claims.
- Choose quick, standard, deep, or adversarial depth according to scope.
- For each claim, identify what evidence would support it and what could disconfirm it.

### Stage B — Evidence research
- Search independent angles, not merely multiple phrasings of one query.
- Prefer primary sources: original research papers, official datasets, institutional publications, and first-party documentation.
- For scientific papers, verify title/DOI/PMID and inspect relevant full text. If only an abstract is available, state that limit.
- Check methods, population, sample size, comparison, endpoint, date, limitations, conflicts, replication, and whether the result supports the exact wording of the claim.
- Search for exceptions, null results, competing explanations, and credible counterevidence.
- Label each finding as one of: DIRECT EVIDENCE, INFERENCE, ESTIMATE, BACKGROUND, or UNRESOLVED.
- Do not turn absence of discovered counterevidence into proof that no counterevidence exists.

### Stage C — Evidence ledger
Create a claim-to-source table before writing:
- claim_id
- exact proposed claim
- evidence summary
- source title, author/institution, date, URL, source type
- exact supporting quotation or pinpoint location
- population/method/limitations where applicable
- confidence: high / moderate / low
- counterevidence or exception
- safe wording for narration
- prohibited overstatement

Every factual sentence intended for narration or on-screen text must map to one or more claim IDs. Numerical claims require a source and exact context. If evidence is insufficient, omit the claim or explicitly label it unresolved.

Use Grounded Citations' ledger workflow when its script/runtime is available. If it is unavailable, maintain an explicit source ledger in the research dossier and manually verify URLs and quotations against retrieved page text. Never pretend that the ledger CLI ran when it did not.

### Stage D — Story-first script
Only after the evidence dossier passes review:
- Write the logline, stake, turn, payoff, and sound-off sentence.
- Choose the explainer spine: viewer question → common/wrong model → corrected model → evidence → why it matters.
- Use one central idea and one conceptual turn. Avoid a list of disconnected facts.
- Build the beat sheet and scene-by-scene Persian narration.
- Attach claim IDs to narration lines and on-screen numerical/text claims.
- Produce three hook variants that alter only the opening 1–3 seconds.
- Keep source notes in production metadata; on-screen citations should be concise and readable.
- Use no invented statistics, quotations, study outcomes, experts, or consensus claims.

### Stage E — Claim audit and release gate
For every factual line in the script:
1. Can the exact claim be traced to evidence?
2. Does the source actually support this wording?
3. Is the source primary and current enough for this claim?
4. Are uncertainty, population, and exceptions preserved?
5. Does the narration accidentally convert correlation into causation, animal results into human results, or a mechanism into proven benefit?
6. Are all numbers sourced and correctly contextualized?

Reject or rewrite unsupported, overstated, or contradicted lines. Re-run the Story Script honesty pass and rubric. The script is not approved merely because its citations are syntactically valid.

## Required outputs

- `research-dossier.md`: question, search log, findings, counterevidence, limitations, confidence, claim-to-source ledger.
- `script.md`: story spine, beat sheet, Persian narration, scene descriptions, hooks, claim IDs, honesty and rubric review.
- `shotlist.json`: timed shot contract; every factual claim maps to a claim ID and source record.
- `fact-check.md`: line-by-line audit with PASS / REWRITE / REMOVE and reason.
- `sources.md`: human-readable source list with links and access dates.

## Hard rules

- Research precedes story writing; no citation laundering after the script is written.
- A citation is not proof by itself. Verify semantic support and source quality.
- Never hide a limitation because it weakens the hook.
- If a story beat requires an unsupported fact, change the beat, not the evidence.
- Keep the final script engaging without sacrificing scientific accuracy.
- This skill hands off to FARACHI Art Director and the minimalist-flat + line-art visual pipeline only after the fact-check gate passes.
