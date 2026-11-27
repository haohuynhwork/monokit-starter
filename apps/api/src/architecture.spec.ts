import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// The dependency rules from AGENTS.md ("Api architecture"), checked on the
// imports of every non-test file:
// - domain/ imports no framework and no outer layer;
// - application/ imports no infrastructure/, http/ or graphql/ (ports in
//   domain/ or application/ports/ instead);
// - a context reaches another only through its application/ (commands,
//   queries, ports) or its domain/events/. common/ is shared by all.
// Bounded contexts live in contexts/<name>/; everything else in src/ is
// technical (common/, seed/, scripts/).

const SRC = dirname(fileURLToPath(import.meta.url));
const LAYERS = [
  "domain",
  "application",
  "infrastructure",
  "http",
  "graphql",
] as const;
type Layer = (typeof LAYERS)[number];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, {
    withFileTypes: true,
  }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) {
      return sourceFiles(path);
    }
    return e.name.endsWith(".ts") && !/\.(spec|testing)\.ts$/.test(e.name)
      ? [
          path,
        ]
      : [];
  });
}

function importsOf(file: string): string[] {
  const text = readFileSync(file, "utf8");
  return [
    ...text.matchAll(/^\s*(?:import|export)[^"']*?from\s+["']([^"']+)["']/gm),
  ].map((m) => m[1]);
}

// 'contexts/users/application/commands/x.ts' -> { context: 'users', layer: 'application', rest: [...] }
// 'common/http/x.ts' -> { context: 'common', layer: 'http', rest: [...] }
function locate(path: string) {
  const parts = relative(SRC, path).split(sep);
  const [context, layer, ...rest] =
    parts[0] === "contexts" ? parts.slice(1) : parts;
  return {
    context,
    layer: LAYERS.includes(layer as Layer) ? (layer as Layer) : null,
    rest,
  };
}

function violations(): string[] {
  const found: string[] = [];
  for (const file of sourceFiles(SRC)) {
    const from = locate(file);
    if (!from.layer) {
      continue;
    }
    for (const spec of importsOf(file)) {
      const where = `${relative(SRC, file)} imports ${spec}`;
      if (!spec.startsWith(".")) {
        if (
          from.layer === "domain" &&
          /^(@nestjs|@packages|@prisma|zod$)/.test(spec)
        ) {
          found.push(`${where}: domain/ is framework-free`);
        }
        continue;
      }
      const to = locate(resolve(dirname(file), spec));
      if (from.layer === "domain" && to.layer && to.layer !== "domain") {
        found.push(`${where}: domain/ imports no outer layer`);
      }
      if (
        from.layer === "application" &&
        (to.layer === "infrastructure" ||
          to.layer === "http" ||
          to.layer === "graphql")
      ) {
        found.push(`${where}: application/ depends on ports, not adapters`);
      }
      const crossContext =
        to.context !== from.context && to.context !== "common" && to.layer;
      const published =
        to.layer === "application" ||
        (to.layer === "domain" && to.rest[0] === "events");
      if (crossContext && !published) {
        found.push(
          `${where}: other contexts only through application/ or domain/events/`,
        );
      }
    }
  }
  return found;
}

describe("architecture", () => {
  it("follows the dependency rules", () => {
    expect(violations()).toEqual([]);
  });
});
