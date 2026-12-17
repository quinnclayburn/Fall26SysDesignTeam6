# FieldWorks Portfolio

## Team 6

**Team members and roles**

- Quinn Clayburn — Delivery Lead
- William Byers — Product Owner
- Mustafa Almajmaie — Architecture Lead

**Repository:** https://github.com/quinnclayburn/Fall26SysDesignTeam6

**Live GitHub Pages:** https://quinnclayburn.github.io/Fall26SysDesignTeam6/#/assets

---

## Included source: docs/business-case.md

# FieldWorks — Business Case

> **When:** Week 1  
> **Product Owner:** William Byers  
> **Architecture Lead:** Mustafa  
> **Delivery Lead:** Quinn  
>
> **Sponsor decision:** Go
> **By:** Course instructor / project sponsor; team-approved December 14, 2026
> **Date:** December 14, 2026

## 1. Problem

**Who is affected?**

Individuals and small organizations responsible for maintaining multiple vehicles or pieces of equipment, particularly those without a dedicated maintenance management system.

**What's wrong today?**

Maintenance records are often scattered across paper inspection forms, spreadsheets, and individual service logs. This makes it difficult to track completed inspections, identify unresolved deficiencies, and determine whether vehicles or equipment are ready for use.

**How will we know it worked?**

During prototype testing, at least 80% of representative users should be able to register an asset, complete a preventive maintenance inspection, and identify an unresolved deficiency without assistance.

## 2. Proposed Solution

FieldWorks is a web-based preventive maintenance management application designed to centralize vehicle and equipment records, routine inspections, deficiency reporting, and operational readiness tracking. The application will help users document maintenance conditions, identify equipment requiring attention, and maintain organized inspection records without the complexity of a full enterprise maintenance platform.

## 3. Options Considered

| Option | Description | Pros | Cons |
|---|---|---|---|
| Do nothing | Continue using paper forms, spreadsheets, and informal maintenance records. | No additional development or implementation costs. | Records remain fragmented, deficiencies may be overlooked, and readiness is difficult to assess. |
| Option A — Existing commercial software | Adopt an established maintenance management application. | Existing functionality, vendor support, and potentially faster deployment. | Subscription costs, unnecessary features, and limited customization for smaller operations. |
| **Option B — FieldWorks (Recommended)** | Develop a focused web application for vehicle and equipment maintenance tracking. | Tailored workflows, manageable scope, and centralized inspection records. | Requires development time, testing, and ongoing maintenance. |

## 4. Can We, and Is It Worth It?

| Question | Answer |
|---|---|
| **Will people actually use it?** | The application addresses a recognizable maintenance-tracking problem. Actual demand and usability will be evaluated through user interviews and prototype testing. |
| **Can we build it with what we have?** | Yes, provided the initial scope remains limited to asset registration, preventive maintenance inspections, deficiency tracking, and readiness reporting. The three-person team can use available course resources and development tools. |
| **Can it be done in time to matter?** | Yes, if essential workflows are prioritized and additional features are deferred. The course schedule provides opportunities for requirements development, design, implementation, and testing. |
| **What does it cost?** | The academic prototype is expected to have approximately $0 in direct software and hosting expenses using free development tools and GitHub Pages. Annual hosting costs may remain $0 while free-tier services meet project needs. Team labor, production hosting, database services, and ongoing maintenance would require separate estimates. |
| **What do we gain?** | Centralized maintenance records, improved visibility of unresolved deficiencies, and clearer equipment readiness reporting. Prototype testing will measure whether at least 80% of representative users can complete the primary workflow without assistance. |

## 5. Recommendation

Proceed with FieldWorks as a focused web application for vehicle and equipment preventive maintenance management. Approval is requested to begin requirements development and prototype design. Starting now allows sufficient time to validate user needs, refine the system, and complete the project within the course schedule.

---

## SVC Self-Check

- [x] **Simple** — The business case is concise and avoids implementation details.
- [x] **Valuable** — Identifies a specific audience, maintenance problem, and measurable success criterion.
- [x] **Complete** — Alternatives, costs, and recommendation are documented; the sponsor decision is approved by the team.

---

## Included source: docs/specification.md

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

