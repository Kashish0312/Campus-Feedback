# Campus Feedback — Student Feedback Website

**Assignment 2 — OS, Application & Cloud Security (CSSF4023P)**

A one-page static website (HTML + CSS + JavaScript only — no backend) that accepts student feedback with client-side validation and XSS-safe output rendering. The project is prepared for **AWS Amplify Hosting** and includes a step-by-step guide for creating a private **Amazon S3** bucket with SSE-S3 encryption, versioning, and Block Public Access.

---

## 1. Assignment Purpose

| Item | Detail |
|---|---|
| Subject | OS, Application & Cloud Security (CSSF4023P) |
| Assignment | Assignment 2 |
| Task 1 (10 marks) | Build + deploy a secure "Campus Feedback" webpage on AWS Amplify, with input validation and XSS-safe output |
| Task 2 (10 marks) | Create a private Amazon S3 bucket with SSE-S3 encryption + versioning, and prove public access is blocked |
| Mode | Individual / as instructed |
| Platform | AWS Management Console |
| Deadline | 30-Nov-2026 |
| Report | One PDF with cover page, objective, steps, test results and screenshots 1–10 (each with a one-line caption) |

---

## 2. Features

- Clean, professional, responsive one-page feedback form (desktop + mobile)
- Student Name, Email, Feedback fields with a Submit button and a Clear Form button
- Real-time character counter (0/500) for feedback
- Friendly, colour-coded validation messages under each field
- Success area showing the submitted information (name, email, feedback and time)
- 100% static — works by simply opening `index.html` in a browser

---

## 3. Security Features (what earns the marks)

### Input validation (Task 1 requirement)
1. **All fields mandatory** — submitting an empty form shows three red error messages and nothing is displayed as success.
2. **Name validated** — required, max 50 characters, Latin letters/spaces/dots/apostrophes/hyphens only (blocks digits and other symbols).
3. **Email format validated** — required and must match a reasonable email pattern (`something@domain.tld`) using the regular expression `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`.
4. **Feedback length** — minimum **10** characters, maximum **500** characters (trimmed length), with a live counter.

### XSS protection (Task 1 requirement)
5. **Never uses `innerHTML` with user input** — search the code: there is no `innerHTML` anywhere in `script.js`.
6. **Uses `textContent`** — all submitted values are inserted into the page as *text nodes*, so the browser never interprets them as HTML/JavaScript.
7. **Malicious input treated as plain text** — entering `<script>alert("test")</script>` displays the literal characters on screen; **no alert appears, no script runs**, and the page keeps working.
8. **Safe DOM APIs only** — `getElementById`, `addEventListener`, `classList` — none of these parse HTML.

### S3 security (Task 2 requirement)
9. **Block All Public Access** — the S3 guide instructs you to keep this enabled when you create the bucket and shows how to verify it.
10. **No public bucket policy** — the guide explicitly says not to add one; objects should remain private by default.
11. **Default encryption SSE-S3** — the guide selects Amazon S3 managed keys and shows how to verify the setting.
12. **Bucket versioning** — the guide enables versioning and shows how to verify it.
13. **Unauthenticated object URL test** — perform it after setup; the expected result is `Access Denied`, which you record only after observing it.

---

## 4. Technologies Used

| Technology | Why it is used |
|---|---|
| HTML5 | Page structure (the form) |
| CSS3 | Professional responsive styling, no frameworks |
| Vanilla JavaScript | Client-side validation + safe rendering |
| Git / GitHub | Source control; GitHub connects the code to Amplify |
| AWS Amplify Hosting | Deploys the static site and gives a live HTTPS URL |
| Amazon S3 | Private encrypted storage for the two dummy files |
| VS Code | Editor used to open and run the project locally |

---

## 5. Folder Structure

```
Campus-Feedback/
│
├── index.html                  ← website entry point (open this)
├── style.css                   ← all styling
├── script.js                   ← validation + XSS-safe rendering
├── README.md                   ← this file
├── ReadmeSS.md                 ← screenshot capture guide (10 screenshots)
├── Windows-VS-Code-Beginner-Guide.md ← Windows setup and local run guide
│
├── screenshots/
│   ├── README.md               ← where to save screenshots + naming
│   └── (your 10 screenshots go here)
│
├── testing/
│   └── Test-Cases.md           ← formal test table (fill after testing)
│
├── aws-guide/
│   └── AWS-Deployment-and-S3-Guide.md   ← full beginner walkthrough
│
├── dummy-files/
│   ├── sample-feedback.txt     ← safe dummy file for S3 upload
│   └── campus-notice.txt       ← safe dummy file for S3 upload
│
└── report/
    ├── Assignment-Report.pdf   ← final PDF report (placeholders until
    │                             you give real URLs/results)
    └── Assignment-Report.docx  ← editable Word source of the report
```

