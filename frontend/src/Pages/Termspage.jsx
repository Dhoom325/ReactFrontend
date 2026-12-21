import { Link } from "react-router-dom";
import Layout, { useEnquiry } from "../Components/Layout";
import "../styles/terms.css";

function Termspage() {
    const { openEnquiry } = useEnquiry();

    return (
        <Layout page="terms" title="Terms &amp; Conditions | UNIVIA" nav="public" enquiry>
            <main>
                <section className="page-hero slim">
                    <img className="hero-photo" src="/assets/college6.png" alt="Historic college building with a garden in front" />
                    <div className="container page-hero-inner">
                        <span className="eyebrow">Legal</span>
                        <h1>
                            Terms &amp;{" "}
                            <span>Conditions</span>
                        </h1>
                        <p>Please read these terms before using UNIVIA.</p>
                        <div className="crumbs">
                            <Link to="/">Home</Link>
                            {" "}&nbsp;/&nbsp; Terms &amp; Conditions
                        </div>
                    </div>
                </section>
                <section className="section">
                    <div className="container legal">
                        <aside className="toc">
                            <h3>On this page</h3>
                            <a href="#s0">1. Acceptance of terms</a>
                            <a href="#s1">2. Who may use UNIVIA</a>
                            <a href="#s2">3. Your account</a>
                            <a href="#s3">4. Acceptable use</a>
                            <a href="#s4">5. Fees and payments</a>
                            <a href="#s5">6. Changes to these terms</a>
                            <a href="#s6">7. Contact</a>
                        </aside>
                        <article className="legal-body">
                            <p className="updated">Last updated: 15 December 2026</p>
                            <h2 id="s0">1. Acceptance of terms</h2>
                            <p>By creating an account or using UNIVIA, you agree to these terms. If you do not agree, please do not use the platform.</p>
                            <h2 id="s1">2. Who may use UNIVIA</h2>
                            <p>UNIVIA is for students, faculty members and administrators of the college. You must give correct information when you register.</p>
                            <h2 id="s2">3. Your account</h2>
                            <ul>
                                <li>Keep your password private and do not share your account.</li>
                                <li>You are responsible for activity under your account.</li>
                                <li>Tell the college immediately if you think your account was used by someone else.</li>
                            </ul>
                            <h2 id="s3">4. Acceptable use</h2>
                            <p>You agree not to:</p>
                            <ul>
                                <li>Enter false attendance, marks or fee information.</li>
                                <li>Try to access data meant for another role or person.</li>
                                <li>Upload harmful or unlawful content.</li>
                            </ul>
                            <h2 id="s4">5. Fees and payments</h2>
                            <p>Fee amounts, due dates and payment rules are set by the college. UNIVIA only displays and records them.</p>
                            <h2 id="s5">6. Changes to these terms</h2>
                            <p>We may update these terms from time to time. The date at the top shows when they were last changed.</p>
                            <h2 id="s6">7. Contact</h2>
                            <p>
                                For any question about these terms, please use the{" "}
                                <Link to="/contact">Contact page</Link>
                                .
                            </p>
                        </article>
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

export default Termspage;
