// Rules shared by the build, the edit function and the tests.
export const MAX_BYTES = 200_000;
export const PATH_RE = /^content\/(?:[a-z0-9]+(?:[.-][a-z0-9]+)*\/){0,3}[a-z0-9]+(?:[.-][a-z0-9]+)*\.md$/;
export const KEYS = new Set(["title", "description", "reviewed", "purl", "vendor", "website"]);
const LINE_RE = /^([a-z]+):[ \t]+(\S.*)$/;
const UNSAFE_VALUE = /^[\[{>|&*!%@`]/;

export function validPath(path) {
  return typeof path === "string" && path.length <= 120 && PATH_RE.test(path);
}

export function splitFrontMatter(text) {
  const src = text.replace(/\r\n/g, "\n");
  if (!src.startsWith("---\n")) return { error: "The page must start with a front matter block (---)." };
  const end = src.indexOf("\n---\n", 3);
  if (end === -1) return { error: "The front matter block is not closed with ---." };
  const data = {};
  for (const line of src.slice(4, end).split("\n")) {
    if (line.trim() === "") continue;
    const m = LINE_RE.exec(line);
    if (!m) return { error: `Front matter line is not "key: value": ${line.slice(0, 60)}` };
    const [, key, raw] = m;
    if (!KEYS.has(key)) return { error: `Front matter key "${key}" is not allowed.` };
    if (key in data) return { error: `Front matter key "${key}" is repeated.` };
    const value = unquote(raw.trim());
    if (value === null) return { error: `Front matter value for "${key}" is not plain text.` };
    data[key] = value;
  }
  return { data, body: src.slice(end + 5) };
}

function unquote(raw) {
  const q = raw[0];
  if (q === '"' || q === "'") {
    if (raw.length < 2 || raw.at(-1) !== q) return null;
    const inner = raw.slice(1, -1);
    return inner.includes(q) || inner.includes("\\") ? null : inner;
  }
  if (UNSAFE_VALUE.test(raw) || raw.includes(": ") || raw.includes(" #")) return null;
  return raw;
}

export function validatePage(text) {
  if (typeof text !== "string") return "The page content is missing.";
  if (Buffer.byteLength(text, "utf8") > MAX_BYTES) return "The page is too large.";
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)) return "The page contains control characters.";
  const fm = splitFrontMatter(text);
  if (fm.error) return fm.error;
  if (!fm.data.title) return "The front matter needs a title.";
  if (fm.data.title.length > 100) return "The title is too long.";
  if (fm.data.reviewed && !/^\d{4}-\d{2}-\d{2}$/.test(fm.data.reviewed)) return "reviewed must be a date like 2026-12-05.";
  if (fm.data.website && !/^https:\/\/[^\s"<>]+$/.test(fm.data.website)) return "website must be an https:// URL.";
  if (fm.body.trim().length < 20) return "The page body is empty.";
  return null;
}

export function addedLines(before, after) {
  const seen = new Map();
  for (const line of (before || "").split("\n")) seen.set(line, (seen.get(line) || 0) + 1);
  const added = [];
  for (const line of after.split("\n")) {
    const left = seen.get(line) || 0;
    if (left > 0) seen.set(line, left - 1);
    else if (line.trim() !== "") added.push(line);
  }
  return added;
}

export function pageUrl(path) {
  const rel = path.replace(/^content\//, "").replace(/\.md$/, "");
  return "/" + (rel === "index" ? "" : rel.replace(/\/index$/, "") + "/");
}

export const MARKDOWN_OPTIONS = { html: false, linkify: true, typographer: false };
