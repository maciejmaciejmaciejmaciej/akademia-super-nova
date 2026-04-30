# Block Refinement Workflow

## Purpose

This document defines the repo-side workflow for promoting a pasted or downloaded UI block from raw import to a production-ready Bulwar block.

Use this workflow when a block starts as external JSX or TSX and must be:

- visually adapted to the Bulwar design system
- connected to the central styling contract
- promoted into the shared block registry
- prepared for page-builder schema and Astro rendering

This workflow complements, but does not replace, the page composition workflow documented in `docs/plan/astro-wordpress-page-builder/page-builder-authoring-workflow.md`.

## Core Rule

The block keeps its own geometry, but must stop defining the shared visual language locally.

In practice this means:

- local block code may keep layout structure, media composition, column logic, and one-off geometry
- central styling must control colors, surfaces, radii, shadows, fonts, shared spacing rhythm, heading styles, copy styles, meta styles, and shared action tones

## Canonical Design References

Every block refinement pass must treat these files as the styling source of truth:

- `zip/src/index.css`
- `zip/src/pages/TemplatePage.tsx`
- `docs/plan/astro-wordpress-page-builder/global-css-adaptation-contract.md`
- `docs/plan/astro-wordpress-page-builder/design-token-and-layout-whitelist.md`

## Current Repo Mapping

The current repository already contains most of the needed surfaces.

### Raw Candidate Storage

- current raw candidate folder: `for_blocks/`
- current raw folder use: external or downloaded block candidates that are not yet approved business blocks

### Adapted Preview Surface

- current adapted preview page: `zip/src/pages/TemplatePage2.tsx`
- current route: `/template2`
- purpose: visual adaptation and fast preview against the current Bulwar theme

### Production Preview Surface

- current production-ready preview page: `zip/src/pages/TemplatePage3.tsx`
- current route: `/template3`
- purpose: showcase blocks that are already `ready` and Astro-capable in the shared registry so the operator can see what is available for reuse in real pages

### Registry Showcase Surface

- current registry showcase page: `zip/src/pages/BlockRegistryShowcasePage.tsx`
- current route: `/blocks`
- purpose: inspect all registered blocks, including entries that are not yet truly production-ready

Important boundary:

- `TemplatePage3` is a showcase of ready reusable blocks
- it is not the surface where final business pages are composed
- real page composition should happen through the page-builder workflow using approved blocks and repo-side schema artifacts

## Recommended Stage Naming

The repo can keep the current files, but the operator should think about refinement in three explicit stages:

1. `raw`
2. `adapted`
3. `production`

Recommended mental mapping:

- `raw` -> `for_blocks/`
- `adapted` -> `zip/src/components/sections/` plus `/template2`
- `production` -> `zip/src/blocks/` plus `/template3`

If explicit dev routes are added later, the intended names are:

- `/dev-raw-blocks-page`
- `/dev-adapted-blocks-page`
- `/dev-production-blocks-page`

Those routes are optional naming improvements, not a prerequisite for using this workflow today.

## Central Style Control Model

The Bulwar styling system should be controlled from one central stylesheet input, but with a stable compatibility layer.

The reliable pattern is:

1. pasted generator token sheet
2. Bulwar semantic aliases
3. Bulwar shared utilities

### Layer 1: Pasted Generator Token Sheet

This is the generator-produced CSS that may be pasted from online tooling.

It may define tokens such as:

- `--background`
- `--foreground`
- `--primary`
- `--radius`
- `--shadow-*`
- font tokens

### Layer 2: Bulwar Semantic Aliases

The repo must keep stable Bulwar aliases that rarely change even if the pasted generator sheet changes often.

Examples:

- `--color-surface`
- `--color-on-surface`
- `--color-outline-variant`
- `--font-headline`
- `--font-body`
- `--radius-lg`

### Layer 3: Bulwar Shared Utilities

Blocks should consume shared project utilities instead of picking visual values ad hoc.

Examples:

- `theme-section-wrapper`
- `theme-block-shell`
- `theme-block-heading`
- `theme-block-copy`
- `theme-block-card`
- `theme-radius-surface`
- `theme-radius-media`
- `theme-radius-control`
- `page-margin`

## What Must Become Central

When refining a block, move these concerns under central control whenever they are part of shared design language:

- colors and surface tones
- border tones
- radii and rounding
- shadows
- font families
- heading styles
- body copy styles
- meta and badge styles
- button tone and action styling
- section shell rhythm
- shared wrapper width and padding rhythm

## What Must Stay Local

Keep these concerns local to the block when they define the block's identity rather than the global design system:

- grid and column structure
- order of elements
- media-to-text composition
- hero proportions and height model
- unique section geometry
- truly intentional one-off layout exceptions

## What Must Be Removed From Raw Imports

Raw generator imports usually contain noise that should not survive adaptation.

Remove or replace:

- raw `leading-*` classes unless they are intentionally preserved by policy
- raw `tracking-*` classes unless they belong to an approved utility
- raw font-weight utility stacks from imported typography
- ad hoc color literals that should map to semantic roles
- ad hoc radii that should map to shared radius utilities
- repeated local button styling that should map to shared action tone
- arbitrary values that only duplicate a shared utility already in the repo

