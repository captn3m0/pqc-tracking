// Two-pane Markdown editor that proposes page edits as pull requests.
(() => {
  const data = JSON.parse(document.getElementById("page-data").textContent);
  const $ = (id) => document.getElementById(id);
  const dialog = $("editor");
  const text = $("editor-text");
  const preview = $("pane-preview");
  const panes = dialog.querySelector(".editor-panes");
  const status = $("editor-status");
  const submit = $("editor-submit");
  const isNew = data.path === "content/contributing/new-page.md";
  const draftKey = "pqc-draft:" + data.path;
  let md = null;
  let captcha = null;
  let timer = 0;

  const TEMPLATE = [
    "---",
    "title: Product name",
    "vendor: Vendor name",
    "---",
    "",
    "One or two sentences on what this product is and where it uses public-key cryptography.",
    "",
    "## Cryptographic operations",
    "",
    "## Versions",
    "",
    "## Configuration",
    "",
    "## Vendor commitments",
    "",
    "## Open work",
    "",
    "## Proofs",
    "",
    "## References",
    "",
  ].join("\n");

  const hl = $("editor-hl");
  const escapeHtml = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const span = (cls, t) => '<span class="md-' + cls + '">' + t + "</span>";

  function inline(line) {
    return line.split(/(`[^`]*`)/).map((part, i) => {
      if (i % 2) return span("c", part);
      return part
        .replace(/\[\^[^\]\s]+\]:?/g, (m) => span("f", m))
        .replace(/(\[)([^\]\n]*)(\]\()([^)\s]*)(\))/g, (m, a, t, b, u, c) => a + span("l", t) + b + span("u", u) + c)
        .replace(/(\*\*|__)(?=\S)(.+?)\1/g, (m) => span("b", m))
        .replace(/(^|[\s(])(\*|_)(?=[^\s*_])([^*_]+?)\2(?=[\s).,;:!?]|$)/g, (m, pre, mark, t) => pre + span("i", mark + t + mark));
    }).join("");
  }

  function highlight() {
    const lines = text.value.split("\n");
    let fence = false;
    let front = lines[0] === "---";
    const out = lines.map((raw, n) => {
      const line = escapeHtml(raw);
      if (front) {
        if (n > 0 && raw === "---") front = false;
        return span("m", line);
      }
      if (/^\s*(```|~~~)/.test(raw)) {
        fence = !fence;
        return span("c", line);
      }
      if (fence) return span("c", line);
      if (/^#{1,6}\s/.test(raw)) return span("h", line);
      return inline(line).replace(/^(\s*)([-*+]|\d+\.)(\s)/, (m, a, b, c) => a + span("m", b) + c).replace(/^&gt;/, span("m", "&gt;"));
    });
    hl.innerHTML = out.join("\n") + "\n";
    hl.scrollTop = text.scrollTop;
  }

  function body(source) {
    const end = source.startsWith("---\n") ? source.indexOf("\n---\n", 3) : -1;
    return end === -1 ? source : source.slice(end + 5);
  }

  function render() {
    if (!md) {
      md = window.markdownit({ html: false, linkify: true, typographer: false });
      if (window.markdownitFootnote) md.use(window.markdownitFootnote);
      const fence = md.renderer.rules.fence;
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx];
        if (token.info.trim() !== "proof") return fence(tokens, idx, options, env, self);
        return '<aside class="proof pending"><p>Proof <code>' + md.utils.escapeHtml(token.content.trim()) + "</code> is filled in when the page is built.</p></aside>";
      };
    }
    const source = body(text.value.replace(/\r\n/g, "\n")).replace(/^\{: \.(guidance|target|progress|blocked) \}\n> ?/gm, (m, kind) => "> @@" + kind + "@@ ");
    if (data.path.endsWith(".yml")) {
      preview.innerHTML = "<pre>" + escapeHtml(text.value) + "</pre>";
      return;
    }
    preview.innerHTML = md.render(source).replace(/<blockquote>\s*<p>@@(guidance|target|progress|blocked)@@ ?/g, '<blockquote class="$1"><p>');
    for (const cell of preview.querySelectorAll("td")) colour(cell);
  }

  const MARKS = { green: "done", orange: "progress", red: "unplanned", grey: "unknown" };
  const STATES = [
    ["unknown", /^(unknown|not (stated|documented|listed|checked|confirmed|verified|published|mapped)|nothing published|none documented|no value listed|could not check|no .*documented$)/],
    ["progress", /^(in progress|planned|draft|(public )?preview|experimental|beta|(individual )?(internet-)?draft)\b/],
    ["unplanned", /^(classical|declined|requested|unplanned|not supported|(no|none)(?! ?\w))/],
    ["done", /^(yes|available|default|deployed|hybrid|pure|supported|can be disabled|removed)\b/],
  ];

  function colour(cell) {
    const copy = cell.cloneNode(true);
    copy.querySelectorAll("sup").forEach((n) => n.remove());
    const plain = copy.textContent.trim().toLowerCase();
    const mark = /^\{(green|orange|red|grey|plain)\}\s*/.exec(plain);
    let state = mark ? MARKS[mark[1]] : plain.includes("symmetric") ? null : (STATES.find(([, re]) => re.test(plain)) || [])[0];
    if (mark) {
      const first = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT).nextNode();
      if (first) first.nodeValue = first.nodeValue.replace(/^\s*\{[a-z]+\}\s*/, "");
    }
    if (state) cell.classList.add("st-" + state);
  }

  let syncing = false;
  function sync(from, to) {
    if (syncing) return;
    const range = from.scrollHeight - from.clientHeight;
    if (range <= 0) return;
    syncing = true;
    to.scrollTop = (from.scrollTop / range) * (to.scrollHeight - to.clientHeight);
    requestAnimationFrame(() => { syncing = false; });
  }

  function show(which) {
    panes.dataset.show = which;
    $("tab-write").setAttribute("aria-selected", String(which === "write"));
    $("tab-preview").setAttribute("aria-selected", String(which === "preview"));
    if (which === "preview") render();
    else highlight();
  }

  function say(message, isError) {
    status.textContent = message;
    status.classList.toggle("error", Boolean(isError));
  }

  async function blobSha(content) {
    const bytes = new TextEncoder().encode(content);
    const head = new TextEncoder().encode("blob " + bytes.length + "\0");
    const all = new Uint8Array(head.length + bytes.length);
    all.set(head);
    all.set(bytes, head.length);
    const digest = await crypto.subtle.digest("SHA-1", all);
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function loadCaptcha() {
    if (!data.turnstileKey) {
      say("Editing is not switched on for this site yet. You can still open a pull request on GitHub.", true);
      submit.disabled = true;
      return;
    }
    if (window.turnstile) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.onload = () => {
      captcha = window.turnstile.render("#editor-captcha", { sitekey: data.turnstileKey });
    };
    document.head.append(script);
  }

  function open() {
    const draft = localStorage.getItem(draftKey);
    text.value = draft ?? (isNew ? TEMPLATE : data.source);
    $("path-field").hidden = !isNew;
    if (isNew) $("editor-title").textContent = "New page";
    say(draft ? "Restored your unsent draft." : "");
    dialog.showModal();
    show("write");
    highlight();
    render();
    loadCaptcha();
  }

  function lock(on) {
    for (const el of $("editor-form").querySelectorAll("textarea, input, button[type=submit]")) el.disabled = on;
  }

  async function send(event) {
    event.preventDefault();
    const content = text.value.replace(/\r\n/g, "\n");
    if (!isNew && content === data.source) return say("Nothing has changed yet.", true);
    const token = window.turnstile && captcha !== null ? window.turnstile.getResponse(captcha) : "";
    if (!token) return say("Complete the check above first.", true);
    const path = isNew ? "content/" + $("editor-path").value.trim().replace(/^\/+|\/+$/g, "") + ".md" : data.path;
    const fields = { summary: $("editor-summary").value, name: $("editor-name").value, email: $("editor-email").value };
    lock(true);
    say("Sending…");
    try {
      const res = await fetch("/api/propose", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          path,
          content,
          base: isNew ? null : await blobSha(data.source),
          summary: fields.summary,
          name: fields.name,
          email: fields.email,
          captcha: token,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "The edit could not be sent (" + res.status + ").");
      localStorage.removeItem(draftKey);
      say("");
      dialog.close();
      const note = document.createElement("p");
      note.className = "pqc-notice";
      note.setAttribute("role", "status");
      note.textContent = "Thank you. Your change is waiting for review as ";
      const link = document.createElement("a");
      link.href = out.url;
      link.textContent = "pull request #" + out.number;
      note.append(link, ". It appears here once a maintainer merges it.");
      document.querySelector(".pqc-notice")?.remove();
      const main = document.getElementById("main-content") || document.body;
      main.prepend(note);
      note.scrollIntoView({ block: "center" });
      lock(false);
      if (window.turnstile && captcha !== null) window.turnstile.reset(captcha);
    } catch (err) {
      say(err.message, true);
      lock(false);
      if (window.turnstile && captcha !== null) window.turnstile.reset(captcha);
    }
  }

  $("edit-open").addEventListener("click", open);
  $("editor-close").addEventListener("click", () => dialog.close());
  $("tab-write").addEventListener("click", () => show("write"));
  $("tab-preview").addEventListener("click", () => show("preview"));
  text.addEventListener("scroll", () => sync(text, preview), { passive: true });
  preview.addEventListener("scroll", () => sync(preview, text), { passive: true });
  $("editor-form").addEventListener("submit", send);
  text.addEventListener("scroll", () => {
    hl.scrollTop = text.scrollTop;
  });
  text.addEventListener("input", () => {
    highlight();
    clearTimeout(timer);
    timer = setTimeout(() => {
      localStorage.setItem(draftKey, text.value);
      render();
      sync(text, preview);
    }, 200);
  });
  if (isNew) $("edit-open").textContent = "Start a new page";
  if (location.hash === "#edit") open();
})();
