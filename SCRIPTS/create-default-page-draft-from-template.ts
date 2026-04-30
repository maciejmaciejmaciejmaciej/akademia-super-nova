/*
Usage:
  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona
  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona --title "Nowa Strona" --status draft
  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona --from-blocks hero38,about-1,testimonial7
  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona --from-blocks-file docs/plan/astro-wordpress-page-builder/nowa-strona.block-keys.json
*/

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  createDefaultPageCompositionWorkflowState,
  parseFirebasePageDraft,
  type FirebasePageDraft,
} from "../zip/src/blocks/registry/firebasePageDraft.ts";
import {
  assertBlockReady,
  createDefaultBlockInstance,
  getBlock,
  type RegisteredBlockKey,
} from "../zip/src/blocks/registry/index.ts";

type DraftStatus = FirebasePageDraft["status"];

type CliOptions = {
  slug: string;
  title: string | null;
  status: DraftStatus;
  fromBlockKeys: string[] | null;
  fromBlockKeysFilePath: string | null;
  templateDraftPath: string;
  outputDraftPath: string;
  outputSourceMappingsPath: string;
  pageKind: string | null;
  templateKey: string | null;
};

type SourceMappings = Record<string, unknown>;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const defaultArtifactsDir = path.join(repoRoot, "docs", "plan", "astro-wordpress-page-builder");
const defaultTemplateDraftPath = path.join(defaultArtifactsDir, "testowa-blueprint.firebase-draft.json");

const cloneValue = <T,>(value: T): T => {
  return structuredClone(value);
};

const humanizeSlug = (slug: string): string => {
  return slug
    .split("-")
    .filter((segment) => segment.trim().length > 0)
    .map((segment) => {
      return segment.charAt(0).toUpperCase() + segment.slice(1);
    })
    .join(" ");
};

const resolveRepoPath = (filePath: string): string => {
  return path.resolve(repoRoot, filePath);
};

const isValidStatus = (value: string): value is DraftStatus => {
  return value === "draft" || value === "published" || value === "archived";
};

const readJsonFile = <T,>(filePath: string): T => {
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
};

const parseBlockKeyList = (value: string): string[] => {
  const blockKeys = value
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);

  if (blockKeys.length === 0) {
    throw new Error("--from-blocks requires at least one comma-separated blockKey.");
  }

  return blockKeys;
};

const parseBlockKeysFileContents = (fileContents: string, filePath: string): string[] => {
  const trimmed = fileContents.trim();

  if (!trimmed) {
    throw new Error(`--from-blocks-file is empty: ${filePath}`);
  }

  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    const parsed = JSON.parse(trimmed) as unknown;

    if (Array.isArray(parsed)) {
      const blockKeys = parsed.filter((entry): entry is string => typeof entry === "string");

      if (blockKeys.length !== parsed.length) {
        throw new Error(`--from-blocks-file JSON array must contain only strings: ${filePath}`);
      }

      return parseBlockKeyList(blockKeys.join(","));
    }

    if (parsed && typeof parsed === "object" && Array.isArray((parsed as { blockKeys?: unknown }).blockKeys)) {
      const blockKeys = (parsed as { blockKeys: unknown[] }).blockKeys;

      if (!blockKeys.every((entry) => typeof entry === "string")) {
        throw new Error(`--from-blocks-file JSON object blockKeys must contain only strings: ${filePath}`);
      }

      return parseBlockKeyList((blockKeys as string[]).join(","));
    }

    throw new Error(`--from-blocks-file JSON must be either a string array or an object with blockKeys: ${filePath}`);
  }

  const normalizedText = trimmed
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-*]\s*/, "").trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"));

  return parseBlockKeyList(normalizedText.join(","));
};

const readBlockKeysFromFile = (filePath: string): string[] => {
  const resolvedFilePath = resolveRepoPath(filePath);

  if (!fs.existsSync(resolvedFilePath)) {
    throw new Error(`--from-blocks-file does not exist: ${resolvedFilePath}`);
  }

  return parseBlockKeysFileContents(fs.readFileSync(resolvedFilePath, "utf8"), resolvedFilePath);
};

