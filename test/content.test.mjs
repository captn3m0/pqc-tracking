import assert from "node:assert/strict";
import { generateKeyPairSync, createVerify } from "node:crypto";
import { test } from "node:test";
import { addedLines, pageUrl, splitFrontMatter, validPath, validatePage } from "../lib/content.mjs";
import { appJwt, readKey } from "../netlify/functions/propose.mjs";

const page = (front, body = "Some body text that is long enough.\n") => `---\n${front}\n---\n${body}`;

test("paths are limited to Markdown under content/", () => {
  for (const ok of ["content/index.md", "content/github/ssh.md", "content/protocols/tls-1.3.md", "content/a/b/c/d.md"]) {
    assert.equal(validPath(ok), true, ok);
  }
  for (const bad of [
    "netlify.toml",
    "content/../netlify.toml",
    "content/a.yml",
    ".github/workflows/x.md",
    "content/A.md",
    "content//a.md",
    "content/a/b/c/d/e.md",
    "content/.hidden.md",
    "content/a b.md",
    "/content/a.md",
  ]) {
    assert.equal(validPath(bad), false, bad);
  }
});

test("front matter accepts only known plain keys", () => {
  assert.equal(validatePage(page("title: OpenSSH\nvendor: OpenBSD")), null);
  assert.equal(validatePage(page('title: "Quoted: title"')), null);
  assert.match(validatePage(page("title: X\nlayout: other.njk")), /not allowed/);
  assert.match(validatePage(page("title: X\npermalink: /index.html")), /not allowed/);
  assert.match(validatePage(page("title: X\neleventyComputed:\n  a: b")), /key: value|not allowed/);
  assert.match(validatePage(page("title: [a, b]")), /plain text/);
  assert.match(validatePage(page("title: !!js/function x")), /plain text/);
  assert.match(validatePage(page("vendor: OpenBSD")), /needs a title/);
  assert.match(validatePage(page("title: X\nreviewed: 2026-12-05")), /not allowed/);
  assert.match(validatePage("---js\n{title: 'x'}\n---\nbody body body body body"), /front matter/);
  assert.match(validatePage("No front matter at all, just text."), /front matter/);
  assert.match(validatePage(page("title: X", "short")), /empty/);
});

test("front matter and body are split", () => {
  const out = splitFrontMatter(page("title: A\nvendor: B", "Body\n"));
  assert.deepEqual(out.data, { title: "A", vendor: "B" });
  assert.equal(out.body, "Body\n");
});

test("added lines ignore unchanged and blank lines", () => {
  assert.deepEqual(addedLines("a\nb\nc", "a\nx\nb\n\nc\ny"), ["x", "y"]);
  assert.deepEqual(addedLines("", "one\ntwo"), ["one", "two"]);
  assert.deepEqual(addedLines("a\na", "a\na\na"), ["a"]);
});

test("page URLs follow the content path", () => {
  assert.equal(pageUrl("content/index.md"), "/");
  assert.equal(pageUrl("content/github/index.md"), "/github/");
  assert.equal(pageUrl("content/github/ssh.md"), "/github/ssh/");
  assert.equal(pageUrl("content/software/nginx.md"), "/nginx/");
  assert.equal(pageUrl("content/software/index.md"), "/software/");
});

test("the app JWT is RS256 and verifies", () => {
  const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const pem = privateKey.export({ type: "pkcs1", format: "pem" });
  const jwt = appJwt("client-id", readKey(Buffer.from(pem).toString("base64")), 1_800_000_000);
  const [head, body, signature] = jwt.split(".");
  assert.deepEqual(JSON.parse(Buffer.from(head, "base64url")), { alg: "RS256", typ: "JWT" });
  assert.deepEqual(JSON.parse(Buffer.from(body, "base64url")), { iat: 1_799_999_940, exp: 1_800_000_540, iss: "client-id" });
  assert.equal(createVerify("RSA-SHA256").update(`${head}.${body}`).verify(publicKey, signature, "base64url"), true);
  assert.equal(readKey(pem.replace(/\n/g, "\\n")), pem);
});

test("news entries are validated", async () => {
  const { validateNews, validEdit } = await import("../lib/content.mjs");
  const ok = "# note\n- date: 2026-12-05\n  title: \"A: b\"\n  url: https://example.org/a\n  source: Example\n";
  assert.equal(validateNews(ok), null);
  assert.match(validateNews(ok.replace("https://", "http://")), /https/);
  assert.match(validateNews(ok.replace('"A: b"', "A: b")), /quotes/);
  assert.match(validateNews(ok + "  extra: x\n"), /not allowed/);
  assert.equal(validEdit("_data/news.yml"), true);
  assert.equal(validEdit("_data/proofs.json"), false);
});
