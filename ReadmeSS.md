# ReadmeSS.md — Screenshot Capture Guide (Do This Yourself)

**Assignment 2 — CSSF4023P | 10 required screenshots**

This file tells you **exactly** how to capture every screenshot the assignment needs. You will take all screenshots yourself — never generate, edit, or fake an AWS/browser screenshot; examiners can tell, and your AWS console may show your name/region proving it.

**General rules for every screenshot**

- Use the **Snipping Tool** on Windows: press `Windows + Shift + S`, drag a rectangle around what you need, click the popup → it is copied; open the Snipping Tool app or paste (`Ctrl + V`) into Paint → `Ctrl + S` to save as `.png`. (Alternative: `PrtScn` then crop.)
- Name files exactly as suggested and save them into the `screenshots/` folder of the project.
- Crop personal info: your **name, email, account ID (12-digit number, top-right of AWS console), and billing info** must NOT be visible. Hide the browser bookmarks bar if it shows other sites.
- AWS Console tips: the **Region selector** (top-right, next to your account name) must be visible for S3 screenshots. Click the arrow next to your account name → if needed, but do NOT open the menu that shows account ID/email in frame.
- Each screenshot needs a **one-line caption** in the report stating what it proves (suggested caption below). Treat every suggested caption as a template: only use an outcome claim such as "enabled", "deployed", or "Access Denied" if your genuine screenshot actually shows that result. If it differs, report the observed result and fix the configuration before claiming compliance.

---

## TASK 1 SCREENSHOTS

### Screenshot 1 — Source code showing validation + XSS protection

| Item | Detail |
|---|---|
| 1. Number | Screenshot 1 |
| 2. Purpose | Proves the validation logic and safe (textContent) output handling exist in your code |
| 3. Application | **VS Code** |
| 4. Navigation | Open the project folder → open **`script.js`** |
| 5. What to click | `script.js` in the Explorer sidebar (left) |
| 6. What must be open | `script.js` contents filling the editor |
| 7. Must be visible | The validator functions `validateName()`, `validateEmail()`, `validateFeedback()` AND the submit handler where `resultName.textContent = ...` / `resultEmail.textContent = ...` / `resultFeedback.textContent = ...` appear |
| 8. Must NOT be visible | Any other personal files/folders in the sidebar |
| 9. Scroll position | Middle of the file: aim to show roughly the section marked `PART 3` (validators) down to `PART 5` (submit handler). If it doesn't all fit, take **one** shot showing the three `textContent` lines and `validateFeedback()`; you may add a second shot as extra evidence |
| 10. Capture size | The VS Code window (or editor pane) — text must be readable when zoomed |
| 11. Filename | `screenshot-1-source-code.png` |
| 12. Save location | `Campus-Feedback/screenshots/` |
| 13. Report section | Task 1 → Implementation / Safe Output Handling |
| 14. Caption | *"script.js — all fields are validated client-side and submitted values are rendered using textContent, never innerHTML."* |
| 15. Hide/crop | Nothing sensitive normally; keep your code as is |
| 16. Checkbox | `[ ] Screenshot 1 captured` |
| 17. Common mistakes | Font too small to read; screenshot of the wrong file; cutting off the `textContent` lines; showing only HTML (the marker wants to see the JS logic) |

**Tip:** press `Ctrl + +/-` in VS Code to increase editor font size first so the code is legible.

### Screenshot 2 — Amplify deployment status + live URL

