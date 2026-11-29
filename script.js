/* Campus Feedback form logic. */

"use strict";

// Form limits
const NAME_MAX_LEN = 50;      // maximum name length
const FEEDBACK_MIN_LEN = 10;  // minimum feedback length
const FEEDBACK_MAX_LEN = 500; // maximum feedback length

/* Check for a basic email format such as name@college.edu. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Page elements
const form = document.getElementById("feedbackForm");
const nameInput = document.getElementById("studentName");
const emailInput = document.getElementById("email");
const feedbackInput = document.getElementById("feedback");
const charCounter = document.getElementById("charCounter");
const successArea = document.getElementById("successArea");

/* Error message <p> elements (one per field) */
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const feedbackError = document.getElementById("feedbackError");

/* Result area elements (where submitted data will be displayed) */
const resultName = document.getElementById("resultName");
const resultEmail = document.getElementById("resultEmail");
const resultFeedback = document.getElementById("resultFeedback");
const resultTime = document.getElementById("resultTime");
const successMessage = document.getElementById("successMessage");

// Helpers for form messages

/** Remove leading and trailing spaces from a string. */
function cleanText(value) {
    return value.trim();
}

/* Show an error message under a field. */
function showError(errorElement, inputElement, message) {
    // textContent = plain text only, never parsed as HTML
    errorElement.textContent = message;
    errorElement.classList.add("visible");
    inputElement.classList.add("invalid");
    inputElement.classList.remove("valid");
}

/** Clear the error message for a field (used when it becomes valid). */
function clearError(errorElement, inputElement) {
    errorElement.textContent = "";
    errorElement.classList.remove("visible");
    inputElement.classList.remove("invalid");
}

/**
 * Validate the Student Name field.
 * Rules: mandatory, only letters/spaces/.-' (letters-based name),
 * and at most NAME_MAX_LEN characters.
 * Returns true if valid, false otherwise.
 */
function validateName() {
    const value = cleanText(nameInput.value);

    if (value === "") {
        showError(nameError, nameInput, "Student name is required.");
        return false;
    }
    if (value.length > NAME_MAX_LEN) {
        showError(nameError, nameInput,
            "Name must be " + NAME_MAX_LEN + " characters or fewer.");
        return false;
    }
    // Latin letters (including common accented letters), spaces,
    // dots, apostrophes and hyphens only.
    // This blocks digits/symbols that don't belong in a person's name.
    if (!/^[A-Za-zÀ-ɏ' .\-]+$/.test(value)) {
        showError(nameError, nameInput,
            "Name may contain letters, spaces, dots and hyphens only.");
        return false;
    }

    clearError(nameError, nameInput);
    return true;
}

/**
 * Validate the Email field.
 * Rules: mandatory + must match a reasonable email format.
 * Returns true if valid, false otherwise.
 */
function validateEmail() {
    const value = cleanText(emailInput.value);

    if (value === "") {
        showError(emailError, emailInput, "Email address is required.");
        return false;
    }
    if (!EMAIL_PATTERN.test(value)) {
        showError(emailError, emailInput,
            "Please enter a valid email address (e.g. name@college.edu).");
        return false;
    }

    clearError(emailError, emailInput);
    return true;
}

/**
 * Validate the Feedback field.
 * Rules: mandatory, minimum 10 characters, maximum 500 characters.
 * Returns true if valid, false otherwise.
 */
function validateFeedback() {
    const trimmed = cleanText(feedbackInput.value);

    if (trimmed === "") {
        showError(feedbackError, feedbackInput, "Feedback is required.");
        return false;
    }
    if (trimmed.length < FEEDBACK_MIN_LEN) {
        showError(feedbackError, feedbackInput,
            "Feedback must be at least " + FEEDBACK_MIN_LEN + " characters long.");
        return false;
    }
    if (trimmed.length > FEEDBACK_MAX_LEN) {
        showError(feedbackError, feedbackInput,
            "Feedback must not exceed " + FEEDBACK_MAX_LEN + " characters.");
        return false;
    }

    clearError(feedbackError, feedbackInput);
    return true;
}

// Keep the character counter up to date and clear the feedback error when valid.

// Update the character counter and the 500-character rule live
feedbackInput.addEventListener("input", function () {
    const length = cleanText(feedbackInput.value).length;
    charCounter.textContent = length + " / " + FEEDBACK_MAX_LEN + " characters";

    if (length > FEEDBACK_MAX_LEN) {
        charCounter.classList.add("over-limit");
    } else {
        charCounter.classList.remove("over-limit");
    }

    // Once the feedback becomes valid while typing, clear its error
    if (length >= FEEDBACK_MIN_LEN && length <= FEEDBACK_MAX_LEN) {
        clearError(feedbackError, feedbackInput);
    }
});

// Re-validate name and email while typing (when valid, clear errors immediately
// so clicking Submit doesn't shift layout on blur) and on blur.
nameInput.addEventListener("input", function () {
    if (nameError.classList.contains("visible")) {
        validateName();
    }
});
emailInput.addEventListener("input", function () {
    if (emailError.classList.contains("visible")) {
        validateEmail();
    }
});
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);

form.addEventListener("submit", function (event) {

    // Stop the browser from doing its default page reload.
    event.preventDefault();

    // Run ALL validators. We call all three even if one fails,
    // so the user sees every problem at once (better UX).
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isFeedbackValid = validateFeedback();

    // If ANY field failed validation → do NOT submit.
    if (!(isNameValid && isEmailValid && isFeedbackValid)) {
        return;
    }

    // Display all submitted values with textContent. It inserts each
    // value as plain text instead of parsing it as HTML.
    resultName.textContent = cleanText(nameInput.value);
    resultEmail.textContent = cleanText(emailInput.value);
    resultFeedback.textContent = cleanText(feedbackInput.value);
    resultTime.textContent = new Date().toLocaleString();

    successMessage.textContent = "Thank you for sharing your feedback.";

    // Unhide the success/result card
    successArea.hidden = false;

    // Scroll the result card into view so the user sees it
    successArea.scrollIntoView({ behavior: "smooth", block: "start" });

    // Reset the form fields for the next entry
    form.reset();
    charCounter.textContent = "0 / " + FEEDBACK_MAX_LEN + " characters";
    charCounter.classList.remove("over-limit");
});

document.getElementById("resetBtn").addEventListener("click", function () {
    successArea.hidden = true;
    [nameError, emailError, feedbackError].forEach(function (el) {
        el.textContent = "";
        el.classList.remove("visible");
    });
    [nameInput, emailInput, feedbackInput].forEach(function (el) {
        el.classList.remove("valid", "invalid");
    });
    charCounter.textContent = "0 / " + FEEDBACK_MAX_LEN + " characters";
    charCounter.classList.remove("over-limit");
});
