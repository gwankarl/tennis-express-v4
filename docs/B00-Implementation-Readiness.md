# B00 — Backend Implementation Readiness

**Project:** Tennis-Xpress V2  
**Roadmap:** P08 — Backend Implementation Roadmap  
**Record type:** Implementation-readiness checklist and decision register  
**Status:** B00 findings recorded; proceed to B01 after confirming the selected repository conventions.

## Document baseline

For this project, P01–P14 are treated as approved baselines, regardless of their status labels in the Word documents.

Decisions explicitly marked as open or deferred inside those documents remain unresolved until recorded as decided here or through the change-control process below. Do not treat an approved document as having decided an issue it lists as pending.

## B00 checklist

- [x] **Task 1:** Review P01–P07 for consistency.
- [x] **Task 2:** Inspect the repository and identify the intended backend directory.
- [x] **Task 3:** Confirm the high-level architecture and database approach.
- [x] **Task 4:** Review open decisions in P03, P06, and P07.
- [x] **Task 5:** Identify decisions affecting authentication, data structure, payments, inventory, and order workflows.
- [x] **Task 6:** Record the technology baseline and dependency choices.
- [x] **Task 7:** Confirm the testing strategy and required development tools.
- [x] **Task 8:** Establish change control for future design changes.

## Task 1 — P01–P07 consistency review

The documents align on the core direction:

- Tennis-Xpress is a multi-vendor tennis-equipment marketplace initially serving Cameroon.
- English is the initial interface language and XAF is the marketplace currency.
- Seller capabilities require approval.
- The backend owns authorization, business rules, and authoritative transaction state.
- A multi-seller checkout may create separate seller orders while retaining the relationship to the overall checkout and payment.
- Inventory, payment, and order operations must account for concurrency, retries, and failure recovery.

The following items require consistent decisions before implementing affected features:

1. P01 leaves implementation choices open, while P05 proposes an architecture and later planning documents specify additional technology details. This record establishes the initial technology baseline below.
2. Authentication is described generally in P02; P05 leaves the session-versus-token design to an authentication decision.
3. P06 describes XAF amounts in minor units, while P07 allows the API convention to be finalized later. Use one representation consistently in storage and API responses; decide this before implementing monetary data.
4. P01 and P07 distinguish ordinary listing edits from significant edits requiring approval, but the exact field list and previous-version behavior are not finalized.
5. Payment provider, fees, allocation, payouts, refunds, and inventory reservation expiry are unresolved and must be decided before their dependent features are implemented.
6. P06 identifies Cloudinary as the image service, while upload authorization details and asset lifecycle rules still require decisions.

## Task 2 — Repository and backend directory

The repository inventory showed the project `docs/` directory and no existing backend source or package setup. No existing backend layout needs to be preserved.

**Intended backend directory:** `backend/` at the repository root.  
**Status:** Target directory; create it during B01, not B00.

B01 should establish the backend package, source layout, configuration, scripts, and setup instructions. The exact package manager and runtime conventions are recorded below.

## Task 3 — Architecture and database approach

The selected high-level architecture is a **modular monolith**:

- A React frontend communicates with the backend through a versioned REST API over HTTPS.
- The backend is a single deployable Node.js application using TypeScript and Express.
- Backend business capabilities are organized into modules with clear ownership and responsibilities.
- The frontend does not connect directly to the database.
- The backend enforces permissions and owns business rules and authoritative transaction data.

**Database:** MongoDB is the primary database, accessed through Mongoose. Collections have clear owning modules. MongoDB ObjectIds are the recommended internal identifiers; external identifiers remain distinct.

## Task 4 — Open decisions reviewed

The open decisions in P03, P06, and P07 were reviewed. They remain open until resolved for the relevant feature.

P03 decision areas include:

- Reservation duration and expiry; late, partial, or failed payments.
- Cameroon payment provider and instruments; seller payouts; fees; refunds.
- Cancellation, returns, order states, fulfilment, and delivery rules.
- Significant listing edits; category attributes; purchase limits.
- Review eligibility, duplicate reviews, and seller rating calculations.
- Support workflow, data retention, audit history, seller appeals, promotions, inquiry-based purchasing, payment reconciliation, receipt confirmation, administrator access to private records, and whether support staff need a separate role.

