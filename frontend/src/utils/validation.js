// Form validation rules for every UNIVIA form.
// Same rules as the old js/app.js, kept in one place so all pages share them.

export const patterns = {
    name: /^\p{L}[\p{L} .'-]{1,59}$/u,
    email: /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/,
    badDots: /^\.|\.\.|\.@/,
    phone: /^(?:\+91|91|0)?[6-9]\d{9}$/,
    sameDigits: /^(\d)\1{9}$/,
    tags: /[<>]/,
    marks: /^\d{1,2}(\.\d)?$/,
    fileName: /\.(pdf|docx?|pptx?|xlsx?|png|jpe?g|zip)$/i,
};

const labels = {
    name: "your name",
    email: "your email address",
    phone: "your phone number",
    password: "your password",
    confirm: "your password again",
    role: "your role",
    subject: "a subject",
    who: "who you are",
    message: "your message",
    title: "a title",
    file: "a file",
};

export function isFormField(field) {
    const tag = field.tagName;
    if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") return false;
    return !["submit", "button", "hidden", "reset"].includes(field.type);
}

// returns a message when the value is wrong, or "" when it is fine
export function getError(field, form) {
    const name = field.name;
    const type = field.type;
    const value = field.value.trim();
    const isSignup = !!form.elements["confirm"];
    const label = labels[name] || "this field";

    if (type === "checkbox") {
        if (field.required && !field.checked) {
            return isSignup ? "Please accept the Terms and Privacy Policy to continue." : "Please tick this box to continue.";
        }
        return "";
    }

    if (type === "file") {
        if (field.files.length === 0) return "Please choose a file to upload.";
        const file = field.files[0];
        if (!patterns.fileName.test(file.name)) return "Allowed files: PDF, Word, PowerPoint, Excel, PNG, JPG or ZIP.";
        if (file.size > 10 * 1024 * 1024) return "The file is too big. Maximum size is 10 MB.";
        return "";
    }

    if (name === "password" || name === "confirm") {
        const password = field.value;
        if (password === "") return "Please enter " + label + ".";
        if (name === "confirm") {
            return password !== form.elements["password"].value ? "The two passwords do not match." : "";
        }
        if (password.length < 8 || password.length > 64) return "Password must be 8 to 64 characters long.";
        if (/\s/.test(password)) return "Password cannot contain spaces.";
        if (!/[a-z]/.test(password)) return "Password needs at least one small letter.";
        if (!/[A-Z]/.test(password)) return "Password needs at least one capital letter.";
        if (!/[0-9]/.test(password)) return "Password needs at least one number.";
        if (!/[^A-Za-z0-9\s]/.test(password)) return "Password needs at least one special character, like @ # $ !";
        if (/(password|12345|qwerty|admin|letmein)/i.test(password)) return "That password is too easy to guess. Please choose another.";
        return "";
    }

    if (type === "number") {
        if (value === "") return "Please enter the marks.";
        if (!patterns.marks.test(value)) return "Enter marks like 38 or 37.5";
        const min = Number(field.min || 0);
        const max = Number(field.max || 100);
        if (Number(value) < min || Number(value) > max) return "Marks must be between " + min + " and " + max + ".";
        return "";
    }

    if (field.tagName === "SELECT") {
        return value === "" ? "Please select " + label + "." : "";
    }

    if (value === "") {
        return field.required ? "Please enter " + label + "." : "";
    }

    if (name === "name") {
        if (!patterns.name.test(value)) return "Enter a valid name: letters, spaces, . ' - only (2 to 60 characters).";
    } else if (name === "email") {
        if (value.length > 254 || patterns.badDots.test(value) || !patterns.email.test(value)) {
            return "Enter a valid email address, like name@example.com";
        }
    } else if (name === "phone") {
        const digits = value.replace(/[\s\-()]/g, "");
        if (!patterns.phone.test(digits)) return "Enter a valid 10-digit mobile number, like 98450 12345";
        if (patterns.sameDigits.test(digits.slice(-10))) return "That does not look like a real phone number.";
    } else if (name === "message") {
        if (value.length < 10) return "Please write at least 10 characters.";
        if (value.length > 1000) return "Please keep the message under 1000 characters.";
        if (patterns.tags.test(value)) return "Please remove the < and > characters.";
    } else if (name === "title") {
        if (value.length < 3 || value.length > 80) return "The title must be 3 to 80 characters.";
        if (patterns.tags.test(value)) return "Please remove the < and > characters.";
    } else if (patterns.tags.test(value)) {
        return "Please remove the < and > characters.";
    }
    return "";
}

// show or clear the red message under a field
export function showError(field, message) {
    let box = field.errorBox;
    const place = field.closest("label") || field;

    if (message === "") {
        if (box && box.parentNode) box.parentNode.removeChild(box);
        field.errorBox = null;
        field.hasError = false;
        field.style.borderColor = "";
        field.style.boxShadow = "";
        field.setAttribute("aria-invalid", "false");
        return;
    }

    if (!box) {
        box = document.createElement("small");
        box.setAttribute("role", "alert");
        Object.assign(box.style, { display: "block", marginTop: "4px", color: "#b42318", fontSize: "13px", fontWeight: "600", lineHeight: "1.4" });
        place.parentNode.style.alignContent = "start";
        place.parentNode.insertBefore(box, place.nextSibling);
        field.errorBox = box;
    }
    box.textContent = message;
    field.hasError = true;
    field.style.borderColor = "#b42318";
    field.style.boxShadow = "0 0 0 3px rgba(180, 35, 24, .12)";
    field.setAttribute("aria-invalid", "true");
}

export function checkField(form, field) {
    const message = getError(field, form);
    showError(field, message);
    return message === "";
}

// check the whole form, returns true when everything is fine
export function validateForm(form) {
    let firstBad = null;
    for (const field of Array.from(form.elements)) {
        if (isFormField(field) && !checkField(form, field) && firstBad === null) firstBad = field;
    }
    if (firstBad) {
        firstBad.focus();
        return false;
    }
    return true;
}

// message shown after a button is clicked
export function getMessage(text) {
    const name = text.toLowerCase();
    const has = (word) => name.indexOf(word) !== -1;

    if (has("send") || has("submit")) return "Thank you! Your message has been sent. We will contact you soon.";
    if (has("student")) return "Welcome, Student! Opening your dashboard.";
    if (has("faculty")) return "Welcome, Faculty! Opening your dashboard.";
    if (has("admin")) return "Welcome, Administrator! Opening your dashboard.";
    if (has("logout")) return "You have been logged out. Thank you for using UNIVIA.";
    if (has("login")) return "Welcome to UNIVIA! Please log in to continue.";
    if (has("started") || has("create") || has("sign")) return "Welcome to UNIVIA! Let us set up your account.";
    if (has("enquiry") || has("ask")) return "Welcome! Please fill in the quick enquiry form.";
    if (has("reset")) return "A password reset link will be sent to your email.";
    if (has("save")) return "Saved successfully!";
    if (has("explore")) return "Welcome! Let us show you what UNIVIA can do.";
    if (has("home")) return "Welcome back to the UNIVIA home page.";
    return "Welcome to UNIVIA!";
}
