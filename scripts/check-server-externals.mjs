#!/usr/bin/env node
/**
 * Fails the build when the Vercel server function imports a bare package.
 *
 * The prebuilt function ships no node_modules, so any import the bundler leaves
 * external (e.g. tslib pulled in by a Radix menu) throws ERR_MODULE_NOT_FOUND at
 * cold start and every route returns 500. Only node: builtins may stay external.
 */
import { builtinModules } from "node:module";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const BUILTINS = new Set(builtinModules.flatMap((m) => [m, m.replace(/^node:/, "")]));
// Statement-level imports/re-exports at the start of a line, plus dynamic import("literal").
// Anchoring avoids false hits on prose inside bundled strings.
const SPEC = /(?:^[ \t]*(?:import\b[^;"'`\n]*?\bfrom\s*|import\s*|export\b[^;"'`\n]*?\bfrom\s*)|\bimport\s*\(\s*)["']([^"'\n]+)["']/gm;

/** @param {string} source */
export function bareImports(source) {
  const out = new Set();
  for (const m of source.matchAll(SPEC)) {
    const spec = m[1];
    if (spec.startsWith(".") || spec.startsWith("/") || spec.startsWith("node:") || spec.startsWith("data:")) continue;
    if (BUILTINS.has(spec) || BUILTINS.has(spec.split("/")[0])) continue;
    out.add(spec);
  }
  return [...out];
}

/** @param {string} dir @returns {string[]} */
function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".mjs") ? [p] : [];
  });
}

export function findExternals(funcDir) {
  /** @type {Record<string, string[]>} */
  const hits = {};
  for (const file of walk(funcDir)) {
    const bare = bareImports(readFileSync(file, "utf8"));
    if (bare.length) hits[file] = bare;
  }
  return hits;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const funcDir = join(root, ".vercel/output/functions/__server.func");
  const hits = findExternals(funcDir);
  const files = Object.keys(hits);
  if (files.length) {
    console.error("[server-externals] FAIL: the server function imports packages that are not bundled (no node_modules on Vercel):");
    for (const f of files) console.error(`  ${f.replace(root + "/", "")}: ${hits[f].join(", ")}`);
    process.exit(1);
  }
  console.log(`[server-externals] OK — no bare package imports in ${pathToFileURL(funcDir).pathname.replace(root + "/", "")}`);
}
