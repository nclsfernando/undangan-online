---
version: alpha
name: Project Design System
description: Replace this starter metadata and token set with verified project brand and UI decisions.
omitted:
  - section: motion
    reason: "Define motion tokens when the product has an approved motion language."
---

# Design System

This document follows the Google Labs Code `google-labs-code/design.md` format. YAML tokens are machine-readable normative values; Markdown prose explains the rationale and how to apply them. Starter metadata is not an approved brand system. Replace it with verified project decisions and label proposals clearly.

## Overview

Describe brand personality, target audience, product context, intended emotional response, and visual principles. Distinguish existing brand constraints from proposed direction.

## Colors

Describe palette roles, semantic meaning, contrast intent, and theme behavior. Define actual tokens in the YAML front matter above. Include only confirmed or explicitly proposed values.

## Typography

Explain the type hierarchy and readability strategy. Define tokens using supported properties such as `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, and `fontVariation`.

## Layout

Describe grid, content widths, spacing rhythm, density, and responsive behavior. Define spacing tokens in YAML. Record breakpoints in prose if they are not represented by tokens.

## Elevation & Depth

Explain how hierarchy is communicated through surfaces, borders, shadows, and layering, or explain why the design is intentionally flat.

## Shapes

Describe the shape language. Define corner radius tokens under `rounded` in YAML.

## Motion & Micro-interaction

Describe interaction feedback, transition intent, easing, and reduced-motion behavior. If motion is intentionally not defined, keep the `omitted` reason in front matter. If motion tokens are added, remove the omission.

## Voice & Content Strategy

Define terminology, capitalization, tone, labels, helper text, empty states, error messages, and calls to action.

## Components

Document component roles, variants, states, and implementation references. Define supported component tokens under `components` in YAML. Use inline code external references such as `@src/components/Button.tsx` when useful.

## Do's and Don'ts

List concrete visual and interaction rules. Mark each as approved or proposed. Avoid generic AI-looking layouts and decorative effects without product rationale.
