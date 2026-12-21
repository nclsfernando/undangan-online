# System Architecture

## 1. Architecture goals
Build a multi-tenant SaaS where individual customers can buy one event and organizer accounts can manage multiple events. The design below is a logical proposal; framework, hosting, and vendor choices are not yet approved.

## 2. Logical modules
- **Web application:** public landing/pricing, invitation renderer, organizer dashboard, staff check-in UI.
- **Identity & access:** authentication, organization membership, roles, sessions.
- **Tenant & event service:** organizations, events, publication, slug, expiry.
- **Invitation service:** templates, sections, themes, media references.
- **Guest service:** import, groups, personalized links, quotas.
- **RSVP service:** response, plus-ones, custom questions, capacity.
- **Check-in service:** opaque QR tokens, validation, idempotent check-in, staff assignment.
- **Billing service:** plans, entitlements, invoices, payment provider adapter, webhook verification.
- **Notification service:** email initially; WhatsApp/SMS provider adapters later.
- **Reporting & audit:** exports, activity logs, operational metrics.

## 3. Multi-tenant boundary
Organization is the tenant boundary. Every tenant-owned record must carry an organization identifier directly or through a validated parent relation. All reads and writes must enforce tenant scope server-side. A user can belong to multiple organizations with different roles. Platform admin access is separately audited.

## 4. Suggested deployment shape
Browser → HTTPS application/API → application modules → relational database.
Media uploads go to private object storage and are served through controlled public/private URLs. Background jobs handle reminders, imports, exports, and webhook retries. A cache/queue may be added when measured load justifies it.

## 5. External integrations
- Payment provider: checkout/session + signed webhook; never trust client redirect alone.
- Email: transactional invitations/reminders if enabled.
- WhatsApp/SMS: only via approved provider and opt-in/consent flow.
- Maps: external map link/embed, avoid unnecessary location collection.
- Analytics/monitoring: privacy-aware event and error telemetry.

## 6. Security and reliability
- Enforce authorization on every API operation.
- Use opaque, high-entropy guest and QR tokens; store hashes where practical.
- Make payment webhook processing and check-in idempotent.
- Rate-limit login, RSVP, imports, and public endpoints.
- Validate file type/size and scan uploads where available.
- Keep secrets in environment/secret manager, never in repository.
- Back up database and test restore procedures.
- Maintain audit logs for role, billing, publication, and data export/deletion changes.

## 7. Technology decisions
**Not decided.** Select frontend, backend, database, hosting, queue, and storage after evaluating developer familiarity, operational cost, scale, security, and maintainability. Do not treat this document as a framework commitment.
