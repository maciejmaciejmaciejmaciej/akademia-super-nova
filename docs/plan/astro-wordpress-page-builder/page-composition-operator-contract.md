# Page Composition Operator Contract

## Purpose

This document defines the shortest operator instruction contract for asking an agent to compose a real page from approved page-builder blocks.

Use it when the page should start from ready blocks and default content instead of being manually assembled from scratch.

If you only need a tiny collaboration reminder, use [operator-quick-reference.md](operator-quick-reference.md) as additional help. It does not replace this contract.

## Core Intent

The operator tells the agent which approved `blockKey` values to use and in what order.

The agent then:

1. builds the first repo-side page template from those blocks
2. uses default content or safe starter content
3. generates the AI schema only after canonical `page_builder_schema` has been confirmed or compiled
4. prepares the page for publish and deploy workflow

## Minimal Required Inputs

The minimal operator instruction should contain:

- `slug`
- `title`
- ordered `blockKeys`

Example:

```text
Create a first page template.
slug: oferta-degustacyjna
title: Oferta degustacyjna
blockKeys:
- hero38
- about-1
- feature_grid_section
- testimonial7
- premium_call_to_action_with_image_carousel
```

## Optional Inputs

The operator may also provide:

- `pageKind`
- `templateKey`
- content intent notes
- source mapping notes for source-backed blocks
- business notes about audience, offer type, or page purpose

Example:

```text
Create a first page template.
slug: lunch-firmowy-poznan
title: Lunch firmowy Poznan
pageKind: generic_page
templateKey: lunch-firmowy-v1
blockKeys:
- hero38
- promo2
- oferta_posts_section
- testimonial7
notes:
- use safe default content first
- leave Woo and WordPress source mappings unresolved if they need business confirmation
```

## Allowed Source Of Blocks

The agent should compose pages only from approved page-builder blocks.

Use these repo surfaces to inspect what is allowed:

- `zip/src/blocks/`
- `docs/block-registry/`
- `zip/src/pages/TemplatePage3.tsx`
- `zip/src/pages/BlockRegistryShowcasePage.tsx`

Do not treat raw imports or ad hoc section components as valid inputs for this workflow.

## Expected Agent Actions

When receiving the operator contract, the agent should:

1. verify the selected `blockKey` values exist in the shared registry
2. create a first draft from those blocks using default content
3. keep block order exactly as requested
4. create or update repo-side artifacts
5. generate `page_builder_schema_for_ai`
6. report any unresolved source-backed blocks separately

## Draft Generator

The current repo-side generator supports this flow directly.

Command:

```powershell
Set-Location '.'
npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug 'oferta-degustacyjna' --title 'Oferta degustacyjna' --from-blocks 'hero38,about-1,feature_grid_section,testimonial7'
```

Alternative file-based input:

```powershell
Set-Location '.'
npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug 'oferta-degustacyjna' --title 'Oferta degustacyjna' --from-blocks-file 'docs/plan/astro-wordpress-page-builder/oferta-degustacyjna.block-keys.json'
```

Ready example file in repo:

- `docs/plan/astro-wordpress-page-builder/oferta-degustacyjna.block-keys.json`

Ready example with source-backed blocks in repo:

- `docs/plan/astro-wordpress-page-builder/lunch-firmowy-poznan.block-keys.json`

That second example is useful when you want the generated draft to also produce source-mapping artifacts for WooCommerce or WordPress-backed blocks.

Ready example with a stricter Woo menu page flow in repo:

- `docs/plan/astro-wordpress-page-builder/menu-degustacyjne-woo.block-keys.json`

This third example is useful when you want to model a page mostly from Woo-backed menu blocks.

Supported `--from-blocks-file` formats:

- JSON array of strings
- JSON object with `blockKeys`
- plain text or markdown list with one `blockKey` per line

Example file:

```json
{
	"blockKeys": [
		"hero38",
		"about-1",
		"feature_grid_section",
		"testimonial7"
	]
}
```

Generated artifacts:

1. `docs/plan/astro-wordpress-page-builder/<slug>.firebase-draft.json`
2. `docs/plan/astro-wordpress-page-builder/<slug>-source-mappings.json`

Example approved source mappings file for a later compile step:

- `docs/plan/astro-wordpress-page-builder/lunch-firmowy-poznan.approved-source-mappings.example.json`

Example compile-input file ready for `make-page-draft-compile-gate.js`:

- `docs/plan/astro-wordpress-page-builder/lunch-firmowy-poznan.compile-input.example.json`

Example runtime CLI dry-run output:

- `docs/plan/astro-wordpress-page-builder/lunch-firmowy-poznan.runtime-dry-run.json`

## Output Expectations

The first draft should:

- preserve the requested block order
- use block defaults as the first-safe content state
- keep stable block instance ids
- mark unresolved source-backed blocks through source mapping artifacts or placeholder source values
- remain ready for the later AI schema and publish workflow

## Readiness Gate

This generator should use only blocks that are already `ready` in the shared registry.

That means:

- a `refining` block should fail fast
- a `blocked` block should fail fast
- the operator should first inspect the ready-block showcase or registry docs before choosing blocks

The generator now validates that selected blocks are `ready` before creating the page draft.

## Compile Gate Follow-Up

After draft creation, the next stage is the compile gate.

Use it when source-backed blocks already have approved mappings and you want to produce both:

- `page_builder_schema`
- `page_builder_schema_for_ai`

For example, `lunch-firmowy-poznan.approved-source-mappings.example.json` can be paired with the generated `lunch-firmowy-poznan.firebase-draft.json` to demonstrate the compile stage for a mixed page with Woo and WordPress-backed blocks.

If you want a copyable repo artifact instead of assembling the compile input by hand in the terminal, use `lunch-firmowy-poznan.compile-input.example.json`.

If you want to inspect the next non-publishing runtime step, use `lunch-firmowy-poznan.runtime-dry-run.json` as the reference output of:

```powershell
Set-Location '.'
npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/page-builder-runtime/cli.ts --draft-file 'docs/plan/astro-wordpress-page-builder/lunch-firmowy-poznan.firebase-draft.json' --source-mappings 'docs/plan/astro-wordpress-page-builder/lunch-firmowy-poznan.approved-source-mappings.example.json' --dry-run --output 'docs/plan/astro-wordpress-page-builder/lunch-firmowy-poznan.runtime-dry-run.json'
```

## Boundary

This contract is for page composition only.

It does not replace the block refinement workflow.
If the operator wants to use a block that is not yet approved in the registry, that request must go through block refinement first.

## References

- `docs/agent-workflows/page-composition-workflow.md`
- `docs/agent-workflows/block-refinement-workflow.md`
- `docs/plan/astro-wordpress-page-builder/page-builder-authoring-workflow.md`
- `docs/plan/astro-wordpress-page-builder/operator-quick-reference.md`
