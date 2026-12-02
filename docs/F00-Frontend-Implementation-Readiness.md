# F00 — Frontend Implementation Readiness

**Project:** Tennis-Xpress V2  
**Roadmap:** P10 — Frontend Implementation Roadmap  
**Record type:** Implementation-readiness checklist and decision register  
**Status:** Ready for Review

## Document baseline

For this project, P01–P14 are treated as approved baselines, regardless of their status labels in the Word documents.

Decisions explicitly marked as open or deferred inside those documents remain unresolved until recorded as decided here or through the change-control process. Do not treat an approved document as having decided an issue it lists as pending.

## F00 checklist

- [x] **Task 1:** Review the frontend page inventory against the functional requirements.
- [x] **Task 2:** Map each major frontend workflow to its backend feature and API endpoints.
- [x] **Task 3:** Identify missing or unstable API contracts.
- [x] **Task 4:** Identify unresolved business rules that affect the interface.
- [x] **Task 5:** Confirm the intended frontend technology stack.
- [x] **Task 6:** Confirm the monorepo and workspace conventions.
- [x] **Task 7:** Establish frontend implementation and testing conventions.
- [x] **Task 8:** Define how feature completion and approval will be recorded.

## Task 1 — Page inventory coverage

P09’s page inventory covers the major functional areas in P02, including public discovery, accounts, seller workflows, checkout and orders, messaging and reviews, administration, support, education, and privacy actions.

The following details need explicit attention during the relevant feature work because the page inventory does not call them out clearly:

- Notification preference controls.
- Seller availability messages.
- Reporting accounts, listings, messages, and reviews.
- Return actions and states.
- Operational handling of security incidents.

## Task 2 — Frontend-to-backend dependency map

P09 frontend workflows depend on the API groups specified in P07:

| Frontend workflow | P07 API area |
| --- | --- |
| Authentication and account management | `/api/v1/auth`, `/api/v1/users` |
| Product discovery and storefront browsing | `/api/v1/products`, `/api/v1/stores`, `/api/v1/categories` |
| Seller applications and store management | `/api/v1/seller-applications`, `/api/v1/stores` |
| Listings, variants, inventory, and images | `/api/v1/products`, `/api/v1/products/:productId/variants`, `/api/v1/uploads` |
| Promotions and wishlist | `/api/v1/promotions`, `/api/v1/wishlists` |
| Cart, checkout, and payments | `/api/v1/cart`, `/api/v1/checkout`, `/api/v1/payments` |
| Orders, fulfilment, and refunds | `/api/v1/orders`, `/api/v1/refunds` |
| Messaging and reviews | `/api/v1/conversations`, `/api/v1/reviews` |
| Notifications and support | `/api/v1/notifications`, `/api/v1/support` |
| Reports, disputes, and education | `/api/v1/reports`, `/api/v1/disputes`, `/api/v1/education` |
| Administrative workflows | P07 administrative endpoint groups under `/api/v1/admin` and relevant resource APIs |

These are planned contracts, not implemented routes. The backend currently implements only `GET /api/v1/health`.

## Task 3 — Missing or unstable API contracts

P07 defines API areas for the major workflows. The following contract details remain unresolved or may change:

- Payment provider, supported instruments, allocation, fees, and provider-specific behavior.
- Refund authorization, deadlines, partial-refund policy, and provider behavior.
- Promotion calculation, stacking, duration, and conflict handling.
- Dispute evidence, review process, outcomes, and escalation.
- Review aggregation and editing limits.
- Notification event catalogue and preference rules.
- Support staffing, priorities, service targets, and support-role permissions.
- Some endpoint names and order operations may be refined during implementation.

Confirm the affected contract before building frontend behavior that relies on it.

## Task 4 — Unresolved interface-affecting business rules

The following decisions can change interface fields, actions, status labels, or user guidance:

- Exact role permissions.
- Seller application fields and duplicate-application rules.
- Initial category tree and category-specific attributes.
- Listing edits that require reapproval.
- Inventory reservation duration, expiry, and concurrent-purchase handling.
- Purchase limits and cart-validation behavior.
- Inquiry-based versus immediate-purchase rules.
- Direct-payment receipt declarations and customer notifications.
- Payout release conditions and timing.
- Order transitions, cancellation, and return eligibility.
- Dispute evidence, outcomes, and escalation.
- Review eligibility timing, duplicate prevention, editing, and removal.
- Popular-product calculation.
- Privacy retention and account-deletion outcomes.
- Support categories, assignment, statuses, and escalation.
- Image formats, dimensions, sizes, and storage limits.

Resolve each decision before implementing dependent interface behavior. Do not infer a permanent business rule from a temporary UI choice.

## Task 5 — Frontend technology stack

The intended frontend stack specified by P05 and P09 is:

- React with TypeScript.
- Vite.
- Tailwind CSS v4.
- React Router.
- TanStack Query for server state.
- Vitest and appropriate integration and end-to-end testing tools.

Project-level decisions already recorded include Node.js 24.22.2, npm workspaces, and TypeScript 6.0.x. Exact frontend library versions and the browser end-to-end testing tool remain to be selected during the relevant setup work.

## Task 6 — Monorepo and workspace conventions

**Confirmed convention:** Add `frontend` as a second npm workspace alongside `backend`. Keep each application in its own package and use root scripts to delegate shared commands to the appropriate workspace, following the existing backend script pattern.

**Status:** Confirmed by the user.

## Task 7 — Frontend implementation and testing conventions

**Confirmed conventions:**

- Organize frontend code around feature modules, creating feature folders as needed rather than scaffolding all planned features in advance.
- Separate route pages, layouts, shared components, API access, forms, and shared utilities by responsibility.
- Place tests beside the source they cover, using `*.test.ts` or `*.test.tsx`.
- Keep shared test setup and helpers outside `src`, under `frontend/tests/`.
- Use Vitest for unit, component, and integration tests. Select any browser end-to-end tool when required by its milestone.
- Use TanStack Query for server-owned state and keep the backend authoritative for permissions, prices, inventory, and transaction states.
- Follow root TypeScript, ESLint, and Prettier conventions.
- Include accessible and responsive behavior as part of feature implementation and verification.

**Status:** Confirmed by the user.

## Task 8 — Completion and approval tracking

Track each milestone using P10’s states:

- Not Started
- In Progress
- Blocked
- Ready for Review
- Approved
- Complete

Record milestone ID and name, requirements covered, backend dependencies, completed tasks, files changed, tests and results, known defects, outstanding decisions, and approval status.

A milestone is not Complete merely because coding has finished. Mark it Complete after its completion criteria are met and the user approves it.

Use this F00 readiness record as the precedent for later frontend milestone records. At each working session, record the current milestone and task; at session end, update progress, unresolved issues, and the next task.

**Status:** Tracking approach agreed.

## Current repository and verification

- The repository uses npm workspaces and currently includes the `backend` workspace.
- A `frontend` workspace has not yet been created.
- The backend currently implements the system health route only; feature API groups in P07 are planned.
- No frontend files or source code were changed while completing F00 planning tasks.
- No tests or frontend checks were run as part of this document review.