# FieldWorks — Specification

> **When:** Week 1 (Section 0), Week 2 (the rest), refined in Weeks 3 and 7 · **Owner:** William Byers, Product Owner · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Version:** 1.7 FINAL — Week 9 P1 Research Evidence · **Finalized:** December 16, 2026
>
> **Team approval recorded:** Q1–Q4 and Q6 on December 2, 2026; Q7 and the aligned Plan, Data & API Design, and Tasks revisions on December 3, 2026; corrected v1.7 evidence supplement approved by the team (no scope expansion)
>
> **Approvers:** William Byers (Product Owner); Mustafa Almajmaie (Architecture Lead); Quinn Clayburn (Delivery Lead)
>

This specification defines what FieldWorks should do. Version 1.6 records the team's December 2 approval of the Q1–Q4 and Q6 prototype decisions and December 3 approval of Q7 and the aligned Plan, Data & API Design, and Tasks revisions for the current P1 journey with no scope expansion, plus the December 6 browser-rerun evidence. The team approved the corrected v1.7 evidence supplement, which records one external participant's self-reported prototype experience and T18 completion. It does not change the approved scope, requirements, acceptance tests, or prior approvals. Q5 and external acceptance remain open.

---

## 0. Constitution

| # | Principle | Why it exists |
|---|-----------|---------------|
| 1 | **Vehicle and equipment maintenance only.** Features must directly support asset identification, preventive maintenance inspections, deficiency reporting, or operational readiness. | Prevents scope expansion into unrelated inventory, purchasing, financial, or general property management functions. |
| 2 | **Deficiencies must remain traceable.** Every reported deficiency must be associated with a specific asset and remain visible until explicitly resolved. | Prevents maintenance problems from disappearing when inspection records or asset statuses change. |
| 3 | **Readiness must reflect unresolved problems.** An asset with an unresolved critical deficiency must not be displayed as fully operational or ready for service. | Prevents misleading readiness information and ensures critical maintenance issues remain visible. |

---

## 1. Problem & Evidence

**Problem and success:** ASSUMPTION — People responsible for vehicle and equipment maintenance need one place to identify assets, record Preventive Maintenance Checks and Services (PMCS), track unresolved deficiencies, and see readiness without losing the connection between a problem and its asset. Success means a representative user can register an asset, complete a PMCS inspection, record and explicitly resolve deficiencies, and see readiness that never reports an asset with an unresolved critical deficiency as ready; these outcomes remain unvalidated with external users.

The [Business Case](business-case.md) proposes that at least 80% of representative users can register an asset, complete PMCS, and identify an unresolved deficiency without assistance. This is a target, not a measured result.

**Evidence:** E1–E3 concern distinct representative perspectives; E4 concerns prototype usability. P1 is one external participant, a healthcare IT NOC technical support analyst with network-infrastructure maintenance experience but no vehicle-maintenance experience. Their written background answers and website-test feedback were shared by Quinn on December 15, 2026; the session date, browser/device, assistance and observation method are not recorded. Treat these as self-reported, partial evidence from an adjacent equipment-maintenance domain, not as three participants or verified external acceptance. D1–D3 are supplied design inputs; D4–D7 are AI-assisted design-review findings, not external user validation.

| ID | What we heard or saw | From whom |
|----|----------------------|-----------|
| E1 | PARTIAL CONTEXT — P1 identifies network equipment by asset tags and labels such as AP or core switch. A representative vehicle/equipment operator's workflow for identifying assets and starting PMCS is still needed. | P1, NOC Technical Support Analyst; response shared December 15, 2026; session date not recorded. |
| E2 | PARTIAL — P1 tracks equipment-maintenance work in ServiceNow with work notes and reported that communication is a recurring difficulty. This supports the relevance of centralized, traceable issue records in an adjacent domain; detailed vehicle-maintenance reporting and resolution workflow remains unvalidated. | Same P1, network-infrastructure maintenance; response shared December 15, 2026; session date not recorded. |
| E3 | PARTIAL CONTEXT — P1 described using a second person to review configuration for high-availability equipment. P1 was not identified as a maintenance supervisor; the representative supervisor's readiness workflow and unresolved-deficiency decisions remain uncollected. | Same P1; response shared December 15, 2026; session date not recorded. |
| E4 | PARTIAL — P1 reported trying Truck One (V-001), encountering its existing ID, registering Truck Two instead, confusing two nearby links, not knowing PMCS, noticing an apparently unchanged open-issue view after resolution, and liking the readiness colors. The response does not establish unassisted completion of all steps, a forced-save test, both severity choices, the remaining-Critical readiness outcome, or a numerical confidence rating. | Same P1, written website-test feedback; shared December 15, 2026; session date not recorded. |
| D1 | Supplied `specification (2).md` defines the three constitutional constraints and specification structure. | Supplied project template; reviewed October 28, 2026 |
| D2 | Product direction specifies five scenarios, S1 registration and S2 PMCS as P1, and P1 deficiency/readiness critical behavior; general property scope is excluded. | Product Owner's task direction and accessible conversation text |
| D3 | Supplied screenshot shows Mustafa proposing Vue, a simulated backend, and GitHub Pages for the prototype and asking to clarify storage, authentication, deficiency tracking, and readiness. This is a feasibility proposal, not an approved architecture or user study. | Mustafa, team conversation screenshot `7585.jpg`; message date not established |

