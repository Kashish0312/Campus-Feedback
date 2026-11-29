# AWS Deployment & S3 Security Guide — Beginner Walkthrough

**Assignment 2 — CSSF4023P | OS, Application & Cloud Security**

This guide takes you from zero to: code on GitHub → website live on AWS Amplify → secure S3 bucket verified → safe cleanup. Follow the parts in order: **A → B → C → D**. Do Part D only after all screenshots are captured.

Navigation paths are written as: `AWS Console → Service → Section → Tab → Button → Setting`.

---

# PART A — GitHub: Put Your Code Online

### A1. Install Git (one time)

1. Open browser → go to `https://git-scm.com/download/win` — the download starts automatically (64-bit Git for Windows Setup).
2. Run the downloaded `.exe`. In the installer, click **Next** on every screen (all defaults are fine), then **Install**, then **Finish**.
3. Verify: press `Windows key`, type `Git Bash`, press Enter — a black/white terminal window opens. Type `git --version` and press Enter. You should see something like `git version 2.xx.x.windows.1`. If you see that, Git works.

### A2. Create a GitHub account (skip if you have one)

1. Go to `https://github.com` → click **Sign up**.
2. Enter your email, create a password, choose a username → solve the puzzle → verify the code sent to your email.

### A3. Create the repository

1. Log in to GitHub. Click the **+** icon (top-right) → **New repository**.
2. Repository name: `campus-feedback` (lowercase-with-hyphens is convention).
3. Visibility: **Private (recommended)** — Amplify can read a private repository after you authorize its GitHub integration. You may use Public if you prefer, but this project should not contain credentials or personal data either way.
4. Do NOT tick "Add a README" (we already have one locally — ticking it causes a push conflict for beginners).
5. Click **Create repository**.
6. You now see a page with a URL like `https://github.com/<YOUR-USERNAME>/campus-feedback.git` — keep this page open. `<YOUR-USERNAME>` is your real GitHub username; the URL is shown on that page, copy it with the **Copy** button next to the HTTPS box.

### A4. Open the VS Code terminal and configure Git (one time)

