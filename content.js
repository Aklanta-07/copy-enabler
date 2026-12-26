// Copy Enabler - content script (v9 - inject into main world)
(function () {
  "use strict";

  // 1. Inject inject.js into page's main world
  function injectMainWorld() {
    const s = document.createElement("script");
    s.src = chrome.runtime.getURL("inject.js");
    s.onload = () => s.remove();
    (document.head || document.documentElement).appendChild(s);
  }

  function enableCopy() {
    injectMainWorld();

    // 2. Clear page-level blockers
    document.oncopy = null;
    document.onpaste = null;
    document.oncut = null;
    document.oncontextmenu = null;
    document.onselectstart = null;
    document.ondragstart = null;
    document.onkeydown = null;

    // 3. CSS selection fix
    if (!document.getElementById("copy-enabler-style")) {
      const style = document.createElement("style");
      style.id = "copy-enabler-style";
      style.textContent = `
        * {
          user-select: text !important;
          -webkit-user-select: text !important;
          -moz-user-select: text !important;
          -ms-user-select: text !important;
        }
      `;
      document.head.appendChild(style);
    }

    const isEditorTarget = (target) => {
      if (!target) return false;
      if (target.tagName === "NATIVE-EDIT-CONTEXT") return true;
      if (target.closest && target.closest(".monaco-editor")) return true;
      return false;
    };

    // 4. Capture-phase blockers for page — skip editor
    const stopEvents = ["copy", "paste", "cut", "contextmenu", "selectstart", "dragstart"];
    stopEvents.forEach((eventName) => {
      window.addEventListener(
        eventName,
        (e) => {
          if (isEditorTarget(e.target)) return;
          e.stopPropagation();
        },
        true
      );
    });

    // 5. Page-wide keyboard shortcut blocking — skip editor
    window.addEventListener(
      "keydown",
      (e) => {
        if (isEditorTarget(e.target)) return;
        if (!(e.ctrlKey || e.metaKey)) return;
        const key = e.key.toLowerCase();
        if (["c", "v", "x", "a"].includes(key)) {
          e.stopPropagation();
        }
      },
      true
    );

    // 6. Intercept Ctrl+V inside editor — send text to inject.js
    function sendPaste(text) {
      if (!text) return;
      window.dispatchEvent(
        new CustomEvent("copy-enabler-paste", { detail: { text } })
      );
    }

    // 6a. Paste event route (sync clipboardData)
    window.addEventListener(
      "paste",
      (e) => {
        if (!isEditorTarget(e.target)) return;
        const text = e.clipboardData ? e.clipboardData.getData("text/plain") : "";
        if (!text) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        sendPaste(text);
      },
      true
    );

    // 6b. Keydown route (async clipboard read fallback)
    window.addEventListener(
      "keydown",
      async (e) => {
        if (!(e.ctrlKey || e.metaKey)) return;
        if (e.key.toLowerCase() !== "v") return;
        if (!isEditorTarget(e.target)) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        try {
          const text = await navigator.clipboard.readText();
          if (text) sendPaste(text);
        } catch (err) {
          console.warn("Copy Enabler v9: clipboard read failed:", err);
        }
      },
      true
    );

    // 7. Allow context menu inside editor
    document.addEventListener(
      "contextmenu",
      (e) => {
        if (isEditorTarget(e.target)) {
          e.stopImmediatePropagation();
        }
      },
      true
    );

    console.log("✅ Copy Enabler v9: main-world injection active");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enableCopy);
  } else {
    enableCopy();
  }
})();