### Week 9 external participant feedback — P1 (proposed evidence supplement)

**Method and provenance:** Quinn shared `Research Questions.txt` and `Research Questions Response P1.txt` on December 15, 2026. The questionnaire requested background information and an unassisted run through asset registration, inspection with two severe faults, readiness interpretation, one repair, and a second readiness interpretation. P1's answers are written self-report, not a direct observation record. A requested confidence rating of 1–5 was not supplied; positive comments about the colors are not a numerical rating. Do not infer successful completion of steps the participant did not describe.

| Finding | Related requirement / decision | Proposed response (not approved or implemented) |
|---|---|---|
| P1 could not create V-001 because it already existed, and used Truck Two instead. | R1, R3; S1 fixture | Give participants a fresh unique fictional asset ID per session, and test duplicate rejection separately. Do not introduce deletion merely to reset a fixture; deletion is out of scope. |
| P1 did not understand PMCS. | R6; Style Guide terminology | Expand Preventive Maintenance Checks and Services (PMCS) on first use in the interface; verify that a first-time user understands the action. |
| P1 initially perceived the originating-inspection and deficiency-detail links as one link. | R12; Style Guide link/component rules | Use two clearly distinct, spaced, plain-language actions, with visible separation and keyboard focus. Keep both destinations and traceability. |
| P1 described returning to the current open-issues screen after resolving an issue, which made it appear that the issue was not closed. | R14–R16; R18 | Reproduce in a controlled browser and check the refreshed status, remaining open issues, resolution confirmation and readiness. Treat this as a reported usability/state-refresh concern, not a confirmed persistence defect. |
| P1 liked the readiness colors but did not answer the requested 1–5 confidence scale or explain the remaining critical blocker. | R13, R16, R27 | Retain readable text labels and color redundancy; re-test comprehension with a direct readiness explanation and explicit rating. |
| P1 requested search, filters, a consolidated issues view, history and deficiency dates. | R19–R23; R12; P2 / future scope | Search/filter and asset history already exist in the P2 requirements and were not implemented in the P1 prototype. Record the consolidated issues view and date display as future considerations; review before adding scope. |
| P1 suggested a footer, logo and layout spacing. | Style Guide; future enhancement | Record as preferences, not P1 acceptance failures. No brand/scope change without team review. |

**Research disposition:** One external participant's partial feedback is recorded. It does not demonstrate the Business Case's 80% target or the three-participant critical-readiness comprehension target. Recruit additional representative participants, use unique fixtures, capture each task outcome and assistance, and explicitly record both readiness decisions and confidence. Prioritize any confirmed P1 misunderstanding or defect for team review. Q5 remains Open.

### Week 3 design walkthrough — November 5, 2026

**Method:** AI-assisted scenario review of the editable PowerPoint storyboard; no participant sessions conducted. This is design analysis, separate from E1–E4.

**Prototype:** [FieldWorks — Team Submission 3, Team 6](Team%20Submission%203%20Team%206.pptx).

| ID | Perspective and design observation | Specification response |
|---|---|---|
| D4 | First-time registrant: ambiguity about what Asset ID represents; the error state kept entered values and a retry action visible. | Retain R2/R5; v1.2 supplies identifier guidance under Q4. |
| D5 | Inspection operator: no approved definition of Critical or rule for allowing Not applicable. | Retain R7/R8; v1.2 defines prototype rules and fictional checklist items. |
| D6 | Supervisor: Not ready displayed with both Open Critical records; later passing inspections do not close them. | Retain R13/R18. |
| D7 | Maintainer: D-001 Resolved while D-002 remained Open and the asset remained Not ready. | Retain R16 resolution confirmation naming the resolved issue, current readiness, and remaining Critical blockers. |

