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