const resolveRegisteredBlockKey = (blockKey: string): RegisteredBlockKey => {
  const block = getBlock(blockKey);

  if (!block) {
    throw new Error(`Unknown blockKey in --from-blocks: ${blockKey}`);
  }

  assertBlockReady(blockKey);

  return block.blockKey as RegisteredBlockKey;
};

const buildPlaceholderSuffix = (sequenceNumber: number): string => {
  return sequenceNumber === 1 ? "" : `_${String(sequenceNumber).padStart(2, "0")}`;
};

const buildDraftSourcePlaceholder = (
  blockKey: RegisteredBlockKey,
  sequenceNumber: number,
): unknown | null => {
  const block = getBlock(blockKey);

  if (!block?.sourceSchema || !block.sourceResolver) {
    return null;
  }

  const suffix = buildPlaceholderSuffix(sequenceNumber);

  if (block.sourceResolver.supportedSourceTypes.includes("woo_category")) {
    return {
      sourceType: "woo_category",
      sourceValue: `TODO_WOO_CATEGORY_SLUG${suffix}`,
      options: {},
    };
  }

  if (block.sourceResolver.supportedSourceTypes.includes("woo_tag")) {
    return {
      sourceType: "woo_tag",
      sourceValue: `TODO_WOO_TAG_SLUG${suffix}`,
      options: {},
    };
  }

  return null;
};

const buildSuggestedSourceMapping = (
  blockKey: RegisteredBlockKey,
  sequenceNumber: number,
): unknown | null => {
  const block = getBlock(blockKey);

  if (!block?.sourceSchema || !block.sourceResolver) {
    return null;
  }

  const suffix = buildPlaceholderSuffix(sequenceNumber);

  if (block.sourceResolver.supportedSourceTypes.includes("woo_category")) {
    return {
      sourceType: "woo_category",
      sourceValue: `TODO_WOO_CATEGORY_SLUG${suffix}`,
      options: {},
    };
  }

  if (block.sourceResolver.supportedSourceTypes.includes("woo_products")) {
    return {
      sourceType: "woo_products",
      sourceValue: ["TODO_WOO_PRODUCT_ID"],
      options: {
        preserveOrder: true,
      },
    };
  }

  if (block.sourceResolver.supportedSourceTypes.includes("woo_tag")) {
    return {
      sourceType: "woo_tag",
      sourceValue: `TODO_WOO_TAG_SLUG${suffix}`,
      options: {},
    };
  }

  if (block.sourceResolver.supportedSourceTypes.includes("wordpress_posts")) {
    return {
      sourceType: "wordpress_posts",
      sourceValue: ["TODO_WORDPRESS_POST_ID"],
      options: {},
    };
  }

  return {
    sourceType: block.sourceResolver.supportedSourceTypes[0] ?? "unknown_source",
    sourceValue: "TODO_SOURCE_VALUE",
    options: {},
  };
};

export const deriveSourceMappingsFromDraft = (draft: FirebasePageDraft): SourceMappings => {
  const mappings: SourceMappings = {};

  for (const blockId of draft.blocksOrder) {
    const block = draft.blocks[blockId];

    if (!block || block.source == null) {
      continue;
    }

    mappings[blockId] = cloneValue(block.source);
  }

  return mappings;
};

export const createDefaultPageDraftFromTemplate = ({
  templateDraft,
  slug,
  title,
  status = "draft",
  pageKind,
  templateKey,
}: {
  templateDraft: FirebasePageDraft;
  slug: string;
  title?: string | null;
  status?: DraftStatus;
  pageKind?: string | null;
  templateKey?: string | null;
}): {
  draft: FirebasePageDraft;
  sourceMappings: SourceMappings;
} => {
  const normalizedTemplate = parseFirebasePageDraft(cloneValue(templateDraft));
  const nextDraft = parseFirebasePageDraft({
    ...normalizedTemplate,
    pageSlug: slug,
    title: title?.trim() || humanizeSlug(slug),
    status,
    pageKind: pageKind?.trim() || normalizedTemplate.pageKind,
    templateKey: templateKey?.trim() || normalizedTemplate.templateKey,
    wordpressPostId: null,
    CompanyName: null,
    websiteUrl: null,
    sourcePath: undefined,
    sourceUrl: undefined,
    seo: undefined,
    currentSessionId: undefined,
    createdAt: undefined,
    updatedAt: undefined,
    compiled: {
      page_builder_schema: null,
      page_builder_schema_for_ai: null,
    },
    workflow: createDefaultPageCompositionWorkflowState(),
    needsCompile: true,
    needsPublish: false,
    needsDeploy: false,
  });

  return {
    draft: nextDraft,
    sourceMappings: deriveSourceMappingsFromDraft(nextDraft),
  };
};