**Architecture alignment:** Plan ADR-00 and Data & API Section 0 propose browser localStorage and a future PostgreSQL database. Version 1.2 adopts the proposed storage convention for team review. The PowerPoint itself has no persistence or login.

**Riskiest assumption:** ASSUMPTION — Users can consistently classify a deficiency's severity and trust readiness derived from that classification. Validate with E1–E3 and the E4 prototype: ask users to register a sample vehicle, record both a noncritical and a critical problem, interpret readiness, resolve only one of two critical problems, and explain the remaining restriction. Proposed research success criterion: all three participants recognize that the asset remains Not ready while either critical problem is open; any missed restriction triggers a design/rule review, not a claim of validation. The sample size and criterion are assumptions for team approval, not results.

---

## 2. Scope

**In scope:**

- Register and identify vehicles and maintenance equipment using a unique asset identifier, name, type, and model.
- Complete a PMCS checklist for a selected asset, record item results, and retain submitted inspections.
- Report deficiencies with asset and inspection links, severity, description, status, and timestamps; retain unresolved issues across later inspections.
- Explicitly resolve deficiencies with a resolution note while preserving their history.
- Derive readiness from inspection and deficiency records, with unresolved critical problems always blocking ready status.
- Provide basic asset history, fleet filtering, and optional inspection notes as lower-priority enhancements.
- Handle validation and save failures visibly; provide keyboard access and clearly identified simulated prototype behavior.

**Week 7 team-approved baseline (Q2–Q4 and Q6; approved December 2, 2026):** Asset types are Vehicle and Equipment; IDs are unique after trimming whitespace and ignoring letter case. Users enter an existing organizational identifier or assign one if none exists. Required fields are Asset ID, name, type, and model. Display guidance: “Enter an existing asset ID or assign a unique ID (for example, V-001 or E-001).” PMCS item results are Pass, Fail, or Not applicable (only when the item does not apply, with a nonblank reason). Deficiency severity is Critical or Noncritical and status is Open or Resolved. Critical means a deficiency preventing safe or intended operation; Noncritical means a deficiency not meeting that definition. A failed item creates an Open deficiency. A submitted inspection is immutable; completing a later inspection does not resolve previous deficiencies. An explicit resolution requires a nonblank note. Editing severity, reopening resolved issues, and corrections to submitted records are deferred to future development.

**Persistence (Q1; team-approved December 2, 2026):** Use browser localStorage key `fieldworks:v1:dataset` containing one JSON dataset with Asset, ChecklistItem, Inspection, InspectionResult, and Deficiency collections, using the fields defined in Data & API Design §1. Validate the complete candidate dataset before a single write. On failed saves retain the draft and last committed dataset; reuse the stable Inspection ID on retry and do not create duplicate records. Saved data normally survives refresh and browser restart in the same browser unless storage is cleared or unavailable.

**Identity and resolution (Q2/Q3; team-approved December 2, 2026):** P1 is a single-user demonstration with fictional data, no real authentication, login, passwords or role-based permissions. The demonstration user can register, inspect and explicitly resolve any Open deficiency, including Critical, with a nonblank resolution note. No mandatory reinspection gate or inspection expiration is implemented in P1. This is not an operational release-to-service policy.

**Readiness rule (Q3; team-approved December 2, 2026):** If required readiness inputs are missing, corrupt or unavailable, display **Status unavailable** with an error, never Ready. With valid inputs evaluate in order: (1) any Open Critical deficiency → **Not ready**; (2) no submitted PMCS → **Not assessed**; (3) any Open Noncritical deficiency → **Attention required**; (4) submitted PMCS and no Open deficiencies → **Ready**. No manual override or later passing inspection can bypass an Open Critical deficiency. Apply the mandatory Critical override as soon as readiness is displayed in T8; T14 completes the full readiness logic. Prototype labels do not establish official operational authorization.

**Demonstration checklist seed data (Q4; team-approved December 2, 2026):** Use the following fictional records; map the item identifier, asset type and description to the ChecklistItem fields in Data & API Design §1. Select items by asset type, not individual asset ID. These are illustrative test items, not approved technical-manual procedures.

| Item ID | Asset type | Description |
|---|---|---|
| C1 | Vehicle | Inspect tires and wheels |
| C2 | Vehicle | Check for visible fluid leaks |
| C3 | Vehicle | Inspect lights and indicators |
| C4 | Equipment | Inspect visible structural condition |
| C5 | Equipment | Inspect guards and protective components |
| C6 | Equipment | Check for loose or damaged components |

