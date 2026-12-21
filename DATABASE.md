# Database Design

## 1. Principles
Relational schema proposal for a multi-tenant event platform. Names are illustrative; final types, indexes, constraints, and ORM mapping depend on the selected stack.

## 2. Core entities
| Entity | Purpose | Key fields / relationships |
|---|---|---|
| users | Login identity | id, email, password_hash, status, created_at |
| organizations | Tenant/workspace | id, name, slug, branding, status |
| memberships | User role per tenant | organization_id, user_id, role, status |
| plans | Product catalog | id, code, billing_model, duration, limits, features |
| subscriptions | Organizer subscription | organization_id, plan_id, status, period_start, period_end |
| events | One event | organization_id, owner_id, type, title, slug, event_date, status, expires_at |
| event_staff | Event-specific access | event_id, user_id, role, gate_id |
| invitation_templates | Reusable layouts | id, name, event_type, schema, preview_asset |
| invitation_sections | Event content blocks | event_id, type, content_json, position, visibility |
| guests | Individual/family/group invitee | event_id, group_id, display_name, contact, quota, token_hash, delivery_status |
| guest_groups | Household/grouping | event_id, name, max_quota |
| rsvp_responses | Guest response | guest_id, status, attendee_count, answers_json, responded_at |
| qr_credentials | QR/ticket token | guest_id, token_hash, status, expires_at |
| checkins | Attendance log | event_id, guest_id, staff_id, gate_id, checked_in_at, result |
| payment_orders | Package checkout | organization_id, event_id nullable, plan_id, amount, currency, status |
| payment_transactions | Provider transaction | order_id, provider, provider_reference, status, paid_at |
| media_assets | Uploaded media metadata | organization_id, event_id, storage_key, mime_type, size |
| event_messages | Announcements/reminders | event_id, channel, recipient_scope, status, sent_at |
| audit_logs | Sensitive activity history | organization_id, actor_id, action, target_type, target_id, metadata |
| data_exports | Generated report tracking | event_id, requested_by, status, file_key, expires_at |

## 3. Relationship overview
- User ↔ Organization through Membership (many-to-many).
- Organization → Events (one-to-many).
- Organization → Subscriptions (one-to-many over time).
- Event → Guests, Sections, Staff, Media, Orders, and Check-ins (one-to-many).
- Guest → RSVP responses and QR credentials (one-to-many; enforce active credential rules).
- Guest → Guest Group (many-to-one, optional).

## 4. Constraints and indexes
- Unique organization slug; unique event slug within agreed routing scope.
- Unique membership (organization_id, user_id).
- Unique QR token hash.
- Index events(organization_id, status, event_date), guests(event_id, normalized_name), RSVP(guest_id), checkins(event_id, checked_in_at).
- Use foreign keys and appropriate cascade/restrict rules.
- Store monetary amounts as integer minor units plus currency.
- Store timestamps in UTC; render in event timezone.
- Avoid storing raw QR secrets; hash opaque tokens.
- Do not store card data; payment provider handles it.

## 5. Privacy and retention
Guest contact and RSVP data are personal data. Restrict access by tenant and event role, define retention periods, log exports, and support deletion/anonymization policies. Do not expose guest lists to other invitees.
