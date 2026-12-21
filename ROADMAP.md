# Product Roadmap

Roadmap is phased by dependency and risk; dates are intentionally not committed until stack, capacity, and business decisions are confirmed.

## Phase 0 — Product validation and foundation
- Interview individuals, WO/EO, seminar organizers, and check-in staff.
- Validate pricing, event frequency, guest volume, and required integrations.
- Decide tenant model, roles, retention, package limits, and payment approach.
- Select stack, hosting, database, storage, and deployment workflow.
- Define threat model and privacy requirements.

## Phase 1 — MVP
- Authentication and organization/tenant setup.
- Event CRUD, type selection, editable responsive templates.
- Event details, media basics, preview, unique slug, publish/expiry.
- Guest CRUD/import, personalization, group/quota, unique guest link.
- RSVP and organizer dashboard.
- QR generation, one-time check-in, manual search.
- Per-event package checkout and verified payment status.
- Basic export, audit trail, tenant isolation, backups.

## Phase 2 — Organizer operations
- Subscription billing and multi-event quotas.
- Team invitations and event-scoped staff permissions.
- Shared templates, event duplication, branding.
- Reminder scheduling, advanced reports, guestbook.
- Better media management and storage limits.

## Phase 3 — Integrations and event features
- Official WhatsApp/SMS provider integration.
- Ticketing/payment gateway for paid events and donation flows.
- Session selection, waitlist, certificates, live-stream links.
- Custom domains, multilingual/RTL support.
- Offline check-in and conflict-safe synchronization.

## Release gates
Before public launch:
- Tenant isolation and authorization tests pass.
- Payment webhooks are signed, verified, and idempotent.
- QR replay/duplicate tests pass.
- Data export/deletion and retention behavior documented.
- Mobile performance and accessibility reviewed.
- Backup restore and incident procedures tested.