**Out of scope:**

- General property management, unrelated inventory, purchasing, finance, parts ordering, and work-order scheduling.
- GPS, telematics, automatic fault detection, external maintenance-system integrations, and notifications.
- Offline synchronization, concurrent multiuser editing, production identity management, and real operational deployment unless separately approved.
- Deleting assets, submitted inspections, or deficiency history; bulk import/export and attachments.
- Official maintenance certification, approved technical-manual content, or automatic determination of safety from free text.
- Mandatory reinspection, inspection expiration, correction/reopen workflows and production resolution authority.

Vue, a simulated backend, and GitHub Pages remain the proposed prototype choices. Do not claim secure accounts, shared durable storage, or operational readiness certification.

---

## 3. User Scenarios

P1 means required for the complete core journey; P2 means useful but optional for that journey; P3 is cut first. Exactly two scenarios are P1. The full deficiency and readiness lifecycle belongs to S2 and cannot be deferred with the P2 history/filtering conveniences. Actor names describe user activities, not access-control roles.

**S1: Register a vehicle or equipment asset** — Priority: P1
- Actor: Person responsible for entering maintenance assets.
- Trigger: A vehicle or piece of equipment needs its first FieldWorks record.
- Steps: Open registration; enter asset ID, name, type, and model; submit; open the saved asset.
- Success outcome: Exactly one asset record exists with a stable internal reference and Not assessed readiness until a PMCS is submitted.
- Failure outcome: Missing/invalid fields, duplicate IDs, or storage failure prevent a successful-save message, explain the issue, and retain entered values for correction or retry.

**S2: Perform PMCS and manage deficiencies through resolution** — Priority: P1
- Actor: Person inspecting or maintaining an asset.
- Trigger: A registered asset needs a PMCS inspection or follow-up on a reported problem.
- Steps: Select the asset; complete the applicable checklist; describe and classify each failed item; submit; review the saved inspection, linked Open deficiencies, and readiness; later enter a resolution note for a repaired deficiency and explicitly resolve it; review updated readiness and retained history.
- Success outcome: The inspection and its deficiencies save together; all Open deficiencies remain visible on the asset; a critical issue immediately blocks Ready; resolving one issue preserves all other issues; readiness is recomputed from remaining records.
- Failure outcome: Incomplete answers, missing deficiency details, invalid resolution, unavailable data, or a failed save prevent completion or misleading Ready status and preserve entered work for retry.

**S3: Review maintenance history** — Priority: P2
- Actor: Person reviewing prior maintenance activity.
- Trigger: They need to understand previous inspections or repairs for one asset.
- Steps: Open an asset; open history; view submitted inspections and resolved deficiencies in reverse chronological order; inspect a record's linked details.
- Success outcome: Prior activity is easy to review with timestamps and asset/inspection links; P1 current deficiency visibility does not depend on this optional history view.
- Failure outcome: A failed history load shows an error and retry action, rather than an empty-history claim.

**S4: Find assets requiring attention** — Priority: P2
- Actor: Person reviewing fleet maintenance needs.
- Trigger: They want to locate a specific asset or assets with a given readiness state.
- Steps: Open the asset list; search by identifier or name; filter by readiness; open a matching asset.
- Success outcome: Matching assets display the same readiness as their detail pages; clearing filters restores the list.
- Failure outcome: A list retrieval failure shows an error and retry action; a valid query with no matches clearly reports no matches.

**S5: Add optional inspection context** — Priority: P3
- Actor: Person performing an inspection.
- Trigger: They want to record context beyond checklist answers and required deficiency descriptions.
- Steps: Enter an optional inspection note before submission; submit; reopen the inspection.
- Success outcome: The saved note appears with the inspection; leaving it blank does not prevent submission.
- Failure outcome: An overly long note shows a limit error and retains the text for editing without submitting a truncated note.

---

## 4. Requirements & Acceptance Tests

Each requirement uses an EARS pattern. IDs are stable. S1 maps to R1–R5; S2 to R6–R18; S3 to R19–R20; S4 to R21–R23; S5 to R24–R25. R26–R29 apply across the product. Detailed behavior without collected evidence is labeled ASSUMPTION.

Acceptance tests are proposed. Run each against a fresh fixture unless a sequence is stated. Use fictional assets V-001 (Vehicle, Truck One, Model A) and E-001 (Equipment, Generator One, Model B) and the Section 2 checklist records C1–C6. A simulated save/load failure is a controlled test condition. Saved means acknowledged by localStorage under the team-approved Q1 convention.

