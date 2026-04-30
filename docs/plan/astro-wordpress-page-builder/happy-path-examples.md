# Happy Path Examples

## Purpose

This is the shortest operator and agent reference for the repo-first page-builder flow.

Use it when you want one file that shows which artifact comes next, in what order, and why it exists.

`*.firebase-draft.json` and `*.compile-input.example.json` are bootstrap or handoff artifacts only; `*.page_builder_schema.json` is the first canonical page truth.

If you only need the last stretch from pre-publish dry-run evidence to existing publish result examples, use [publish-happy-path-examples.md](publish-happy-path-examples.md).

## How To Read This Folder

- Start from the operator input file and move forward only when the previous artifact already exists.
- Treat `*.example.json` files as reference inputs or approval examples, not as runtime truth.
- Treat `*.runtime-dry-run.json`, `*.dry-run.result.json`, and `*.publish.result.json` as evidence files for review, not as authoring inputs.
- When you need the full operating rules, return to [page-builder-authoring-workflow.md](page-builder-authoring-workflow.md) and [page-composition-operator-contract.md](page-composition-operator-contract.md).

## Recommended Starting Points

- [oferta-degustacyjna.block-keys.json](oferta-degustacyjna.block-keys.json) is the simplest block-order bootstrap when you want a safe starter page from approved blocks.
- [lunch-firmowy-poznan.block-keys.json](lunch-firmowy-poznan.block-keys.json) is the canonical mixed example with page content plus source-backed blocks.
- [menu-degustacyjne-woo.block-keys.json](menu-degustacyjne-woo.block-keys.json) is the better starting point for a Woo-first menu page.

## Happy Path: `lunch-firmowy-poznan`

| Stage | Owner | File | What it is for |
| --- | --- | --- | --- |
| 1. Operator input | Operator | [lunch-firmowy-poznan.block-keys.json](lunch-firmowy-poznan.block-keys.json) | Ordered `blockKeys` input for the first draft generator. This is the shortest intent contract when the page should start from approved blocks. |
| 2. Generator output | Agent or generator | [lunch-firmowy-poznan.firebase-draft.json](lunch-firmowy-poznan.firebase-draft.json) | First repo-side draft with block order, default-safe content, stable instance ids, and unresolved source placeholders where needed. |
| 2. Generator output | Agent or generator | [lunch-firmowy-poznan-source-mappings.json](lunch-firmowy-poznan-source-mappings.json) | Raw mapping export that shows which block instances still need approved WooCommerce or WordPress source values before compile. |
| 3. Source mapping approval | Operator | [lunch-firmowy-poznan.approved-source-mappings.example.json](lunch-firmowy-poznan.approved-source-mappings.example.json) | Approved source bindings for the compile step. This is where placeholder values become explicit business-approved mappings. |
| 4. Compile input | Agent | [lunch-firmowy-poznan.compile-input.example.json](lunch-firmowy-poznan.compile-input.example.json) | Single handoff object that combines `firebaseDraft` plus `approvedSourceMappings` for the compile gate or evidence review. |
| 5. Compile output | Agent | [lunch-firmowy-poznan.compiled.json](lunch-firmowy-poznan.compiled.json) | Direct compile-gate output containing both payloads plus workflow flags such as `needsPublish` and `needsDeploy`. |
| 5. Extracted review artifact | Agent | [lunch-firmowy-poznan.page_builder_schema.json](lunch-firmowy-poznan.page_builder_schema.json) | Standalone repo artifact extracted from the compiled result for review or handoff of canonical `page_builder_schema`. |
| 5. Extracted review artifact | Agent | [lunch-firmowy-poznan.page_builder_schema_for_ai.json](lunch-firmowy-poznan.page_builder_schema_for_ai.json) | Standalone repo artifact extracted from the compiled result for review or handoff of derived `page_builder_schema_for_ai`. |
| 6. Runtime dry-run | Agent or operator | [lunch-firmowy-poznan.runtime-dry-run.json](lunch-firmowy-poznan.runtime-dry-run.json) | Runtime CLI evidence for the same draft plus approved mappings without writing to WordPress. Use it as the last non-publishing check. |
| 7. Publish and verification follow-up | Operator | [testowa-blueprint.publish.result.json](testowa-blueprint.publish.result.json) | Example publish evidence file for a completed runtime write. Use it only as a shape reference for what a successful publish artifact looks like. |
| 7. Publish and verification follow-up | Operator | [restauracja-na-wesele.publish.result.json](restauracja-na-wesele.publish.result.json) | Additional publish evidence example from a business page flow. Useful when you want a second reference for publish output. |
| 7. Publish and verification follow-up | Operator | [restauracja-na-wesele.dry-run.result.json](restauracja-na-wesele.dry-run.result.json) | Extra dry-run evidence example when you want to compare a business-page dry-run with the `lunch-firmowy-poznan` runtime dry-run. |

## Exact Sequence

1. Operator chooses ordered blocks in [lunch-firmowy-poznan.block-keys.json](lunch-firmowy-poznan.block-keys.json).
2. Generator creates [lunch-firmowy-poznan.firebase-draft.json](lunch-firmowy-poznan.firebase-draft.json) plus [lunch-firmowy-poznan-source-mappings.json](lunch-firmowy-poznan-source-mappings.json).
3. Operator approves real source bindings in [lunch-firmowy-poznan.approved-source-mappings.example.json](lunch-firmowy-poznan.approved-source-mappings.example.json).
4. Agent packages the compile handoff in [lunch-firmowy-poznan.compile-input.example.json](lunch-firmowy-poznan.compile-input.example.json).
5. Compile stage directly produces [lunch-firmowy-poznan.compiled.json](lunch-firmowy-poznan.compiled.json), and the standalone schema files are extracted repo artifacts for review or handoff.
6. Runtime CLI dry-run is reviewed in [lunch-firmowy-poznan.runtime-dry-run.json](lunch-firmowy-poznan.runtime-dry-run.json).
7. Publish writes both meta fields and verification follows the same runtime path with readback plus Astro build and deploy, using the publish evidence files above only as output references.

## Boundary

This file is the quick operational map.

It does not replace [page-builder-authoring-workflow.md](page-builder-authoring-workflow.md), which remains the canonical day-to-day workflow truth.

For the publish-only shortcut after the final dry-run checkpoint, see [publish-happy-path-examples.md](publish-happy-path-examples.md).