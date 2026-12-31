(function () {
  const NOTE_TEXT = "*Note: This diagram is for concept reference only. Please refer to your textbook image for exact details.";
  const WRAP_CLASS = "svg-diagram";
  const NOTE_CLASS = "svg-note";

  function isInContent(svg) {
    // Only wrap SVGs inside the main content or section cards — skip icons/logo
    return !!(svg.closest("#content, .section-card, .study-content, main, .mock-container"));
  }

  function alreadyWrapped(svg) {
    const p = svg.parentElement;
    return p && p.classList && p.classList.contains(WRAP_CLASS);
  }

  function hasInlineNote(svg) {
    try {
      const t = (svg.textContent || "").toLowerCase();
      return t.indexOf("refer to your textbook") !== -1 || t.indexOf("concept reference") !== -1 || t.indexOf("refer to textbook") !== -1;
    } catch (e) { return false; }
  }

  function decorate(svg) {
    if (!svg || svg.getAttribute("data-note-done") === "1") return;
    if (!isInContent(svg)) { svg.setAttribute("data-note-done", "1"); return; }

    // If the SVG already contains the disclaimer text inside it (like Ch3/Ch6 BPT), skip wrapping.
    if (hasInlineNote(svg)) { svg.setAttribute("data-note-done", "1"); return; }

    // Wrap in .svg-diagram if not already wrapped
    let wrap = svg.parentElement;
    if (!alreadyWrapped(svg)) {
      wrap = document.createElement("div");
      wrap.className = WRAP_CLASS;
      svg.parentNode.insertBefore(wrap, svg);
      wrap.appendChild(svg);
    }

    // Add note if wrapper doesn't already have one
    if (!wrap.querySelector("." + NOTE_CLASS)) {
      const note = document.createElement("div");
      note.className = NOTE_CLASS;
      note.textContent = NOTE_TEXT;
      wrap.appendChild(note);
    }

    svg.setAttribute("data-note-done", "1");
  }

  function scan(root) {
    const scope = root || document;
    const svgs = scope.querySelectorAll("svg");
    svgs.forEach(decorate);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => scan(document));
  } else {
    scan(document);
  }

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

  // Extra scan on navigation/tab clicks (covers delayed renders)
  document.addEventListener("click", function () { setTimeout(() => scan(document), 150); });
})();

  // ---- Section-level disclaimer below the tab bar (Class 10 chapters) ----
  function injectTabDisclaimer() {
    var unitTabs = document.getElementById('unit-tabs');
    if (!unitTabs) return;
    if (unitTabs.querySelector('.tab-disclaimer')) return;
    var tabBar = unitTabs.querySelector('.tab-bar');
    if (!tabBar) return;
    var note = document.createElement('div');
    note.className = 'tab-disclaimer';
    note.textContent = '*Note: Diagrams shown in this chapter are for concept reference only. Please refer to your textbook for exact figures.';
    tabBar.insertAdjacentElement('afterend', note);
  }

  // run now + whenever #unit-tabs changes
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectTabDisclaimer();
      var ut = document.getElementById('unit-tabs');
      if (ut) new MutationObserver(function () { injectTabDisclaimer(); }).observe(ut, { childList: true, subtree: false });
    });
  } else {
    injectTabDisclaimer();
    var ut0 = document.getElementById('unit-tabs');
    if (ut0) new MutationObserver(function () { injectTabDisclaimer(); }).observe(ut0, { childList: true, subtree: false });
  }

  // ====== V2: Global tab disclaimer below .tab-bar ======
  function injectTabDisclaimerV2() {
    var tabBar = document.querySelector('.tab-bar');
    if (!tabBar) return;
    if (tabBar.nextElementSibling && tabBar.nextElementSibling.classList && tabBar.nextElementSibling.classList.contains('tab-disclaimer')) return;

    var note = document.createElement('div');
    note.className = 'tab-disclaimer';
    note.textContent = '*Note: Diagrams shown in this chapter are for concept reference only. Please refer to your textbook for exact figures.';

    // Insert right after the tab-bar (before .container inside #unit-tabs)
    tabBar.insertAdjacentElement('afterend', note);
  }

  // Run on ready + every DOM change (throttled)
  var _tabTimer = null;
  function scheduleTabDisclaimer() {
    if (_tabTimer) return;
    _tabTimer = setTimeout(function () {
      _tabTimer = null;
      injectTabDisclaimerV2();
    }, 80);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectTabDisclaimerV2();
      new MutationObserver(scheduleTabDisclaimer).observe(document.body, { childList: true, subtree: true });
    });
  } else {
    injectTabDisclaimerV2();
    new MutationObserver(scheduleTabDisclaimer).observe(document.body, { childList: true, subtree: true });
  }
  document.addEventListener('click', scheduleTabDisclaimer);

