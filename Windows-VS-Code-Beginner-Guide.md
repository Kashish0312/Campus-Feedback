# Windows + VS Code Beginner Guide — Run The Website Locally

Zero-assumption instructions for running the Campus Feedback website on your Windows PC.

---

## 1. Get the project folder onto your computer

If you received a ZIP file (`Campus-Feedback-Assignment-2.zip`):

1. Open **File Explorer** (`Windows + E`).
2. Go to your **Downloads** folder (or wherever the ZIP is).
3. Right-click the ZIP → **Extract All...** → in the dialog click **Extract** (default location is fine).
4. A normal folder called `Campus-Feedback` appears. You can move it somewhere permanent like `Documents` (drag and drop). Avoid keeping it in Downloads long-term.

## 2. Open the folder in VS Code

1. Open **VS Code**. (If you don't have it: download from `https://code.visualstudio.com` → run the installer → keep clicking Next/Finish with defaults.)
2. Click **File** (menu, top-left) → **Open Folder...**
3. Navigate to and select the **`Campus-Feedback` folder itself** (the one that directly contains `index.html`), then click **Select Folder**.
4. Left sidebar (Explorer) now lists: `index.html`, `style.css`, `script.js`, `README.md`, `ReadmeSS.md`, and folders.

> If VS Code asks "Do you trust the authors of the files in this folder?" → click **Yes, I trust the authors** (it's your own project).

## 3. Which file is the entry point?

**`index.html`** — this IS the website. The other two files (`style.css`, `script.js`) are automatically loaded by it; you never open them in the browser directly.

## 4. Two ways to launch the site

### Way 1 — Simplest (no tools needed)

1. In File Explorer, open the `Campus-Feedback` folder.
2. **Double-click `index.html`** → it opens in your default browser.
3. Done. (Good enough for all tests.)

### Way 2 — Professional (Live Server, recommended; auto-refreshes when you edit)

1. In VS Code, click the **Extensions** icon in the left sidebar (four squares, or press `Ctrl + Shift + X`).
2. In the search box type: `Live Server`.
3. Click the one by **Ritwick Dey** (millions of installs) → click the blue **Install** button.
4. After installing: right-click `index.html` **in the Explorer sidebar** (not the open tab).
5. Click **"Open with Live Server"**.
6. A browser tab opens automatically at an address like `http://127.0.0.1:5500/index.html`. That is the site, served from your folder.

## 5. What you should see

- Dark blue header: **"Campus Feedback"** with a short tagline.
- A light introduction section: **"We value your feedback"**.
- The form with three fields (Student Name, Email Address, Your Feedback), plus **Submit Feedback** and **Clear Form** buttons.
- A "0 / 500 characters" counter under the feedback box.
- After a valid submission, a result section appears with the information you entered.

## 6. Stop / restart the site

- **Live Server**: click **Port : 5500** at the bottom-right status bar of VS Code to stop it; right-click `index.html` → Open with Live Server to start again. Closing the browser tab does not stop the server, but it's harmless either way.
- **Double-click method**: just close the browser tab. To restart, double-click `index.html` again.
- After editing any file: save (`Ctrl + S`), then refresh the browser (`F5`) — with Live Server the page refreshes by itself.

## 7. Open Developer Tools (optional)

Developer Tools ("DevTools") is the browser's built-in inspection panel. Use it if you want to check the browser Console during testing.

1. Press **`F12`** (or `Ctrl + Shift + I`) with the site open.
2. Click the **Console** tab to look for JavaScript errors.
3. During the XSS test, you can use the **Elements** tab to inspect the feedback result element and confirm the payload appears as text.
4. Close DevTools with `F12` again.

## 8. Quick sanity checklist before testing

- [ ] Browser shows the form (not a "file not found" error)
- [ ] Counter updates while typing in the feedback box
- [ ] Clicking Submit with empty fields shows red error messages
- [ ] No red errors in DevTools Console (`F12` → Console)

If all four are true, you're ready for **Phase 2** (the four security tests).
