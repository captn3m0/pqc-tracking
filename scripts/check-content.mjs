// Fails the build before Eleventy runs if any page breaks the content rules.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { NEWS_PATH, validPath, validateNews, validatePage } from "../lib/content.mjs";

const problems = [];
const names = new Map();
for (const entry of readdirSync("content", { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name).replaceAll("\\", "/");
  if (!path.endsWith(".md")) {
    if (entry.name !== "content.json") problems.push(`${path}: only Markdown pages belong in content/`);
    continue;
  }
  const flat = /^content\/(software|platforms|protocols|algorithms)\/([^/]+)\.md$/.exec(path);
  const top = /^content\/([^/]+)\/index\.md$/.exec(path);
  const name = flat && flat[2] !== "index" ? flat[2] : top ? top[1] : null;
  if (name && names.has(name)) problems.push(`${path}: its URL /${name}/ is already used by ${names.get(name)}`);
  if (name) names.set(name, path);
  if (!validPath(path)) problems.push(`${path}: path must be lowercase words separated by hyphens`);
  const error = validatePage(readFileSync(path, "utf8"));
  if (error) problems.push(`${path}: ${error}`);
}

const newsError = validateNews(readFileSync(NEWS_PATH, "utf8"));
if (newsError) problems.push(`${NEWS_PATH}: ${newsError}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("content ok");