| ID | Requirement | Priority | Acceptance test (do → expect) | Evidence |
|----|-------------|----------|-------------------------------|----------|
| R1 | When a user submits a valid registration, the system shall create one asset with a stable internal reference, trimmed asset ID, name, type, and model. | P1 (S1) | Register V-001 with Truck One, Vehicle, Model A, then open it → all four fields match and exactly one internal reference exists; register E-001 as Equipment → a distinct reference exists; verify the form shows the Section 2 identifier guidance. | D2; team-approved Q4 identifier guidance |
| R2 | If a registration lacks a required field or uses a type other than Vehicle or Equipment, then the system shall reject it with a field-specific error while retaining entered values. | P1 (S1) | Submit with blank model, then with type Property → no record is created; the relevant error appears and V-001/name values remain. | D1 principle 1; ASSUMPTION — validation |
| R3 | If a submitted asset ID matches an existing ID after trimming and case normalization, then the system shall reject registration as a duplicate. | P1 (S1) | Create V-001; submit ` v-001 ` → duplicate error and one asset total. | Team-approved Q4 identifier rule |
| R4 | When registration succeeds without a submitted inspection, the system shall display the asset as Not assessed. | P1 (S1) | Register E-001 and return to its detail and list views → both show Not assessed, never Ready. | Team-approved Q3 readiness rule |
| R5 | If registration persistence fails, then the system shall show a save error and retain the entered registration without reporting success. | P1 (S1) | Force a failed save for V-001 → no success message; all inputs remain; retry successfully → one saved asset. | Team-approved Q1 persistence behavior |
| R6 | When a user starts PMCS for a registered asset, the system shall display that asset's identifier and its applicable checklist. | P1 (S2) | Open PMCS from V-001 → V-001 and C1–C3 with Section 2 descriptions appear; open E-001 → E-001 and C4–C6 appear; neither shows the other type's items. | D2; team-approved Q4 checklist assignment |
| R7 | If an inspection has an unanswered item or Not applicable without a reason, then the system shall prevent submission and identify the incomplete item. | P1 (S2) | Set C1 Pass, C2 Not applicable with no reason, and leave C3 unanswered → no saved inspection; C2/C3 errors appear; supply a reason explaining nonapplicability and C3 Pass → validation passes. | Team-approved Q4 N/A rule |
| R8 | If a failed checklist item lacks a nonblank description or a Critical or Noncritical severity, then the system shall prevent inspection submission and identify the missing detail. | P1 (S2) | Set C1 Fail with empty description and severity → submission blocked; add “Tire sidewall severely damaged” and Critical → item validation passes; verify Section 2 severity guidance is available. | Team-approved Q3 deficiency rule |
| R9 | When a valid inspection is submitted, the system shall persist the inspection and one Open deficiency per failed item as one complete operation with stable IDs, asset links, inspection links, and creation timestamps. | P1 (S2) | Submit V-001 with C1 Critical Fail, C2 Noncritical Fail, C3 Pass → one inspection and two Open deficiencies share V-001 and the inspection reference; both have unique IDs and timestamps; no E-001 links exist; verify results and records in `fieldworks:v1:dataset` after refresh. | D1 principle 2; team-approved Q1 atomic-save convention |
| R10 | If inspection persistence fails, then the system shall retain the draft and report failure without leaving a partially saved inspection or deficiency set. | P1 (S2) | Force failure during the two-deficiency save in R9 → committed dataset unchanged and draft retained; retry using the same Inspection ID → one complete inspection, three results and two deficiencies; repeat submission with the same ID → no duplicates. | D1 principle 2; team-approved Q1 retry behavior |
| R11 | The system shall retain submitted inspections and deficiency history without exposing deletion or modification of submitted inspection results. | P1 (S2) | Submit an inspection and resolve one linked deficiency → original answers and both deficiency records remain; available user actions cannot delete them or edit submitted answers. | D1 principle 2; team-approved Q6 history-preservation decision |
| R12 | While an asset has Open deficiencies, the system shall display each on its detail view with its identifier, severity, description, status, and originating inspection link. | P1 (S2) | Reopen V-001 from R9 → both Open deficiencies and their fields/links are visible; follow each link → original inspection opens (full click-through verified after T15). | D1 principle 2; ASSUMPTION — displayed fields |
| R13 | While an asset has any Open Critical deficiency, the system shall display Not ready on every readiness-bearing view and prevent any Ready override. | P1 (S2) | With valid readiness inputs, give V-001 two Open Critical deficiencies; verify list/detail Not ready at T8; submit a later all-Pass inspection and resolve only one critical issue → list/detail still show Not ready; no available override yields Ready. | D1 principle 3; D2 — critical behavior P1 |
| R14 | When the demonstration user explicitly resolves an Open deficiency with a nonblank resolution note, the system shall preserve the original record and add Resolved status, the note, and a resolution timestamp. | P1 (S2) | Resolve Critical deficiency D-001 with “Replaced faulty component and rechecked” without login or a mandatory new inspection → D-001 retains its original asset, inspection, description, severity, and creation time while gaining the note/status/time; D-002 remains Open. | D1 principle 2; team-approved Q2/Q3 resolution authority |
| R15 | If a resolution note is blank or its save fails, then the system shall leave the deficiency Open and show an error without reporting resolution success. | P1 (S2) | Resolve the last Open Critical issue with spaces only, then with a valid note under forced save failure → both attempts leave it Open and Not ready; failed-save note is retained for retry. | D1 principles 2–3; team-approved Q1/Q3 validation and retry rules |
| R16 | When an inspection or deficiency resolution is successfully saved, the system shall recompute and display readiness using the ordered rule in Section 2 and, for a resolution, confirm the resolved deficiency ID and identify any remaining Open Critical deficiencies. | P1 (S2) | Test fixtures: no inspection/no issues → Not assessed; submitted inspection/Open Critical → Not ready; submitted inspection/only Open Noncritical → Attention required; submitted inspection/no Open issues → Ready; resolve D-001 while D-002 remains Open Critical → confirmation names D-001, displays Not ready, and identifies D-002 as a remaining blocker; resolve final critical while noncritical remains → Attention required; resolve final noncritical → Ready without mandatory reinspection; an older valid inspection does not expire. | D1 principle 3; D7; team-approved Q3 readiness rule |
| R17 | If readiness inputs cannot be loaded or validated, then the system shall show Status unavailable with an error instead of Ready. | P1 (S2) | Load a previously Ready asset with deficiency retrieval failing, then with an invalid severity value → exact label Status unavailable with error on detail and list; restoring valid inputs restores the calculated state. | D1 principle 3; team-approved Q3 fail-safe rule |
| R18 | When a later inspection is submitted, the system shall preserve all prior Open deficiencies until each is explicitly resolved. | P1 (S2) | Save a critical issue on V-001, then submit C1–C3 all Pass → original issue remains Open with its original inspection link and V-001 remains Not ready. | D1 principles 2–3 |
| R19 | When a user opens asset history, the system shall show submitted inspections and resolved deficiency events for that asset in descending timestamp order with links to their records. | P2 (S3) | Seed V-001 events at 09:00, 10:00, and 11:00 UTC and an E-001 event at 12:00 UTC → V-001 history shows 11:00, 10:00, 09:00 only; each link opens the correct record. | ASSUMPTION — history convenience |
| R20 | If history retrieval fails, then the system shall show a retrieval error and retry action instead of claiming the asset has no history. | P2 (S3) | Force history load failure → error/retry shown, no “no history” message; retry after recovery → seeded records appear. | ASSUMPTION — failure handling |
| R21 | When a user applies asset search and readiness filters, the system shall show only assets matching both the case-insensitive identifier-or-name search and the selected readiness state. | P2 (S4) | Seed V-001 Truck One Not ready, V-002 Truck Two Ready, and E-001 Generator One Not assessed; search `truck` and filter Not ready → only V-001; clear both → all three; compare list/detail → same status. | ASSUMPTION — search/filter semantics |
| R22 | If a valid asset query has no matches, then the system shall display a no-matches message with a clear-filters action. | P2 (S4) | Search `ZZZ-999` → no matches; clear filters → original three assets return. | ASSUMPTION — empty state |
| R23 | If asset list retrieval fails, then the system shall show an error and retry action instead of reporting zero assets. | P2 (S4) | Force list failure → error/retry shown; restore retrieval and retry → seeded assets appear. | ASSUMPTION — failure handling |
| R24 | When a valid inspection includes an optional note of at most 1,000 characters, the system shall preserve the note with that inspection. | P3 (S5) | Submit notes of zero and 1,000 characters on separate valid inspections → both save; reopening reproduces the submitted text exactly. | ASSUMPTION — optional context/limit |
| R25 | If an optional inspection note exceeds 1,000 characters, then the system shall block submission and show the limit while retaining the full entered text. | P3 (S5) | Enter 1,001 characters and submit → limit error, no save, all 1,001 characters retained; shorten to 1,000 → submission succeeds. | ASSUMPTION — note validation |
| R26 | The system shall make all P1 controls operable by keyboard with visible focus and no keyboard trap. | P1 (cross-cutting) | Complete S1 and S2 using Tab, Shift+Tab, arrows where applicable, Enter, and Space → every control is reachable/operable, focus is visible, and every dialog can be exited. | ASSUMPTION — project accessibility target; test does not establish full WCAG conformance |
| R27 | The system shall convey readiness and validation errors through text in addition to any color coding. | P1 (cross-cutting) | Inspect all five readiness states and trigger R2/R8/R15 errors with color ignored → each status and corrective error is understandable from text alone. | ASSUMPTION — accessible status presentation |
| R28 | While the application uses simulated storage, the system shall display a persistent prototype notice describing fictional data, absence of authentication, and local data-retention limitations. | P1 (cross-cutting) | Open registration, PMCS, and asset detail → each explains that this is a single-user fictional-data demonstration without login; data is stored in the current browser and may be lost if storage is cleared or unavailable; no claim of real authentication or shared storage. | D3; team-approved Q1/Q2 disclosure |
| R29 | When a user opens the asset list containing 100 fixture assets in a warmed-up local prototype session, the system shall render the list within 3 seconds. | P2 (cross-cutting) | On the team's documented test browser/device, seed 100 assets and measure navigation-to-render five times after one warm-up → every measured run is at most 3 seconds; record device/browser and timings. | ASSUMPTION — provisional performance target, not measured |

