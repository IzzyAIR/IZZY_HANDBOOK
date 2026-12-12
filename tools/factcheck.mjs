// Lists facts of old documents that are missing in the new ones after a documentation rewrite.
// A fact is a `backtick string` or a requirement code like ARC-71.
// Usage: node tools/factcheck.mjs <repo-dir> <base-ref> <old-file>...
//   Old files are read from git at <base-ref>, new text is every .md in the working tree.
// Example: node tools/factcheck.mjs ../my-repo origin/main CLAUDE.md README.md PLAN.md
// Every reported line needs a reason: dropped on purpose, or restored in the new documents.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [repo, baseRef, ...oldFiles] = process.argv.slice(2);
if (!repo || !baseRef || oldFiles.length === 0) {
  console.error(
    "usage: node tools/factcheck.mjs <repo-dir> <base-ref> <old-file>...",
  );
  process.exit(2);
}
const root = path.resolve(repo);
const SKIP_DIRS = new Set([".git", "node_modules", "vendor", "dist", "build"]);

function collectNew(dir, parts = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectNew(full, parts);
    else if (entry.name.endsWith(".md"))
      parts.push(fs.readFileSync(full, "utf8"));
  }
  return parts;
}

const newText = collectNew(root).join("\n").replace(/\r/g, "");
const facts = new Set();
for (const file of oldFiles) {
  const old = execFileSync("git", ["-C", root, "show", `${baseRef}:${file}`], {
    encoding: "utf8",
  });
  for (const m of old
    .replace(/\r/g, "")
    .matchAll(/`[^`\n]+`|\b[A-Z]{2,4}-\d+\b/g))
    facts.add(m[0]);
}

const missing = [...facts].filter((fact) => !newText.includes(fact)).sort();
for (const fact of missing) console.log(`MISSING ${fact}`);
console.log(`facts: ${facts.size}, missing: ${missing.length}`);
