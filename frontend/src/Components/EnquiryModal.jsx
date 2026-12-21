import { useEffect } from "react";

// The floating "Quick Enquiry" button and its pop-up form.
function EnquiryModal({ open, onOpen, onClose }) {
    useEffect(() => {
        if (!open) return undefined;
        const onKey = (event) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    const close = (e) => {
        e.preventDefault();
        onClose();
    };

    return (
        <>
            <a
                className="enquiry-btn"
                href="#enquiry"
                onClick={(e) => {
                    e.preventDefault();
                    onOpen();
                }}
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 5h16v11H9l-5 4z" />
                    <path d="M8 9h8M8 12h5" />
                </svg>{" "}
                Quick Enquiry
            </a>
            <div className={"modal" + (open ? " open" : "")} id="enquiry" role="dialog" aria-label="Quick enquiry">
                <a className="modal-backdrop-link" href="#close" aria-label="Close enquiry form" onClick={close}></a>
                <div className="modal-card">
                    <a className="modal-close" href="#close" aria-label="Close" onClick={close}>&times;</a>
                    <h2>Quick Enquiry</h2>
                    <p>Leave your details and our team will get back to you.</p>
                    <form action="/thank-you" method="get" noValidate>
                        <div className="field-row">
                            <div className="field">
                                <label htmlFor="q-name">Full name</label>
                                <input id="q-name" name="name" type="text" placeholder="Your name" required />
                            </div>
                            <div className="field">
                                <label htmlFor="q-phone">Phone</label>
                                <input id="q-phone" name="phone" type="tel" placeholder="Phone number" />
                            </div>
                        </div>
                        <div className="field">
                            <label htmlFor="q-email">Email address</label>
                            <input id="q-email" name="email" type="email" placeholder="you@example.com" required />
                        </div>
                        <div className="field">
                            <label htmlFor="q-who">I am a</label>
                            <select id="q-who" name="who">
                                <option>Student</option>
                                <option>Parent</option>
                                <option>Faculty member</option>
                                <option>College administrator</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="field">
                            <label htmlFor="q-msg">Your enquiry</label>
                            <textarea id="q-msg" name="message" placeholder="How can we help?" required></textarea>
                        </div>
                        <button className="btn" type="submit">Send enquiry</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default EnquiryModal;