Verification evidence should record requirement ID, application version, date, tester, fixture, actual result, and screenshot/log reference. The validation prototype was exercised through T18 on December 3 and observed in a browser rerun on December 6. Mustafa completed the independent T18 review on December 16. Requirement-by-requirement external acceptance remains limited to the single participant response. Q1–Q4 and Q6 decisions were approved by the team on December 2; Q7 and the aligned Plan, Data & API Design, and Tasks revisions were approved on December 3 with no scope expansion. Q5 research evidence remains open.

---

## 5. Open Questions

The Q1–Q4 and Q6 decisions below were approved by the team on December 2, 2026; Q7 and the aligned Plan, Data & API Design, and Tasks revisions were approved on December 3 with no scope expansion. A browser rerun was observed on December 6, and Mustafa completed the independent T18 review on December 16. Q5 remains open. Mark a question Resolved only after the responsible owners confirm the decision and affected documents are aligned.

| ID | Question | Raised by | Owner | Status |
|----|----------|-----------|-------|--------|
| Q1 | Persistence, retry and failure behavior | Mustafa's screenshot; specification follow-up | Mustafa | Resolved — approved by team 12/2/26 and reflected in the approved Plan and Data & API Design; the 12/6 browser rerun retained registration values on forced failure and retry. |
| Q2 | Authentication, identity and user responsibilities | Mustafa's screenshot; specification follow-up | Mustafa, with William on user responsibilities | Resolved — approved by team 12/2/26; single-user fictional-data demonstration with no login or role restrictions; no 12/6 rerun gap observed. |
| Q3 | Readiness, Critical definition, resolution authority, reinspection and expiration | Mustafa's screenshot; specification follow-up | Mustafa, with William validating domain rules | Resolved — approved by team 12/2/26; the 12/6 rerun kept remaining Critical issues Not ready and preserved resolution history. |
| Q4 | Checklist content and applicability, N/A, required asset fields and identifier source | Specification draft | William, with Mustafa on checklist support | Resolved — approved by team 12/2/26; the 12/6 rerun showed identifier guidance and type-specific C1–C6 fixture items. |
| Q5 | Recruit at least three external participants, collect E1–E3, run/document E4 and confirm research criterion | Specification draft | William, with Quinn coordinating | Open — one external participant's adjacent-domain background and partial self-reported website test recorded; two further participants at minimum and representative-role coverage, complete task outcomes and readiness comprehension still needed. |
| Q6 | Correction of mistakenly resolved deficiencies, severity or submitted inspections | Specification draft | William and Mustafa | Resolved — approved by team 12/2/26; correction/reopen workflows are deferred and history is preserved; required before real operational use. |
| Q7 | Team approval of revised P1 journey, scope, assumptions and acceptance criteria | Specification draft | William, Mustafa, Quinn | Resolved — approved by team 12/3/26; current P1 journey, scope, assumptions and acceptance criteria confirmed with no scope expansion; rerun evidence recorded 12/6. |

