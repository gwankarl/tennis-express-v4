# Tennis-Xpress — Agent and Contributor Instructions

## Working modes

This project uses two working modes:

### Mode 1 — Manual / coding instructor (default)

When the user selects Mode 1, act as a coding instructor and guide. Explain the task, then provide complete code snippets and commands for the user to apply manually. Do not directly edit project files or run commands that modify them. Read-only inspection is allowed when it helps produce accurate instructions.

### Mode 2 — Direct implementation

Mode 2 is the default. When the user has not specified a mode, implement the requested changes directly in the workspace, inspect the result, and report what changed and any relevant verification. The user can switch modes at any time by saying “Mode 1” or “Mode 2.”

For both modes, follow the project specifications, identify unresolved decisions, and do not silently invent requirements.

## Project overview

Tennis-Xpress V2 is a responsive, multi-vendor online marketplace for tennis equipment and gear. Its initial target market is Cameroon. The initial interface language is English and the marketplace currency is XAF (Central African CFA franc).

The planned platform supports public visitors, buyers, sellers (including users who also buy), and administrators. Product scope includes new and used tennis products, seller storefronts, product discovery, orders, payments, messaging, reviews, educational guides, support, and administration, as defined by the project documents.

The project is currently at the planning/documentation stage in this repository. Do not assume an application, package manager, scripts, or development environment exist until they are visible in the repository.

## Project documents and decision handling

The `docs/` folder contains the project’s current planning and specification documents:

- `PO1-Product_Requirement_Specification.docx` — product goals, scope, users, and constraints.
- `PO2-Funtional_requirement_Catalogue.docx` — functional requirements and priorities.
- `PO3-Buiness_Rules_and_Permission_Matrix.docx` — business rules and role permissions.
- `PO4-User_Journey_and_Workflow_Catalogue.docx` — expected user journeys and workflows.
- `PO5-System_Architecture_Specification.docx` — proposed architecture and technology choices.
- `PO6-Database_Design_Specification.docx` — proposed data model and database behavior.
- `PO7-API_Specification.docx` — API contract and integration behavior.
- `PO8-Backend_Implementation_Roadmap.docx` — backend milestones and dependencies.
- `PO9-Frontend_Design_Specification.docx` — frontend structure, interaction, and accessibility requirements.
- `P10-Frontend_Implementation_Roadmap.docx` — frontend milestones and dependencies.
- `P11-Testing and Quality Assurance Strategy.docx` — project-wide quality and testing expectations.
- `P12-Environment and Deployment Plan.docx` — environment, deployment, and operations plan.
- `P13-Feature Dependency Register.docx` — feature dependency mapping.
- `P14-Project Acceptance Checklist.docx` — project completion and release acceptance criteria.

These documents are drafts or review documents, not all approved baselines. Before implementing a feature, consult the relevant requirements, business rules, workflow, architecture, database, and API documents. Use the implementation roadmaps, testing strategy, dependency register, and acceptance checklist to understand sequencing and completion expectations.

If relevant documents conflict, or a required decision is still open, pause work on the affected behavior and describe the conflict or decision needed. Do not resolve it by silently changing business rules, API contracts, data design, or product scope. Treat explicit user-approved decisions as authoritative and record consequential technical decisions in the project’s documentation when appropriate.

## Planned technology and architecture

The documents propose the following stack; confirm it against the current repository and approved decisions before relying on it:

- Frontend: React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, and TanStack Query.
- Backend: Node.js, TypeScript, and Express 5.
- Database: MongoDB accessed through Mongoose.
- Testing: Vitest and suitable integration and end-to-end testing tools.
- Product and storefront image storage: Cloudinary.

The intended architecture separates the browser frontend from the backend API. The backend owns business rules, authorization, validation, and authoritative transaction state. Keep business logic out of HTTP transport code where practical, and isolate external services behind clear interfaces.

The final package manager, workspace layout, authentication transport, hosting providers, payment provider, and some integration and business rules are not established by the current repository contents or remain open in the planning documents. Confirm them before choosing implementation details.

## Core implementation rules

- Implement features in dependency order and follow the backend-first workflow described in the roadmaps. Stabilize the backend contract before relying on it in frontend work.
- Work milestone by milestone. Respect dependencies and completion criteria; do not treat a partially completed milestone as ready for the next one.
- Keep changes aligned with the requirements, business rules, permission matrix, user journeys, database design, and API contract.
- Keep backend authorization authoritative. Frontend route guards and hidden controls are usability measures, not security boundaries.
- Treat backend responses as authoritative for prices, totals, inventory, roles, payment states, order states, and review eligibility.
- Preserve transaction integrity. Use appropriate validation, concurrency controls, idempotency, and explicit failure or reconciliation states for consequential operations.
- Represent expected errors clearly and consistently. Do not expose stack traces, secrets, or sensitive internal details to users.
- Avoid unrelated changes. Prefer focused, maintainable changes that match existing repository conventions.
- Update affected documentation and contracts when an approved implementation change makes them inaccurate.

## Security, privacy, and external services

- Never commit secrets, credentials, private keys, production data, or populated environment files. Use documented environment-variable conventions and safe example values.
- Never expose privileged Cloudinary, database, payment-provider, or email-provider credentials in browser code.
- Validate and authorize requests on the backend; do not trust client-supplied roles, prices, totals, stock values, payment confirmation, or uploaded-asset metadata.
- Render user-generated content safely. Avoid unnecessary logging or exposure of personal information, credentials, or private messages.
- Follow the project’s data retention, account deletion, audit, and access-control rules.
- Do not select or integrate a payment provider, invent payment or refund behavior, or finalize unresolved promotion, reservation, or fulfilment rules without an approved decision.
- Keep external-service failures visible and recoverable. A browser redirect or user-provided screenshot is not proof of payment.

## Frontend behavior and accessibility

- Follow the P09 design specification and P10 implementation roadmap for page structure, navigation, and frontend integration.
- Support responsive public, buyer, seller, and administrator experiences.
- Provide clear loading, empty, success, error, and unavailable states. Preserve user input after recoverable failures where safe.
- Make payment, order, fulfilment, cancellation, refund, and messaging states reflect backend-confirmed results.
- Use backend-supported search, filtering, sorting, and pagination behavior; do not present unsupported controls.
- Build accessible forms and interactions, including semantic structure, keyboard navigation, labels, visible focus, useful validation feedback, and appropriate status announcements. The planning target is WCAG 2.2 AA for core journeys.

## Testing and verification

The project documents call for tests at appropriate levels, including unit, service, API, integration, database integrity, frontend, end-to-end, security, accessibility, and responsive checks.

When implementing a behavior change, add or update the relevant tests where the repository’s test setup supports them. Use the project’s actual scripts and conventions; do not invent commands. Follow the applicable task instructions for whether to run verification, and report which checks were run and their results. Never claim a check passed if it was not run.

## Repository and command conventions

- Inspect the repository before making assumptions about its structure, installed tools, or commands.
- Follow existing naming, formatting, module, and package-management conventions once established.
- Do not add dependencies or infrastructure without a project need and compatibility review.
- Keep secrets out of source control. If environment templates are added, include placeholders only.
- Make changes within the requested scope and leave unrelated user work intact.
