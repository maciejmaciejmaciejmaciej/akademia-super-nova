# Page Builder Layer Model

> Supplementary note only.
> This document reconciles layer terminology used across the page-builder system.
> It does not replace the workflow docs.

## Purpose

Use this note when the words registry, schema, AI schema, draft, and source bindings start being mixed together.

The architecture is schema-first, even when an operator bootstrap path may begin from a draft artifact.

## Terminology Reconciliation

- Architecture or system truth is schema-first.
- Operator bootstrap can be draft-first.
- Final publish and render truth is `page_builder_schema`.

Drafts can help an operator or runtime get to a valid page faster, but they do not replace the schema contracts that define what the page is and how it renders.

## Layer Ownership

| Layer | Role | What belongs here | What does not belong here |
| --- | --- | --- | --- |
| Block registry contract | Code-side definition of reusable business blocks | `blockKey`, block version, block data schema, default data, render binding, readiness, optional external source contract | Concrete page instance order, page-specific copy, published WordPress page state |
| `page_builder_schema` | Concrete page contract and render truth | Page identity, ordered block instances, stable instance ids, concrete `data`, explicit `source` bindings, instance-level meta used for the page | Raw component implementation details, registry-wide block definitions, external system records copied into schema as ownership replacement |
| `page_builder_schema_for_ai` | Constrained editing layer for AI and operator guidance | Safe editing descriptions, editable fields guidance, boundary reminders about WooCommerce, media, or other external systems | Render authority, hidden implementation logic, replacement for the render schema |
| External source bindings | External data ownership referenced by the page | WordPress page object state, WooCommerce products and prices, media library assets, any system-owned records resolved through `source` | Registry definitions, page layout order, AI editing instructions, duplicated ownership of external records inside the page schema |

## Practical Reading Of The Model

The registry defines what a valid block is.

`page_builder_schema` defines which block instances this page renders and how they are configured.

`page_builder_schema_for_ai` explains how an AI or operator may safely edit that page without redefining the render contract.

External systems such as WordPress and WooCommerce still own their records. The page schema may reference those systems through `source`, but it should not pretend to become the canonical owner of products, prices, media, or other external entities.

## Read Next

- [page-builder-authoring-workflow.md](page-builder-authoring-workflow.md)
- [page-builder-schema-spec.md](page-builder-schema-spec.md)
- [block-registry-spec.md](block-registry-spec.md)
- [../../agent-workflows/page-composition-workflow.md](../../agent-workflows/page-composition-workflow.md)