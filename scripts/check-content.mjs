// Fails the build before Eleventy runs if any page breaks the content rules.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { validPath, validatePage } from "../lib/content.mjs";

const problems = [];
for (const entry of readdirSync("content", { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name).replaceAll("\\", "/");
  if (!path.endsWith(".md")) {
    if (entry.name !== "content.json") problems.push(`${path}: only Markdown pages belong in content/`);
    continue;
  }
  if (!validPath(path)) problems.push(`${path}: path must be lowercase words separated by hyphens`);
  const error = validatePage(readFileSync(path, "utf8"));
  if (error) problems.push(`${path}: ${error}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("content ok");
