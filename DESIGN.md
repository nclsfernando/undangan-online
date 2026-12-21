---
version: 1.0
name: Undangan Online Design System
description: Proposed neutral, modular design system for a multi-event invitation SaaS. Validate with user testing before treating tokens as final.
colors:
  background: "#F8F7F4"
  surface: "#FFFFFF"
  surfaceMuted: "#F0EEE9"
  text: "#242321"
  textMuted: "#6B6964"
  border: "#E4E0D8"
  primary: "#6C5CE7"
  primaryHover: "#5748C9"
  accent: "#D9A441"
  success: "#21845B"
  warning: "#B7791F"
  danger: "#C44545"
typography:
  fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
  headingFamily: "Plus Jakarta Sans, Inter, sans-serif"
  bodySize: "14px"
  bodyLineHeight: 1.6
  headingWeight: 700
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
rounded:
  sm: "6px"
  md: "10px"
  lg: "16px"
  xl: "24px"
omitted:
  - section: motion
    reason: "Motion values remain to be validated; use restrained transitions and respect reduced-motion preferences."
---

# Design System

## 1. Design principles
**Status: proposed.** The product serves personal celebrations and professional events. The interface should feel trustworthy, calm, inclusive, and easy to operate on mobile. Keep organizer tools functional and data-dense without making guest invitations look like admin dashboards.

- Mobile-first; guest invitation is optimized for phone screens.
- Neutral base palette with event-level theme customization.
- Clear hierarchy, readable type, accessible contrast, and obvious actions.
- Templates are modular, not culturally prescriptive.
- Distinguish public invitation pages from authenticated organizer interfaces.

## 2. Color roles
Use semantic tokens from YAML. Primary is for key actions and active navigation; accent is decorative/highlight only. Success, warning, and danger communicate state and must not be used as decoration. Event owners may customize invitation colors within contrast-safe limits. Do not let tenant themes override platform admin safety/status colors.

## 3. Typography
Use Inter for interface/body and Plus Jakarta Sans for headings (proposed). Use fluid responsive type scale, comfortable line height, and avoid long all-caps copy. Support Unicode scripts; verify font fallback for non-Latin and right-to-left languages before enabling those locales.

## 4. Layout and responsive behavior
- Guest page: single-column content, readable max width, full-width media within container, sticky/obvious RSVP CTA only when it does not obscure content.
- Organizer dashboard: desktop sidebar + content; collapse to mobile navigation on narrow screens.
- Forms: group related fields, show labels and validation near controls, preserve entered values on errors.
- Tables: provide mobile-friendly cards or horizontal scrolling with clear headers.
- Suggested breakpoints: 640px, 768px, 1024px, 1280px; treat as implementation proposals.

## 5. Elevation, shapes, and surfaces
Prefer subtle borders and restrained shadows over stacked floating cards. Use consistent radius tokens. Surface contrast and spacing should establish hierarchy. Avoid excessive gradients, glass effects, and decorative animation.

## 6. Motion and feedback
Motion is not yet formally specified. Use short transitions for hover/focus/expand, never make essential content depend on animation, and honor `prefers-reduced-motion`. Provide visible loading, empty, success, and error states.

## 7. Voice and content
Use concise, friendly Bahasa Indonesia by default, with clear English localization later. Prefer action labels such as “Simpan draft”, “Pratinjau”, “Terbitkan undangan”, “Impor tamu”, and “Mulai check-in”. Explain limits before payment. Avoid religious or cultural wording unless selected by the customer.

## 8. Core components
- Button: primary, secondary, destructive, text; default/hover/focus/disabled/loading.
- Form field: label, hint, required, error, disabled.
- Event card: title, event type, date, publication/expiry state.
- Guest row: name, group, quota, delivery state, RSVP, check-in.
- RSVP control: attending, not attending, tentative.
- QR status: valid, checked-in, duplicate, invalid, expired.
- Status badge: semantic state with text, not color alone.
- Data table: sorting/filtering/pagination and empty state.
- Invitation section: reorderable, hideable, editable, responsive.
- Dialog/drawer: confirmation and focused task flows.

## 9. Accessibility
Target WCAG 2.2 AA. Ensure keyboard navigation, visible focus, semantic headings/labels, text alternatives for meaningful images, sufficient contrast, reduced motion, and non-color-only status cues.

## 10. Do and don't
- Do provide preview before publishing.
- Do show package limits before checkout.
- Do provide manual check-in fallback.
- Do keep guest data private.
- Don't expose guest lists publicly.
- Don't force a religion, ritual, language, or event format.
- Don't autoplay audio without clear user control.
- Don't use motion or color as the only way to communicate state.
