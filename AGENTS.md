# AGENTS.md — Undangan Online

## Project purpose
Build a reliable, inclusive, mobile-first digital invitation and event-management SaaS. The platform supports one-off event customers and organizer tenants (WO, EO, companies, communities). Product documentation is defined in `research.md`, `PRD.md`, `flow.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATABASE.md`, `BUSINESS-MODEL.md`, and `ROADMAP.md`.

## Instruction priority
Follow platform/system safety requirements first, then explicit user instructions, this file, applicable Cursor rules, relevant installed Agent Skills, and existing project conventions. Read more-specific `AGENTS.md` files before editing affected directories.

## Mandatory working principles
1. Inspect the repository, current implementation, dependencies, scripts, and relevant docs before making assumptions.
2. Discover available skills and agents in the current environment. Read the full instructions of selected skills before applying them.
3. Preserve existing behavior and design decisions unless the task requires a change.
4. Make the smallest complete change; avoid unrelated refactors.
5. Verify with real tests, lint, type checks, builds, or manual checks where available.
6. Report changed files, checks actually run, checks not run, and remaining risks.
7. Communicate with the user in Indonesian unless requested otherwise.

## Anti-Slop contract
- No placeholder/stub production code, fake metrics, fake testimonials, invented API endpoints, speculative integrations, or hardcoded demo content presented as real data.
- No generic AI-generated dashboard patterns: avoid repetitive metric-card grids, gratuitous gradients/glows, oversized empty hero sections, random icon decoration, and arbitrary animations.
- Do not add features beyond the approved PRD or current user request. If requirements are missing, record the uncertainty or ask before implementing consequential behavior.
- Inspect existing components, routes, tokens, data contracts, and package scripts before editing. Reuse existing patterns where appropriate.
- Verify third-party APIs, SDKs, payment providers, and messaging integrations against current official documentation. Do not invent methods, webhook fields, or provider behavior.
- Never swallow errors. Handle loading, empty, success, validation, permission, network, and failure states explicitly where relevant.
- Do not add dependencies unless their benefit is clear and compatibility is checked.
- Do not claim a test/build/deployment passed unless it was actually executed successfully.
- For changes spanning more than five files, or touching authentication, tenant isolation, database schema, payments, or personal data, present a concise plan and wait for user approval before implementation.

## Product-specific invariants
- Every tenant-owned record and API operation must be scoped and authorized server-side. Never rely on client-side hiding for tenant isolation.
- Guest lists and personal invitation links must not expose another guest's data.
- QR credentials must be opaque and non-guessable; duplicate check-in must be handled safely and consistently.
- Payment status must be verified server-side using the provider's documented webhook/signature process. Never trust a client redirect as proof of payment.
- Do not store payment card data directly.
- Guest contact details, RSVP, photos, location, and gift information are private data. Minimize collection and enforce access, retention, export, and deletion rules.
- Invitation templates must remain editable and culturally/religiously neutral by default. Never force a particular ritual, greeting, language, or visual symbol.
- Do not autoplay audio. Provide clear user controls.
- Do not present unverified WhatsApp/SMS, offline check-in, custom-domain, or payment integrations as implemented.

## Frontend and Ponytail
For frontend implementation, responsive behavior, component architecture, and accessibility, discover whether the Ponytail Agent Skill is actually installed and accessible. If available, read its complete `SKILL.md` and follow the applicable workflow. If unavailable, continue using these project rules and established frontend engineering practices; do not claim Ponytail was used or create a fake local skill.

Preserve the approved design direction in `DESIGN.md`. Inspect the existing framework and components before choosing implementation patterns. Build mobile-first and verify phone, tablet, and desktop layouts. Include keyboard access, semantic markup, visible focus, reduced-motion support, and appropriate loading/empty/error/success states.

## Standard workflow
### Understand and plan
- Read relevant product docs and source files.
- Identify the actual user goal, scope, constraints, data flow, and acceptance criteria.
- For multi-file or high-risk changes, provide a plan before editing.

### Design and implement
- Follow `DESIGN.md`; do not invent a new visual identity without approval.
- Reuse components and tokens; keep business logic, data access, and presentation appropriately separated.
- Validate untrusted input and enforce authorization on the server.
- Protect secrets; never commit credentials or real personal data.

### Verify and report
- Run relevant project checks that exist.
- Review the diff for regressions, accidental changes, accessibility, privacy, and security issues.
- State precisely what changed, what was tested, what could not be tested, and what remains uncertain.

**Think before changing files. Inspect before assuming. Discover before selecting. Read skills before applying them. Test before claiming success.**