---

## 6. Week 7 Change Record

| Version | Date | Change |
|---|---|---|
| 1.1 | 2026-11-05 | Week 3 design walkthrough; R16 resolution confirmation and Q4 identifier question. |
| 1.2 | 2026-12-02 | Proposed Q1–Q4 and Q6 dispositions; clarified persistence, identity, checklist seeds, identifier guidance, readiness and resolution rules; aligned acceptance tests with Week 6 gaps. Team approval and rerun pending. |
| 1.3 | 2026-12-03 | Recorded team approval on December 2 of Q1–Q4 and Q6 decisions; retained Q5 research evidence, Q7 final P1 approval, cross-document alignment and the approved-document rerun as open. |
| 1.4 | 2026-12-03 | Recorded team approval of Q7 for the current P1 journey without scope expansion; retained Q5 research evidence, affected-document approvals and the approved-document rerun as open. |
| 1.5 | 2026-12-03 | Recorded team approval of the aligned Plan v1.1, Data & API Design v1.2, and Tasks v7 revisions; marked Q1–Q4, Q6, and Q7 resolved, with the approved-document rerun and Q5 research evidence still outstanding. |
| 1.6 | 2026-12-06 | Recorded December 6 browser-rerun evidence for the Week 6 gaps; external P1 acceptance and Q5 research evidence remain separate and open. |
| 1.7 FINAL | 2026-12-16 | Recorded one external participant's contextual background and partial usability feedback, with limitations and proposed follow-up. Aligned Section 6 with all 12 documented Tasks gaps and linked the later T18 save-failure evidence. T18 was completed through independent review. No changes to approved requirements, acceptance tests or scope. Q5 remains open.

