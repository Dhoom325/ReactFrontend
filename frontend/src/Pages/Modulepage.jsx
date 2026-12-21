import { Link } from "react-router-dom";
import Layout, { useEnquiry } from "../Components/Layout";
import "../styles/modules.css";

function Modulepage() {
    const { openEnquiry } = useEnquiry();

    return (
        <Layout page="modules" title="Modules | UNIVIA" nav="public" enquiry>
            <main>
                <section className="page-hero slim">
                    <img className="hero-photo" src="/assets/college4.png" alt="College building with a wide lawn in front" />
                    <div className="container page-hero-inner">
                        <span className="eyebrow">Modules</span>
                        <h1>
                            Everything your college needs,{" "}
                            <span>in six modules.</span>
                        </h1>
                        <p>Each module covers one part of daily campus work, and they all share the same records.</p>
                        <div className="crumbs">
                            <Link to="/">Home</Link>
                            {" "}&nbsp;/&nbsp; Modules
                        </div>
                    </div>
                </section>
                <section className="jump">
                    <div className="container">
                        <a href="#admissions">Admissions</a>
                        <a href="#attendance">Attendance</a>
                        <a href="#fees">Fees</a>
                        <a href="#timetable">Timetable</a>
                        <a href="#exams">Exams & Results</a>
                        <a href="#notices">Notices</a>
                    </div>
                </section>
                <section className="module-row" id="admissions">
                    <div className="container module-grid">
                        <div className="module-photo">
                            <img src="/assets/iit-roorkee.jpg" alt="IIT Roorkee main building" style={{ objectPosition: "50% 50%" }} />
                        </div>
                        <div className="module-text">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M6 3h9l4 4v14H6z" />
                                    <path d="M9 12h7M9 16h7" />
                                </svg>
                            </span>
                            <h2>Admissions</h2>
                            <p className="sub">Apply online and track every application</p>
                            <p>Applicants fill in one online form, upload their documents and see the status of their application at every stage. The college office reviews everything in one place instead of paper files.</p>
                            <ul>
                                <li>Online application form</li>
                                <li>Document upload and records</li>
                                <li>Status tracking for applicants</li>
                            </ul>
                            <div className="tags">
                                <small>Used by</small>
                                <span>Student</span>
                                <span>Administrator</span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="module-row" id="attendance">
                    <div className="container module-grid">
                        <div className="module-photo">
                            <img src="/assets/college9.png" alt="Dayananda Sagar University campus" style={{ objectPosition: "50% 50%" }} />
                        </div>
                        <div className="module-text">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                                    <path d="M8.5 15l2.5 2.5 4.5-4.5" />
                                </svg>
                            </span>
                            <h2>Attendance</h2>
                            <p className="sub">Daily records, always up to date</p>
                            <p>Faculty mark attendance in a few clicks at the start of each class. Students see their percentage for every subject and get a warning before they fall below the college limit.</p>
                            <ul>
                                <li>Class-wise and subject-wise records</li>
                                <li>Percentage reports</li>
                                <li>Low attendance alerts</li>
                            </ul>
                            <div className="tags">
                                <small>Used by</small>
                                <span>Student</span>
                                <span>Faculty</span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="module-row" id="fees">
                    <div className="container module-grid">
                        <div className="module-photo">
                            <img src="/assets/campus.jpg" alt="College building and walkway" style={{ objectPosition: "70% 50%" }} />
                        </div>
                        <div className="module-text">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M3 6h18v13H3zM3 10h18M7 15h4" />
                                </svg>
                            </span>
                            <h2>Fees</h2>
                            <p className="sub">Dues, payments and receipts in one ledger</p>
                            <p>Each student has a clear fee statement showing what is paid and what is due. The accounts office keeps a full payment history and can print receipts whenever needed.</p>
                            <ul>
                                <li>Fee structure by course</li>
                                <li>Payment history</li>
                                <li>Printable receipts</li>
                            </ul>
                            <div className="tags">
                                <small>Used by</small>
                                <span>Student</span>
                                <span>Administrator</span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="module-row" id="timetable">
                    <div className="container module-grid">
                        <div className="module-photo">
                            <img src="/assets/iit-roorkee-campus.jpg" alt="University heritage campus" style={{ objectPosition: "50% 50%" }} />
                        </div>
                        <div className="module-text">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3 2" />
                                </svg>
                            </span>
                            <h2>Timetable</h2>
                            <p className="sub">Schedules for every class and teacher</p>
                            <p>Weekly class schedules are published for each course, so students and faculty always know where to be. When a class changes, the update shows up straight away.</p>
                            <ul>
                                <li>Weekly schedule view</li>
                                <li>Room and period details</li>
                                <li>Change notices</li>
                            </ul>
                            <div className="tags">
                                <small>Used by</small>
                                <span>Student</span>
                                <span>Faculty</span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="module-row" id="exams">
                    <div className="container module-grid">
                        <div className="module-photo">
                            <img src="/assets/college8.png" alt="IIT Roorkee main building" style={{ objectPosition: "20% 40%" }} />
                        </div>
                        <div className="module-text">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 20h16M7 20v-7M12 20V5M17 20v-10" />
                                </svg>
                            </span>
                            <h2>Exams & Results</h2>
                            <p className="sub">From exam schedule to grade card</p>
                            <p>Exam timetables are shared in advance. Faculty enter internal marks, and the college publishes semester results as grade cards that students can view any time.</p>
                            <ul>
                                <li>Exam timetable</li>
                                <li>Internal and external marks</li>
                                <li>Semester grade cards</li>
                            </ul>
                            <div className="tags">
                                <small>Used by</small>
                                <span>Student</span>
                                <span>Faculty</span>
                                <span>Administrator</span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="module-row" id="notices">
                    <div className="container module-grid">
                        <div className="module-photo">
                            <img src="/assets/dsu-bangalore.jpg" alt="Dayananda Sagar University campus" style={{ objectPosition: "20% 60%" }} />
                        </div>
                        <div className="module-text">
                            <span className="icon-box">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0" />
                                </svg>
                            </span>
                            <h2>Notices</h2>
                            <p className="sub">The right news to the right people</p>
                            <p>College-wide announcements, department updates and event reminders reach students and staff in one feed, so nothing gets lost on a notice board.</p>
                            <ul>
                                <li>College-wide notices</li>
                                <li>Department updates</li>
                                <li>Event reminders</li>
                            </ul>
                            <div className="tags">
                                <small>Used by</small>
                                <span>Student</span>
                                <span>Faculty</span>
                                <span>Administrator</span>
                            </div>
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

export default Modulepage;
