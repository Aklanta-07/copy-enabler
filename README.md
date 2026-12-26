# 🔓 Copy Enabler

A simple Chrome/Edge extension made for students and developers who practice coding on learning platforms where copy-paste is disabled in editors.

**Important:** This tool is meant to reduce repetitive friction — like typing long boilerplate, HTML templates, or standard setup code. Please always write and understand your own logic and solutions.

---

## ✨ What Does This Extension Do?

Some learning websites block:
- Selecting text on the page
- Right-clicking
- `Ctrl + C` / `Ctrl + V` shortcuts
- Pasting inside the code editor

**Copy Enabler** unlocks:
- ✅ Normal text selection and copy-paste on the page (question pane, notes, docs)
- ✅ Right-click copy
- ✅ Keyboard shortcuts (`Ctrl + C`, `Ctrl + V`, `Ctrl + X`, `Ctrl + A`)
- ✅ Pasting inside Monaco-based code editors using the editor's own API

It does **not** auto-solve problems or submit code for you. You are always in control.

---

## 👥 Who Is This For?

- Students practicing coding on platforms like KodNest or similar learning portals
- Developers reading documentation sites that block selection
- Anyone who wants to copy boilerplate/templates into their own IDE without retyping

---

## 📥 How to Install (Step-by-Step for Everyone)

You do **not** need to be a programmer to install this.

### Step 1: Download the Extension
1. Go to the **Releases** section of this GitHub repository.
2. Download the latest file, for example: `copy-enabler-v1.0.0.zip`
3. **Unzip / Extract** the downloaded folder to a safe place (like your Desktop or Documents).

You should now have a folder containing:
`manifest.json`, `content.js`, `inject.js`, `popup.html`, `popup.js`, `icon.png`

### Step 2: Open Your Browser's Extension Page
- **Chrome:** Type `chrome://extensions/` in the address bar and press Enter
- **Edge:** Type `edge://extensions/` in the address bar and press Enter

### Step 3: Turn On Developer Mode
- Look at the **top-right corner** of the extensions page.
- Turn ON the switch called **Developer mode**.

### Step 4: Load the Extension
1. Click the button **Load unpacked** (top-left).
2. Select the **unzipped `copy-enabler` folder** (the folder that contains `manifest.json`).
3. Done! You will see **Copy Enabler** appear in your extensions list.

### Step 5: Refresh Your Learning Website
- Go back to the website tab and press **Refresh (F5 / Ctrl + R)**.
- The extension will now work automatically on the page.

> 💡 Tip: Pin the extension icon from the puzzle-piece menu in your browser toolbar so you can see it easily.

---

## 🚀 How to Use It

1. Open the learning platform page (for example, a lesson or practice problem).
2. Wait 1–2 seconds for the page to load.
3. **On the question/text area:** You can now select text and press `Ctrl + C`.
4. **Inside the code editor:** Copy any boilerplate/template from your notes, click inside the editor, and press `Ctrl + V`.
5. If something still seems blocked, click the **Copy Enabler icon** in your browser toolbar and click **Enable Copy**.

---

## 🛡️ Fair Use & Student Reminder

This extension was built to help with:
- Boilerplate code (imports, scanner setup, class skeleton)
- HTML/CSS page templates
- Documentation and notes

Please **do not** use it to paste complete solutions for graded assessments.  
The goal is to save time on repetitive typing so you can spend more time learning the actual problem-solving logic.

---

## ⚙️ How It Works (For Developers & Recruiters)

This project was built as a Manifest V3 browser extension after debugging multiple layers of browser and editor protection.

### Architecture

```text
┌──────────────────────────────────────────────┐
│                Web Page                      │
│  (React app + Monaco Editor + EditContext)   │
│                                              │
│  ┌────────────────┐      CustomEvent         │
│  │  content.js    │ ───────────────────────► │
│  │ (Isolated      │                          │
│  │  World)        │                          │
│  └────────────────┘                          │
│           │ injects <script>                 │
│           ▼                                  │
│  ┌────────────────┐                          │
│  │  inject.js     │  Accesses window.monaco  │
│  │ (Main World)   │  and calls executeEdits()│
│  └────────────────┘                          │
└──────────────────────────────────────────────┘