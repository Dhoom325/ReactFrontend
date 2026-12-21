// Saves form data in this browser (localStorage) so the Submissions page can show it.
// Passwords are never saved.

export const storageKey = "univia_form_submissions";

export function loadRecords() {
    try {
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        return [];
    }
}

export function saveRecords(records) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(records));
        return true;
    } catch (error) {
        return false;
    }
}

const twoDigits = (n) => (n < 10 ? "0" + n : "" + n);

export function getNowText() {
    const now = new Date();
    return now.getFullYear() + "-" + twoDigits(now.getMonth() + 1) + "-" + twoDigits(now.getDate()) + " " + twoDigits(now.getHours()) + ":" + twoDigits(now.getMinutes());
}

function getField(form, fieldName) {
    const field = form.elements[fieldName];
    return field ? field.value.trim() : "";
}

// called after a form passes validation
export function saveSubmission(form, buttonText) {
    const email = getField(form, "email");
    if (email === "") return; // only forms that ask for an email are saved

    let name = getField(form, "name");
    let purpose = "Other";
    let details = "";

    if (form.elements["confirm"]) {
        purpose = "Sign Up";
        details = "New account request, role: " + getField(form, "role");
    } else if (form.elements["password"]) {
        purpose = "Login";
        details = buttonText + " portal login";
        name = email.split("@")[0];
    } else if (form.elements["subject"]) {
        const subject = getField(form, "subject");
        purpose = subject.toLowerCase().indexOf("admission") !== -1 ? "Admissions" : "General Enquiry";
        details = subject + ": " + getField(form, "message");
    } else if (form.elements["who"]) {
        purpose = "General Enquiry";
        details = "Quick enquiry from " + getField(form, "who") + ": " + getField(form, "message");
        if (getField(form, "phone") !== "") details += " (phone: " + getField(form, "phone") + ")";
    } else {
        purpose = "Password Reset";
        details = "Password reset link requested";
    }

    if (name === "") name = email.split("@")[0];

    const records = loadRecords();
    records.unshift({ id: Date.now(), name, email, purpose, details, date: getNowText() });
    saveRecords(records);
}