export const createDefaultPageDraftFromBlockKeys = ({
  slug,
  title,
  status = "draft",
  pageKind,
  templateKey,
  blockKeys,
}: {
  slug: string;
  title?: string | null;
  status?: DraftStatus;
  pageKind?: string | null;
  templateKey?: string | null;
  blockKeys: string[];
}): {
  draft: FirebasePageDraft;
  sourceMappings: SourceMappings;
} => {
  if (blockKeys.length === 0) {
    throw new Error("createDefaultPageDraftFromBlockKeys requires at least one blockKey.");
  }

  const orderedBlocks = blockKeys.map((rawBlockKey, index) => {
    const sequenceNumber = index + 1;
    const blockKey = resolveRegisteredBlockKey(rawBlockKey);
    const blockInstance = createDefaultBlockInstance(blockKey, sequenceNumber);

    return {
      ...blockInstance,
      source: buildDraftSourcePlaceholder(blockKey, sequenceNumber),
    };
  });

  const draft = parseFirebasePageDraft({
    pageSlug: slug,
    pageKind: pageKind?.trim() || "generic_page",
    wordpressPostId: null,
    CompanyName: null,
    websiteUrl: null,
    title: title?.trim() || humanizeSlug(slug),
    templateKey: templateKey?.trim() || "custom-block-list",
    status,
    blocksOrder: orderedBlocks.map((block) => block.id),
    blocks: Object.fromEntries(orderedBlocks.map((block) => [block.id, block])),
    compiled: {
      page_builder_schema: null,
      page_builder_schema_for_ai: null,
    },
    workflow: createDefaultPageCompositionWorkflowState(),
    needsCompile: true,
    needsPublish: false,
    needsDeploy: false,
  });

  const sourceMappings = Object.fromEntries(
    orderedBlocks.flatMap((block, index) => {
      const blockKey = resolveRegisteredBlockKey(block.blockKey);
      const suggestedSourceMapping = buildSuggestedSourceMapping(blockKey, index + 1);

      if (!suggestedSourceMapping) {
        return [];
      }

      return [[block.id, suggestedSourceMapping] as const];
    }),
  );

  return {
    draft,
    sourceMappings,
  };
};