P06 deferred database decisions include:

- Authentication-related schemas; order, payment, and refund states.
- Reservation release and transaction boundaries.
- Payment references and combined-payment allocation.
- Category and brand workflows; Cloudinary upload and asset cleanup.
- Search and indexing; promotion calculations; review uniqueness and ratings.
- Retention, audit access, background processing, index selection, money conventions, and wishlist storage and limits.

P07 open API decisions include:

- Authentication details and state enumerations.
- Product and category validation; significant listing edits; upload limits.
- Reservation expiry, order quantities, and checkout limits.
- Payment provider, payment verification, allocation, fees, payouts, refunds, and reconciliation.
- Cancellation, returns, receipt confirmation, delivery options, and promotions.
- Review rules, administrator access to private messages, support targets, retention, idempotency, search behavior, rate limits, and API documentation tooling.

## Task 5 — Decisions affecting core backend workflows

| Area               | Decisions that affect implementation                                                                                                   | Resolve before                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Authentication     | Session or token approach; expiry, refresh, revocation, and related records. Keep seller approval distinct from general account roles. | B03 authentication                        |
| Database structure | State models, money representation, transaction boundaries, retention, and durable event handling.                                     | The affected schema or persistence work   |
| Payments           | Provider and payment methods; trusted confirmation; combined-payment allocation; fees, payouts, refunds, and reconciliation.           | B10–B12 checkout, payment, and order work |
| Inventory          | Reservation expiry, concurrency-safe updates, release behavior, and purchase limits.                                                   | Inventory and checkout implementation     |
| Order workflows    | Seller-order and item transitions; rejection, partial fulfilment, cancellation, refunds, delivery changes, and receipt confirmation.   | B10–B12 checkout, payment, and order work |

Do not implement affected behavior based on an undocumented assumption. Resolve each decision before beginning the feature that depends on it.

## Task 6 — Technology and dependency baseline

| Component                 | Selected baseline                          |
| ------------------------- | ------------------------------------------ |
| Node.js runtime           | **24.22.2**                                |
| Package manager           | npm                                        |
| Backend framework         | Express 5                                  |
| Language                  | TypeScript 7                               |
| Database                  | MongoDB 8.x                                |
| ODM                       | Mongoose 9                                 |
| Test runner               | Vitest 5                                   |
| Isolated database testing | `mongodb-memory-server`, where appropriate |

Commit `package-lock.json` in B01 to record the exact resolved package versions. Confirm the selected MongoDB deployment supports required database features. Do not assume packages are already installed; the repository currently has no backend package setup.

## Task 7 — Testing strategy and development tools

Use layered testing:

- Unit and service tests for business logic.
- API and integration tests for request handling, validation, permissions, and response contracts.
- Isolated database tests for persistence, data integrity, concurrency, and transaction behavior.
- End-to-end tests for critical marketplace workflows.
- Security, accessibility, responsive, performance, reliability, backup, and restoration checks.

Use mocks or controlled sandboxes for external services. Do not run uncontrolled live payment transactions.

B01 must configure formatting, linting, type-checking, test, and build scripts. The specific formatter and linter are not selected in this record and must be chosen during B01. P11 mentions existing Vitest coverage tooling and `mongodb-memory-server`; because no application package setup was present in the repository inventory, treat them as planned tools until verified.

## Task 8 — Change-control process

When work reveals a conflict or a proposed change to a requirement, business rule, architecture, provider choice, dependency, database or API contract, implementation order, or milestone acceptance criteria:

1. Pause the affected work.
2. Record the reason and the affected documents, features, and milestones.
3. Assess dependency, data, API, security, testing, and rework impacts.
4. Recommend a resolution.
5. Obtain the user’s approval for material changes.
6. Update the relevant specification, roadmap, dependency register, and contracts.
7. Resume implementation against the updated baseline.

Do not bypass dependencies or introduce undocumented business rules. Routine implementation details that stay within the established baseline do not need a change request.

Use this change-request record when needed:

```text
Change ID:
Date:
Proposed change:
Reason:
Affected documents:
Affected features or milestones:
Dependency, data, and API impact:
Security, testing, and rework impact:
Recommended resolution:
Decision: Pending / Approved / Rejected
Approved by:
Documents updated:
```
