// Finds broken relative links and anchors in every .md file of a repository.
// Usage: node tools/linkcheck.mjs <repo-dir>
// Exit code 1 when something is broken. Code blocks and external URLs are skipped.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? ".");
const SKIP_DIRS = new Set([".git", "node_modules", "vendor", "dist", "build"]);
let broken = 0;

/** GitHub-style heading slug: lower case, punctuation dropped, spaces to dashes. */
const slug = (heading) =>
  heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\- _]/gu, "")
    .replace(/ /g, "-");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".md")) check(full);
  }
}

function check(file) {
  const text = fs.readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1];
    if (/^[a-z]+:/i.test(target) || target.startsWith("#")) continue;
    const [rel, anchor] = target.split("#");
    const resolved = path.normalize(
      path.join(path.dirname(file), decodeURI(rel)),
    );
    const where = path.relative(root, file);
    if (!fs.existsSync(resolved)) {
      console.log(`BROKEN  ${where} -> ${target}`);
      broken++;
      continue;
    }
    if (anchor && resolved.endsWith(".md")) {
      const headings = [
        ...fs.readFileSync(resolved, "utf8").matchAll(/^#+ (.*)$/gm),
      ].map((h) => slug(h[1]));
      if (!headings.includes(decodeURI(anchor))) {
        console.log(`ANCHOR  ${where} -> ${target}`);
        broken++;
      }
    }
  }
}

walk(root);
console.log(`broken: ${broken}`);
process.exit(broken ? 1 : 0);