const parseArgs = (argv: string[]): CliOptions => {
  const options: CliOptions = {
    slug: "",
    title: null,
    status: "draft",
    fromBlockKeys: null,
    fromBlockKeysFilePath: null,
    templateDraftPath: defaultTemplateDraftPath,
    outputDraftPath: "",
    outputSourceMappingsPath: "",
    pageKind: null,
    templateKey: null,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];

    if (token === "--slug") {
      options.slug = argv[index + 1]?.trim() ?? "";
      index += 1;
      continue;
    }

    if (token === "--title") {
      options.title = argv[index + 1]?.trim() ?? null;
      index += 1;
      continue;
    }

    if (token === "--status") {
      const status = argv[index + 1]?.trim() ?? "";

      if (!isValidStatus(status)) {
        throw new Error(`Invalid --status value: ${status}`);
      }

      options.status = status;
      index += 1;
      continue;
    }

    if (token === "--from-blocks") {
      options.fromBlockKeys = parseBlockKeyList(argv[index + 1] ?? "");
      index += 1;
      continue;
    }

    if (token === "--from-blocks-file") {
      options.fromBlockKeysFilePath = argv[index + 1]?.trim() ?? "";
      index += 1;
      continue;
    }

    if (token === "--template-draft") {
      options.templateDraftPath = resolveRepoPath(argv[index + 1] ?? "");
      index += 1;
      continue;
    }

    if (token === "--output-draft") {
      options.outputDraftPath = resolveRepoPath(argv[index + 1] ?? "");
      index += 1;
      continue;
    }

    if (token === "--output-source-mappings") {
      options.outputSourceMappingsPath = resolveRepoPath(argv[index + 1] ?? "");
      index += 1;
      continue;
    }

    if (token === "--page-kind") {
      options.pageKind = argv[index + 1]?.trim() ?? null;
      index += 1;
      continue;
    }

    if (token === "--template-key") {
      options.templateKey = argv[index + 1]?.trim() ?? null;
      index += 1;
      continue;
    }

    if (token === "--help" || token === "-h") {
      throw new Error([
        "HELP",
        "Usage:",
        "  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona",
        "  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona --title \"Nowa Strona\" --status draft",
        "  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona --from-blocks hero38,about-1,testimonial7",
        "  npx --prefix zip tsx --tsconfig SCRIPTS/tsconfig.json SCRIPTS/create-default-page-draft-from-template.ts --slug nowa-strona --from-blocks-file docs/plan/astro-wordpress-page-builder/nowa-strona.block-keys.json",
      ].join("\n"));
    }

    throw new Error(`Unknown argument: ${token}`);
  }

  if (!options.slug) {
    throw new Error("Missing required argument: --slug");
  }

  if (options.fromBlockKeys && options.fromBlockKeysFilePath) {
    throw new Error("Use only one of --from-blocks or --from-blocks-file.");
  }

  if (options.fromBlockKeysFilePath) {
    options.fromBlockKeys = readBlockKeysFromFile(options.fromBlockKeysFilePath);
  }

  if (!options.outputDraftPath) {
    options.outputDraftPath = path.join(defaultArtifactsDir, `${options.slug}.firebase-draft.json`);
  }

  if (!options.outputSourceMappingsPath) {
    options.outputSourceMappingsPath = path.join(defaultArtifactsDir, `${options.slug}-source-mappings.json`);
  }

  return options;
};

export const runCreateDefaultPageDraftFromTemplateCli = (argv: string[]): {
  draftPath: string;
  sourceMappingsPath: string;
  draft: FirebasePageDraft;
  sourceMappings: SourceMappings;
} => {
  const options = parseArgs(argv);
  const result = options.fromBlockKeys
    ? createDefaultPageDraftFromBlockKeys({
        slug: options.slug,
        title: options.title,
        status: options.status,
        pageKind: options.pageKind,
        templateKey: options.templateKey,
        blockKeys: options.fromBlockKeys,
      })
    : createDefaultPageDraftFromTemplate({
        templateDraft: parseFirebasePageDraft(readJsonFile<unknown>(options.templateDraftPath)),
        slug: options.slug,
        title: options.title,
        status: options.status,
        pageKind: options.pageKind,
        templateKey: options.templateKey,
      });

  fs.mkdirSync(path.dirname(options.outputDraftPath), { recursive: true });
  fs.mkdirSync(path.dirname(options.outputSourceMappingsPath), { recursive: true });
  fs.writeFileSync(options.outputDraftPath, `${JSON.stringify(result.draft, null, 2)}\n`, "utf8");
  fs.writeFileSync(
    options.outputSourceMappingsPath,
    `${JSON.stringify(result.sourceMappings, null, 2)}\n`,
    "utf8",
  );

  return {
    draftPath: options.outputDraftPath,
    sourceMappingsPath: options.outputSourceMappingsPath,
    draft: result.draft,
    sourceMappings: result.sourceMappings,
  };
};

const isDirectExecution = (): boolean => {
  const entrypoint = process.argv[1];

  if (!entrypoint) {
    return false;
  }

  return path.resolve(entrypoint) === __filename;
};

const main = (): void => {
  try {
    const result = runCreateDefaultPageDraftFromTemplateCli(process.argv.slice(2));

    process.stdout.write(`${JSON.stringify({
      draftPath: result.draftPath,
      sourceMappingsPath: result.sourceMappingsPath,
      pageSlug: result.draft.pageSlug,
      title: result.draft.title,
      status: result.draft.status,
    }, null, 2)}\n`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    if (message.startsWith("HELP\n")) {
      process.stdout.write(`${message.slice(5)}\n`);
      process.exit(0);
    }

    process.stderr.write(`${message}\n`);
    process.exit(1);
  }
};

if (isDirectExecution()) {
  main();
}