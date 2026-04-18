#!/usr/bin/env node
/**
 * scaffold-composition.mjs — Composition skeleton scaffolder for Stage 6.
 * See doc/14_video_generation_workflow.md §9 and doc/15_workflow_implementation_plan.md §3.
 *
 * Usage:
 *   npm run scaffold-composition -- --seq 19 --slug product-launch
 *   node scripts/scaffold-composition.mjs --seq 19 --slug product-launch
 *
 * Creates:
 *   src/compositions/NN-slug/
 *   ├── PascalCaseSlug.tsx   (stub component)
 *   ├── data.ts              (empty SCENES array + TOTAL_FRAMES = 0)
 *   ├── schema.ts            (minimal Zod schema)
 *   └── metadata.ts          (TemplateDefinition wired to component + TOTAL_FRAMES)
 *
 * Also appends an import + registry entry to src/lib/templates/registry.ts.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DOC_DIR = path.join(ROOT, "doc");
const COMPOSITIONS_DIR = path.join(ROOT, "src", "compositions");
const REGISTRY_PATH = path.join(ROOT, "src", "lib", "templates", "registry.ts");

// ─── Arg parsing ─────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const key = argv[i].slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
      args[key] = val;
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));

function usage() {
  console.error(
    "Usage: npm run scaffold-composition -- --seq <NN> --slug <kebab-case-slug>\n" +
    "Example: npm run scaffold-composition -- --seq 19 --slug product-launch"
  );
  process.exit(1);
}

const { seq, slug } = args;

if (!seq || !slug) {
  console.error("Error: --seq and --slug are required.\n");
  usage();
}

const seqNum = parseInt(seq, 10);
if (isNaN(seqNum) || seqNum < 1) {
  console.error(`Error: --seq must be a positive integer. Got: "${seq}"`);
  process.exit(1);
}

if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(`Error: --slug must be lowercase kebab-case. Got: "${slug}"`);
  process.exit(1);
}

const nn = String(seqNum).padStart(2, "0");

// ─── Derived names ────────────────────────────────────────────────────────────

// "product-launch" → "ProductLaunch"
function toPascalCase(kebab) {
  return kebab
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

// "product-launch" → "productLaunch" (for camelCase export names)
function toCamelCase(kebab) {
  const pascal = toPascalCase(kebab);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

const compId = `${nn}-${slug}`;               // "19-product-launch"
const componentName = toPascalCase(slug);      // "ProductLaunch"
const metadataExport = `${toCamelCase(slug)}Metadata`; // "productLaunchMetadata"
const schemaExport = `${componentName}Schema`; // "ProductLaunchSchema"
const propsType = `${componentName}Props`;     // "ProductLaunchProps"
const compDir = path.join(COMPOSITIONS_DIR, compId);

// ─── Pre-flight checks ────────────────────────────────────────────────────────

// Check storyboard exists (optional lint — warns but does not block)
const storyboardPath = path.join(DOC_DIR, `${nn}_${slug}_storyboard.md`);
if (!fs.existsSync(storyboardPath)) {
  console.warn(
    `Warning: Storyboard not found at doc/${nn}_${slug}_storyboard.md\n` +
    `Stage 4 should be complete before scaffolding. Continuing anyway.\n`
  );
}

// Block if composition folder already exists
if (fs.existsSync(compDir)) {
  console.error(
    `Error: Composition folder already exists: src/compositions/${compId}/\n` +
    `Delete it first if you want to re-scaffold.`
  );
  process.exit(1);
}

// ─── Generate stub files ──────────────────────────────────────────────────────

fs.mkdirSync(compDir, { recursive: true });

// schema.ts
const schemaContent = `import { z } from "zod";

export const ${schemaExport} = z.object({
  showSubtitle: z.boolean().default(true),
});

export type ${propsType} = z.infer<typeof ${schemaExport}>;
`;

// data.ts
const dataContent = `export interface Scene {
  id: string;
  title: string;
  durationInFrames: number;
}

export const SCENES: Scene[] = [
  // TODO: fill in scenes from doc/${nn}_${slug}_outline.md and doc/${nn}_${slug}_storyboard.md
  // Example:
  // { id: "hook", title: "Hook", durationInFrames: 300 },
];

export const TOTAL_FRAMES = SCENES.reduce((sum, s) => sum + s.durationInFrames, 0);
`;

// metadata.ts
const metadataContent = `import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { ${componentName} } from "./${componentName}";
import { ${propsType}, ${schemaExport} } from "./schema";
import { TOTAL_FRAMES } from "./data";

export const ${metadataExport}: TemplateDefinition<${propsType}> = {
  id: "${compId}",
  version: "1.0.0",
  category: "marketing",
  title: "${toPascalCase(slug).replace(/([A-Z])/g, " $1").trim()}",
  description: "TODO: add description from doc/${nn}_${slug}_brief.md",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: ${schemaExport},
  calculateDuration: () => TOTAL_FRAMES,
  defaultProps: {
    showSubtitle: true,
  },
  tags: [],
  component: ${componentName},
};
`;

// Component .tsx
const componentContent = `import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { ${propsType} } from "./schema";
import { SCENES } from "./data";

export const ${componentName}: React.FC<${propsType}> = ({ showSubtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (SCENES.length === 0) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#0F1628",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Inter', Arial, sans-serif",
          color: "#FFFFFF",
          fontSize: 48,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 24 }}>🎬</div>
          <div>${compId}</div>
          <div style={{ fontSize: 24, color: "#6B7280", marginTop: 16 }}>
            Scaffold ready — fill in data.ts to begin
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  let offset = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0F1628" }}>
      {SCENES.map((scene) => {
        const from = offset;
        offset += scene.durationInFrames;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={scene.durationInFrames}>
            <AbsoluteFill
              style={{
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Inter', Arial, sans-serif",
                color: "#FFFFFF",
                fontSize: 48,
              }}
            >
              {scene.title}
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
`;

const files = [
  { rel: "schema.ts",        content: schemaContent },
  { rel: "data.ts",          content: dataContent },
  { rel: "metadata.ts",      content: metadataContent },
  { rel: `${componentName}.tsx`, content: componentContent },
];

for (const { rel, content } of files) {
  fs.writeFileSync(path.join(compDir, rel), content, "utf-8");
}

// ─── Wire up registry ─────────────────────────────────────────────────────────

if (!fs.existsSync(REGISTRY_PATH)) {
  console.error(`Error: Registry not found at ${REGISTRY_PATH}`);
  process.exit(1);
}

let registry = fs.readFileSync(REGISTRY_PATH, "utf-8");

// Find highest existing metadata index
const existingIndices = [...registry.matchAll(/as metadata(\d+)/g)].map((m) => parseInt(m[1], 10));
const nextIndex = existingIndices.length > 0 ? Math.max(...existingIndices) + 1 : 0;

// Insert import before "import { TemplateDefinition }" line
const importLine = `import { ${metadataExport} as metadata${nextIndex} } from "../../compositions/${compId}/metadata";\n`;
const templateDefImport = `import { TemplateDefinition } from "./types";`;
if (!registry.includes(templateDefImport)) {
  console.error(`Error: Could not find anchor line in registry.ts: "${templateDefImport}"`);
  process.exit(1);
}
registry = registry.replace(templateDefImport, importLine + templateDefImport);

// Append to templateRegistry array (before the closing bracket)
const registryClose = `];`;
const lastBracket = registry.lastIndexOf(registryClose);
if (lastBracket === -1) {
  console.error("Error: Could not find end of templateRegistry array in registry.ts");
  process.exit(1);
}
const registryEntry = `  metadata${nextIndex},\n`;
registry = registry.slice(0, lastBracket) + registryEntry + registry.slice(lastBracket);

fs.writeFileSync(REGISTRY_PATH, registry, "utf-8");

// ─── Done ─────────────────────────────────────────────────────────────────────

const created = files.map((f) => `  src/compositions/${compId}/${f.rel}`);
created.push(`  src/lib/templates/registry.ts  (import + registry entry added)`);

console.log(`\n✓ Scaffolded composition skeleton for ${compId}:\n${created.join("\n")}`);
console.log(`
Next steps (Stage 6):
  1. Open src/compositions/${compId}/data.ts
     Fill in the SCENES array from doc/${nn}_${slug}_outline.md (one entry per scene, durationInFrames).
     TOTAL_FRAMES is computed automatically.

  2. Open src/compositions/${compId}/${componentName}.tsx
     Replace the per-scene placeholder divs with real Remotion JSX,
     using doc/${nn}_${slug}_storyboard.md as the visual spec.

  3. Update metadata.ts: set title, description, category, and tags from the brief.

  4. Run: npm run typecheck
     Fix any type errors before previewing.

  5. Run: npm run dev
     Open Remotion Studio and confirm the composition appears with the correct duration.
`);
