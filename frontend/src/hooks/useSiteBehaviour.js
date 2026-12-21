import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { checkField, getMessage, isFormField, validateForm } from "../utils/validation";
import { saveSubmission } from "../utils/submissions";

// Behaviour that used to live in js/app.js, wired to everything inside one page wrapper:
//  - welcome alert when a button is clicked
//  - show / hide password
//  - live validation while typing and full validation on submit
//  - saving submitted forms and moving to the next page
function useSiteBehaviour(wrapRef, onFormDone) {
    const navigate = useNavigate();

    useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return undefined;

        const onClick = (event) => {
            const toggle = event.target.closest(".password-toggle");
            if (toggle) {
                const input = document.getElementById(toggle.getAttribute("data-toggle-password"));
                if (!input) return;
                const show = input.type === "password";
                input.type = show ? "text" : "password";
                toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
                toggle.setAttribute("title", show ? "Hide password" : "Show password");
                return;
            }
            const button = event.target.closest(".btn, .enquiry-btn");
            if (button && button.type !== "submit") {
                window.alert(getMessage(button.innerText));
            }
        };

        const fieldInForm = (event) => {
            const field = event.target;
            return field.form && field.form.hasAttribute("action") && isFormField(field) ? field : null;
        };

        const onFocusOut = (event) => {
            const field = fieldInForm(event);
            if (field && (field.value !== "" || field.hasError)) checkField(field.form, field);
        };

        const onInput = (event) => {
            const field = fieldInForm(event);
            if (!field) return;
            const form = field.form;
            if (field.hasError) checkField(form, field);
            // when the password changes, check the confirm box again
            if (field.name === "password" && form.elements["confirm"] && form.elements["confirm"].value !== "") {
                checkField(form, form.elements["confirm"]);
            }
        };

        const onChange = (event) => {
            const field = fieldInForm(event);
            if (field) checkField(field.form, field);
        };

        const onSubmit = (event) => {
            const form = event.target;
            if (!form.hasAttribute || !form.hasAttribute("action")) return;
            event.preventDefault();

            const submitter = event.submitter;
            const text = submitter ? submitter.innerText : "send";
            if (!validateForm(form)) return;

            saveSubmission(form, text);
            window.alert(getMessage(text));
            if (onFormDone) onFormDone();

            // a button can send to its own page (formAction); otherwise the form's action is used
            const target = new URL(submitter && submitter.hasAttribute("formaction") ? submitter.formAction : form.action);
            if (target.pathname === window.location.pathname && target.hash) {
                window.location.hash = target.hash;
            } else {
                navigate(target.pathname + target.hash);
            }
        };

        wrap.addEventListener("click", onClick);
        wrap.addEventListener("focusout", onFocusOut);
        wrap.addEventListener("input", onInput);
        wrap.addEventListener("change", onChange);
        wrap.addEventListener("submit", onSubmit);
        return () => {
            wrap.removeEventListener("click", onClick);
            wrap.removeEventListener("focusout", onFocusOut);
            wrap.removeEventListener("input", onInput);
            wrap.removeEventListener("change", onChange);
            wrap.removeEventListener("submit", onSubmit);
        };
    }, [wrapRef, onFormDone, navigate]);
}

export default useSiteBehaviour;
