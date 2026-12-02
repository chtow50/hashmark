import assert from "node:assert/strict";
import { test } from "node:test";
import { bareImports } from "./check-server-externals.mjs";

test("flags bare package imports and ignores relative, node: and builtin ones", () => {
  const src = [
    'import { a } from "./local.mjs";',
    'import fs from "node:fs";',
    'import { join } from "path";',
    'import { x } from "tslib";',
    'const m = await import("@radix-ui/react-menu");',
    'import "side-effect-pkg";',
  ].join("\n");
  assert.deepEqual(bareImports(src).sort(), ["@radix-ui/react-menu", "side-effect-pkg", "tslib"]);
});

test("clean source has no externals", () => {
  assert.deepEqual(bareImports('import a from "./a.mjs"; export { a } from "../b.mjs";'), []);
});
