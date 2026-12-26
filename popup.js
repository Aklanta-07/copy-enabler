document.getElementById("enableBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      document.oncopy = null;
      document.onpaste = null;
      document.oncontextmenu = null;
      document.onselectstart = null;

      const style = document.createElement("style");
      style.textContent = `
        * {
          user-select: auto !important;
          -webkit-user-select: auto !important;
          pointer-events: auto !important;
        }
      `;
      document.head.appendChild(style);

      document.querySelectorAll("*").forEach((el) => {
        el.oncopy = null;
        el.onpaste = null;
        el.oncontextmenu = null;
        el.onselectstart = null;
      });

      alert("✅ Copy-paste enabled on this page!");
    },
  });

  window.close();
});