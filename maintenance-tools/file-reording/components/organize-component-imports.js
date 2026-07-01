#!/usr/bin/env node
/**
 * Sorts @Component({ imports: [...] }) array entries alphabetically
 * for all *.component.ts files under the given root directory.
 *
 * Usage:
 *   node sort-standalone-component-imports.js ./src
 */

const fs = require("fs");
const path = require("path");

const ROOT = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();

// Only touch actual component TS files
function isTargetFile(filePath) {
  const p = filePath.replace(/\\/g, "/");
  return (
    p.endsWith(".component.ts") &&
    !p.endsWith(".component.spec.ts") &&
    !p.endsWith(".constants.component.ts") && // just in case someone did this
    !p.endsWith(".constant.ts") &&
    !p.endsWith(".constants.ts")
  );
}

function walk(dir, out = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      // Skip common build dirs
      if (
        e.name === "node_modules" ||
        e.name === "dist" ||
        e.name === ".angular" ||
        e.name === ".git"
      ) {
        continue;
      }
      walk(full, out);
    } else if (e.isFile()) {
      if (isTargetFile(full)) out.push(full);
    }
  }
  return out;
}

/**
 * Replace the contents of an `imports: [ ... ]` array inside @Component(...)
 * with sorted entries.
 *
 * Safety-first rules:
 * - Only sorts if array elements are "simple" (Identifiers or MemberExpressions),
 *   e.g. IonCard, CommonModule, RouterLink, Foo.Bar
 * - Skips arrays containing spreads, function calls, ternaries, objects, etc.
 * - Keeps one entry per line, with trailing commas.
 */
function sortComponentImportsInFileText(text) {
  let changed = false;

  // Find @Component( ... ) blocks (best-effort, non-AST)
  // We then look for `imports: [` within that block.
  const componentCallRegex = /@Component\s*\(\s*\{([\s\S]*?)\}\s*\)/g;

  const nextText = text.replace(componentCallRegex, (fullMatch, objBody) => {
    const importsPropRegex = /imports\s*:\s*\[([\s\S]*?)\]/m;
    const m = objBody.match(importsPropRegex);
    if (!m) return fullMatch;

    const inner = m[1];

    // Determine indentation used for array items:
    // look for first non-empty line inside the array.
    const lines = inner.split("\n");
    const firstNonEmpty = lines.find((l) => l.trim().length > 0) || "";
    const indentMatch = firstNonEmpty.match(/^(\s*)/);
    const itemIndent = indentMatch ? indentMatch[1] : "    ";

    // Parse entries by lines (keeps it predictable)
    // We only accept simple tokens per line: Identifier or dotted Identifier.
    // Also ignore blank lines.
    const rawItems = lines.map((l) => l.trim()).filter((t) => t.length > 0);

    // If there are comments or complex tokens, bail out to avoid damage.
    // Accept patterns like: IonCard, RouterLink, Foo.Bar, Foo.Bar.Baz
    const SIMPLE = /^[A-Za-z_\$][\w\$]*(\.[A-Za-z_\$][\w\$]*)*,?$/;

    // Also allow trailing commas (we normalize)
    const normalized = rawItems.map((t) => t.replace(/,$/, ""));

    const allSimple = normalized.every((t) => SIMPLE.test(t));
    if (!allSimple) {
      return fullMatch; // skip safely
    }

    const sorted = [...normalized].sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: "base" }),
    );

    const isAlreadySorted = normalized.every((v, i) => v === sorted[i]);
    if (isAlreadySorted) return fullMatch;

    // Rebuild the imports inner text, one per line, trailing commas.
    const rebuiltInner =
      "\n" + sorted.map((v) => `${itemIndent}${v},`).join("\n") + "\n";

    const newObjBody = objBody.replace(
      importsPropRegex,
      `imports: [${rebuiltInner}]`,
    );
    changed = true;

    return fullMatch.replace(objBody, newObjBody);
  });

  return { text: nextText, changed };
}

function run() {
  const files = walk(ROOT);

  let touched = 0;
  let skipped = 0;

  for (const file of files) {
    const original = fs.readFileSync(file, "utf8");
    const { text: updated, changed } = sortComponentImportsInFileText(original);

    if (changed) {
      fs.writeFileSync(file, updated, "utf8");
      touched++;
      console.log(`✔ updated: ${path.relative(ROOT, file)}`);
    } else {
      skipped++;
    }
  }

  console.log(
    `\nDone. Updated ${touched} file(s). Skipped ${skipped} file(s).`,
  );
}

run();