The [Business Case](#fieldworks--business-case) proposes that at least 80% of representative users can register an asset, complete PMCS, and identify an unresolved deficiency without assistance. This is a target, not a measured result.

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

**Prototype:** [FieldWorks — Team Submission 3, Team 6](https://github.com/quinnclayburn/Fall26SysDesignTeam6/blob/main/docs/Team%20Submission%203%20Team%206.pptx).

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

Gap numbers below refer to the row order in [Tasks §3](#3-gap-log).

| Gap | Specification response / coordination needed |
|---|---|
| 1, 9 | Section 2 and R9/R10 specify dataset key and retry behavior; approved Plan and Data & API Design revisions align to the decision. The December 6 rerun retained registration values on forced save failure and retry, and submitted two deficiencies as one inspection in one localStorage dataset. |
| 2, 4, 7 | Section 2 and R1/R6–R8 specify identifier guidance and checklist seed records. The December 6 rerun showed the identifier guidance, Vehicle-only C1–C3, duplicate-ID rejection, and required PMCS details. |
| 3 | R17 retains exact Status unavailable label; implementation and remaining-critical behavior were observed in the rerun. |
| 5 | R12 retains full click-through acceptance; approved Tasks v7 assigns T8 link presence and T15 full click-through verification. The December 6 rerun opened submitted inspection and deficiency records from the matching asset journey. |
| 6, 10 | Section 2 and R13/R16 clarify mandatory Critical override and full readiness order. The rerun showed a resolved Critical issue leave `Not ready` while another Critical issue remained Open. |
| 8 | No product requirement change needed; approved Tasks v7 corrects T4 sequencing/dependencies. The rerun showed the prototype notice on registration, asset detail, and PMCS screens. |
| 11 | Section 2 and R14/R16 specify prototype resolution authority and no mandatory reinspection. The rerun resolved an Open Critical deficiency with a nonblank note and preserved the remaining deficiency. |
| 12 | R10 and Q1 define retention of the PMCS draft on save failure, no partial records, and reuse of the stable Inspection ID on retry. The December 6 rerun did not force a PMCS save failure. In the [December 15 T18 person-run](https://github.com/quinnclayburn/Fall26SysDesignTeam6/blob/main/docs/evidence/T18/person-acceptance.md), a forced failure retained the form and left dataset counts unchanged; retry saved the inspection and both deficiencies. This later functional evidence is separate from the Week 7 rerun and external-user research. |

The 12 documented gaps in Tasks §3 are marked fixed in the rerun where the implementation and documents agreed during the December 6 browser check. Gaps 3 and 12 were not verified in that rerun; the December 15 T18 person-run subsequently provided supporting functional evidence for gap 12. External P1 acceptance remains separate from these checks.

---

## SVC Self-Check

- [x] **Simple** — the specification is organized around the constitution, scope, evidence, scenarios, requirements, open questions, and change record.
- [x] **Valuable** — each requirement is testable and traces to evidence or a documented design assumption.
- [x] **Complete** — P1 requirements and acceptance tests are defined, open questions are labeled as resolved or open, external evidence limitations are explicit, and the final v1.7 evidence supplement does not change approved scope.

---

---

## Included source: docs/style-guide.md

# FieldWorks — Style Guide

> **When:** Week 2, alongside the Spec · **Owner:** Delivery Lead (whole team approves) · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Version:** 1.0
>
> **Approved on:** 10/29/2026 **by:** Delivery Lead: Quinn Clayburn · Product Owner: William Byers · Architecture Lead: Mustafa Almajmaie
>
> **Filled-in Example:** `docs/examples/style-guide-example.md`

The Style Guide tells every screen — and every AI agent — exactly how the product looks and sounds, so nobody has to guess. It targets **WCAG 2.2 AA** accessibility.

---

## 1. Brand & Voice


- **Brand principles:** FieldWorks takes its visual direction from the military field manual reference: warm paper, dark printed headings, double-line framing, and orderly sections. Vehicle and equipment records should resemble clearly organized inspection forms, with maintenance information taking priority over decoration. Use flat backgrounds and restrained borders; avoid camouflage, distressed text, decorative military insignia, and textures behind readable content.
- **Tone:** Practical, direct, and brief. Use familiar maintenance terms and explain what the user can do next. Avoid military jargon and decorative commands.
- **Button example:** “Report a problem” or “Save inspection.” Labels name the action rather than using “Submit.”
- **Error example:** “Enter an asset name before saving.” Identify the affected field and how to correct it.
- **Logo:** No separate image logo. Display “FIELDWORKS” in the Heading 1 style, with “Vehicle & Equipment Maintenance” below in body text. Keep the name as selectable text. Do not stretch it or use an official military seal.

---

## 2. Colors

Use these six colors throughout the app. Ink also serves as the border color. Paper is used for button text on dark backgrounds, so no additional white is needed.


| Name | Hex | Use | Contrast vs. background |
|------|-----|-----|-------------------------|
| Primary — Olive | #454D35 | Primary buttons, links, active navigation | 6.42:1 on Parchment; 7.89:1 on Paper. Paper text on Olive: 7.89:1. |
| Text / Border — Ink | #24231F | Headings, body text, labels, field borders, framing | 11.38:1 on Parchment; 13.98:1 on Paper. |
| Background — Parchment | #E7D9CC | Page background, secondary button hover, disabled controls | — |
| Surface — Paper | #F7F1E5 | Cards, form fields, navigation, light text on dark buttons | Decorative surface; use Ink borders where a control boundary must be visible. |
| Error — Rust | #8B3028 | Error text, error borders, critical issue indicators | 5.96:1 on Parchment; 7.32:1 on Paper. |
| Warning — Amber | #775414 | Warning text and indicators requiring attention | 4.96:1 on Parchment; 6.09:1 on Paper. |

Ratios were calculated using the WCAG relative-luminance formula and rounded to two decimal places. All listed text combinations exceed 4.5:1, and control borders exceed 3:1. Verify the color pairs in WebAIM Contrast Checker before final sign-off.

Always pair status colors with written labels, using the wording and severity rules from the specification. Do not reduce text opacity or place text directly over photographs or textures.

---

## 3. Type & Spacing

| Role | Font | Size | Weight |
|------|------|------|--------|
| Heading 1 / product name | Georgia, serif fallback | 32px | Bold (700) |
| Heading 2 | Georgia, serif fallback | 24px | Bold (700) |
| Body / form inputs | Arial, sans-serif fallback | 16px | Regular (400) |
| Buttons / form labels / navigation | Arial, sans-serif fallback | 16px | Bold (700) |
| Supporting text / asset IDs | Arial, sans-serif fallback | 14px | Regular (400) |

- **Text treatment:** Body line height is 1.5; heading line height is 1.25. Use uppercase only for the product name and short section labels. Keep instructions and paragraph text in sentence case. Use Ink for supporting text rather than fading it.
- **Spacing scale:** 8 / 16 / 24 / 32 / 48px, from an 8px base unit. Apply this scale to margins, padding, and gaps. Border thickness and focus outlines are separate from the spacing scale.
- **Max content width:** 1200px, centered. Use 24px page padding on screens at least 768px wide and 16px below 768px. Stack paired content panels into one column below 768px; allow navigation and action groups to wrap without clipping.
- **Manual framing:** Use a 4px double Ink border around the product header with 24px padding. Use 1px Ink borders elsewhere. Corners are square, and panels have no decorative shadows. Section numbers may precede headings when they help identify a section; do not number individual controls for decoration.

---

## 4. Components

**Shared interaction rules:** Every interactive control is keyboard reachable and uses a native button, link, or form element where possible. Keyboard focus uses a 3px Ink outline with a 3px offset against Paper or Parchment; ensure it remains visible and is not clipped or hidden. Buttons and navigation links have a minimum 48px height, with at least 8px between separate controls. Disabled buttons use native disabled behavior, a Parchment fill, Ink text and border, no opacity reduction, and no hover response; explain unavailable actions nearby when the reason is not evident. Errors appear in text and are associated with the affected control. Decorative panels are not added to the keyboard tab order.

| Component | Rules |
|-----------|-------|
| Button (primary) | Olive background, Paper text, 1px Olive border, square corners, and 8px vertical / 16px horizontal padding. Hover: Ink background and border; Paper text remains. Focus: shared outline. Disabled: shared disabled style. If the action fails, show a Rust message beside the relevant form or action area and preserve the user's entries. |
| Button (secondary) | Paper background, Ink text, 1px Ink border; same sizing as primary. Hover: Parchment background and underlined label. Focus and disabled: shared rules. Show action errors as adjacent Rust text. |
| Card (asset or inspection record) | Paper background, 1px Ink border, square corners, 16px padding, and 16px between cards. Use a heading, clearly labeled values, and explicit action links or buttons. The card itself has no hover or focus effect because it is not a control; links and buttons inside use their own states. If its data cannot load, show a Rust error message inside the card. Disabled styling applies only to its controls. |
| Form field | Visible Arial Bold label above the field with an 8px gap. Paper background, Ink text, 1px Ink border, square corners, 8px padding, and a minimum 48px height for single-line controls. Hover: Olive border. Focus: shared outline. Error: Rust border and a specific Rust message below; indicate invalid state and associate the message programmatically. Never use a placeholder as the only label. Disabled: Parchment background, Ink text, and no hover change. Required fields are identified in text. |
| Navigation | Paper top bar below the framed header, with 16px padding and 24px gaps between links. Use the destinations defined in the Plan. Links use Ink; hover adds an underline. Active destination uses Olive, bold text, an underline, and `aria-current="page"` to identify the active page for assistive technologies. Keyboard focus uses the shared 3px Ink outline with a 3px offset to clearly identify the focused link during keyboard navigation. Omit unavailable destinations or show explanatory noninteractive text rather than a misleading link. If a destination fails to load, retain navigation and show a Rust message in the content area. |
| Inline link | Olive, underlined text on Paper or Parchment. Hover: Ink text with a thicker underline. Focus: shared outline. Unavailable actions are explanatory text rather than links without destinations. Errors belong next to the affected content. |
| Status indicator | Written status label with a 1px matching border, square corners, and 8px padding. Use Ink for neutral information, Olive for operational status where defined, Amber for warnings, and Rust for critical problems. Background remains Paper. Include an icon only alongside the label. Indicators are noninteractive, so hover, focus, and disabled states are N/A. If status cannot be determined, show “Status unavailable” in Ink rather than implying readiness. |
| Record table | Paper background, Ink text, bold column headings, and 1px Ink row dividers. Cells use 16px padding. Long content wraps; on narrow screens, contain horizontal scrolling within the table region rather than the entire page. Rows are not controls and have no hover, focus, or disabled state; embedded links/buttons follow their own rules. Empty results use a plain explanatory message; failed loading uses Rust text. |

---

## SVC Self-Check

- [X] **Simple** — 3–7 colors, no more than 2 font families, one spacing scale.
- [X] **Valuable** — every rule would change how a screen gets built; the brand principles actually rule things out.
- [X] **Complete** — every section is filled or marked "N/A because…"; every color meets its contrast target; components include hover, focus, disabled, and error states; the whole team has approved it.

---

## Included source: docs/data-api-design.md

# FieldWorks — Data & API Design

> **When:** Week 3 (Sections 0–2), Week 4 (Sections 3–4) · **Owner:** Architecture Lead (in a team of 4, the Data & API owner) · **Done when:** every item in the SVC Self-Check at the end is true.

> **Version:** 1.2
> **Approved on:** December 14, 2026
>
> **Architecture Lead:** Mustafa Almajmaie — approved
>
> **Product Owner:** William Byers — approved
>
> **Delivery Lead:** Quinn Clayburn — approved
> **Filled-in Example:** `docs/examples/data-api-design-example.md`

This document turns the Spec's nouns into data and its user actions into endpoints. If the built app and this document disagree, this document wins until it's deliberately changed. Unresolved questions go in the Spec's Open Questions.

---


## 0. Database & Storage

**Database:** PostgreSQL (proposed relational database for future implementation, as documented in ADR-00 of `plan.md`).

**Build option:** The P1 prototype uses a simulated backend with browser localStorage. It uses the same entities and field names intended for the future relational database.

**Team-approved localStorage convention (Q1; approved December 2, 2026):** The FieldWorks prototype uses `fieldworks:v1:dataset` as its browser localStorage key. It holds one JSON dataset containing the Asset, ChecklistItem, Inspection, InspectionResult, and Deficiency collections. All stored records use the entity field names defined in Section 1. Validate the complete candidate dataset before one write. If a save fails, retain the draft and last committed dataset; retry an inspection using the same stable Inspection ID. Data normally remains in the same browser between visits unless storage is cleared or unavailable.

**We store:** Registered vehicle and equipment assets, preventive maintenance inspection records, checklist items and results, reported deficiencies, severity classifications, resolution notes, timestamps, and readiness-related information. Readiness is calculated from inspection and deficiency records rather than stored separately.

**We do NOT store:** Passwords, real user authentication credentials, personal identification information, GPS locations, payment information, or unrelated inventory records. The single-user P1 application does not delete submitted inspection or deficiency history.

**Sensitive fields:** None planned. The design uses fictional demonstration data without personal information. Browser localStorage is not secure storage and would not be appropriate for confidential or real operational maintenance records.

**Approved P1 checklist seeds (Q4):** Specification §2 defines six fictional ChecklistItem records, C1–C3 for Vehicle and C4–C6 for Equipment, each with a description. These illustrative records are not approved technical-manual procedures.

---

## 1. Entities

*One table per entity — a thing the app keeps track of, usually a noun from the Spec's scenarios. Every field needs a requirement ID; if no requirement needs it, cut it.*

**Key:** `PK` = identifies each row · `FK → Entity` = points to another entity's PK · `Unique` = no two rows can share this value. For every FK, say what happens when the parent is deleted: **block** it, or **delete** the children too — this is where data gets silently lost if nobody decides.


**Entity: Asset**

| Field | Type | Key | Required? | Req ID |
|---|---|---|---|---|
| id | uuid | PK | Yes | R1 |
| asset_id | text | Unique (trimmed, case-insensitive) | Yes | R1, R3 |
| name | text | | Yes | R1 |
| type | text (Vehicle or Equipment) | | Yes | R1, R2 |
| model | text | | Yes | R1 |



**Entity: ChecklistItem**

| Field | Type | Key | Required? | Req ID |
|---|---|---|---|---|
| id | uuid | PK | Yes | R6 |
| asset_type | text (Vehicle or Equipment) | | Yes | R6 |
| item_code | text | Unique with asset_type | Yes | R6 |
| description | text | | Yes | R6, R7 |

**Checklist seed data mapping:** The fictional checklist records C1–C6 defined in `specification.md` Section 2 map to `ChecklistItem.item_code`, not the UUID primary key `id`. Each record receives its own UUID, uses the specified `asset_type` and `description`, and is selected by asset type. C1–C3 apply to Vehicle assets; C4–C6 apply to Equipment assets.


**Entity: Inspection**

| Field | Type | Key | Required? | Req ID |
|---|---|---|---|---|
| id | uuid | PK | Yes | R9 |
| asset_id | uuid | FK → Asset (on delete: block) | Yes | R9, R11 |
| inspection_date | timestamp | | Yes | R9 |
| status | text (Draft or Submitted) | | Yes | R9, R11 |


**Entity: InspectionResult**

| Field | Type | Key | Required? | Req ID |
|---|---|---|---|---|
| id | uuid | PK | Yes | R7, R9 |
| inspection_id | uuid | FK → Inspection (on delete: block) | Yes | R7, R9, R11 |
| checklist_item_id | uuid | FK → ChecklistItem (on delete: block) | Yes | R6, R7 |
| result | text (Pass, Fail, or N/A) | | Yes | R7 |
| na_reason | text | | Conditional (when N/A) | R7 |

**Entity: Deficiency**

| **Field** | **Type** | **Key** | **Required?** | **Req ID** |
| --- | --- | --- | --- | --- |
| id | uuid | PK | Yes | R8, R9 |
| inspection_id | uuid | FK → Inspection (on delete: block) | Yes | R8, R9 |
| description | text | | Yes | R8 |
| severity | text (Critical or Noncritical) | | Yes | R8, R12, R13 |
| status | text (Open or Resolved) | | Yes | R9, R14, R15 |
| resolution_notes | text | | Conditional (when Resolved) | R14, R15 |
| resolved_at | timestamp | | Conditional (when Resolved) | R14 |
| created_at | timestamp | | Yes | R9 |






---

## 2. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    ASSET ||--o{ INSPECTION : has
    INSPECTION ||--o{ INSPECTION_RESULT : contains
    INSPECTION ||--o{ DEFICIENCY : reports
    CHECKLIST_ITEM ||--o{ INSPECTION_RESULT : includes

    ASSET {
        uuid id PK
        text asset_id UK
    }

    CHECKLIST_ITEM {
        uuid id PK
        text asset_type
        text item_code
    }

    INSPECTION {
        uuid id PK
        uuid asset_id FK
    }

    INSPECTION_RESULT {
        uuid id PK
        uuid inspection_id FK
        uuid checklist_item_id FK
    }


    DEFICIENCY {
        uuid id PK
        uuid inspection_id FK
    }
```

---

## 3. Normalization Check

- [X] **1NF** — Every field contains a single value. All five FieldWorks entities (Asset, ChecklistItem, Inspection, InspectionResult, and Deficiency) are designed to satisfy 1NF. Inspection results and deficiencies are stored as separate records rather than lists within a single field.
- [x] **2NF** — All five FieldWorks entities use a single-column primary key (id). Therefore, no non-key attribute can depend on only part of a composite primary key, and the design satisfies 2NF.
- [x] **3NF** — All five FieldWorks entities are designed to satisfy Third Normal Form. Non-key attributes depend on their entity's key rather than on other non-key attributes. Asset information, checklist items, inspections, inspection results, and deficiencies are stored separately. The Deficiency entity references Inspection through inspection_id, allowing the associated asset to be identified without storing a redundant asset_id. This reduces duplication and prevents inconsistent asset references.

**Intentional exceptions:** *None identified in the current normalized schema*

---

## 4. API Endpoints

| Req ID | Method | Path | Request | Success response | Errors | Who can call it |
|---|---|---|---|---|---|---|
| R1–R5 | POST | `/assets` | `asset_id`, `name`, `type`, `model` | 201 Created; new Asset with generated UUID and Not assessed readiness | 400 invalid fields; 409 duplicate asset ID; 500 save failure | Anyone |
| R4, R13, R17, R21–R23 | GET | `/assets` | Optional `search` and `readiness` filters | 200 OK; matching assets with calculated readiness | 400 invalid filter; 503 data unavailable | Anyone |
| R1, R4, R12, R13, R16, R17 | GET | `/assets/{id}` | Asset UUID in path | 200 OK; asset details, Open deficiencies, and calculated readiness | 404 asset not found; 503 data unavailable | Anyone |
| R6 | GET | `/assets/{id}/checklist` | Asset UUID in path | 200 OK; applicable checklist items for asset type | 404 asset or checklist not found | Anyone |
| R7–R11, R13, R16, R18 | POST | `/assets/{id}/inspections` |`id` (stable Inspection UUID generated once), checklist results, N/A reasons, and descriptions/severities for failed items | 201 Created; submitted Inspection, linked Open deficiencies, and updated readiness; saved together | 400 incomplete or invalid answers; 404 asset not found; 500 save failure | Anyone |
| R11, R12 | GET | `/inspections/{id}` | Inspection UUID in path | 200 OK; saved inspection, checklist results, and linked deficiencies | 404 inspection not found | Anyone |
| R12, R13, R18 | GET | `/assets/{id}/deficiencies` | Asset UUID in path; optional `status` filter | 200 OK; deficiencies found through the asset's inspections | 400 invalid filter; 404 asset not found; 503 data unavailable | Anyone |
| R12, R14-R15 | GET | `/deficiencies/{id}` | Deficiency UUID in path | 200 OK; deficiency details including description, severity, status, resolution notes, and resolved timestamp | 404 deficiency not found; 503 data unavailable | Anyone |
| R14-R16 | PATCH | `/deficiencies/{id}` | `status: Resolved`, nonblank `resolution_notes` | 200 OK; updated deficiency, generated resolution timestamp, recalculated readiness, and remaining critical blockers | 400 invalid note; 404 deficiency not found; 409 already resolved; 500 save failure | Anyone |
| R19, R20 | GET | `/assets/{id}/history` | Asset UUID in path | 200 OK; submitted inspections and resolved deficiency events, newest first | 404 asset not found; 503 history unavailable | Anyone |

**API design notes**

- These endpoints are proposed contracts. The current prototype uses Vue and browser localStorage rather than a live HTTP server.
- "Anyone" means a user of the single-user demonstration prototype. Real authentication and permissions are not implemented; final access rules require team approval under Q2.
- **Readiness calculation:** Readiness is calculated from inspection and deficiency records, not stored separately. Follow the ordered rule in `specification.md` Section 2. Missing, invalid, or unavailable inputs produce "Status unavailable" with an error. Otherwise, any Open Critical deficiency produces "Not ready"; no submitted inspection produces "Not assessed"; only Open Noncritical deficiencies produce "Attention required"; and a submitted inspection with no Open deficiencies produces "Ready". Later passing inspections do not resolve previous Open deficiencies. Mandatory reinspection and inspection expiration are not part of the P1 prototype.
- Deficiencies identify their associated asset through `Deficiency.inspection_id → Inspection.id`, then `Inspection.asset_id → Asset.id`.
- Readiness follows the approved Q3 order in Specification §2: any Open Critical deficiency means Not ready; otherwise, no submitted PMCS means Not assessed; otherwise, any Open Noncritical deficiency means Attention required; otherwise Ready. If required inputs are invalid or unavailable, return Status unavailable with an error.
- Q3 permits the demonstration user to resolve any Open deficiency, including Critical, using a nonblank resolution note. P1 does not require reinspection or inspection expiration; this is not an operational release-to-service policy.
- Inspection submission validates the inspection, checklist results, and deficiencies together before one updated-dataset write. Retain the draft and last committed dataset on failure. Reuse the same stable `Inspection.id` on retry to prevent duplicates.
- No DELETE, severity-edit, correction, or reopen operations are provided in P1. Submitted inspection results and deficiency history are preserved; corrections and reopening are deferred under Q6.
- Optional P3 inspection notes are not included in this API contract until the corresponding field is added to the Inspection entity and approved.

---

## SVC Self-Check

- [x] **Simple**
- [x] **Valuable**
- [x] **Complete** — the database matches ADR-00; every P1 requirement that stores or reads data has its entity and endpoint; every FK has a delete rule; the ERD renders and shows cardinality; the normalization check is done, with any exception explained; every endpoint says who can call it; the team approved it December 14, 2026.

---

## Included source: docs/plan.md

# FieldWorks — Plan

> **When:** Week 3 (Sections 1–2), Week 4 (Sections 3–4) · **Owner:** Architecture Lead (in a team of 4, the Plan owner) · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Version:** 1.1
> **Approved on:** December 14, 2026
> **By:** Architecture Lead — Mustafa Almajmaie
> Product Owner — William Byers
> Delivery Lead — Quinn Clayburn
> **Decision basis:** Specification v1.4 records team approval of Q1–Q4 and Q6 on December 2, 2026, and Q7 on December 3, 2026, with no scope expansion
> **Filled-in Example:** `docs/examples/plan-example.md`

The Spec says *what* to build. The Plan says *how*, in what order, and what might go wrong.

---

## 1. Approach

FieldWorks is a proposed web-based maintenance management system that will allow users to register vehicles and equipment, complete preventive maintenance inspections, record deficiencies, and monitor equipment readiness. The P1 prototype is a single-user, fictional-data demonstration with no login or role-based permissions. It uses Vue for the frontend, a simulated backend, browser localStorage for persistence, and GitHub Pages for hosting. PostgreSQL remains the proposed relational database for future implementation. The system will prioritize asset registration, inspection tracking, deficiency management, and accurate readiness reporting to ensure unresolved critical deficiencies are never displayed as ready for service.

---

## 2. Key Decisions (ADRs)

*An ADR (Architecture Decision Record) is one row per real choice between options. ADR-00 is always your tech stack — decide it first, early in Week 3, because the database goes into `data-api-design.md` Section 0. The course defaults are filled in; change one only for a real reason, and say why in "Why this one."*

| ADR | Decision | Req IDs | Alternatives considered | Why this one |
|---|---|---|---|---|
| ADR-00 | Tech stack — Frontend: Vue, no build (starter skill: collection-template); Backend: Simulated; Database: PostgreSQL (proposed real database), with browser localStorage for prototype persistence; Hosting: GitHub Pages (repo root). | R1–R18, R26–R28 | React instead of Vue; a real backend instead of a simulated backend; MySQL instead of PostgreSQL; server-hosted application instead of GitHub Pages. | Vue follows the course's default frontend approach, while a simulated backend and GitHub Pages avoid the need for server infrastructure during the prototype. PostgreSQL provides a relational design for assets, inspections, and deficiencies. localStorage allows browser-based simulation but does not provide secure shared storage or database transactions.

**Team-approved P1 localStorage convention (Q1; approved December 2, 2026):** The simulated FieldWorks backend uses `fieldworks:v1:dataset` as its browser localStorage key. The key contains one JSON dataset with Asset, ChecklistItem, Inspection, InspectionResult, and Deficiency collections, following the field definitions in `data-api-design.md` Section 1. Validate the complete candidate dataset before a single write; if saving fails, retain the draft and last committed dataset and reuse the stable Inspection ID on retry.

## 3. Screens & Build Order

*Every screen a user sees, plus any non-screen part (such as the data layer), in the order you'll build them — anything you leave out, the agent will invent. Carry over what worked in the Week 3 prototype test. P1 first, one scenario end to end before the next: first the one that shows your data (usually browsing), then the riskiest.*

| # | Screen or part | Route | Shows / does | Req IDs | Priority |
|---|---|---|---|---|---|
| 1 | Data layer | N/A | Define the five entity models; use the approved localStorage key and one-dataset write; validate stored data; provide the fictional, type-specific checklist seeds and reusable prototype notice. | R1-R18, R28 | P1 |
| 2 | Asset List | `/assets` | Display registered assets and readiness; show errors when data cannot be loaded. | R4, R13, R17, R23, R27 | P1 |
| 3 | Asset Registration | `/assets/new` | Register vehicles and equipment; validate required fields, reject duplicate IDs, and retain entries after errors. | R1-R5, R26-R28 | P1 |
| 4 | Asset Detail | `/assets/{id}` | Display saved asset information, initial readiness, and links to PMCS and Open deficiencies. | R4, R12, R13, R17, R26-R28 | P1 |
| 5 | PMCS Inspection | `/assets/{id}/inspections/new` | Display C1–C3 for Vehicles or C4–C6 for Equipment; collect Pass, Fail, or N/A results and required reasons, descriptions, and severities. | R6-R8, R26-R28 | P1 |
| 6 | Inspection Submission and Detail | `/inspections/{id}` | Save the inspection, results, and deficiencies atomically using one stable Inspection ID; retain drafts on failure and preserve submitted records. | R9-R11, R18 | P1 |
| 7 | Readiness Logic | N/A | Apply the approved order: Open Critical → Not ready; no submitted PMCS → Not assessed; Open Noncritical → Attention required; otherwise Ready. Show Status unavailable for invalid or unavailable inputs. | R4, R13, R16-R18, R27 | P1 |
| 8 | Deficiency Resolution | `/deficiencies/{id}` | Let the demonstration user resolve any Open deficiency, including Critical, with a nonblank note; show the resolved ID, updated readiness, and remaining critical issues. No mandatory reinspection; correction and reopening are deferred. | R12, R14-R16, R18 | P1 |
| 9 | Asset History | `/assets/{id}/history` | Show submitted inspections and resolved deficiencies in newest-first order. | R19-R20 | P2 |
| 10 | Search and Filters | `/assets` | Search by asset ID or name and filter by readiness; handle no matches and retrieval errors. | R21-R23 | P2 |
| 11 | Optional Inspection Notes | `/assets/{id}/inspections/new` | Add and validate optional notes once the Inspection schema is approved for this feature. | R24-R25 | P3 |

**Why this order:** Build the data layer and basic asset display first, then complete registration and asset detail as the first P1 scenario. Next, complete the PMCS-to-deficiency-resolution journey with fail-safe readiness calculations before adding P2 history/search and P3 notes.
---

## 4. Risks & Assumptions

| Risk or assumption | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Browser localStorage may be cleared or unavailable, causing loss of prototype data. | Medium | High | Use fictional data, explain storage limitations, validate saves, and maintain test data for recovery. |
| Inspection submission may save incomplete records or fail partway through. | Medium | High | Validate the inspection, results, and deficiencies together; save one updated localStorage dataset; retain the draft until saving succeeds; reuse a stable submission ID to prevent duplicates; and test a forced save failure followed by a retry. |
| Readiness may incorrectly show Ready while a critical deficiency remains Open. | Medium | High | Apply the approved readiness order in Specification §2, show Status unavailable for invalid or unavailable inputs, and test critical-failure scenarios. |
| The single-user prototype could be mistaken for an authenticated operational system. | Medium | High | Implement the approved no-login, fictional-data demonstration only; do not imply production access controls or operational authorization. |
| Fictional checklist examples could be mistaken for approved maintenance procedures. | Medium | High | Use the six type-specific seed records in Specification §2 only as illustrative prototype data; do not present them as technical-manual guidance. |
| GitHub Pages and localStorage cannot provide production database features. | Medium | Medium | Clearly label the prototype and document PostgreSQL as the proposed future database. |
| Team implementation may take longer than expected. | Medium | Medium | Prioritize P1 features, test each workflow, and defer P2/P3 features if needed. |
---

## SVC Self-Check
- [x] **Simple** — the approach reads in under a minute; each ADR states one decision.
- [x] **Valuable** — every ADR and screen has a requirement ID; every "Why this one" names a real trade-off, not "it was easier."
- [x] **Complete** — ADR-00 names the full stack, starter skill, and database; every P1 requirement is covered by a screen or part; P1 comes first, one scenario end to end at a time; every risk has a mitigation; the team approved it December 14, 2026.

---

## Included source: docs/tasks.md

# FieldWorks — Tasks

> **When:** Week 5 draft, retained for Weeks 6–8 · **Owner:** Delivery Lead — Quinn Clayburn · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Status:** Team-approved validation baseline; final-test progress is recorded in the task statuses below
>
> **Approved on:** December 3, 2026 **by:** Delivery Lead — Quinn Clayburn · Architecture Lead — Mustafa Almajmaie · Product Owner — William Byers
>
> **Filled-in Example:** `docs/examples/tasks-example.md`

Tasks break the Plan into small steps you can build and check one at a time.

---

## 1. Task List

*One row per task, P1 first, in the Plan's build order. A good task starts with a verb, can be finished in under a day, and has a one-sentence "Done when" check that says where to look (a file, the browser console, or a screen). When a task completes a requirement, its Done when is that requirement's acceptance test; groundwork tasks get their own concrete check. T0 is filled in, because every build starts by scaffolding the app.*

| ID | Task | Priority | Traces to (R# / ADR) | Depends on | Done when | Status |
|---|---|---|---|---|---|---|
| T0 | Scaffold the app from the collection-template skill | P1 | ADR-00 | — | The template's sample pages open in the browser | Done |
| T1 | Implement the Asset, ChecklistItem, Inspection, InspectionResult, and Deficiency data models | P1 | R1–R18, ADR-00 | T0 | Each model uses the field names and relationships in Data & API Section 1 | Done |
| T2 | Implement localStorage persistence | P1 | R1–R18, ADR-00 | T1 | Fictional fixture data persists across refreshes and browser restarts in the same browser unless localStorage is cleared or unavailable | Done |
| T3 | Validate stored data and handle retrieval errors | P1 | R17, R23, R27, ADR-00 | T2 | The data layer returns an explicit retrieval error when stored data is invalid or unavailable | Done |
| T4 | Build the reusable prototype notice component | P1 | R28, ADR-00 | T2 | The shared component presents the R28 disclosure: fictional data, no login, current-browser storage, and retention limits | Done |
| T5 | Build the Asset List | P1 | R4, R13, R17, R23, R27 | T2, T3 | Valid fixture data displays registered assets and readiness; a failed read shows a text retrieval error and Retry action | Done |
| T6 | Build Asset Registration and required-field validation | P1 | R1–R3, R26–R28 | T2, T3, T4 | R1–R3 acceptance tests pass: one valid asset saves once, invalid fields are rejected, and duplicate IDs are rejected regardless of surrounding spaces or letter case; the R28 notice is visible | Done |
| T7 | Preserve registration values and handle save failures | P1 | R2, R5, R26–R28 | T6 | R5 acceptance test passes: forced save failure reports no success and retains every entered value for retry | Done |
| T8 | Build Asset Detail | P1 | R4, R12, R13, R17, R26–R28 | T4, T5, T6 | New assets show Not assessed; Open deficiencies display their required fields and a link to the originating inspection; an Open Critical deficiency shows Not ready on the list and detail; the R28 notice is visible. Verify link activation in T15 | Done |
| T9 | Build the PMCS Inspection screen | P1 | R6, R26–R28 | T4, T8 | R6 acceptance test passes: V-001 and configured C1–C3 checklist items appear without E-001 associations; the R28 notice is visible | Done |
| T10 | Validate inspection answers and Not applicable reasons | P1 | R7, R26–R27 | T9 | R7 acceptance test passes: unanswered items or N/A entries without reasons remain unsaved and receive identified errors | Done |
| T11 | Validate failed-item deficiency details | P1 | R8, R26–R27 | T10 | R8 acceptance test passes: failed items require a nonblank description and Critical or Noncritical severity | Done |
| T12 | Submit inspection, results, and deficiencies atomically | P1 | R9, R11, R18 | T11 | R9 acceptance test passes: one stable Inspection ID, linked InspectionResult records, and one Open Deficiency per failed item save together in one updated localStorage dataset | Done |
| T13 | Prevent partial inspection saves and retain the draft | P1 | R10, R11 | T12 | R10 acceptance test passes: forced failure leaves no partial records and retry saves one complete inspection and deficiency set | Done |
| T14 | Implement fail-safe readiness calculation | P1 | R4, R13, R16–R18, R27 | T5, T8, T12 | Fixtures verify the full order: Open Critical → Not ready; no submitted PMCS → Not assessed; Open Noncritical → Attention required; otherwise Ready. Invalid or unavailable inputs show Status unavailable, and all remaining Open deficiencies are counted | Done |
| T15 | Build Inspection Detail | P1 | R11, R12 | T8, T12, T14 | R11 acceptance test passes, and following an R12 originating-inspection link from Asset Detail opens the matching read-only Inspection Detail; no UI action edits or deletes submitted answers | Done |
| T16 | Build Deficiency Detail and Resolution | P1 | R12, R14–R16, R18, R26–R27 | T14, T15 | R14–R16 acceptance tests pass: blank or whitespace-only notes show validation errors and leave the deficiency Open; successful saves preserve history and show the resolved ID, updated readiness, and remaining critical issues; failed saves retain the note and leave the deficiency Open | Done |
| T17 | Apply keyboard, focus, and text-based status behavior | P1 | R26, R27 | T5–T16 | R26–R27 acceptance tests pass: P1 controls are keyboard operable and readiness, validation, and retrieval errors remain understandable without color | Done |
| T18 | Test the complete P1 journey | P1 | R1–R18, R26–R28 | T4, T5–T17 | A fresh fixture run covers registration, PMCS, deficiency reporting and resolution, readiness recalculation, save failure and retry, and the R28 notice on registration, detail, and PMCS screens | Done |
| T19 | Build Asset History | P2 | R19, R20 | T15 | R19–R20 acceptance tests pass with newest-first events and retrieval-failure retry | Not started |
| T20 | Build Asset Search and readiness filters | P2 | R21–R23 | T14 | R21–R23 acceptance tests pass for combined filters, no matches, and retrieval-failure retry | Not started |
| T21 | Test the 100-asset P2 performance fixture | P2 | R29 | T5 | R29 acceptance test passes across five warmed-up measurements of no more than 3 seconds each | Not started |
| T22 | Add optional inspection notes | P3 | R24, R25 | T12 | R24–R25 acceptance tests pass at zero, 1,000, and 1,001 characters | Not started |

**Status values:** Not started · In progress · Done · Blocked (Q#). A blocked task must have the corresponding question in the Specification's Open Questions.

---

## 2. Cross-Check

| Req ID | Data & API | Plan | Task(s) |
|---|---|---|---|
| R1 | Asset entity; `POST /assets` | #1 Data layer; #3 Asset Registration | T1, T6 |
| R2 | Asset fields; `POST /assets` 400 error | #3 Asset Registration | T6, T7 |
| R3 | Unique trimmed/case-insensitive `asset_id`; 409 error | #3 Asset Registration | T6 |
| R4 | Asset readiness in `GET /assets` and `GET /assets/{id}` | #2 Asset List; #4 Asset Detail; #8 Readiness Logic | T5, T8, T14 |
| R5 | `POST /assets` 500 save failure | #3 Asset Registration | T7 |
| R6 | ChecklistItem; `GET /assets/{id}/checklist` | #5 PMCS Inspection | T9 |
| R7 | InspectionResult `result` and `na_reason`; 400 error | #5 PMCS Inspection | T10 |
| R8 | Deficiency description/severity; 400 error | #5 PMCS Inspection | T11 |
| R9 | Inspection, InspectionResult, and Deficiency; atomic submission | #6 Inspection Submission and Detail | T12 |
| R10 | Stable submission ID and atomic save/retry behavior | #6 Inspection Submission and Detail | T13 |
| R11 | Submitted-record preservation | #6 Inspection Submission and Detail | T12, T15 |
| R12 | `GET /assets/{id}/deficiencies`; `GET /deficiencies/{id}` | #4 Asset Detail; #7 Deficiency Resolution | T8, T15, T16 |
| R13 | Open Critical deficiency readiness | #2 Asset List; #4 Asset Detail; #8 Readiness Logic | T5, T8, T14 |
| R14 | `PATCH /deficiencies/{id}` resolution fields | #7 Deficiency Resolution | T16 |
| R15 | Blank or whitespace-only resolution note; 500 save failure | #7 Deficiency Resolution | T16 |
| R16 | Resolution readiness recalculation and confirmation | #7 Deficiency Resolution; #8 Readiness Logic | T14, T16 |
| R17 | Status unavailable for invalid or unavailable inputs | #2 Asset List; #4 Asset Detail; #8 Readiness Logic | T3, T5, T8, T14 |
| R18 | Preserve prior Open deficiencies | #6 Inspection Submission and Detail; #8 Readiness Logic | T12, T14, T16 |
| R26 | Cross-cutting keyboard behavior | #3–#7 interactive screens | T17 |
| R27 | Text readiness and validation errors | #2–#8 screens | T3, T17 |
| R28 | Prototype notice and retention disclosure | #1 Data layer; registration, asset detail, and PMCS screens | T4, T6, T8, T9, T18 |
| ADR-00 | Vue, collection-template, localStorage, GitHub Pages | Plan Approach | T0–T4 |

**Result:** All P1 requirements are traced; no P1 task lacks a requirement or ADR; P1 tasks precede P2/P3 tasks; readiness is implemented before Deficiency Resolution.

---

## 3. Gap Log

| What the agent got wrong or guessed | Which document & section caused it | Fix applied | Fixed in re-run? |
|---|---|---|---|
| Selected `FieldWorks` as the localStorage key prefix; no key-naming rule is specified. | Data & API Design §0 (build option/persistence) and Plan §2 (ADR-00) specify localStorage but not a key prefix. | Specification v1.3 records the team-approved `fieldworks:v1:dataset` convention. Plan ADR-00 and Data & API Design §0 now reflect it. The December 6 rerun used the approved key and one dataset. | Yes |
| Left `checklistItems.json` empty because no complete seed records were specified, despite the Spec's C1–C3 demonstration checklist; descriptions and asset-type assignments remain unspecified. | Specification §4 (acceptance-test setup and R6) names C1–C3; Specification §5 Q4 leaves checklist content/assignment pending; Data & API Design §1 requires `asset_type` and `description`. | Specification §2 now defines six fictional seed items and type assignments. The December 6 rerun loaded C1–C3 for the Vehicle fixture. | Yes |
| Treated invalid-severity handling as fully resolving R17 while retrieval failures still displayed generic load errors instead of “Status unavailable.” | Specification §4 R17 and Style Guide §4 (Status indicator). | Asset List and Asset Detail retain the last successfully loaded asset context when a later data read fails, show “Status unavailable” with the read error, and recalculate readiness after recovery; invalid-severity handling remains covered. Source documents remain unchanged. The December 6 rerun did not force a retrieval failure, so this gap remains unverified. | No |
| Asked whether Asset ID is an existing organizational identifier or user-assigned and what guidance the form should display; the team had not decided. | Specification §5 Q4 left the identifier source and form instructions open during the Week 6 run. | Specification v1.3 records the guidance. The December 6 rerun displayed it and rejected ` v-001 ` as an existing duplicate. | Yes |
| T8's R12 click-through check depends on the Inspection Detail view, but T15 builds that view later; the task order and dependencies do not say whether T8 should add a placeholder or defer verification. | Tasks §1 T8 Done when maps to the full R12 acceptance test, while T15 depends on later T12/T14; Plan §3 places Inspection Submission and Detail after Asset Detail. | Updated Tasks §1: T8 verifies the link; T15 verifies the read-only click-through. The rerun opened the submitted inspection and linked deficiency details. | Yes |
| T8 traces R13, but its Done when covers only R4/R12 while T14 owns full readiness logic; the required Open Critical status is unclear before T14. | Tasks §1 T8 and T14; Plan §3 Asset List, Asset Detail, and Readiness Logic; Specification §0 Principle 3 and §4 R13; Q3 was open in §5 during the Week 6 run. | Updated Tasks §1: T8 checks Open Critical → Not ready; T14 checks the full order. The rerun kept `Not ready` while another critical deficiency remained Open. | Yes |
| T9 requested C1–C3 descriptions and asset-type assignment; the specification names the test item codes but does not define descriptions or confirm Equipment checklist applicability. | Specification §4 acceptance-test setup/R6 and §5 Q4; Data & API Design §1 requires ChecklistItem `asset_type` and `description`; Tasks §1 T9. | Specification §2 now defines the fictional Vehicle and Equipment seeds. The rerun displayed C1–C3 descriptions for V-001. | Yes |
| T4 appears before T6, T8, and T9 in the task list but depends on all three, so it cannot be completed in strict list order. | Tasks §1 T4 dependency column and task ordering. | Updated Tasks §1: T4 follows T2 and T6/T8/T9 depend on it. The rerun showed the notice on registration, detail, and PMCS. | Yes |
| T12 requires one updated localStorage dataset and a stable retry ID, but the documents do not specify the physical storage representation; Q1 was pending during the Week 6 run. | Specification §5 Q1; Data & API Design §4 inspection-submission notes; Tasks §1 T12. | Specification v1.3 records the single-dataset and stable-ID decisions. The rerun saved one inspection and two linked deficiencies together. | Yes |
| T14 needs a full readiness order, but the proposed rule in Specification §2 was not approved under Q3 during the Week 6 run. | Specification §2 proposed readiness rule and §5 Q3; Tasks §1 T14; Data & API Design §4 readiness notes. | Specification v1.3 records the approved order. The rerun showed `Not assessed` before PMCS and `Not ready` while Critical remained Open. | Yes |
| T16 needs to resolve deficiencies, but the documents leave unclear who may resolve Critical deficiencies and whether repair requires reinspection. | Specification §5 Q3; Specification §4 R14–R16 and Data & API Design §4 define resolution fields/behavior but not authority or reinspection gates; Tasks §1 T16. | Specification v1.3 records single-user authority and no reinspection gate. The rerun resolved an Open Critical deficiency and preserved the remaining blocker. | Yes |
| PMCS forced save failure replaced the draft form instead of preserving visible entered answers for retry. | Tasks §1 T13, R10; Specification §4 R10 and Q1 persistence/retry behavior. | The PMCS retains answers and uses a stable Inspection ID. The December 6 rerun submitted C1/C2 Critical Fail, C3 Pass, and both linked deficiencies together, but did not force a PMCS save failure; this gap remains unverified. | No |

---

## 4. Build Notes

- **Live URL:** [FieldWorks on GitHub Pages](https://quinnclayburn.github.io/Fall26SysDesignTeam6/#/assets). App version: commit `cf03a11` (`Build final FieldWorks P1 app`).
- **Simulated:** R1–R18 and R26–R28 use fictional fixture data and browser `fieldworks:v1:dataset` storage. Login and role permissions are omitted; save/load failures are controlled browser test conditions.
- **T0–T17 status (2026-12-16):** Quinn confirmed these tasks were completed across prior sessions. The detailed result of every individual final-build check is not recorded here.
- **T18 person-run (2026-12-15):** Quinn tested fresh Incognito fixture asset V-T18-01. Registration, detail, and PMCS showed the R28 notice. C1 Critical Fail and C2 Noncritical Fail were saved with C3 Pass; forced save failure retained the form and left counts unchanged (3 assets, 0 inspections/results/deficiencies), then retry saved the inspection and both deficiencies. Resolving the Critical issue changed readiness to Attention required; resolving the Noncritical issue changed it to Ready with no Open deficiencies. Mustafa completed the independent team review; see [T18 person-run evidence](https://github.com/quinnclayburn/Fall26SysDesignTeam6/blob/main/docs/evidence/T18/person-acceptance.md).
- **Not built:** P2 tasks T19–T21 and P3 task T22.

---

## 5. Changelog

| Version | Date | Change |
|---|---|---|
| v11 | 2026-12-16 | Recorded Quinn's confirmation that T0–T17 were completed in prior sessions and updated their statuses. |
| v9 | 2026-12-15 | Recorded the fresh-fixture T18 person-run against app commit `cf03a11`; updated the live URL and marked T18 In progress pending teammate review. |
| v10 | 2026-12-16 | Mustafa completed the independent T18 review, and T18 was marked Done. |
| v8 | 2026-12-06 | Recorded December 6 browser-rerun evidence for the Week 6 gaps and completed validation Build Notes. External P1 acceptance remains pending. |
| v7 | 2026-12-03 | Clarified the shared prototype-notice component and per-screen dependencies; added the T8 Critical-readiness check and assigned full inspection-link click-through verification to T15; made T14 readiness outcomes explicit; aligned R13/R28 cross-checks and reconciled gap-log fixes with the approved specification decisions. |
| v6 | 2026-11-19 | Moved the prototype notice to T4 and placed it in build order after the PMCS screen. Reorganized the task list into sequential P1, P2, and P3 numbering. Retained explicit resolution, storage-failure, and readiness checks. |
| v5 | 2026-11-19 | Split the previous persistence task into separate persistence, retrieval-validation, and prototype-notice tasks. Added explicit whitespace, failed-save, and remaining-critical-blocker checks to T16. |
| v4 |  | Refined P1 task boundaries and save-failure coverage. |
| v3 |  | Updated task dependencies and cross-check entries. |
| v2 |  | Expanded the task list from the Plan's screen and build order. |
| v1 |  | Added the initial FieldWorks task draft. |

---

## SVC Self-Check

- [x] **Simple** — each task is one verb-led action with a one-sentence, screen- or browser-console-based Done when check.
- [x] **Valuable** — every task traces to a requirement or ADR.
- [x] **Complete** — every P1 requirement has a task; P1 tasks come first in build order; the cross-check has no empty cells; the team approved the baseline before the Week 6 build; gaps receive fixes or documented reasons; Build Notes are completed for the Week 8 build and T18 person-run evidence.
