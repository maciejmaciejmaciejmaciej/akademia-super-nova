# Operator Quick Reference

> Additional help only.
> This document supplements [page-composition-operator-contract.md](page-composition-operator-contract.md) and [page-builder-authoring-workflow.md](page-builder-authoring-workflow.md).
> It does not replace either document and is not the source of truth.

## Purpose

Use this as a tiny operator plus agent cheat sheet when you need the shortest collaboration reminder.

## Fast Hand-Off

Give the agent:

- target `slug`
- target `title`
- ordered `blockKeys`
- any approved source mapping notes
- whether the task stops at draft, compile, dry-run, or documentation only

## Fast Safety Reminders

- Use only approved page-builder blocks.
- Keep Woo-backed content in WooCommerce instead of hand-writing fake menu content into page schema.
- Treat `page-builder-authoring-workflow.md` as canonical before any publish step.
- Treat `page-composition-operator-contract.md` as the minimal input contract for asking the agent to assemble a page.
- Use evidence artifacts for review, not as new runtime truth.

## Fast Artifact Order

`*.firebase-draft.json` and source-mapping files are bootstrap or approval inputs only; `*.page_builder_schema.json` is the canonical render truth, and `*.page_builder_schema_for_ai.json` is derived AI guidance from that schema.

1. `*.block-keys.json`
2. `*.firebase-draft.json`
3. `*-source-mappings.json`
4. `*.approved-source-mappings.example.json` when approvals are needed
5. `*.page_builder_schema.json`
6. `*.page_builder_schema_for_ai.json`
7. `*.runtime-dry-run.json` or `*.dry-run.result.json`
8. `*.publish.result.json`

## When To Stop And Re-Read Canonical Docs

- The page uses source-backed blocks and mappings are still ambiguous.
- A publish step is being planned.
- The operator wants to bypass repo artifacts.
- The agent proposes a flow that conflicts with the canonical workflow.

## Canonical References

- [page-composition-operator-contract.md](page-composition-operator-contract.md)
- [page-builder-authoring-workflow.md](page-builder-authoring-workflow.md)
- [happy-path-examples.md](happy-path-examples.md)
- [publish-happy-path-examples.md](publish-happy-path-examples.md)