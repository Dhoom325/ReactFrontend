import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/admin-dashboard.css";

function AdminDashboard() {
    return (
        <Layout page="admin-dashboard" title="Admin Dashboard | UNIVIA" nav="admin">
            <div className="dash">
                <aside className="sidebar">
                    <div className="who">
                        <small>Administrator</small>
                        <strong>Rajesh Kumar</strong>
                    </div>
                    <a href="#admissions" className="active">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 3h9l4 4v14H6z" />
                            <path d="M9 12h7M9 16h7" />
                        </svg>
                        Admissions
                    </a>
                    <a href="#fees">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 6h18v13H3zM3 10h18M7 15h4" />
                        </svg>
                        Fees
                    </a>
                    <a href="#departments">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="9" cy="8" r="3.5" />
                            <path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M18 20a6 6 0 00-3-5.2" />
                        </svg>
                        Departments
                    </a>
                    <a href="#reports">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
                        </svg>
                        Reports
                    </a>
                    <a href="#notices">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0" />
                        </svg>
                        Notices
                    </a>
                    <Link to="/submissions">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5h16v14H4z" />
                            <path d="M8 10h8M8 14h5" />
                        </svg>
                        Form Submissions
                    </Link>
                    <div className="side-bottom">
                        <Link to="/">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M3 11l9-8 9 8M5 10v10h14V10" />
                            </svg>
                            Back to website
                        </Link>
                        <Link to="/login">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                            Logout
                        </Link>
                    </div>
                </aside>
                <main className="dash-main">
                    <section className="welcome" id="admissions">
                        <div>
                            <small>Administrator portal</small>
                            <h1>Welcome back, Rajesh</h1>
                            <p>Manage admissions, fees, departments and reports.</p>
                        </div>
                    </section>
                    <div className="stats">
                        <div className="stat">
                            <span>Students</span>
                            <strong>2,050</strong>
                            <em>All departments</em>
                        </div>
                        <div className="stat">
                            <span>Faculty</span>
                            <strong>76</strong>
                            <em>4 departments</em>
                        </div>
                        <div className="stat">
                            <span>New applications</span>
                            <strong>38</strong>
                            <em>This week</em>
                        </div>
                        <div className="stat">
                            <span>Fees collected</span>
                            <strong>84%</strong>
                            <em>This semester</em>
                        </div>
                    </div>
                    <section className="panel" id="admissions">
                        <div className="panel-head">
                            <div>
                                <h2>Recent admissions</h2>
                                <p>Applications received this week</p>
                            </div>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Applicant</th>
                                    <th>Course</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Isha Kapoor</td>
                                    <td>B.Tech Computer Science</td>
                                    <td>10 Dec</td>
                                    <td>
                                        <span className="badge ok">Approved</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Nikhil Verma</td>
                                    <td>B.Com</td>
                                    <td>10 Dec</td>
                                    <td>
                                        <span className="badge warn">Under review</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Sana Khan</td>
                                    <td>BBA</td>
                                    <td>11 Dec</td>
                                    <td>
                                        <span className="badge warn">Under review</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Tarun Joshi</td>
                                    <td>B.Sc Mathematics</td>
                                    <td>11 Dec</td>
                                    <td>
                                        <span className="badge info">Documents pending</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>
                    <div className="grid-2">
                        <section className="panel" id="fees">
                            <div className="panel-head">
                                <div>
                                    <h2>Fee collection</h2>
                                    <p>This semester</p>
                                </div>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Department</th>
                                        <th>Collected</th>
                                        <th>Progress</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Computer Science</td>
                                        <td>92%</td>
                                        <td>
                                            <div className="bar">
                                                <i style={{ width: "92%" }} />
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Commerce</td>
                                        <td>85%</td>
                                        <td>
                                            <div className="bar">
                                                <i style={{ width: "85%" }} />
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Management</td>
                                        <td>78%</td>
                                        <td>
                                            <div className="bar">
                                                <i style={{ width: "78%" }} />
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Sciences</td>
                                        <td>70%</td>
                                        <td>
                                            <div className="bar">
                                                <i className="gold" style={{ width: "70%" }} />
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </section>
                        <section className="panel" id="departments">
                            <div className="panel-head">
                                <div>
                                    <h2>Departments</h2>
                                    <p>Overview</p>
                                </div>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Department</th>
                                        <th>Faculty</th>
                                        <th>Students</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Computer Science</td>
                                        <td>24</td>
                                        <td>640</td>
                                    </tr>
                                    <tr>
                                        <td>Commerce</td>
                                        <td>18</td>
                                        <td>520</td>
                                    </tr>
                                    <tr>
                                        <td>Management</td>
                                        <td>14</td>
                                        <td>410</td>
                                    </tr>
                                    <tr>
                                        <td>Sciences</td>
                                        <td>20</td>
                                        <td>480</td>
                                    </tr>
                                </tbody>
                            </table>
                        </section>
                    </div>
                    <section className="panel" id="submissions">
                        <div className="panel-head">
                            <div>
                                <h2>Form submissions</h2>
                                <p>Enquiries, sign ups and logins sent through the website forms</p>
                            </div>
                            <Link to="/submissions" className="btn btn-blue">Open submissions</Link>
                        </div>
                    </section>
                    <section className="panel" id="reports">
                        <div className="panel-head">
                            <div>
                                <h2>Reports</h2>
                                <p>Generate college reports</p>
                            </div>
                        </div>
                        <div className="action-cards">
                            <a href="#reports" className="action-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                                        <path d="M8.5 15l2.5 2.5 4.5-4.5" />
                                    </svg>
                                </span>
                                <h3>Attendance report</h3>
                                <p>Department-wise attendance</p>
                            </a>
                            <a href="#reports" className="action-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M3 6h18v13H3zM3 10h18M7 15h4" />
                                    </svg>
                                </span>
                                <h3>Fee report</h3>
                                <p>Collection and pending dues</p>
                            </a>
                            <a href="#reports" className="action-card">
                                <span className="icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M4 20h16M7 20v-7M12 20V5M17 20v-10" />
                                    </svg>
                                </span>
                                <h3>Results report</h3>
                                <p>Semester pass percentage</p>
                            </a>
                        </div>
                    </section>
                    <section className="panel" id="notices">
                        <div className="panel-head">
                            <div>
                                <h2>Post a notice</h2>
                                <p>Send an announcement to the college</p>
                            </div>
                        </div>
                        <form action="/admin-dashboard#notices" method="get" noValidate>
                            <div className="field">
                                <label htmlFor="nt">Title</label>
                                <input id="nt" name="title" type="text" placeholder="Notice title" required />
                            </div>
                            <div className="field">
                                <label htmlFor="nm">Message</label>
                                <textarea id="nm" name="message" placeholder="Write the notice" required />
                            </div>
                            <button className="btn btn-blue" type="submit">Publish notice</button>
                        </form>
                    </section>
                    <p className="sample-note">Names, numbers and dates on this page are sample data for the prototype.</p>
                </main>
            </div>
        </Layout>
    );
}

export default AdminDashboard;
