// inject.js - runs in page's main world
(function () {
  "use strict";

  function pasteIntoMonaco(text) {
    if (!text) return false;
    if (!window.monaco || !window.monaco.editor) return false;

    const editors = window.monaco.editor.getEditors();
    if (!editors || editors.length === 0) return false;

    const editor =
      editors.find((ed) => ed.hasTextFocus && ed.hasTextFocus()) || editors[0];

    const selection = editor.getSelection();
    if (!selection) return false;

    editor.executeEdits("copy-enabler-paste", [
      {
        range: selection,
        text: text,
        forceMoveMarkers: true,
      },
    ]);
    editor.focus();
    return true;
  }

  // Listen for custom events from content script
  window.addEventListener("copy-enabler-paste", (e) => {
    const text = e.detail && e.detail.text;
    const ok = pasteIntoMonaco(text);
    // Dispatch result back
    window.dispatchEvent(
      new CustomEvent("copy-enabler-paste-result", { detail: { ok } })
    );
  });

  console.log("✅ Copy Enabler inject.js loaded in MAIN world");
})();