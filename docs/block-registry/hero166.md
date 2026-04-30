# hero166

## Status

- registry status: implemented
- block version: 1
- current renderer mapping: `Hero166Section`
- current renderer path: `zip/src/components/sections/Hero166Section.tsx`
- astro renderer path: `astro-site/src/components/Hero166Section.astro`

## Purpose

This block renders a split editorial hero with:

- eyebrow, large headline, and supporting paragraph
- two CTA buttons
- four animated image frames arranged in two columns
- a patterned background treatment behind the section

## Current Data Contract

- `eyebrow`
- `title`
- `description`
- `primaryCta.label`
- `primaryCta.href`
- `secondaryCta.label`
- `secondaryCta.href`
- `frames[].key`
- `frames[].images[].src`
- `frames[].images[].alt`

## Safe AI-Editable Fields

- all copy fields
- CTA labels and href values
- every frame image `src` and `alt`

## Restricted Fields

- split-column geometry
- frame ordering by key
- animation timing and patterned backdrop
- responsive spacing shell

## Source Rule

This block is content-only in MVP.

- `source = null`