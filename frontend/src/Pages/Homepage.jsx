import { Link } from "react-router-dom";
import Layout, { useEnquiry } from "../Components/Layout";
import "../styles/home.css";

function Homepage() {
    const { openEnquiry } = useEnquiry();

    return (
        <Layout page="home" title="Home | UNIVIA" nav="public" enquiry>
            <main>
                <section className="hero">
                    <img className="hero-photo" src="/assets/campus.jpg" alt="College campus building with columns and a wide staircase" />
                    <div className="container hero-inner">
                        <span className="eyebrow">College Management System</span>
                        <h1>
                            Your whole campus,
                            <br />
                            <span>in one place.</span>
                        </h1>
                        <p className="lead">Admissions, attendance, fees and results for students, faculty and administrators - together on a single platform.</p>
                        <div className="hero-actions">
                            <Link to="/signup" className="btn">
                                Get started{" "}
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </Link>
                            {" "}
                            <a href="#modules" className="btn btn-outline">Explore modules</a>
                        </div>
                    </div>
                </section>
                <section className="quick-strip" aria-label="Highlights">
                    <div className="container">
                        <a href="#modules" className="quick-item">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M6 3h9l4 4v14H6z" />
                                    <path d="M9 12h7M9 16h7" />
                                </svg>
                            </span>
                            <span>
                                <strong>Admissions</strong>
                                <span className="sub">Apply and track online</span>
                            </span>
                        </a>
                        {" "}
                        <a href="#modules" className="quick-item">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                                    <path d="M8.5 15l2.5 2.5 4.5-4.5" />
                                </svg>
                            </span>
                            <span>
                                <strong>Attendance</strong>
                                <span className="sub">Daily records and alerts</span>
                            </span>
                        </a>
                        {" "}
                        <a href="#modules" className="quick-item">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M3 6h18v13H3zM3 10h18M7 15h4" />
                                </svg>
                            </span>
                            <span>
                                <strong>Fees</strong>
                                <span className="sub">Payments and receipts</span>
                            </span>
                        </a>
                        {" "}
                        <a href="#modules" className="quick-item">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 20h16M7 20v-7M12 20V5M17 20v-10" />
                                </svg>
                            </span>
                            <span>
                                <strong>Results</strong>
                                <span className="sub">Exams and grade cards</span>
                            </span>
                        </a>
                    </div>
                </section>
                <section className="section" id="modules">
                    <div className="container">
                        <div className="section-head">
                            <span className="eyebrow blue">Modules</span>
                            <h2>Everything your college needs</h2>
                            <p>Six connected modules replace separate registers and spreadsheets, so everyone works from the same information.</p>
                        </div>
                        <div className="modules-grid">
                            <article className="module-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M6 3h9l4 4v14H6z" />
                                        <path d="M9 12h7M9 16h7" />
                                    </svg>
                                </span>
                                <h3>Admissions</h3>
                                <p>Online applications and a clear status for every applicant.</p>
                                <ul>
                                    <li>Application forms</li>
                                    <li>Document records</li>
                                    <li>Status tracking</li>
                                </ul>
                            </article>
                            <article className="module-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                                        <path d="M8.5 15l2.5 2.5 4.5-4.5" />
                                    </svg>
                                </span>
                                <h3>Attendance</h3>
                                <p>Daily attendance recorded by faculty, visible to students.</p>
                                <ul>
                                    <li>Class-wise records</li>
                                    <li>Percentage reports</li>
                                    <li>Low attendance alerts</li>
                                </ul>
                            </article>
                            <article className="module-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M3 6h18v13H3zM3 10h18M7 15h4" />
                                    </svg>
                                </span>
                                <h3>Fees</h3>
                                <p>Dues, payments and receipts in one place.</p>
                                <ul>
                                    <li>Fee structure</li>
                                    <li>Payment history</li>
                                    <li>Printable receipts</li>
                                </ul>
                            </article>
                            <article className="module-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="12" cy="12" r="9" />
                                        <path d="M12 7v5l3 2" />
                                    </svg>
                                </span>
                                <h3>Timetable</h3>
                                <p>Class schedules for every course, day and faculty member.</p>
                                <ul>
                                    <li>Weekly schedule</li>
                                    <li>Room and period details</li>
                                    <li>Change notices</li>
                                </ul>
                            </article>
                            <article className="module-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M4 20h16M7 20v-7M12 20V5M17 20v-10" />
                                    </svg>
                                </span>
                                <h3>Exams &amp; Results</h3>
                                <p>Exam schedules, marks entry and grade cards.</p>
                                <ul>
                                    <li>Exam timetable</li>
                                    <li>Internal marks</li>
                                    <li>Semester grade cards</li>
                                </ul>
                            </article>
                            <article className="module-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0" />
                                    </svg>
                                </span>
                                <h3>Notices</h3>
                                <p>Announcements reach the right students and staff on time.</p>
                                <ul>
                                    <li>College-wide notices</li>
                                    <li>Department updates</li>
                                    <li>Event reminders</li>
                                </ul>
                            </article>
                        </div>
                    </div>
                </section>
                <section className="section roles" id="roles">
                    <div className="container">
                        <div className="section-head">
                            <span className="eyebrow blue">Who it is for</span>
                            <h2>Made for everyone on campus</h2>
                            <p>Each person signs in to a portal built around their own daily tasks.</p>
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
                <section className="section how">
                    <div className="container how-grid">
                        <div className="how-photo">
                            <img src="/assets/campus.jpg" alt="Students' walkway leading to the main college building" />
                        </div>
                        <div>
                            <span className="eyebrow">How it works</span>
                            <h2>Simple from the first day</h2>
                            <div className="steps">
                                <div className="step">
                                    <span className="num">1</span>
                                    <div>
                                        <h3>Create your account</h3>
                                        <p>Sign up with your email and choose your role.</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <span className="num">2</span>
                                    <div>
                                        <h3>Log in to your portal</h3>
                                        <p>See only what matters for students, faculty or administrators.</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <span className="num">3</span>
                                    <div>
                                        <h3>Manage daily campus work</h3>
                                        <p>Attendance, fees, marks and notices - all in one place.</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <span className="num">4</span>
                                    <div>
                                        <h3>Stay informed</h3>
                                        <p>Results and announcements are always up to date.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section">
                    <div className="container faq-teaser">
                        <div>
                            <span className="eyebrow blue">FAQ</span>
                            <h2>Questions? We have answers.</h2>
                            <p>A few quick answers about getting started with UNIVIA.</p>
                            <Link to="/faq" className="btn btn-blue">
                                View all FAQs{" "}
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </Link>
                        </div>
                        <div className="faq-list">
                            <details open>
                                <summary>Who can use UNIVIA?</summary>
                                <div className="answer">Students, faculty members and college administrators. Each role has its own portal after login.</div>
                            </details>
                            <details>
                                <summary>How do I create an account?</summary>
                                <div className="answer">Open the Sign Up page, enter your details and choose your role. Then log in with your email and password.</div>
                            </details>
                            <details>
                                <summary>I forgot my password. What should I do?</summary>
                                <div className="answer">Use the Forgot Password link on the login page and enter your registered email address.</div>
                            </details>
                        </div>
                    </div>
                </section>
                <section className="cta">
                    <div className="container">
                        <div className="cta-box">
                            <img className="cta-photo" src="/assets/campus.jpg" alt="" />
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

export default Homepage;