| Item | Detail |
|---|---|
| 1. Number | Screenshot 2 |
| 2. Purpose | Proves real deployment via AWS Amplify and shows the working URL |
| 3. Application | Browser → **AWS Console** → **AWS Amplify** |
| 4. Navigation | `AWS Console → search "Amplify" → AWS Amplify → your app name → "Hosting environments"` (the app's main page usually shows this directly) |
| 5. What to click | Your Amplify app card/name |
| 6. What must be open | The app overview page showing the branch (main) and the **deployed URL** |
| 7. Must be visible | App name, **"Deployed"** (green check) status for the latest build on branch `main`, the live URL ending in `.amplifyapp.com` |
| 8. Must NOT be visible | Account ID, your email, AWS billing menu |
| 9. Scroll | Top of the app page so both status badges and URL are in frame |
| 10. Capture size | Full browser window minus bookmarks bar |
| 11. Filename | `screenshot-2-amplify-deployed.png` |
| 12. Save location | `Campus-Feedback/screenshots/` |
| 13. Report section | Task 1 → AWS Amplify Deployment |
| 14. Caption | *"AWS Amplify app page showing the actual build status and the deployed branch's live URL."* |
| 15. Hide/crop | Your account name/ID top-right of the AWS console |
| 16. Checkbox | `[ ] Screenshot 2 captured` |
| 17. Common mistakes | Capturing while the build is still "Provisioning/Building" (wait for green "Deployed"); URL cut off; blurred console |

### Screenshot 3 — Empty-field OR invalid-email validation

| Item | Detail |
|---|---|
| 1. Number | Screenshot 3 |
| 2. Purpose | Proves client-side validation blocks bad input |
| 3. Application | Browser (your locally running site OR the deployed Amplify URL — deployed one is more impressive) |
| 4. Navigation | Open the site → scroll to the form |
| 5. What to do | **Option A (empty fields):** click **Submit Feedback** with everything empty. **Option B (invalid email):** Name `Test Student`, Email `rahul@@college`, Feedback `This is my valid feedback text` → click Submit |
| 6. What must be open | The form page with red error messages visible under the fields |
| 7. Must be visible | Option A: three required-field messages. Option B: the email-format error under Email, no errors under Name/Feedback, and **no green success card** |
| 8. Must NOT be visible | The green success/result card |
| 9. Scroll | So the whole form card + all error messages are in frame |
| 10. Capture size | The full browser window content (form + errors) |
| 11. Filename | `screenshot-3-validation-error.png` |
| 12. Save location | `Campus-Feedback/screenshots/` |
| 13. Report section | Task 1 → Test Cases (TC-01/TC-02 evidence) |
| 14. Caption | *"Submitting an empty / invalid form is blocked with clear validation messages — no data is accepted."* |
| 15. Hide/crop | Nothing sensitive; keep the URL bar visible (nice extra proof) |
| 16. Checkbox | `[ ] Screenshot 3 captured` |
| 17. Common mistakes | Success card visible in the shot; error messages cut off; using the browser's default ugly tooltip instead of your styled errors (they only appear if `novalidate` was removed — don't remove it) |

### Screenshot 4 — Normal submission AND XSS test result

The official brief wants "normal submission and XSS test result showing that the test string is displayed safely". Best evidence arrangement (both are single screenshots, both genuine):

| Item | Detail |
|---|---|
| 1. Number | Screenshot 4 (capture **4A** and **4B**; submit both, or pick 4B if only one is allowed) |
| 3. Application | Browser on your site |
| 4A. Normal submission | Name `Test Student`, Email `test.student@college.edu`, Feedback `The campus library service is excellent and staff are helpful.` → Submit → the green **success card** appears showing all submitted details → capture → save as `screenshot-4a-normal-submission.png` |
| 4B. XSS test | Click **Clear Form**. Type Name `Test Student`, Email `test.student@college.edu`, and enter exactly `<script>alert("test")</script>` in Feedback. Click **Submit Feedback**. Check that the success card shows the payload as **plain text** and no alert appears. Capture the genuine result as `screenshot-4b-xss-safe.png`. |
| 7. Must be visible (4B) | The literal characters `<script>alert("test")</script>` inside the success card's Feedback row; no popup; page fully functional; browser URL bar visible is a plus |
| 8. Must NOT be visible | Any alert dialog; any sign the script executed |
| 11. Filenames | `screenshot-4a-normal-submission.png`, `screenshot-4b-xss-safe.png` |
| 13. Report section | Task 1 → Test Cases (TC-03/TC-04 evidence) |
| 14. Captions | 4A: *"A valid submission succeeds and the entered feedback is echoed safely."* 4B: *"The XSS payload <script>alert(\"test\")</script> is rendered as plain text — no script executes."* |
| 16. Checkbox | `[ ] Screenshot 4 captured (A + B)` |
| 17. Common mistakes | An alert box visible in the shot (means XSS failed — do not submit that); payload not visible in the card; cropping out the URL bar |

---

## TASK 2 SCREENSHOTS

