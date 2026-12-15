# FieldWorks — Weekly Status

> **When:** End of every week  
> **Owner:** Quinn, Delivery Lead (everyone contributes)  
> **Done when:** This week's entry is added at the top and synced before the weekly deadline.
>
> **Filled-in Example:** `docs/examples/weekly-status-example.md`

This is the one file the instructor checks each week. Each entry should be brief enough to read in approximately one minute.

---

## Week 9 — December 15, 2026

- **Done:**
  - Quinn Clayburn (Delivery Lead): Ran the P1 app build and deployed FieldWorks to GitHub Pages. Live URL: https://quinnclayburn.github.io/Fall26SysDesignTeam6/#/assets. The deployed app is commit `cf03a11` (`Build final FieldWorks P1 app`).
  - Quinn: Performed the fresh-fixture T18 person-run and recorded the results and screenshots in [T18 person-run evidence](./evidence/T18/person-acceptance.md). T18 remains In progress pending teammate review.
- **Next:**
  - Team: Review the T18 evidence and update the task status after independent review.
  - William Byers and Quinn: Complete Q5 external research and update the Specification's E1–E4 evidence table.
- **Blockers:** T18 teammate review and Q5 external research evidence remain outstanding.
- **Open questions:** Q5 research evidence remains open.
- **AI use:** Copilot assisted with the T18 test guidance and evidence write-up; Quinn performed and reviewed the person-run.
- **Change request:** None. No scope expansion.
- **Instructor response:** ___

---

## Week 8 — December 9, 2026

- **Done:**
  - Will Byers: Completed the local P1 contingency implementation. Its Build Notes report 9/9 automated browser test groups and a browser-restart persistence check. Integration into the official build remains pending.
  - Mustafa Almajmaie (Architecture Lead): Committed architecture updates for the localStorage convention, inspection retry behavior, readiness calculation, and checklist mapping; reported the revisions ready for final review.
  - Quinn Clayburn (Delivery Lead): Completed the Week 7 browser rerun recorded in Tasks and merged the upstream document changes into `main` on December 9. Reviewed Will's contingency; Copilot-assisted browser smoke checks covered registration, Critical → Not ready, and deficiency resolution.
- **Next:**
  - Quinn, Mustafa, and Will: Reconcile the remaining document inconsistencies, confirm and integrate the contingency, perform the required person-checks against the approved documents, and verify the live GitHub Pages URL.
  - Quinn: Complete any remaining T0/final-build checks in the repository root and update Build Notes.
  - William and Quinn: Recruit at least three external participants, collect E1–E3, run and document E4, and update the Specification's evidence table.
- **Blockers:** Contingency integration, team manual acceptance, document alignment, and Q5 external research remain outstanding. The contingency is local and unpublished.
- **Open questions:** Q5 research evidence remains open.
- **AI use:** Copilot assisted with merge review and a limited browser smoke check; no task status or approval was changed.
- **Change request:** None. No scope expansion or deployment; contingency integration awaits team agreement.
- **Instructor response:** ___

---


## Week 7 — December 6, 2026

- **Done:**
  - William Byers (Product Owner): The team approved the Specification's Q1–Q4 and Q6 decisions on December 2. On December 3, the team approved Q7's current P1 journey, scope, assumptions and acceptance criteria without scope expansion; Specification v1.6 records these decisions and the aligned document approvals. Q5 research evidence remains unrecorded.
  - Mustafa Almajmaie (Architecture Lead): Updated Plan v1.1 and Data & API Design v1.2 to align with the approved P1 decisions; the team approved both revisions on December 3.
  - Quinn Clayburn (Delivery Lead): Updated Tasks v7 to align with the Week 6 gap responses; the team approved it on December 3. On December 6, an AI browser rerun confirmed the key P1 journeys and Tasks v8 records rerun evidence.
- **Next:**
  - Quinn and team: Perform the remaining person-check of the rerun, or repeat it from T0 in a clean `validation/` session if formal fresh-context evidence is required.
  - William and Quinn: Complete Q5 research by recruiting at least three external participants, recording E1–E3, running/documenting E4, and updating the Specification's evidence table. Do not treat the T18 validation exercise as a substitute.
- **Blockers:** The browser rerun is supporting evidence, not final team acceptance. Q5 research evidence remains unrecorded, and a fresh from-T0 agent rerun was not started in this session.
- **Open questions:** Q1–Q4, Q6, and Q7 are resolved by team approval; Q5 research evidence remains open.
- **AI use:** Quinn used VS Code Copilot to compare the Week 7 status with the example and guide and to help draft and revise the entry. Quinn reviewed and directed the revisions.
- **Change request:** None recorded; the v1.2 draft proposes clarifications without claiming an approved scope change.
- **Instructor response:** *jLyst: Approved*

