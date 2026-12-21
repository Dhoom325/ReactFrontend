import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/about.css";

function Aboutpage() {
    return (
        <Layout page="about" title="About | UNIVIA" nav="public" enquiry>
            <main>
                <section className="page-hero">
                    <img className="hero-photo" src="/assets/college7.png" alt="Neoclassical college building with a large lawn" />
                    <div className="container page-hero-inner">
                        <span className="eyebrow">About us</span>
                        <h1>
                            Built to make college{" "}
                            <span>life simpler.</span>
                        </h1>
                        <p>UNIVIA is a college management system that brings everyday academic and office work together in one place.</p>
                        <div className="crumbs">
                            <Link to="/">Home</Link>
                            {" "}&nbsp;/&nbsp; About
                        </div>
                    </div>
                </section>
                <section className="section">
                    <div className="container two-col">
                        <div>
                            <span className="eyebrow blue">Who we are</span>
                            <h2>One platform for the whole campus</h2>
                            <p>Student records, attendance, fees and results often live in separate registers and spreadsheets. UNIVIA connects them, so everyone works from the same up-to-date information.</p>
                            <p>Students see their own progress, faculty save time on routine tasks, and administrators get a clear view of the college.</p>
                            <Link to="/contact" className="btn btn-blue" style={{ marginTop: "14px" }}>
                                Get in touch{" "}
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </Link>
                        </div>
                        <div className="photo-frame">
                            <img src="/assets/dsu-bangalore.jpg" alt="Dayananda Sagar University Bangalore Campus" />
                            <div className="badge">
                                <small>College Management</small>
                                Simple. Connected. Clear.
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section roles" style={{ paddingTop: "90px", paddingBottom: "90px" }}>
                    <div className="container mv-grid">
                        <article className="mv-card">
                            <h3>Our mission</h3>
                            <p>Reduce paperwork and give students and staff quick, clear access to what they need.</p>
                        </article>
                        <article className="mv-card">
                            <h3>Our vision</h3>
                            <p>A connected campus where every task is simple, transparent and available online.</p>
                        </article>
                    </div>
                </section>
                <section className="section">
                    <div className="container">
                        <div className="section-head">
                            <span className="eyebrow blue">What we value</span>
                            <h2>The ideas behind UNIVIA</h2>
                        </div>
                        <div className="value-grid">
                            <div className="value-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                                    </svg>
                                </span>
                                <h3>Simplicity</h3>
                                <p>Clean screens that anyone can use without training.</p>
                            </div>
                            <div className="value-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
                                    </svg>
                                </span>
                                <h3>Accuracy</h3>
                                <p>One source of records instead of many copies.</p>
                            </div>
                            <div className="value-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                                        <path d="M8.5 12l2.5 2.5 4.5-5" />
                                    </svg>
                                </span>
                                <h3>Privacy</h3>
                                <p>People see only the information meant for their role.</p>
                            </div>
                            <div className="value-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="9" cy="8" r="3.5" />
                                        <path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M18 20a6 6 0 00-3-5.2" />
                                    </svg>
                                </span>
                                <h3>Support</h3>
                                <p>Help is always one enquiry away.</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section roles">
                    <div className="container">
                        <div className="section-head">
                            <span className="eyebrow blue">Who it is for</span>
                            <h2>Made for everyone on campus</h2>
                        </div>
                        <div className="roles-grid">
                            <article className="role-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M2 9l10-5 10 5-10 5z" />
                                        <path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5M22 9v6" />
                                    </svg>
                                </span>
                                <h3>Student</h3>
                                <ul>
                                    <li>Check timetable and attendance</li>
                                    <li>Pay fees and view receipts</li>
                                    <li>See results and grade cards</li>
                                </ul>
                                <Link to="/login" className="btn btn-blue">Student login</Link>
                            </article>
                            <article className="role-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="3" y="4" width="18" height="12" rx="1" />
                                        <path d="M12 16v4M8 20h8M7 8h10M7 12h6" />
                                    </svg>
                                </span>
                                <h3>Faculty</h3>
                                <ul>
                                    <li>Mark daily attendance</li>
                                    <li>Upload internal marks</li>
                                    <li>Share study material</li>
                                </ul>
                                <Link to="/login" className="btn btn-blue">Faculty login</Link>
                            </article>
                            <article className="role-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                                        <path d="M8.5 12l2.5 2.5 4.5-5" />
                                    </svg>
                                </span>
                                <h3>Administrator</h3>
                                <ul>
                                    <li>Manage admissions and records</li>
                                    <li>Track fee collection</li>
                                    <li>Prepare college reports</li>
                                </ul>
                                <Link to="/login" className="btn btn-blue">Administrator login</Link>
                            </article>
                        </div>
                    </div>
                </section>
                <section className="section">
                    <div className="container">
                        <div className="section-head">
                            <span className="eyebrow blue">Campuses we inspire</span>
                            <h2>Built for leading universities &amp; colleges</h2>
                        </div>
                        <div className="campus-gallery">
                            <article className="campus-card">
                                <img src="/assets/iit-roorkee.jpg" alt="IIT Roorkee Main Building" />
                                <div className="campus-card-body">
                                    <span>Engineering &amp; Research</span>
                                    <h3>IIT Roorkee</h3>
                                    <p>Supporting multi-department academic workflows, semester grading, and research administration at scale.</p>
                                </div>
                            </article>
                            <article className="campus-card">
                                <img src="/assets/dsu-bangalore.jpg" alt="DSU Bangalore Campus" />
                                <div className="campus-card-body">
                                    <span>Multidisciplinary Campus</span>
                                    <h3>DSU Bangalore</h3>
                                    <p>Unifying student admissions, daily lecture attendance, and digital fee receipts across diverse schools.</p>
                                </div>
                            </article>
                            <article className="campus-card">
                                <img src="/assets/iit-roorkee-campus.jpg" alt="University Heritage Campus" />
                                <div className="campus-card-body">
                                    <span>Central Administration</span>
                                    <h3>Unified Academic Hubs</h3>
                                    <p>Giving registrars, faculty, and students one reliable source of truth for every semester.</p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>
                <section className="cta">
                    <div className="container">
                        <div className="cta-box">
                            <img className="cta-photo" src="/assets/campus.jpg" alt="" />
                            <div>
                                <h2>Ready to explore UNIVIA?</h2>
                                <p>Create an account to see your dashboard.</p>
                            </div>
                            <div className="cta-actions">
                                <Link to="/signup" className="btn">Get started</Link>
                                <Link to="/contact" className="btn btn-outline">Contact us</Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}

export default Aboutpage;
