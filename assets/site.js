// Opens collapsed sections for in-page links and adds an expand-all control.
(() => {
  const sections = [...document.querySelectorAll("details.pqc-section")];
  if (!sections.length) return;

  function reveal() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    const section = target && target.closest("details.pqc-section");
    if (section && !section.open) {
      section.open = true;
      target.scrollIntoView({ block: "center" });
    }
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn pqc-expand";
  const label = () => {
    button.textContent = sections.every((s) => s.open) ? "Collapse all sections" : "Expand all sections";
  };
  button.addEventListener("click", () => {
    const open = !sections.every((s) => s.open);
    sections.forEach((s) => (s.open = open));
    label();
  });
  sections.forEach((s) => s.addEventListener("toggle", label));
  sections[0].before(button);
  label();

  window.addEventListener("hashchange", reveal);
  window.addEventListener("beforeprint", () => sections.forEach((s) => (s.open = true)));
  reveal();
})();
