# Page Composition Workflow

## Purpose

This document defines the agent-friendly workflow for composing a real page from approved page-builder blocks.

Use this workflow after a block is already refined and available in the shared registry.

This workflow is not about adapting raw blocks.
It is about telling the agent which approved page-builder blocks to use so it can create an initial page template with default content, then prepare the page for WordPress and Astro.

Starter draft content is allowed for bootstrap, but it is not the final render truth for the page.

## Core Rule

Real pages are composed from approved page-builder blocks.

The operator should be able to tell the agent which block set to use for a page, and the agent should build an initial template from those blocks using default content or safe starter content.

That means:

- the page is assembled from registered blocks in `zip/src/blocks/`
- the initial page draft may use `defaultData` or other approved starter content
- the page composition workflow starts only after the block itself is already refined enough for production use

## Important Boundary

The production-ready dev page is not the final page composition surface.

`zip/src/pages/TemplatePage3.tsx` exists as a showcase of already approved, production-ready blocks so the operator can see what is available for reuse.

It is an inventory and preview surface.
It is not the place where real pages are authored block-by-block.

The purpose of that page is:

- show which blocks are already ready
- show which ready blocks also have Astro capability
- help the operator decide what can be used in a real page template

## Inputs

The agent needs these inputs to compose a page:

- target page slug
- target page title
- ordered list of approved `blockKey` values to use
- optional notes about business intent or target audience
- optional source mappings for source-backed blocks

Minimal operator instruction shape:

- page slug
- page title
- chosen block list in order

Example operator intent:

- use `hero38`, then `about-1`, then `feature_grid_section`, then `testimonial7`, then `premium_call_to_action_with_image_carousel`
- create the first template with default content

## Source Of Truth For Allowed Blocks

The allowed building blocks come from the shared registry, not from arbitrary section components.

Use these surfaces to inspect availability:

- `zip/src/blocks/`
- `docs/block-registry/`
- `zip/src/pages/TemplatePage3.tsx`
- `zip/src/pages/BlockRegistryShowcasePage.tsx`

## Workflow Stages

### Stage 1: Choose Blocks

Goal:

- decide which approved page-builder blocks should build the page

Rules:

- choose only approved blocks from the shared registry
- do not compose real pages directly from raw imports
- do not compose real pages directly from ad hoc section components unless they already exist behind an approved block definition

Operator steps:

1. Inspect the ready block showcase.
2. Decide the ordered block list.
3. Confirm that each selected block has the required readiness level for the target page.

Exit criteria:

- the page has an ordered approved block list

### Stage 2: Bootstrap The Initial Template And Confirm The Page Model

Goal:

- create a first repo-side bootstrap template from the chosen blocks, then confirm canonical `page_builder_schema`

Rules:

- start from safe block defaults when final business content is not ready yet
- do not invent structure outside the selected approved blocks
- keep block instance ids stable from the beginning
- treat draft or starter content as bootstrap input, not final render truth

Operator steps:

1. Create the first repo-side bootstrap draft or starter payload from the ordered block list.
2. Confirm the ordered `page_builder_schema` in repo as the canonical page model.
3. Use each block's `defaultData` or approved starter payload where final content is still pending.
4. Keep source-backed blocks explicit in `source`.
5. Record instance-level purpose where needed in `meta.ai.description`.

Current repo shortcut for the first draft:

```powershell
Set-Location '.'
npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug 'nowa-strona' --title 'Nowa Strona' --from-blocks 'hero38,about-1,testimonial7'
```

This creates the first repo-side draft and source-mapping artifacts from the ordered block list.

Treat those artifacts as bootstrap input. The page becomes canonical only when `page_builder_schema` is confirmed as the page model to publish and render.

If the block list is easier to manage in a file, use `--from-blocks-file` instead of `--from-blocks`.

Important gate:

- this shortcut must use only blocks that are already `ready`
- `refining` or `blocked` entries should fail before draft creation

Exit criteria:

- a first bootstrap template exists in repo and canonical `page_builder_schema` is confirmed for the page

### Stage 3: Generate AI Schema

Goal:

- derive the AI-editing payload from canonical `page_builder_schema`

Operator steps:

1. Run `SCRIPTS/generate-page-builder-ai-schema.js`.
2. Review the generated descriptions.
3. Refine any block-instance guidance needed for safe editing.

Exit criteria:

- both `page_builder_schema` and `page_builder_schema_for_ai` exist in repo

### Stage 4: Publish To WordPress

Goal:

- ensure the page exists and publish both meta payloads

Preferred path:

- `SCRIPTS/page-builder-runtime/cli.ts`

Rules:

- publish both meta fields together
- do not update only one of them in normal workflow

Exit criteria:

- WordPress stores both payloads for the target page

### Stage 5: Verify And Deploy

Goal:

- verify the read endpoint, buildability, and Astro output

Operator steps:

1. Verify `GET /wp-json/bulwar/v1/page-builder/pages/{slug}`.
2. Confirm the page appears in the buildable pages listing.
3. Build Astro.
4. Deploy Astro.
5. Verify live output.

Exit criteria:

- the page is available in the expected live path

## Default Content Rule

When the operator asks for an initial page template, the agent should prefer:

- block `defaultData`
- safe placeholder or starter content already approved in the block contract
- explicit page-instance descriptions where needed

The agent should not invent raw structure outside the chosen page-builder blocks.

## Showcase Rule

`zip/src/pages/TemplatePage3.tsx` is a ready-block showcase.

Its job is to answer:

- what is already production-ready
- what is already reusable
- what the agent may safely choose from

Its job is not:

- authoring the final business page directly
- serving as the canonical page instance
- replacing repo-side page schema artifacts

## Agent Operating Sequence

When the user wants a new page draft, the agent should think in this order:

1. inspect available ready blocks
2. choose the ordered block list requested by the user
3. create a bootstrap draft or starter template when needed
4. confirm or compile canonical `page_builder_schema`
5. generate `page_builder_schema_for_ai` from `page_builder_schema`
6. review block-instance descriptions
7. publish both payloads
8. verify WordPress readback and Astro output

## What To Avoid

- do not treat raw blocks as page-ready
- do not treat adapted section previews as final page composition
- do not treat the ready-block showcase as the authored business page itself
- do not bypass the registry when composing a real page
- do not skip repo-side schema artifacts just because a showcase preview exists

## Relation To Other Docs

- `docs/agent-workflows/block-refinement-workflow.md` explains how a block becomes usable
- `docs/plan/astro-wordpress-page-builder/page-builder-layer-model.md` is the short architecture note for separating registry truth, render truth, AI guidance, and external data ownership
- `docs/plan/astro-wordpress-page-builder/page-composition-operator-contract.md` defines the shortest operator input contract for asking the agent to build a page from approved block keys
- `docs/plan/astro-wordpress-page-builder/page-builder-authoring-workflow.md` remains the canonical detailed operator workflow for publishing pages
- this document is the shorter agent-oriented composition guide: choose ready blocks -> bootstrap template if needed -> confirm `page_builder_schema` -> generate AI schema -> publish -> verify
