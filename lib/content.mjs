// Rules shared by the build, the edit function and the tests.
export const MAX_BYTES = 200_000;
export const PATH_RE = /^content\/(?:[a-z0-9]+(?:[.-][a-z0-9]+)*\/){0,3}[a-z0-9]+(?:[.-][a-z0-9]+)*\.md$/;
export const KEYS = new Set(["title", "description", "purl", "vendor", "website", "alternate_urls", "icon"]);
const LINE_RE = /^([a-z_]+):[ \t]+(\S.*)$/;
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
  if (fm.data.alternate_urls && !/^\/[a-z0-9._-]+(, ?\/[a-z0-9._-]+)*$/.test(fm.data.alternate_urls)) return "alternate_urls must be a comma-separated list like /k8s, /kube.";
  if (fm.data.website && !/^https:\/\/[^\s"<>]+$/.test(fm.data.website)) return "website must be an https:// URL.";
  if (fm.body.trim().length < 20) return "The page body is empty.";
  return null;
}

export const NEWS_PATH = "_data/news.yml";
const NEWS_KEYS = new Set(["date", "title", "url", "source", "page", "icon"]);

export function validateNews(text) {
  if (typeof text !== "string") return "The news file is missing.";
  if (Buffer.byteLength(text, "utf8") > MAX_BYTES) return "The news file is too large.";
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)) return "The news file contains control characters.";
  const entries = [];
  for (const line of text.replace(/\r\n/g, "\n").split("\n")) {
    if (line.trim() === "" || line.startsWith("#")) continue;
    const m = /^(- |  )([a-z]+):[ \t]+(\S.*)$/.exec(line);
    if (!m) return `Each line must be "- date: ..." or two spaces and "key: value": ${line.slice(0, 60)}`;
    const [, lead, key, raw] = m;
    if (lead === "- ") {
      if (key !== "date") return "Each entry must start with \"- date:\".";
      entries.push({});
    }
    const entry = entries.at(-1);
    if (!entry) return "The first entry must start with \"- date:\".";
    if (!NEWS_KEYS.has(key)) return `Key "${key}" is not allowed in a news entry.`;
    if (key in entry) return `Key "${key}" is repeated in one entry.`;
    const value = unquote(raw.trim());
    if (value === null) return `Put the ${key} in double quotes: ${raw.slice(0, 60)}`;
    entry[key] = value;
  }
  if (!entries.length) return "The news file has no entries.";
  for (const e of entries) {
    const at = `Entry "${(e.title || e.date || "").slice(0, 50)}"`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) return `${at}: date must look like 2026-12-05.`;
    if (!e.title || e.title.length > 200) return `${at}: a title of at most 200 characters is needed.`;
    if (!e.source || e.source.length > 120) return `${at}: source is needed.`;
    if (!/^https:\/\/[^\s"<>]+$/.test(e.url || "")) return `${at}: url must be an https:// URL.`;
    if (e.page && !/^\/[a-z0-9./#-]*$/.test(e.page)) return `${at}: page must be a path on this site, like /software/openssh/.`;
  }
  return null;
}

export const validEdit = (path) => path === NEWS_PATH || validPath(path);
export const validateEdit = (path, text) => (path === NEWS_PATH ? validateNews(text) : validatePage(text));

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
  if (path === NEWS_PATH) return "/news/";
  const rel = path.replace(/^content\//, "").replace(/\.md$/, "").replace(/^(software|platforms|protocols|algorithms)\/(?!index$)/, "");
  return "/" + (rel === "index" ? "" : rel.replace(/\/index$/, "") + "/");
}

export const MARKDOWN_OPTIONS = { html: false, linkify: true, typographer: false };