---

## Week 6 — November 26, 2026

- **Done:**
  - Quinn Clayburn (Delivery Lead): Coordinated the Part A validation build through T17 in the ignored `validation/` folder. Reviewed agent reports and manually checked T16 resolution behavior and T17 keyboard, readiness, validation, and retrieval-error behavior. Added 11 documented gaps to Section 3 of `docs/tasks.md`; task statuses remain unchanged.
- **Next:**
  - Quinn and team: Review the 11 gap entries and assign document owners to resolve decisions and update/approve source documents before the Week 7 rerun.
  - Team: After source documents are updated and approved, start a fresh agent session, clear `validation/`, rerun the P1 tasks from T0, and mark each gap's “Fixed in re-run?” field Yes or No.
- **Blockers:** Q1–Q7 remain unresolved or pending team approval, so final P1 acceptance remains blocked. The Part A choices for Q1 and Q3 are temporary validation approaches, not approvals.
- **Open questions:** Q1–Q7 remain unresolved or pending confirmation, covering persistence/retry, authentication/identity, readiness/deficiency rules, checklist and asset requirements, user research, correction workflows, and final P1 approval.
- **AI use:** The VS Code Copilot agent supported the Part A validation build. Copilot assistance helped review agent reports and guide browser checks; Quinn reviewed the results. Task statuses were not changed.
- **Change request:** No scope change. Consolidated 11 staged gap entries into Section 3 of `docs/tasks.md` and removed the separate staging file. No task statuses were changed.
- **Instructor response:** *jLyst: Approved*

---

## Week 5 — November 19, 2026

- **Done:** Quinn Clayburn (Delivery Lead): Drafted and organized the final task list in `docs/tasks.md`, including P1/P2/P3 priorities, dependencies, Done when checks, statuses, and the changelog. 
- William Byers (Product Owner): Reviewed the P1 journey and remaining product decisions for task readiness. 
- Mustafa Almajmaie (Architecture Lead): Provided technical revisions for task sequencing, localStorage persistence, retrieval errors, readiness, prototype disclosure, and P2/P3 ordering. The team completed the P1 cross-check against the Specification, Data & API Design, and Plan.
- **Next:** 
- William: Confirm remaining product decisions for Q1–Q4 and provide approval. 
- Quinn: Obtain team approval, update task statuses after decisions are resolved, and prepare for the Week 6 validation build. 
- Mustafa: Finalize the technical interpretation of resolved questions and update the affected architecture documents before implementation. The team: Re-run and verify the P1 cross-check after document changes.

- **Blockers:** P1 approval remains blocked by unresolved open questions Q1–Q7 and pending team approval.

- **Open questions:** Q1–Q4 cover persistence and retries, authentication and identity, readiness and deficiency rules, and PMCS checklists and asset requirements. Q5–Q7 cover participant research and prototype testing, correction workflows, and final P1 approval.

- **AI use:** Built-in VS Code Copilot compared the task draft with `docs/tasks.md` and helped organize the task list, cross-check, template sections, and changelog. The team reviewed and owns every task, trace, and status.

- **Change request:** None.

- **Instructor response:** *jLyst: Approved*

---

## Week 4 — November 12, 2026

- **Done:**
 - William Byers (Product Owner):  Reviewed the Week 4 design updates and clarified the remaining product rules related to readiness, deficiency resolution, and checklist requirements.
- Quinn Clayburn (Delivery Lead): Reviewed the updated architecture documents and coordinated the Week 4 status update.
- Mustafa Almajmaie (Architecture Lead): Updated the Data & API Design and Plan documents to reflect the normalized schema, ERD adjustments, API endpoints, and build-order revisions. This included removing the redundant asset_id from the Deficiency entity and confirming 1NF/2NF/3NF compliance.
- **Next:**
  - **William:** Resolve the remaining product decisions on persistence/retry behavior, authentication and identity, and readiness/deficiency rules before final approval.
  - **Quinn:**  Finalize the remaining approvals and prepare for Week 5 task planning
  - **Mustafa:** Complete the final architecture revisions and confirm the design remains consistent with the specification
 
- **Blockers:** No blocker to continuing design work, but final approval remains pending for Q1–Q4 and the remaining prototype assumptions.

- **Open questions:** Q1–Q4 remain open: persistence and retry behavior; authentication and identity; readiness and deficiency rules; and PMCS checklist and asset requirements.

- **AI use:**  Mustafa used ChatGPT to review the normalization logic and ERD updates before validating them against the specification. Quinn used built-in VS Code Copilot to check the weekly status against the template and prior entries.

- **Change request:**  Updated the Data & API and Plan documents to reflect the revised normalization and design logic; no broader functional scope change is recorded.

