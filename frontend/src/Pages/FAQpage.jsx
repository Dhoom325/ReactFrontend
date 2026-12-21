import { Link } from "react-router-dom";
import Layout, { useEnquiry } from "../Components/Layout";
import "../styles/faq.css";

function FAQpage() {
    const { openEnquiry } = useEnquiry();

    return (
        <Layout page="faq" title="FAQ | UNIVIA" nav="public" enquiry>
            <main>
                <section className="page-hero slim">
                    <img className="hero-photo" src="/assets/college2.png" alt="College library building with white columns" />
                    <div className="container page-hero-inner">
                        <span className="eyebrow">FAQ</span>
                        <h1>
                            Frequently asked{" "}
                            <span>questions.</span>
                        </h1>
                        <p>Quick answers about accounts, portals and support.</p>
                        <div className="crumbs">
                            <Link to="/">Home</Link>
                            {" "}&nbsp;/&nbsp; FAQ
                        </div>
                    </div>
                </section>
                <section className="section">
                    <div className="container" style={{ maxWidth: "900px" }}>
                        <div className="faq-list">
                            <details open>
                                <summary>Who can use UNIVIA?</summary>
                                <div className="answer">Students, faculty members and college administrators. After login, each person sees the portal made for their role.</div>
                            </details>
                            <details>
                                <summary>How do I create an account?</summary>
                                <div className="answer">Open the Sign Up page, enter your name, email and password, and choose your role. Then log in from the Login page.</div>
                            </details>
                            <details>
                                <summary>I forgot my password. What should I do?</summary>
                                <div className="answer">Click Forgot Password on the login page and enter your registered email address to get reset instructions.</div>
                            </details>
                            <details>
                                <summary>What can students do in UNIVIA?</summary>
                                <div className="answer">Students can check their timetable and attendance, view fee details and receipts, and see results and announcements.</div>
                            </details>
                            <details>
                                <summary>What can faculty do in UNIVIA?</summary>
                                <div className="answer">Faculty can mark daily attendance, upload internal marks, share study material and post notices for their classes.</div>
                            </details>
                            <details>
                                <summary>What can administrators do?</summary>
                                <div className="answer">Administrators manage admissions and records, track fee collection, review departments and prepare reports.</div>
                            </details>
                            <details>
                                <summary>How do I pay my fees?</summary>
                                <div className="answer">Open the Fees section in your student portal to see dues, your payment history and receipts.</div>
                            </details>
                            <details>
                                <summary>How can I contact the college for help?</summary>
                                <div className="answer">Use the Quick Enquiry button on any page, or visit the Contact page to send us a message.</div>
                            </details>
                        </div>
                        <div className="help-box">
                            <div>
                                <h3>Still have a question?</h3>
                                <p>Our team is happy to help.</p>
                            </div>
                            <a href="#enquiry" className="btn" onClick={(e) => { e.preventDefault(); openEnquiry(); }}>Quick enquiry</a>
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

export default FAQpage;