---

## 6. How To Run Locally (2-minute version)

Full beginner instructions are in **`Windows-VS-Code-Beginner-Guide.md`**. Short version:

1. Open the `Campus-Feedback` folder in VS Code (`File → Open Folder`).
2. Install the **Live Server** extension (optional but recommended).
3. Right-click `index.html` → **Open with Live Server** (or simply double-click `index.html` in File Explorer).
4. The site opens at `http://127.0.0.1:5500` — try the four test scenarios from `testing/Test-Cases.md`.

---

## 7. How The Code Works

**Validation flow** — `script.js` listens for the form's `submit` event, calls `event.preventDefault()` to stop the page reloading, then runs three validators: `validateName()`, `validateEmail()`, `validateFeedback()`. Each one checks its rule and either shows a red error (via `textContent`) or clears it. If all three pass, the submitted values are written into the green success card and the form resets.

**XSS-safe rendering** — the success card is filled only with `element.textContent = value`. `textContent` creates a plain **text node**; the browser displays whatever characters were typed without executing any of them. That is why `<script>alert("test")</script>` appears as visible text. `innerHTML` parses a string as markup; although modern browsers generally do not execute a `<script>` tag inserted through `innerHTML` alone, other injected HTML such as an image with an `onerror` handler can execute JavaScript. That is why `innerHTML` is unsafe for untrusted input and is avoided completely.

**No backend** — the form does not send data anywhere; it validates and displays locally. That is intentional for this assignment and keeps the site deployable as a purely static app on Amplify.

---

## 8. Testing Overview

Four mandatory test scenarios are documented in **`testing/Test-Cases.md`**:

| ID | Scenario | Expected |
|---|---|---|
| TC-01 | Empty form submission | 3 validation errors, no success shown |
| TC-02 | Invalid email (`rahul@@college`) | Email format error, no success |
| TC-03 | Normal valid feedback | Success card shows submitted data |
| TC-04 | XSS payload `<script>alert("test")</script>` | Payload displayed as text, **no alert**, page works |

Actual Result and Pass/Fail columns are intentionally blank until **you** run the tests.

---

## 9. GitHub Setup (overview)

Full click-by-click guide: **`aws-guide/AWS-Deployment-and-S3-Guide.md`**, Part A.
Summary: install Git → create GitHub account → create repository `campus-feedback` → in the VS Code terminal run `git init`, `git add .`, `git commit -m "..."`, `git branch -M main`, `git remote add origin <your-repo-URL>`, `git push -u origin main` → verify files appear on github.com.

## 10. AWS Amplify Overview

Part B of the guide. Summary: AWS Console → search **Amplify** → *Create new app* → *Host web app* → connect GitHub → pick repo + `main` branch → accept default build settings → deploy → wait for green **Deployed** status → open the live URL. Never share or fake this URL; it gets written into the report only after real deployment.

## 11. S3 Security Overview

Part C of the guide. Summary: AWS Console → **S3** → *Create bucket* → globally unique name → pick a nearby Region (e.g. `ap-south-1` Mumbai / `ap-south-2` Hyderabad) → **Block ALL public access** ✅ (default) → default encryption **SSE-S3** → **enable Versioning** → upload the two dummy files from `dummy-files/` → click an object → its URL in a private/incognito window returns **Access Denied** → that XML error page (with address bar visible) is Screenshot 10.

## 12. Important Security Precautions

- **Never** put AWS access keys, secret keys, passwords or your account ID in this repo, the report, or screenshots.
- **Never** create a bucket policy that allows `"Principal": "*"` public access, and never untick Block Public Access.
- Use **only** the provided dummy files for uploads — no real student/personal data.
- If AWS asks to enable **default encryption key settings**, keep **Amazon S3 managed keys (SSE-S3)** — not KMS (KMS can add small costs and complexity).
- After evaluation, **delete the Amplify app and S3 bucket** and check the AWS Billing dashboard. Charges depend on your AWS account, current free-tier/credit eligibility and usage; do not assume the resources are free.

## 13. Submission Checklist

- [ ] Website runs locally and all 4 tests behave as expected
- [ ] `testing/Test-Cases.md` — Actual Result + Pass/Fail filled after real testing
- [ ] GitHub repo created and code pushed (Part A)
- [ ] Amplify deployment green, live URL opened (Part B)
- [ ] S3 bucket created with all four protections verified (Part C)
- [ ] All **10 screenshots** captured per `ReadmeSS.md` and saved in `screenshots/`
- [ ] PDF report updated with real URL, bucket name, Region, test results
- [ ] One-line caption under every screenshot in the report
- [ ] No credentials, account IDs or personal data anywhere in the submission
- [ ] AWS resources deleted after evaluation + Billing dashboard reviewed
- [ ] Submitted as **one PDF** before **30-Nov-2026**