- **Instructor response:** *jLyst: Approved*

---

## Week 3 — November 05, 2026

- **Done:**
 - William Byers (Product Owner):  Editable FieldWorks storyboard covering registration, PMCS, failed saves, readiness, and deficiency resolution; test script and observation templates; design walkthrough from four perspectives; local specification v1.1 draft with refined R16 and Q4.
- Quinn Clayburn (Delivery Lead): Reviewed the project documents and prepared this weekly status update.
- Mustafa Almajmaie (Architecture Lead): Completed and committed the technical approach and ADR-00 in docs/plan.md, along with the database/storage decisions, five entities, and ERD in docs/data-api-design.md. Reviewed the entity definitions and requirement IDs against our specification.

- **Next:**
  - **William:** Review the architecture documents and work with Mustafa to resolve product questions.
  - **Quinn:**  Continue reviewing documents, track decisions for approvals, and coordinate the remaining review.
  - **Mustafa:** Complete Plan Sections 3–4 (screens/build order and risks/assumptions) and Data & API Sections 3–4 (normalization and API endpoints); address feedback on atomic saves/retries, identity, and resolution rules.
  - **Team:** Conduct the planned interviews and record findings; these have not yet been completed.
 
- **Blockers:** Design work can continue. Q1–Q4 remain unresolved and block final P1 acceptance sign-off. User interviews and prototype testing remain outstanding.

- **Open questions:** Q1–Q4 remain open: persistence and failure/retry behavior; authentication and identity; readiness and deficiency rules; and PMCS checklists and asset requirements. Q5–Q7 also remain open, covering user research, correction workflows, and team approval.

- **AI use:** Mustafa used ChatGPT to assist with database-design review, requirement mapping, and Mermaid troubleshooting, then checked the results against the specification. Quinn used built-in VS Code Copilot to review the weekly status update to match template.

- **Change request:** The specification was refined based on the design walkthrough; no broader functional scope change is recorded.

- **Instructor response:** jLyst, Approved

---

## Week 2 — October 29, 2026

- **Done:**
 - William Byers (Product Owner):  Drafted the FieldWorks specification, including scope, scenarios, requirements, and acceptance tests. Updated it to align the readiness wording with the Style Guide.
- Quinn Clayburn (Delivery Lead): Prepared the Style Guide draft and the weekly status update.
- Mustafa Almajmaie (Architecture Lead): Reviewed the specification and Style Guide for technical feasibility and suggested clarifications on unavailable readiness status and keyboard navigation. William made the agreed revisions.

- **Next:**
  - **William:** Work with Mustafa to resolve specification questions Q1–Q4 and confirm the product rules needed for P1 design.
  - **Quinn:**  Coordinate the Week 3 document review, track decisions and remaining questions, and update the weekly status.
  - **Mustafa:** Complete Plan Sections 1–2, including ADR-00, and Data & API Sections 0–2, using the team’s decisions on persistence, identity, readiness, and checklists.
 
- **Blockers:** No blocker to starting Week 3 design. Q1–Q4 remain unresolved and block final P1 acceptance sign-off.

- **Open questions:** Q1–Q4 remain open: persistence, authentication and identity, readiness and deficiency rules, and PMCS checklists and asset requirements. Q5–Q7 are also open in the specification, covering user research, correction workflows, and team approval

- **AI use:** Used built-in VS Code Copilot to check for inconsistencies or insufficiencies in the weekly-status update.

- **Change request:** Minor consistency and accessibility clarifications to align the specification and Style Guide; no functional scope change.

- **Instructor response:** jLyst, Approved.


---

## Week 1 — October 22, 2026

- **Done:**
  - **William Byers (Product Owner):** Prepared the FieldWorks business case (`docs/business-case.md`) and Section 0 Constitution (`docs/specification.md`). Established the initial project scope around vehicle and equipment maintenance, inspections, deficiency tracking, and readiness reporting.
  - **Quinn (Delivery Lead):** Created the team GitHub repository, coordinated team responsibilities, and reviewed the initial project drafts.
  - **Mustafa (Architecture Lead):** Assigned architecture responsibilities; technical feasibility review remains pending.

- **Next:**
  - **William:** Develop the problem statement, scope, and initial user scenarios for the Week 2 specification.
  - **Quinn:** Coordinate Week 2 assignments, maintain weekly status updates, and track project progress.
  - **Mustafa:** Review technical feasibility, evaluate the proposed implementation approach, and contribute to Week 2 requirements.

- **Blockers:** None currently preventing progress. Architecture review remains pending.

- **Open questions:** None formally recorded in the specification at this stage.

- **AI use:** None.

- **Change request:** None.

- **Instructor response:** jLyst: Approved, 10/23/2026.

---

*(Add each new week above the previous one.)*
