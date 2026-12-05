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
    "reviewed: " + new Date().toISOString().slice(0, 10),
    "---",
    "",
    "One or two sentences on what this product is and where it uses public-key cryptography.",
    "",
    "## Summary",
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

  function body(source) {
    const end = source.startsWith("---\n") ? source.indexOf("\n---\n", 3) : -1;
    return end === -1 ? source : source.slice(end + 5);
  }

  function render() {
    if (!md) {
      md = window.markdownit({ html: false, linkify: true, typographer: false });
      const fence = md.renderer.rules.fence;
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx];
        if (token.info.trim() !== "proof") return fence(tokens, idx, options, env, self);
        return '<aside class="proof pending"><p>Proof <code>' + md.utils.escapeHtml(token.content.trim()) + "</code> is filled in when the page is built.</p></aside>";
      };
    }
    preview.innerHTML = md.render(body(text.value.replace(/\r\n/g, "\n")));
  }

  function show(which) {
    panes.dataset.show = which;
    $("tab-write").setAttribute("aria-selected", String(which === "write"));
    $("tab-preview").setAttribute("aria-selected", String(which === "preview"));
    if (which === "preview") render();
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
    render();
    loadCaptcha();
  }

  async function send(event) {
    event.preventDefault();
    const content = text.value.replace(/\r\n/g, "\n");
    if (!isNew && content === data.source) return say("Nothing has changed yet.", true);
    const token = window.turnstile && captcha !== null ? window.turnstile.getResponse(captcha) : "";
    if (!token) return say("Complete the check above first.", true);
    const path = isNew ? "content/" + $("editor-path").value.trim().replace(/^\/+|\/+$/g, "") + ".md" : data.path;
    submit.disabled = true;
    say("Sending…");
    try {
      const res = await fetch("/api/propose", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          path,
          content,
          base: isNew ? null : await blobSha(data.source),
          summary: $("editor-summary").value,
          name: $("editor-name").value,
          captcha: token,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "The edit could not be sent (" + res.status + ").");
      localStorage.removeItem(draftKey);
      status.classList.remove("error");
      status.textContent = "Thank you. Your change is waiting for review: ";
      const link = document.createElement("a");
      link.href = out.url;
      link.textContent = "pull request #" + out.number;
      status.append(link);
    } catch (err) {
      say(err.message, true);
      submit.disabled = false;
      if (window.turnstile && captcha !== null) window.turnstile.reset(captcha);
    }
  }

  $("edit-open").addEventListener("click", open);
  $("editor-close").addEventListener("click", () => dialog.close());
  $("tab-write").addEventListener("click", () => show("write"));
  $("tab-preview").addEventListener("click", () => show("preview"));
  $("editor-form").addEventListener("submit", send);
  text.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      localStorage.setItem(draftKey, text.value);
      render();
    }, 200);
  });
  if (isNew) $("edit-open").textContent = "Start a new page";
  if (location.hash === "#edit") open();
})();
