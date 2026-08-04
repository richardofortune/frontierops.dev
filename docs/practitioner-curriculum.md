# FrontierOps Practitioner Curriculum

A hands-on program for learning to deliver what the site promises: taking one
high-consequence human-AI **handoff** from undesigned to reliable. Work through it
once, end to end, against the sample workflow before you run it on a paying
client.

**The core idea:** every FrontierOps service is the same skill at a different
depth — *hardening one handoff*. A handoff is any point where AI output starts
influencing a real action. You harden the one handoff whose failure would
actually cost the business — the critical handoff — not the whole system.

**How to use this doc**
- Each module has: the skill, the exercise, the artifact you produce, and a
  self-check rubric with pass/fail *tells*.
- Do the modules in order against **one** workflow of your own (or the sample).
- Part B is a fully worked reference — support triage, end to end. Try each
  module yourself first, then compare to Part B. The gap is your lesson.

**Definition of done for the whole curriculum:** you can walk into an
unfamiliar domain, find the critical handoff in one conversation, and hand back a handoff
design an engineer could build from — without understanding the domain as
deeply as the client does.

---

## Part A — The modules (work these against your own workflow)

Pick a workflow you can actually observe (yours, a friend's job, a client's).
Keep the *same* workflow for every module so the artifacts compose into one
blueprint.

### Module 0 — See the handoff

**Skill:** distinguish a real, high-consequence handoff from AI that is merely
"in use."

**Exercise:** trace one unit of work (one ticket / doc / transaction) and narrate
it aloud: "model receives X → returns Y → *this person* sees it → and because of
Y they *do Z*." The handoff is the arrow between Y and Z.

**Produce:** one sentence — "The critical handoff is: `<role>` doing `<action>` based on
`<AI output>`, and if it's wrong and uncaught, `<consequence>`."

**Rubric**
- ✅ A wrong, uncaught output here would actually cost the business (money, legal, safety, trust, a large account).
- ✅ The handoff is an *action* verb, not "reviews it."
- ❌ Fail tell: "not much happens if it's wrong" → wrong handoff; find a higher-consequence one.
- ❌ Fail tell: you named where AI is *used*, not where it changes what happens next.

---

### Module 1 — Discovery: extract the real workflow

**Skill:** surface the workflow that runs under load, not the one on the
architecture diagram.

**Exercise:** interview an operator. Run these moves in order:
1. Pain first: "Tell me about the last time this produced a result that caused a problem downstream."
2. Follow one *real recent* unit end to end (no hypotheticals — hypotheticals are always the clean version).
3. At every change of hands: "Who touches it here? What do they assume already happened? What do they actually check?"
4. Under load: "When volume triples, what's the first thing people stop doing?"
5. Find the ghost: "When it went wrong, who was responsible?" — record the exact words of any hesitation.

**Produce:** a page of notes + a list of candidate handoffs ranked by consequence.

**Rubric**
- ✅ You can replay the workflow back *including failure modes they didn't mention* and get "yeah, that's exactly it."
- ✅ You captured at least one review-collapse-under-load moment and one ghost-ownership moment.
- ❌ Fail tell: your notes describe the designed process, not the 4pm-Tuesday process.

---

### Module 2 — Map the handoff

**Skill:** make the invisible handoff concrete and specific.

**Exercise:** for the chosen handoff, fill four columns:

`Model receives` → `Model returns` → `Who touches it next` → `What action it can trigger`

Then add a fifth question to the row: **"What happens when the input is garbage
or the output is uncertain?"**

**Produce:** the Workflow Map row(s) for the handoff.

