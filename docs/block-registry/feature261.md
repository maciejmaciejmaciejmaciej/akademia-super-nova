# feature261

## Status

- registry status: implemented
- block version: 1
- current renderer mapping: `Feature261Section`
- current renderer path: `zip/src/components/sections/Feature261Section.tsx`
- astro renderer path: `astro-site/src/components/Feature261Section.astro`

## Purpose

This block renders a dense editorial mosaic with:

- two large image-led hero cards
- one stat card and one accent image tile
- one pricing card with CTA
- one audience proof card with avatar stack
- one gallery image and one focused highlight image card

## Current Data Contract

- `leadCard.image`
- `leadCard.caption`
- `supportingCard.image`
- `supportingCard.title`
- `statCard.value`
- `statCard.suffix`
- `statCard.descriptionLines[]`
- `accentImage`
- `pricingCard.price`
- `pricingCard.label`
- `pricingCard.cta.label`
- `pricingCard.cta.href`
- `audienceCard.value`
- `audienceCard.suffix`
- `audienceCard.description`
- `audienceCard.members[].src`
- `audienceCard.members[].alt`
- `audienceCard.members[].fallback`
- `galleryImage`
- `focusCard.image`
- `focusCard.label`
- `focusCard.description`
- `focusCard.highlight`

## Safe AI-Editable Fields

- all nested copy strings under `leadCard`, `supportingCard`, `statCard`, `pricingCard`, `audienceCard`, and `focusCard`
- all image `src` and `alt` values
- avatar fallback labels
- pricing CTA label and href

## Restricted Fields

- outer grid geometry
- tile ordering and spans
- overlay treatments and iconography
- responsive layout classes

## Source Rule

This block is content-only in MVP.

- `source = null`