> For every S3 screenshot, the **Region selector** (top-right, e.g. "Mumbai ap-south-1") must be visible unless stated otherwise.

### Screenshot 5 — S3 bucket overview showing name + Region

| Item | Detail |
|---|---|
| 1. Number | Screenshot 5 |
| 2. Purpose | Proves the bucket exists and shows its Region |
| 3. Application | AWS Console → **Amazon S3** |
| 4. Navigation | `AWS Console → search "S3" → Amazon S3 → Buckets` |
| 5. What to click | Nothing — the buckets list page itself |
| 6. What must be open | **Buckets list** page |
| 7. Must be visible | Your bucket name in the list, the **AWS Region** column value (e.g. `ap-south-1`), Region selector top-right |
| 8. Must NOT be visible | Other personal buckets (if any — blur them), account ID |
| 9. Scroll | Top of the list |
| 10. Capture size | Full browser window minus bookmarks |
| 11. Filename | `screenshot-5-s3-bucket-region.png` |
| 12. Save location | `screenshots/` |
| 13. Report section | Task 2 → S3 Bucket Creation |
| 14. Caption | *"S3 bucket overview showing the bucket's actual name and Region, as visible in this screenshot."* |
| 15. Hide/crop | Account ID/name |
| 16. Checkbox | `[ ] Screenshot 5 captured` |
| 17. Common mistakes | Region selector hidden; wrong region being displayed than the one the bucket was created in (S3 list is global but shows each bucket's region — make sure yours is in frame) |

### Screenshot 6 — Block Public Access enabled

| Item | Detail |
|---|---|
| 1. Number | Screenshot 6 |
| 2. Purpose | Proves the bucket blocks all public access |
| 3. Navigation | `S3 → Buckets → click your bucket → Permissions tab` |
| 4. What must be open | Permissions tab, scrolled to **"Block public access (bucket settings)"** |
| 5. Must be visible | **"Block all public access: On"** and all four sub-options showing **On** (or the green "Block all public access" banner) |
| 6. Must NOT be visible | Any public bucket policy allowing `"Principal": "*"` further down — if a policy section is in frame it must say "There is no bucket policy defined" or only a non-public policy |
| 11. Filename | `screenshot-6-block-public-access.png` |
| 13. Report section | Task 2 → Public Access Protection |
| 14. Caption | *"S3 bucket Permissions page showing the observed Block Public Access status."* |
| 15. Hide/crop | Account ID |
| 16. Checkbox | `[ ] Screenshot 6 captured` |
| 17. Common mistakes | Capturing the create-bucket checkbox page instead of the bucket's Permissions tab; sub-settings showing "Off"; public policy visible in frame |

### Screenshot 7 — Default encryption showing SSE-S3

| Item | Detail |
|---|---|
| 1. Number | Screenshot 7 |
| 2. Purpose | Proves default server-side encryption uses Amazon S3 managed keys |
| 3. Navigation | Same bucket → **Properties tab** → scroll to **"Default encryption"** (in newer console layouts it may appear on the Properties page; the key type shows on the Properties page too) |
| 4. Must be visible | Encryption type = **"Server-side encryption with Amazon S3 managed keys (SSE-S3)"** (or shown as `AES256`), and "Bucket Key: Enabled/Disabled" — either is fine |
| 11. Filename | `screenshot-7-sse-s3-encryption.png` |
| 13. Report section | Task 2 → SSE-S3 Encryption |
| 14. Caption | *"S3 Properties page showing the observed default encryption setting."* |
| 16. Checkbox | `[ ] Screenshot 7 captured` |
| 17. Common mistakes | Showing SSE-KMS instead of SSE-S3; capturing the old "edit encryption" dialog rather than the current setting |

### Screenshot 8 — Versioning enabled

| Item | Detail |
|---|---|
| 1. Number | Screenshot 8 |
| 2. Purpose | Proves bucket versioning is on |
| 3. Navigation | Same bucket → **Properties tab** → **"Bucket Versioning"** section |
| 4. Must be visible | Bucket Versioning: **Enabled** |
| 11. Filename | `screenshot-8-versioning.png` |
| 13. Report section | Task 2 → Bucket Versioning |
| 14. Caption | *"S3 Properties page showing the observed versioning status."* |
| 16. Checkbox | `[ ] Screenshot 8 captured` |
| 17. Common mistakes | Showing "Suspended" instead of "Enabled"; region selector cropped |

### Screenshot 9 — Uploaded objects with encryption/status details

| Item | Detail |
|---|---|
| 1. Number | Screenshot 9 |
| 2. Purpose | Proves two dummy files were uploaded and are encrypted/private |
| 3. Navigation | Same bucket → **Objects tab** |
| 4. Must be visible | Both objects: `sample-feedback.txt` and `campus-notice.txt`, with **Type** and **Size** columns; ideally click ONE object first and capture its details page showing **"Server-side encryption" → SSE-S3** — if both can't fit in one image, capture the objects list as 9 and the object details as `screenshot-9b` (extra evidence) |
| 11. Filename(s) | `screenshot-9-objects-list.png` (+ optional `screenshot-9b-object-details.png`) |
| 13. Report section | Task 2 → File Upload |
| 14. Caption | *"Two dummy files are listed; this screenshot also shows the object encryption detail visible in the console."* |
| 16. Checkbox | `[ ] Screenshot 9 captured` |
| 17. Common mistakes | Only one file uploaded; file names reveal personal data; encryption column not shown |

### Screenshot 10 — Access Denied (private object URL)

| Item | Detail |
|---|---|
| 1. Number | Screenshot 10 |
| 2. Purpose | Proves an unauthenticated browser request cannot read the object |
| 3. How to get the URL | Objects tab → tick the checkbox next to `campus-notice.txt` → **Copy S3 URI** won't work directly in a browser; instead: open the object → **Object URL** shown as `https://<bucket-name>.s3.<region>.amazonaws.com/<key>` → select and copy it |
| 4. Where to open | A **private/incognito window** (Chrome: `Ctrl+Shift+N`) — this guarantees you are not authenticated |
| 5. Must be visible | The XML error page with `<Error><Code>AccessDenied</Code><Message>Access Denied</Message>...` AND the **full object URL in the address bar** (official brief: address bar visible where possible) |
| 8. Must NOT be visible | Any successful download; any credentials |
| 11. Filename | `screenshot-10-access-denied.png` |
| 13. Report section | Task 2 → Private Access Verification |
| 14. Caption | *"Anonymous browser request to the object URL returned [observed response]; address bar shows the tested URL."* |
| 16. Checkbox | `[ ] Screenshot 10 captured` |
| 17. Common mistakes | Opening the URL in your logged-in console session instead of incognito (may still deny, but incognito is cleaner proof); cropping the address bar; screenshotting a 404 instead of Access Denied (means the object name in the URL is wrong) |

---

## Master Checklist

- [ ] Screenshot 1 — `screenshot-1-source-code.png`
- [ ] Screenshot 2 — `screenshot-2-amplify-deployed.png`
- [ ] Screenshot 3 — `screenshot-3-validation-error.png`
- [ ] Screenshot 4 — `screenshot-4a-normal-submission.png` + `screenshot-4b-xss-safe.png`
- [ ] Screenshot 5 — `screenshot-5-s3-bucket-region.png`
- [ ] Screenshot 6 — `screenshot-6-block-public-access.png`
- [ ] Screenshot 7 — `screenshot-7-sse-s3-encryption.png`
- [ ] Screenshot 8 — `screenshot-8-versioning.png`
- [ ] Screenshot 9 — `screenshot-9-objects-list.png` (+ optional 9b)
- [ ] Screenshot 10 — `screenshot-10-access-denied.png`

## How To Send The Screenshots Back To Claude

1. Save all of them in `Campus-Feedback/screenshots/` with the exact filenames above.
2. Attach them to this chat (drag and drop, or the attach button) — you can send several at a time.
3. Along with them, tell me: your GitHub repo URL, the Amplify live URL, the exact S3 bucket name + Region, and the outcome of the four tests.
4. I will then update the PDF report: real details in place of placeholders, each screenshot inserted under its labelled section with its one-line caption, and the test table completed with your actual results.

**Note on screenshots 4A/4B and 9B:** the assignment lists 10 screenshots; 4A+4B count together as Screenshot 4 (submit both, or only 4B if your faculty insists on exactly one image), and 9b is optional extra evidence.