**Rubric**
- ✅ The "trigger" is a specific consequential verb ("sends the reply", not "reviews").
- ✅ The uncertainty/garbage-input case is answered honestly (usually "same as always" — that's the bug).
- ❌ Fail tell: you mapped only the happy path.

---

### Module 3 — Write the contracts

**Skill:** convert vibes into an input contract and an output contract.

**Exercise A — input contract:** list what a *good human* needs to make this
call, then declare **what happens when a field is missing** (the whole point).

**Exercise B — output contract:** for every field the model returns, give it a
type *and a definition*, and ask "what will a busy human *do* because of this
field, and does it mean what they'll assume?"

**Produce:** input contract (fields + missing-field rule) and output contract
(fields + definitions + status labels).

**Rubric**
- ✅ Missing required context downgrades confidence or routes to manual review — it does not silently proceed.
- ✅ An agent could explain each output field's meaning and what to do when it's absent.
- ❌ Fail tell: a field like `priority: high` with no definition ("decoration").
- ❌ Fail tell: a draft/output with no status label (invites accidental send-through).

---

### Module 4 — Thresholds and the verification gate

**Skill:** gate by consequence, and *calibrate* the threshold instead of inventing it.

**Exercise A — three buckets:**
- Auto-flow: high confidence + low consequence → passes untouched.
- Bounded review: medium consequence → human confirms *one specific thing*.
- Stop: high consequence OR low confidence → active human decision first.

**Exercise B — two-operator calibration:** take 20 real recent cases; have two
experienced operators classify independently; measure agreement. Tighten
definitions where they disagree until two operators would make the same call
under pressure.

**Produce:** the Verification Gate spec + a one-line calibration result
("agreement went from X% to Y% after tightening `<definition>`").

**Rubric**
- ✅ The gate moves the *existing* review budget onto high-consequence cases; it does not "review everything."
- ✅ Bounded review = confirm one specific thing, not "check the AI."
- ✅ You ran the two-operator test and it changed at least one definition.
- ❌ Fail tell: a threshold number you invented and never validated.

---

### Module 5 — Escalation

**Skill:** encode escalation so it runs without you in the room.

**Exercise:** build the table. Every row needs all four cells:

`Trigger (specific condition)` → `Route to (named role)` → `Expected action` → `Deadline / authority to pause`

**Produce:** the Escalation Matrix.

**Rubric**
- ✅ Every row has a deadline and a named human with authority to pause the line.
- ✅ Triggers are conditions a system could evaluate, not judgment calls.
- ❌ Fail tell: a trigger that needs human interpretation to fire — not encoded yet.
- ❌ Fail tell: an owner with no authority to stop the queue (decorative).

---

### Module 6 — Ownership

**Skill:** kill ghost ownership by naming a role at every gate.

**Exercise:** for each handoff, force the sentence aloud in the room:
"**`<Named role>` owns `<specific decision>`.**" Watch for the two-people-both-
thought-they-owned-it or nobody-did moment.

**Produce:** the Ownership / RACI-per-gate map. The model owns nothing.

**Rubric**
- ✅ Every gate names a *role* (never "the team", never "the AI").
- ✅ The model is explicitly assigned *no* decisions — it contributes, humans own actions.
- ❌ Fail tell: "shared across teams" — that means missing, not shared.

---

### Module 7 — Measurement

**Skill:** instrument the handoff so "measure what changes" is real, and baseline
*before* changing anything.

**Exercise:** pick 3–4 metrics, baseline them now:
- Override / reclassification rate (best single health signal)
- Escalation precision & recall (recall matters most — a missed high-consequence case is the whole risk)
- Rubber-stamp rate (reviews completed faster than a human could read)
- Review time under load, rework / incident rate

**Produce:** metric definitions + baseline numbers dated *before* the redesign.

**Rubric**
- ✅ Baseline captured before any change (this becomes your before/after proof).
- ✅ At least one metric detects *fake* controls (rubber-stamp rate).
- ❌ Fail tell: no baseline → you can never prove the engagement worked.

---

### Module 8 — The failure-review loop

**Skill:** run the batch review that makes the design compound, and fix in the
right order.

**Exercise:** on a live workflow, batch the misses and answer:
1. Which cases did humans reclassify most? (contract/threshold)
2. Which triggers fired falsely too often? (escalation tuning)
3. Which failures came from missing context vs poor model judgment? (input contract)
4. Which output fields did agents ignore as noisy? (output contract)

**Produce:** a failure-review log schema + the fix list, ordered.

**Rubric**
- ✅ Fixes update the **contract and routing first, the prompt second.**
- ❌ Fail tell: reaching for prompt-tuning first (amateur reflex).

---

### Module 9 — Run it as an engagement

**Skill:** map the craft to billable structure and hold scope.

| Service | Modules used | Duration | Output |
| --- | --- | --- | --- |
| Operational Assessment | 1–2 across 2–3 handoffs + scored gaps | 1–2 wks | Prioritized action plan |
| Workflow Architecture Sprint | 1–8 on ONE handoff | 3–4 wks | Executable blueprint |
| Verification & Escalation Design | 4–5 + 7 | 2–3 wks | Checklist + escalation runbook |
| Leadership Enablement | 6 at governance altitude | facilitated | Governance model |

**Sprint week shape:** Wk1 discovery + map · Wk2 contracts + gate (incl.
two-operator test) · Wk3 escalation + ownership + metrics · Wk4 blueprint +
walkthrough.

**Rubric**
- ✅ One handoff per sprint. "While you're here, also do…" is the *next* engagement.
- ✅ You went deep on the one critical handoff, not wide on the org.

---

## Part B — Fully worked exercise: Support Triage, end to end

Reference implementation. Do each module yourself first; then compare.

**Context:** inbound support tickets → a model classifies category, urgency,
and drafts next-step guidance → a support agent acts (sends guidance, escalates,
or resolves). Volume is spiky; consequences are uneven (a refund gripe vs a
fraud signal vs a legal threat).

### M0 — The critical handoff
> The critical handoff is: **a frontline agent** acting on the model's **priority label and
> draft guidance**, and if it's wrong and uncaught, a **fraud signal or legal
> threat gets handled as a routine low-priority ticket** — reputational, legal,
> or large-account loss.

### M1 — Discovery findings
- Tickets arrive with uneven context: some include account tier + incident
  history, some are raw message text only.
- Under load, agents "glance and click through" — review collapses exactly when
  stakes are highest.
- Last incident: a calm-worded legal threat scored low urgency; nobody owned the
  call. Ghost ownership confirmed ("well… kind of everyone").
- Candidate handoffs (ranked): (1) classification→action *[the critical handoff]*, (2) draft→send,
  (3) escalation decision. Harden #1.

### M2 — Workflow map (the handoff)
| Model receives | Model returns | Who touches next | Action it can trigger |
| --- | --- | --- | --- |
| Ticket text (context uneven) | category, priority, draft guidance | Frontline agent | Sends guidance / resolves / escalates |

*Uncertainty case (the bug):* today, missing account tier → model guesses →
agent trusts it → same as always.

### M3 — Contracts

**Input contract**
- Required: ticket text, account tier, product area, open incidents,
  trigger-terms (chargeback / legal / security / cancel).
- **Missing-field rule:** if account tier OR trigger-terms are absent → do **not**
  assign normal priority; downgrade `confidence_band` and set
  `priority = manual-review`. *(Missing context is a handoff decision, not a model
  decision.)*

**Output contract**
- `category`: one of `billing | technical | account | fraud-risk | legal-risk | other`
- `priority`: `low | standard | urgent | manual-review` — *definition:* `urgent`
  = SLA-breach risk **or** fraud risk, not sentiment.
- `response_guidance`: **internal notes, NOT customer-ready** (status-labeled to
  prevent accidental send-through).
- `reason_codes`: short explanations tied to the classification.
- `confidence_band`: `high | medium | low`.

### M4 — Verification gate + calibration

| Case | Gate |
| --- | --- |
| standard + high confidence, category & guidance align | Auto-flow (accept) |
| urgent | Bounded review: agent confirms the reason code before proceeding |
| fraud-risk OR legal-risk OR low confidence | Stop: active human review before routing |

*Two-operator calibration:* two leads classified 20 recent tickets; initial
agreement 65%. Disagreement clustered on `urgent`. Redefined `urgent` as
"SLA-breach risk OR fraud risk" (removing sentiment). Agreement → 90%.

### M5 — Escalation matrix

| Trigger | Route to | Expected action | Deadline / authority |
| --- | --- | --- | --- |
| `confidence_band = low` | Senior support lead | Reclassify, assign handler | 15 min |
| Mentions legal / regulator / chargeback | Ops manager | **Pause standard handling** | Immediate |
| Enterprise account + outage language | Incident lead | Check for broader impact | 30 min |
| `category = fraud-risk` | Risk/trust team | Review before any customer reply | Before reply |

### M6 — Ownership map
- **Support ops** owns triage *design*.
- **Frontline agent** owns accept/reject of *standard* tickets.
- **Support lead** owns reclassification on low-confidence/ambiguous cases.
- **Risk / legal / incident owner** owns final handling past the escalation threshold.
- **The model owns nothing** — it contributes output; humans own actions.

### M7 — Metrics (baseline before redesign)
| Metric | Definition | Baseline |
| --- | --- | --- |
| Reclassification rate | % of AI priorities changed by humans | _measure_ |
| Escalation recall | % of should-escalate cases that did | _measure (watch this one)_ |
| Rubber-stamp rate | % of "reviews" faster than readable | _measure_ |
| Review time under load | median review secs when queue > threshold | _measure_ |

### M8 — Failure-review loop (monthly)
Batch the misses; answer the four questions; **fix contract + routing before the
prompt.** Example finding: "most reclassifications were missing-account-tier
cases" → fix the *input contract*, not the model.

### M9 — Packaging
This full worked handoff = one **Workflow Architecture Sprint** (3–4 wks, mid-high
of the $8k–$30k band). The M1–M2 diagnosis alone, across 2–3 handoffs, = an
**Operational Assessment** front door. M4–M5 + M7 = a **Verification &
Escalation Design**. M6 at leadership altitude = **Leadership Enablement**.

---

## Practice plan (build the reps)
1. **Handoff-spotting, daily 10 min:** map the highest-consequence handoff of any
   workflow you meet.
2. **One contract a week** from a system you can observe, with its missing-field rule.
3. **Two-operator test on yourself:** classify 20 cases, wait a day, reclassify —
   your own disagreement teaches you how vague definitions are.
4. **Interview a friend's job** until you can replay their failure modes.
5. **Build the toolkit as you go** (Workflow Map, Handoff Contract, Verification
   Gate, Escalation Matrix, Ownership map, Failure-Review kit, Scorecard, Metrics
   kit, Governance template) — teaching your hands the artifacts is how it sticks.

**Mastery tell:** unfamiliar domain in, handoff design an engineer could build from,
out — in one conversation, without out-knowing the client on their own domain.
That transferability is why "most AI failures are workflow failures" is a
business, not an opinion.
