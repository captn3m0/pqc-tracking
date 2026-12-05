// Turns an edit from the site into a pull request, after captcha and spam checks.
import { createPrivateKey, createSign, randomBytes } from "node:crypto";
import { addedLines, pageUrl, validEdit, validateEdit } from "../../lib/content.mjs";

const API = "https://api.github.com";
const b64url = (input) => Buffer.from(input).toString("base64url");
const reply = (status, body) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const clean = (s, max) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").replace(/@/g, "").trim().slice(0, max);

export function appJwt(clientId, pem, now = Math.floor(Date.now() / 1000)) {
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64url(JSON.stringify({ iat: now - 60, exp: now + 540, iss: clientId }));
  const signature = createSign("RSA-SHA256").update(`${head}.${body}`).sign(createPrivateKey(pem));
  return `${head}.${body}.${b64url(signature)}`;
}

export function readKey(raw) {
  const value = String(raw || "").trim();
  if (value.includes("BEGIN")) return value.replace(/\\n/g, "\n");
  return Buffer.from(value, "base64").toString("utf8");
}

async function github(token, method, path, body) {
  const res = await fetch(API + path, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      "user-agent": "pqc-directory-editor",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  return { status: res.status, ok: res.ok, data };
}

async function captchaOk(secret, token, ip) {
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  const out = await res.json().catch(() => ({}));
  return out.success === true;
}

async function spamVerdict(key, site, ip, agent, author, text) {
  if (!key) return "unchecked";
  const form = new URLSearchParams({
    api_key: key,
    blog: site,
    user_ip: ip || "0.0.0.0",
    user_agent: agent || "",
    comment_type: "comment",
    comment_author: author,
    comment_content: text.slice(0, 60_000),
  });
  try {
    const res = await fetch("https://rest.akismet.com/1.1/comment-check", { method: "POST", body: form });
    const verdict = (await res.text()).trim();
    if (verdict === "false") return "ham";
    if (verdict !== "true") return "unchecked";
    return res.headers.get("x-akismet-pro-tip") === "discard" ? "discard" : "spam";
  } catch {
    return "unchecked";
  }
}

export default async function handler(req, context) {
  if (req.method !== "POST") return reply(405, { error: "Use POST." });
  const env = (name) => process.env[name];
  const repo = env("GITHUB_REPO") || "captn3m0/pqc.directory";
  if (!env("TURNSTILE_SECRET") || !env("GITHUB_APP_PRIVATE_KEY") || !env("GITHUB_APP_CLIENT_ID")) {
    return reply(503, { error: "Editing is not configured on this site yet." });
  }

  let input;
  try {
    input = JSON.parse((await req.text()).slice(0, 400_000));
  } catch {
    return reply(400, { error: "The request was not valid JSON." });
  }
  const { path, content, base, captcha } = input || {};
  const summary = clean(input?.summary, 200);
  const name = clean(input?.name, 80) || "Anonymous";
  const email = String(input?.email ?? "").trim();
  if (email && (email.length > 120 || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email))) return reply(400, { error: "That email address does not look valid." });
  if (!validEdit(path)) return reply(400, { error: "That page path is not allowed. Use lowercase words and hyphens, like vendor/product." });
  const problem = validateEdit(path, content);
  if (problem) return reply(400, { error: problem });
  if (summary.length < 5) return reply(400, { error: "Add a short summary of the change." });
  if (typeof captcha !== "string" || !(await captchaOk(env("TURNSTILE_SECRET"), captcha, context?.ip))) {
    return reply(403, { error: "The captcha check failed. Try again." });
  }

  const jwt = appJwt(env("GITHUB_APP_CLIENT_ID"), readKey(env("GITHUB_APP_PRIVATE_KEY")));
  const install = await github(jwt, "GET", `/repos/${repo}/installation`);
  if (!install.ok) return reply(502, { error: "The editing service could not reach GitHub." });
  const grant = await github(jwt, "POST", `/app/installations/${install.data.id}/access_tokens`, {
    repositories: [repo.split("/")[1]],
    permissions: { contents: "write", pull_requests: "write" },
  });
  if (!grant.ok) return reply(502, { error: "The editing service could not sign in to GitHub." });
  const token = grant.data.token;

  const current = await github(token, "GET", `/repos/${repo}/contents/${path}?ref=main`);
  let before = "";
  if (current.status === 200) {
    if (!base) return reply(409, { error: "That page already exists. Open it and use Edit this page." });
    if (current.data.sha !== base) return reply(409, { error: "This page changed after you opened it. Copy your text, reload and apply it again." });
    before = Buffer.from(current.data.content, "base64").toString("utf8");
  } else if (current.status === 404) {
    if (base) return reply(409, { error: "This page no longer exists." });
  } else {
    return reply(502, { error: "The current page could not be read from GitHub." });
  }
  if (before === content) return reply(400, { error: "Nothing has changed." });

  const added = addedLines(before, content);
  const site = env("URL") || "https://pqc.directory";
  const verdict = await spamVerdict(env("AKISMET_KEY"), site, context?.ip, req.headers.get("user-agent"), name, `${summary}\n${added.join("\n")}`);
  if (verdict === "discard") return reply(422, { error: "This edit was rejected by the spam filter." });

  const head = await github(token, "GET", `/repos/${repo}/git/ref/heads/main`);
  if (!head.ok) return reply(502, { error: "The main branch could not be read." });
  const slug = path.replace(/^(content|_data)\//, "").replace(/\.yml$/, "").replace(/\.md$/, "").replace(/[^a-z0-9]+/g, "-");
  const branch = `edit/${slug}-${randomBytes(4).toString("hex")}`;
  const ref = await github(token, "POST", `/repos/${repo}/git/refs`, { ref: `refs/heads/${branch}`, sha: head.data.object.sha });
  if (!ref.ok) return reply(502, { error: "A branch for the edit could not be created." });

  const commit = await github(token, "PUT", `/repos/${repo}/contents/${path}`, {
    message: `[${slug}] ${summary}`.slice(0, 120),
    content: Buffer.from(content, "utf8").toString("base64"),
    branch,
    ...(base ? { sha: base } : {}),
    ...(email ? { author: { name, email } } : {}),
  });
  if (!commit.ok) {
    await github(token, "DELETE", `/repos/${repo}/git/refs/heads/${branch}`);
    return reply(502, { error: "The edit could not be saved." });
  }

  const pr = await github(token, "POST", `/repos/${repo}/pulls`, {
    title: `${base ? "Edit" : "New page"}: ${pageUrl(path)}`,
    head: branch,
    base: "main",
    body: [`> ${summary}`, "", `- Page: \`${path}\``, `- Contributor: ${name}`, `- Spam check: ${verdict}`, `- Lines added: ${added.length}`].join("\n"),
  });
  if (!pr.ok) return reply(502, { error: "The edit was saved but the pull request could not be opened." });
  if (verdict !== "ham") await github(token, "POST", `/repos/${repo}/issues/${pr.data.number}/labels`, { labels: [`spam-${verdict}`] });

  return reply(201, { url: pr.data.html_url, number: pr.data.number });
}

export const config = {
  path: "/api/propose",
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
