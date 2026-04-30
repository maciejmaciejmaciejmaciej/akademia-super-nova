# hero38

## Status

- registry status: implemented
- block version: 1
- current renderer mapping: `Hero38Section`
- current renderer path: `zip/src/components/sections/Hero38Section.tsx`
- astro renderer path: `astro-site/src/components/Hero38Section.astro`

## Purpose

This block renders a simple split hero with:

- eyebrow, headline, and supporting paragraph
- two CTA buttons
- a fixed geometric decorative panel on the right

## Current Data Contract

- `eyebrow`
- `title`
- `description`
- `primaryCta.label`
- `primaryCta.href`
- `secondaryCta.label`
- `secondaryCta.href`

## Safe AI-Editable Fields

- all text copy fields
- both CTA labels and href values

## Restricted Fields

- right-side decorative geometry
- SVG spiral generation
- responsive split layout

## Source Rule

This block is content-only in MVP.

- `source = null`