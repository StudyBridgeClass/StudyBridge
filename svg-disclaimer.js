(function () {
  const NOTE_TEXT = "*Note: This diagram is for concept reference only. Please refer to your textbook image for exact details.";
  const WRAP_CLASS = "svg-diagram";
  const NOTE_CLASS = "svg-note";

  function alreadyHasNote(svg) {
    // Skip if the SVG itself contains the note text (like Ch3 manual note)
    try {
      const txt = svg.textContent || "";
      if (txt.indexOf("concept reference") !== -1 || txt.indexOf("Refer to textbook") !== -1) return true;
    } catch (e) {}
    // Skip if its parent already has a note sibling
    const parent = svg.parentElement;
    if (parent && parent.classList && parent.classList.contains(WRAP_CLASS)) {
      if (parent.querySelector("." + NOTE_CLASS)) return true;
    }
    return false;
  }

  function decorate(svg) {
    if (!svg || svg.getAttribute("data-note-done") === "1") return;
    if (alreadyHasNote(svg)) { svg.setAttribute("data-note-done", "1"); return; }

    const wrap = document.createElement("div");
    wrap.className = WRAP_CLASS;
    // Preserve the SVG's own max-width styling
    svg.parentNode.insertBefore(wrap, svg);
    wrap.appendChild(svg);

    const note = document.createElement("div");
    note.className = NOTE_CLASS;
    note.textContent = NOTE_TEXT;
    wrap.appendChild(note);

    svg.setAttribute("data-note-done", "1");
  }

  function scan(root) {
    const scope = root || document;
    const svgs = scope.querySelectorAll("svg");
    svgs.forEach(decorate);
  }

  // Initial scan when DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => scan(document));
  } else {
    scan(document);
  }

  // Watch for dynamically rendered SVGs (tabs, mock, etc.)
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.tagName && node.tagName.toLowerCase() === "svg") {
          decorate(node);
        } else if (node.querySelectorAll) {
          node.querySelectorAll("svg").forEach(decorate);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();
