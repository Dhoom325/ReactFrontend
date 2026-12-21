import { Link } from "react-router-dom";
import Layout, { useEnquiry } from "../Components/Layout";
import "../styles/contact.css";

function Contact() {
    const { openEnquiry } = useEnquiry();

    return (
        <Layout page="contact" title="Contact | UNIVIA" nav="public" enquiry>
            <main>
                <section className="page-hero slim">
                    <img className="hero-photo" src="/assets/college1.png" alt="Red brick college building with a tree-lined path" />
                    <div className="container page-hero-inner">
                        <span className="eyebrow">Contact</span>
                        <h1>
                            We would love to{" "}
                            <span>hear from you.</span>
                        </h1>
                        <p>Questions about UNIVIA? Send us a message and we will reply soon.</p>
                        <div className="crumbs">
                            <Link to="/">Home</Link>
                            {" "}&nbsp;/&nbsp; Contact
                        </div>
                    </div>
                </section>
                <section className="section">
                    <div className="container contact-grid">
                        <div className="info-stack">
                            <div className="info-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11z" />
                                        <circle cx="12" cy="10" r="2.5" />
                                    </svg>
                                </span>
                                <div>
                                    <h3>Visit us</h3>
                                    <p>
                                        UNIVIA College Campus
                                        <br />
                                        [City], [State]
                                    </p>
                                </div>
                            </div>
                            <div className="info-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="3" y="5" width="18" height="14" rx="2" />
                                        <path d="M3 7l9 6 9-6" />
                                    </svg>
                                </span>
                                <div>
                                    <h3>Email</h3>
                                    <p>info@univia.example</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                                    </svg>
                                </span>
                                <div>
                                    <h3>Phone</h3>
                                    <p>
                                        +91 00000 00000
                                        <br />
                                        Mon - Sat, 9:00 AM - 5:00 PM
                                    </p>
                                </div>
                            </div>
                            <div className="info-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M4 5h16v11H9l-5 4z" />
                                        <path d="M8 9h8M8 12h5" />
                                    </svg>
                                </span>
                                <div>
                                    <h3>Common questions</h3>
                                    <p>
                                        Check the{" "}
                                        <Link to="/faq">FAQ page</Link>
                                        {" "}for quick answers.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="form-card">
                            <h2>Send us a message</h2>
                            <p>Fill in the form and we will get back to you.</p>
                            <form action="/thank-you" method="get" noValidate>
                                <div className="field-row">
                                    <div className="field">
                                        <label htmlFor="c-name">Full name</label>
                                        <input id="c-name" name="name" type="text" placeholder="Your name" required />
                                    </div>
                                    <div className="field">
                                        <label htmlFor="c-email">Email address</label>
                                        <input id="c-email" name="email" type="email" placeholder="you@example.com" required />
                                    </div>
                                </div>
                                <div className="field">
                                    <label htmlFor="c-sub">Subject</label>
                                    <select id="c-sub" name="subject">
                                        <option>Admissions</option>
                                        <option>Fees</option>
                                        <option>Technical support</option>
                                        <option>General enquiry</option>
                                    </select>
                                </div>
                                <div className="field">
                                    <label htmlFor="c-msg">Message</label>
                                    <textarea id="c-msg" name="message" placeholder="Write your message" required />
                                </div>
                                <button className="btn" type="submit">Send message</button>
                            </form>
                        </div>
                    </div>
                </section>
                <section className="cta">
                    <div className="container">
                        <div className="cta-box">
                            <img className="cta-photo" src="/assets/college5.png" alt="" />
                            <div>
                                <h2>Ready to explore UNIVIA?</h2>
                                <p>Create an account or send us a quick enquiry.</p>
                            </div>
                            <div className="cta-actions">
                                <Link to="/signup" className="btn">Get started</Link>
                                <a href="#enquiry" className="btn btn-outline" onClick={(e) => { e.preventDefault(); openEnquiry(); }}>Quick enquiry</a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}

export default Contact;
