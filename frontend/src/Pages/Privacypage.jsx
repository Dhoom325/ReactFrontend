import { Link } from "react-router-dom";
import Layout, { useEnquiry } from "../Components/Layout";
import "../styles/privacy.css";

function Privacypage() {
    const { openEnquiry } = useEnquiry();

    return (
        <Layout page="privacy" title="Privacy Policy | UNIVIA" nav="public" enquiry>
            <main>
                <section className="page-hero slim">
                    <img className="hero-photo" src="/assets/college3.png" alt="College building with columns across a green lawn" />
                    <div className="container page-hero-inner">
                        <span className="eyebrow">Legal</span>
                        <h1>
                            Privacy{" "}
                            <span>Policy</span>
                        </h1>
                        <p>How UNIVIA collects, uses and protects your information.</p>
                        <div className="crumbs">
                            <Link to="/">Home</Link>
                            {" "}&nbsp;/&nbsp; Privacy Policy
                        </div>
                    </div>
                </section>
                <section className="section">
                    <div className="container legal">
                        <aside className="toc">
                            <h3>On this page</h3>
                            <a href="#s0">1. Information we collect</a>
                            <a href="#s1">2. How we use it</a>
                            <a href="#s2">3. Who can see it</a>
                            <a href="#s3">4. Keeping information safe</a>
                            <a href="#s4">5. Your choices</a>
                            <a href="#s5">6. Contact</a>
                        </aside>
                        <article className="legal-body">
                            <p className="updated">Last updated: 15 December 2026</p>
                            <h2 id="s0">1. Information we collect</h2>
                            <ul>
                                <li>Account details such as name, email and role.</li>
                                <li>Academic records such as attendance, marks and results.</li>
                                <li>Fee records and payment status.</li>
                                <li>Messages you send through enquiry and contact forms.</li>
                            </ul>
                            <h2 id="s1">2. How we use it</h2>
                            <p>Your information is used to run college services: showing your dashboard, recording attendance and marks, managing fees and answering your enquiries.</p>
                            <h2 id="s2">3. Who can see it</h2>
                            <p>Access depends on role. Students see their own records, faculty see their own classes, and authorised administrators manage college-wide records.</p>
                            <h2 id="s3">4. Keeping information safe</h2>
                            <p>We take reasonable steps to protect information from loss or unauthorised access. Please also keep your password private.</p>
                            <h2 id="s4">5. Your choices</h2>
                            <p>You can ask the college to correct information that is wrong or to help with your account by contacting us.</p>
                            <h2 id="s5">6. Contact</h2>
                            <p>
                                Questions about privacy can be sent through the{" "}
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

export default Privacypage;