1. Open VS Code → `File → Open Folder` → select your `Campus-Feedback` folder.
2. Open the terminal: menu **Terminal → New Terminal** (or `Ctrl + ` ` — the backtick key under Esc). A panel opens at the bottom.
3. Set your identity (needed once per computer; use your GitHub username and email):
   ```
   git config --global user.name "YOUR-GITHUB-USERNAME"
   git config --global user.email "your-email@example.com"
   ```

### A5. Stage, commit, connect, push

Type these one line at a time in the VS Code terminal, pressing Enter after each. Watch for errors after each command.

```
git init
```
→ Creates a hidden `.git` folder — your project is now a repository. Output: `Initialized empty Git repository in ...`

```
git add .
```
→ Stages every project file for the commit. (No visible output = success.)

```
git commit -m "Add secure campus feedback website with validation and XSS protection"
```
→ Saves a snapshot. Output lists your files as "create mode ...".

```
git branch -M main
```
→ Renames the current branch to `main` (Amplify will watch this branch).

```
git remote add origin https://github.com/<YOUR-USERNAME>/campus-feedback.git
```
→ Tells Git where your GitHub repository is. Replace `<YOUR-USERNAME>` with your real username. No output = success. **If you get "remote origin already exists"**, run `git remote set-url origin https://github.com/<YOUR-USERNAME>/campus-feedback.git` instead.

```
git push -u origin main
```
→ Uploads everything to GitHub. A browser popup may ask you to sign in to GitHub → click **Sign in with your browser** → **Authorize**. Terminal output ends with `Branch 'main' set up to track remote branch 'main'`.

### A6. Verify on GitHub

Refresh the GitHub repo page (`https://github.com/<YOUR-USERNAME>/campus-feedback`). You should see `index.html`, `style.css`, `script.js`, folders `testing/`, `aws-guide/`, `dummy-files/`, `screenshots/`, and the README displayed below the file list. ✅ Part A done.

**Common Part A mistakes**

| Symptom | Fix |
|---|---|
| `git: command not found` | Git not installed / VS Code terminal opened before install — close and reopen VS Code |
| `error: failed to push some refs` | You ticked "Add a README" on GitHub. Run `git pull origin main --rebase` then `git push` again |
| `repository not found` | Typo in username/repo name in the remote URL — fix with `git remote set-url origin ...` |
| Nothing appears on GitHub | Check you pushed branch `main` and are looking at the `main` branch on GitHub |

---

# PART B — Deploy The Website With AWS Amplify Hosting

> This assignment uses a very small static site, but AWS charges depend on your account, current free-tier/credit eligibility and actual usage. Check the Billing dashboard before and after; do not assume hosting is free.

### B1. Log in and open Amplify

1. Go to `https://console.aws.amazon.com` → sign in with your AWS account email/password.
2. In the top search bar type `Amplify` → click **AWS Amplify** in the results.
3. If asked to choose a Region for Amplify, pick one close to you (e.g. **Asia Pacific (Mumbai) ap-south-1**) — Amplify hosting works globally regardless.

### B2. Create the app and connect GitHub

1. On the Amplify page click **Create new app** → (if shown) choose **Host your web app** / "Get started" under Amplify Hosting.
2. Source: **GitHub** → click **Continue**.
3. A GitHub authorization window opens → click **Authorize AWS Amplify** (this grants AWS read access to your repos — standard for this integration). If it asks which repositories to allow, select **Only select repositories** → `campus-feedback` → **Install**.

### B3. Select repository and branch

1. Back in Amplify: **Repository** dropdown → `campus-feedback`.
2. **Branch** dropdown → `main`.
3. Click **Next**.

### B4. Build settings

1. App name: keep `campus-feedback` (or anything readable).
2. Build settings: this is plain HTML/CSS/JavaScript and has no package manager or build step. Keep `index.html` in the repository root. Review the settings Amplify displays and leave its generated defaults unless Amplify indicates a required change. No custom `amplify.yml` is needed for this project. If the screen explicitly asks for an output/base directory, use the repository root (the folder containing `index.html`).
3. Click **Next**, review, click **Save and deploy**.

### B5. Wait for deployment

1. The build page shows steps: **Provision → Build → Deploy → Verify**. Each turns green with a ✓.
2. This takes **2–5 minutes**. Do not close the tab.
3. When the app/branch overview shows a green **Deployed** status for the latest commit, deployment is done. If any step shows red **Failed**, see troubleshooting below.

### B6. Open and verify the live URL

1. Click the **Visit deployed URL** link shown in your own Amplify app page. Use only the exact URL Amplify displays; this guide does not provide or guess a deployment URL.
2. Your Campus Feedback site opens over HTTPS. To check it, submit the empty form and confirm validation messages appear, submit valid data and confirm the success card appears, then perform the XSS test described in `testing/Test-Cases.md` (TC-04).
3. This URL goes in your report. Never share credentials along with it; never make up a URL — use only the one Amplify actually gives you.

📸 **Screenshot 2** now: app overview showing green **Deployed** + the live URL (see `ReadmeSS.md`).

**Amplify troubleshooting**

| Symptom | Fix |
|---|---|
| Build fails at "Build" step | You likely have a syntax error or an extra file — check that `index.html` is in the repo root. Click the failed step to read logs; fix, then `git add . && git commit -m "fix" && git push` (Amplify redeploys automatically on every push) |
| GitHub repo not listed | During authorization you didn't grant the repo — in GitHub: `Settings → Applications → AWS Amplify → Configure → add campus-feedback` |
| 404 on live URL | The repo root has no `index.html` (maybe you pushed the parent folder). Ensure `index.html` sits at the repository root |
| Old version showing | Hard-refresh with `Ctrl + F5`; check the deployment is green for the latest commit |

---

# PART C — Create And Verify The Secure S3 Bucket

### C1. Open S3 and create the bucket

1. Top search bar → type `S3` → click **Amazon S3**.
2. Click **Create bucket**.
3. **General configuration:**
   - **AWS Region:** choose one and stick with it — e.g. **Asia Pacific (Mumbai) `ap-south-1`**. (Same region as Amplify keeps things tidy; S3 buckets themselves are region-scoped.)
   - **Bucket name:** must be globally unique across all of AWS. Use a pattern such as `cssf4023p-<your-unique-suffix>-campus-files` (replace the placeholder with a suffix you choose; do not include private information) — lowercase letters, numbers and hyphens only, 3–63 characters, no spaces. If the name is taken, add a few more characters. **Write down the exact name AWS accepts** — the report needs it.
4. **Object Ownership:** leave **ACLs disabled (recommended)** — modern default; no action needed.
5. **Block Public Access settings:** leave **"Block all public access"** ✅ ticked exactly as it is by default (all four sub-boxes ticked). ⚠️ **WARNING: unticking any of these can make your bucket public.** Do not touch them.
6. **Bucket Versioning:** click **Enable**. (If you forget, it can be enabled later in Properties.)
7. **Default encryption:** select **"Server-side encryption with Amazon S3 managed keys (SSE-S3)"**. ⚠️ Do **not** choose SSE-KMS — unnecessary for this assignment and can incur cost/permissions complexity.
8. Everything else: leave defaults. Do NOT add a bucket policy. Click **Create bucket** (bottom).
9. Success message: green banner "Successfully created bucket ...".

### C2. Upload the two dummy files

1. Buckets list → click your bucket name.
2. **Objects tab** → **Upload** button.
3. **Add files** → select `sample-feedback.txt` and `campus-notice.txt` from the `dummy-files/` folder of your project.
4. Leave all other settings at their secure defaults. ⚠️ In the Permissions section, make sure **"Grant public-read permissions"** is NOT ticked.
5. Click **Upload** → green banner "Upload successful".
6. ⚠️ **Billing note:** S3 pricing depends on your account and current pricing/credit eligibility. These two text files use negligible storage, but requests and storage can still be billed. Delete the bucket after evaluation as required and review Billing.

### C3. Verify privacy, encryption, versioning

1. **Objects list** (Objects tab): both files visible.
2. Click `campus-notice.txt` → scroll to **Server-side encryption** → shows `AES256` (SSE-S3). 📸 optional Screenshot 9b here.
3. Go back → **Properties tab** → **Bucket Versioning: Enabled**. 📸 Screenshot 8.
4. **Permissions tab** → **Block public access (bucket settings): On** (all four On). 📸 Screenshot 6.
5. Properties tab → Default encryption → **SSE-S3**. 📸 Screenshot 7.
6. Buckets list shows your bucket + its Region. 📸 Screenshot 5.

### C4. Test unauthenticated access (Access Denied)

1. Objects tab → click `campus-notice.txt` → find **Object URL** (format: `https://<bucket-name>.s3.<region>.amazonaws.com/campus-notice.txt`). Copy it.
2. Open a **new incognito/private window** (`Ctrl + Shift + N` in Chrome/Edge).
3. Paste the URL and press Enter.
4. **Expected:** an XML error page: `<Error><Code>AccessDenied</Code><Message>Access Denied</Message>...`. This is correct — the bucket is private. 📸 Screenshot 10 (keep the address bar visible).
5. If instead the file downloads: something is publicly exposed — stop, re-check Block Public Access and bucket policy, and tell me.

✅ Part C done once all verifications show the expected values.

---

# PART D — Cleanup (ONLY after all screenshots + report are final)

The assignment explicitly asks you to delete resources after evaluation and check billing.

### D1. Delete the Amplify app

`AWS Console → Amplify → your app → (top-right) Action menu/Delete app` → type/confirm the app name when prompted → Delete. This removes the hosting and the amplifyapp.com URL (fine — you'll have screenshots + report already).

### D2. Empty the S3 bucket

With **versioning enabled**, an ordinary delete can add a delete marker while older object versions remain stored and potentially billable. To empty the bucket fully:

1. `S3 → Buckets → your bucket → Objects tab`.
2. Turn on the **Show versions** toggle above the object list.
3. Select all entries for this assignment bucket, including every object version and every delete marker. If the list spans pages, repeat for each page.
4. Click **Delete**. Review the names/version entries carefully, type the exact confirmation phrase requested by the console (often `permanently delete`), then confirm.
5. Refresh with **Show versions** still on. Repeat until no object versions or delete markers remain. Do not proceed to bucket deletion until the bucket is empty.

### D3. Delete the bucket

1. Buckets list → tick your bucket → **Delete**.
2. Type the bucket name to confirm → **Delete bucket**.
3. List should now be empty (or only show pre-existing buckets that aren't yours).

### D4. Billing precautions

1. `AWS Console → search "Billing"` → **Billing dashboard**.
2. Check: **This month** spend ≈ $0.00 for Amplify and S3.
3. Optionally enable a **budget alert**: `Billing → Budgets → Create budget → Zero spend budget` → email notification.
4. If anything unexpected appears: open **Bills** and review the line items for Amplify and S3. Actual charges depend on your account, current free-tier/credit eligibility and usage; do not assume the resources are free.

**Do NOT delete anything before**: Screenshots 2 and 5–10 are captured, the report is finished, and marks are submitted. Once the faculty has your submission, cleanup is safe.

---

## Quick Reference — What Goes Where In The Report

| Real value | Where it appears | Placeholder used until you provide it |
|---|---|---|
| GitHub repo URL | Report § AWS Amplify Deployment | `[GITHUB REPO URL]` |
| Amplify live URL | Report § AWS Amplify Deployment | `[AMPLIFY LIVE URL]` |
| S3 bucket name | Report § S3 sections | `[S3 BUCKET NAME]` |
| AWS Region | Report § S3 sections | `[AWS REGION]` |
| Test results | Report § Test Cases / Results | "To be completed" |
