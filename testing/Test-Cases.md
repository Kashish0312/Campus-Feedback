# Test Cases — Campus Feedback Website (Assignment 2)

**Subject:** OS, Application & Cloud Security (CSSF4023P)
**Application under test:** Campus Feedback static website (`index.html` + `script.js`)
**Test type:** Manual, client-side (browser)

> **IMPORTANT:** The *Actual Result* and *Pass/Fail* columns must be filled in by YOU after you personally run each test. Do not fill them from this document — fill them from what you actually observe. Screenshots are evidence.

---

## Test Case TC-01 — Empty Form Submission

| Field | Detail |
|---|---|
| Test Case ID | TC-01 |
| Test Scenario | Submit the form with all fields empty |
| Preconditions | Website open in browser (local or deployed Amplify URL); form visible; no data entered |
| Steps | 1. Open the website. 2. Do NOT type anything. 3. Click the **Submit Feedback** button. |
| Input Data | All fields empty |
| Expected Result | Three red validation messages appear ("Student name is required.", "Email address is required.", "Feedback is required."); input borders turn red; **no** success/result card is shown; page does not reload |
| Actual Result | *To be completed after testing* |
| Pass/Fail | *To be completed after testing* |
| Screenshot/Evidence | `screenshots/screenshot-3-validation-error.png` |

## Test Case TC-02 — Invalid Email Format

| Field | Detail |
|---|---|
| Test Case ID | TC-02 |
| Test Scenario | Submit the form with an invalidly formatted email |
| Preconditions | Website open in browser |
| Steps | 1. Enter Name: `Test Student`. 2. Enter Email: `rahul@@college` (note: double `@`, no `.tld`). 3. Enter Feedback: `This is my valid feedback text`. 4. Click **Submit Feedback**. |
| Input Data | Name: `Test Student` · Email: `rahul@@college` · Feedback: valid text (≥10 chars) |
| Expected Result | Only the email field shows an error: *"Please enter a valid email address (e.g. name@college.edu)."*; no success card; name and feedback show no errors |
| Actual Result | *To be completed after testing* |
| Pass/Fail | *To be completed after testing* |
| Screenshot/Evidence | `screenshots/screenshot-3-validation-error.png` |

## Test Case TC-03 — Normal Valid Feedback

| Field | Detail |
|---|---|
| Test Case ID | TC-03 |
| Test Scenario | Submit the form with safe dummy data and valid feedback |
| Preconditions | Website open in browser |
| Steps | 1. Enter Name: `Test Student`. 2. Enter Email: `test.student@college.edu`. 3. Enter Feedback: `The campus library service is excellent and staff are helpful.` 4. Click **Submit Feedback**. |
| Input Data | Name: `Test Student` · Email: `test.student@college.edu` · Feedback: 62-character safe message |
| Expected Result | No validation errors; green success card appears showing the submitted name, email, feedback and timestamp, all displayed exactly as typed; form fields reset |
| Actual Result | *To be completed after testing* |
| Pass/Fail | *To be completed after testing* |
| Screenshot/Evidence | `screenshots/screenshot-4a-normal-submission.png` |

## Test Case TC-04 — XSS Payload Submission

| Field | Detail |
|---|---|
| Test Case ID | TC-04 |
| Test Scenario | Submit the exact assignment XSS payload and verify it is NOT executed |
| Preconditions | Website open in browser; no other tabs open |
| Steps | 1. Click **Clear Form**. 2. Enter Name: `Test Student`. 3. Enter Email: `test.student@college.edu`. 4. Type this exact value into Feedback: `<script>alert("test")</script>`. 5. Click **Submit Feedback**. 6. Observe whether an alert appears and how the feedback is displayed. |
| Input Data | Feedback: `<script>alert("test")</script>` (30 characters — passes the 10–500 length rule) |
| Expected Result | **No alert box appears.** The payload is displayed as visible plain text inside the success card's Feedback row. The page remains fully functional. No script executes. |
| Actual Result | *To be completed after testing* |
| Pass/Fail | *To be completed after testing* |
| Screenshot/Evidence | `screenshots/screenshot-4b-xss-safe.png` |

## Test Case TC-05 — Feedback Length Boundaries (extra, optional)

| Field | Detail |
|---|---|
| Test Case ID | TC-05 |
| Test Scenario | Feedback shorter than the minimum (9 chars) and longer than maximum |
| Preconditions | Website open |
| Steps | 1. Fill name/email with valid values. 2. Feedback: `too short` (9 chars) → Submit → expect minimum-length error. 3. Paste 600 `a` characters as feedback → Submit → expect maximum-length error (note: the textarea's `maxlength=500` may prevent typing more than 500 — this is defence-in-depth working). |
| Input Data | `too short` (9 chars); 600-char string |
| Expected Result | Minimum error under 10 chars; maximum error (or counter blocks) above 500 chars |
| Actual Result | *To be completed after testing* |
| Pass/Fail | *To be completed after testing* |
| Screenshot/Evidence | Optional — not one of the 10 required screenshots |

---

## Task 2 — S3 Verification Checklist (manual, no test framework)

| # | Verification | Method | Expected Outcome | Status |
|---|---|---|---|---|
| V-1 | Bucket private | Open an object URL in an incognito window | `AccessDenied` XML response | *To be completed* |
| V-2 | Block Public Access | Permissions tab | "Block all public access: On", 4 sub-settings On | *To be completed* |
| V-3 | Encryption | Properties tab / object details | SSE-S3 (AES256) | *To be completed* |
| V-4 | Versioning | Properties tab | Enabled | *To be completed* |
| V-5 | Files uploaded | Objects tab | `sample-feedback.txt` + `campus-notice.txt` present | *To be completed* |

---

## How To Fill This In After Testing

1. Run TC-01 → TC-04 exactly as written (Screenshots 3 and 4A/4B are taken during this).
2. Replace *"To be completed after testing"* with one sentence describing **what you actually saw**.
3. Write **Pass** if reality matched the Expected Result, otherwise **Fail** (and tell me so I can help debug — never mark Pass without seeing it).
4. This filled table goes into the report's *Task 1 Test Cases* section, and your observations go into *Results and Observations*.