## Stage 1: Raw

### Goal

Render the imported block in source form without pretending it is already approved.

### Inputs

- external TSX or JSX block candidate
- candidate saved in `for_blocks/`

### Rules

- do not register the block yet
- do not create schema yet
- do not treat raw preview as proof of production readiness
- do not silently redesign the block before documenting what was imported

### Operator Steps

1. Save the candidate in `for_blocks/`.
2. Record the block type: hero, about, feature, CTA, testimonial, gallery, contact, menu, or other.
3. If you need a visible preview before adaptation, render it on a dedicated raw dev surface or temporary preview area.
4. Inspect which parts are geometry and which parts are design-language concerns.

### Exit Criteria

- the block exists in repo as a raw candidate
- its source geometry is still visible
- no schema or production registration has been created yet

## Stage 2: Adapted

### Goal

Preserve the source block's geometry while translating its visual language to the Bulwar system.

### Inputs

- raw candidate from `for_blocks/`
- canonical design references listed earlier in this document

### Operator Steps

1. Move or copy the candidate into `zip/src/components/sections/`.
2. Run the raw typography normalizer only on explicit files when it applies.

```bash
npm run normalize:raw-shadcn-typography -- --write src/components/sections/YourBlock.tsx
```

3. Split the component styling decisions into four buckets:
   - `central tokens`
   - `shared utilities`
   - `layout-local`
   - `remove`
4. Replace local visual values with semantic roles and shared utilities.
5. Keep the block's layout identity intact.
6. Preview the adapted block on `zip/src/pages/TemplatePage2.tsx`.
7. Compare it visually against `zip/src/pages/TemplatePage.tsx`.

### Adapted Stage Checklist

Ask these questions before leaving this stage:

- Does the block still look like the same block structurally?
- Are color decisions now semantic instead of literal?
- Are radii and shadows now shared instead of local?
- Are heading and body styles now shared instead of local?
- Does the block use the shared wrapper and spacing contract where appropriate?
- Are remaining local exceptions intentional and structural?

### Exit Criteria

- the block is visually adapted to Bulwar
- the block consumes central tokens and shared utilities for common design language
- the block no longer hardcodes repeatable design decisions unnecessarily
- the block is stable enough to freeze visually and move to data-contract work

## Stage 3: Production

### Goal

Turn the visually approved block into a reusable business block for page-builder and Astro.

### Inputs

- adapted React block from `zip/src/components/sections/`

### Operator Steps

1. Define the block contract in `zip/src/blocks/<block-key>/schema.ts`.
2. Register the block in the shared registry.
3. Add or update the corresponding doc in `docs/block-registry/`.
4. Add tests when required by the readiness gate.
5. Ensure the block can render through the shared page-builder runtime.
6. Ensure the block satisfies the readiness requirements described in `docs/plan/astro-wordpress-page-builder/block-registry-spec.md`.
7. Verify the block on `zip/src/pages/TemplatePage3.tsx` if it is meant to be `ready` and Astro-capable.

### Exit Criteria

- the block has schema and default data
- the block is registered
- the block has docs
- the block satisfies readiness expectations for `ready`, or remains explicitly `refining` or `blocked`
- the block can participate in page-builder composition and Astro rendering when applicable

## Promotion Gate

Do not promote a block to `ready` just because the React component looks correct.

At minimum, promotion must confirm:

- reusable business block exists
- design reference was used
- React runtime exists
- Astro renderer exists when required
- AI descriptor path exists
- docs exist
- tests exist when required by the registry contract

If one of those is still missing, the block stays `refining` or `blocked`.

## Quick Decision Matrix

Use this matrix during refinement.

### Move To Central Control

- repeated card styling
- repeated section spacing rhythm
- repeated button tone
- repeated badge or meta styling
- repeated typography roles
- repeated surface and border tone decisions

### Keep Local

- one block's grid count
- one block's image order
- one block's hero composition
- one block's exceptional media proportions

### Remove

- generator noise
- local duplicates of existing utilities
- accidental visual values copied from the source without business intent

## Practical Rule For Generator-Driven CSS

If the operator wants to steer design by pasting a generated CSS sheet, that works only if the block consumes the Bulwar semantic layer instead of raw imported utility choices.

That means:

- pasted CSS may control the global design tokens
- Bulwar aliases must remain stable
- components must stop acting like design authors for repeatable visual language

If a block still defines colors, radii, spacing rhythm, or action tone locally, the pasted CSS will not truly control the design.

## Relation To Other Workflow Docs

- this document covers block refinement from raw candidate to reusable block
- `docs/agent-workflows/page-composition-workflow.md` covers composing a real page from approved blocks using default content and schema artifacts
- `docs/plan/astro-wordpress-page-builder/page-builder-authoring-workflow.md` covers page composition and publication
- `docs/plan/astro-wordpress-page-builder/block-registry-spec.md` defines the readiness contract used by promotion gates