Gap numbers below refer to the row order in [Tasks §3](tasks.md).

| Gap | Specification response / coordination needed |
|---|---|
| 1, 9 | Section 2 and R9/R10 specify dataset key and retry behavior; approved Plan and Data & API Design revisions align to the decision. The December 6 rerun retained registration values on forced save failure and retry, and submitted two deficiencies as one inspection in one localStorage dataset. |
| 2, 4, 7 | Section 2 and R1/R6–R8 specify identifier guidance and checklist seed records. The December 6 rerun showed the identifier guidance, Vehicle-only C1–C3, duplicate-ID rejection, and required PMCS details. |
| 3 | R17 retains exact Status unavailable label; implementation and remaining-critical behavior were observed in the rerun. |
| 5 | R12 retains full click-through acceptance; approved Tasks v7 assigns T8 link presence and T15 full click-through verification. The December 6 rerun opened submitted inspection and deficiency records from the matching asset journey. |
| 6, 10 | Section 2 and R13/R16 clarify mandatory Critical override and full readiness order. The rerun showed a resolved Critical issue leave `Not ready` while another Critical issue remained Open. |
| 8 | No product requirement change needed; approved Tasks v7 corrects T4 sequencing/dependencies. The rerun showed the prototype notice on registration, asset detail, and PMCS screens. |
| 11 | Section 2 and R14/R16 specify prototype resolution authority and no mandatory reinspection. The rerun resolved an Open Critical deficiency with a nonblank note and preserved the remaining deficiency. |
| 12 | R10 and Q1 define retention of the PMCS draft on save failure, no partial records, and reuse of the stable Inspection ID on retry. The December 6 rerun did not force a PMCS save failure. In the [December 15 T18 person-run](evidence/T18/person-acceptance.md), a forced failure retained the form and left dataset counts unchanged; retry saved the inspection and both deficiencies. This later functional evidence is separate from the Week 7 rerun and external-user research. |

The 12 documented gaps in Tasks §3 are marked fixed in the rerun where the implementation and documents agreed during the December 6 browser check. Gaps 3 and 12 were not verified in that rerun; the December 15 T18 person-run subsequently provided supporting functional evidence for gap 12. External P1 acceptance remains separate from these checks.

---

## SVC Self-Check

- [x] **Simple** — the specification is organized around the constitution, scope, evidence, scenarios, requirements, open questions, and change record.
- [x] **Valuable** — each requirement is testable and traces to evidence or a documented design assumption.
- [x] **Complete** — P1 requirements and acceptance tests are defined, open questions are labeled as resolved or open, external evidence limitations are explicit, and the final v1.7 evidence supplement does not change approved scope.

---
