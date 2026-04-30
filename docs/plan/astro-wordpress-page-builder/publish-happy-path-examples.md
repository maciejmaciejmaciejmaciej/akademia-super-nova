# Publish Happy Path Examples

> Shortcut map only.
> [page-builder-authoring-workflow.md](page-builder-authoring-workflow.md) remains the canonical workflow.
> This file does not replace that workflow and does not authorize skipping its gates.

## Purpose

Use this file when canonical `page_builder_schema` plus derived `page_builder_schema_for_ai` already exist, usually after the draft-bootstrap compile path, and you only want the shortest map from final dry-run evidence to expected publish evidence.

This document is based on existing repo artifacts only. It does not perform a real publish.

## Pre-Publish Anchor

Start from [lunch-firmowy-poznan.runtime-dry-run.json](lunch-firmowy-poznan.runtime-dry-run.json).

Runtime dry-run artifacts are supplemental evidence only, not a source-of-truth layer by themselves.

Treat it as the last non-publishing runtime example before any real WordPress write. It shows the runtime path with approved source mappings and no live publish side effect.

## Publish-Oriented Sequence

| Step | Evidence file | Why it matters |
| --- | --- | --- |
| 1. Last non-publish check | [lunch-firmowy-poznan.runtime-dry-run.json](lunch-firmowy-poznan.runtime-dry-run.json) | Confirms the runtime can load the draft and source mappings in `dry-run` mode before any write. |
| 2. Compare another dry-run shape | [restauracja-na-wesele.dry-run.result.json](restauracja-na-wesele.dry-run.result.json) | Shows a second real dry-run result from a business page flow. Useful when you want to compare structure before publish. |
| 3. Inspect a simple publish result | [testowa-blueprint.publish.result.json](testowa-blueprint.publish.result.json) | Small reference for what a successful runtime publish artifact looks like after a real write. |
| 4. Inspect a business-page publish result | [restauracja-na-wesele.publish.result.json](restauracja-na-wesele.publish.result.json) | Real publish evidence for a non-test page flow. Use it to compare how a business page publish result is shaped. |

## What To Check In The Publish Result

- `mode` should be `publish`.
- `result.draft.pageSlug` should match the target slug.
- `result.draft.compiled.page_builder_schema.page.slug` should match the same slug.
- `result.draft.compiled.page_builder_schema_for_ai.slug` should match the same slug.
- A real publish result should reflect the runtime write path, unlike the dry-run artifacts.

## Boundary

This is a shortcut map for operators who already know the canonical flow.

For the full sequence, gates, and post-publish verification order, return to [page-builder-authoring-workflow.md](page-builder-authoring-workflow.md).