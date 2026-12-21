import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/student-dashboard.css";

function StudentDashboard() {
    return (
        <Layout page="student-dashboard" title="Student Dashboard | UNIVIA" nav="student">
            <div className="dash">
                <aside className="sidebar">
                    <div className="who">
                        <small>Student</small>
                        <strong>Aarav Sharma</strong>
                    </div>
                    <a href="#attendance" className="active">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                            <path d="M8.5 15l2.5 2.5 4.5-4.5" />
                        </svg>
                        Attendance
                    </a>
                    <a href="#fees">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 6h18v13H3zM3 10h18M7 15h4" />
                        </svg>
                        Fees
                    </a>
                    <a href="#timetable">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                        </svg>
                        Timetable
                    </a>
                    <a href="#assignments">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19V5" />
                        </svg>
                        Assignments
                    </a>
                    <a href="#results">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 20h16M7 20v-7M12 20V5M17 20v-10" />
                        </svg>
                        Results
                    </a>
                    <a href="#announcements">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0" />
                        </svg>
                        Announcements
                    </a>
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
                    <section className="welcome" id="attendance">
                        <div>
                            <small>Student portal</small>
                            <h1>Welcome back, Aarav</h1>
                            <p>B.Tech Computer Science &middot; Semester 5 &middot; Roll no. [Student ID]</p>
                        </div>
                    </section>
                    <div className="stats">
                        <div className="stat">
                            <span>Attendance</span>
                            <strong>84%</strong>
                            <em>Above 75% required</em>
                        </div>
                        <div className="stat">
                            <span>Classes today</span>
                            <strong>4</strong>
                            <em>First class 09:00</em>
                        </div>
                        <div className="stat">
                            <span>Fees due</span>
                            <strong>&#8377;3,500</strong>
                            <em>Due 30 Dec</em>
                        </div>
                        <div className="stat">
                            <span>Last CGPA</span>
                            <strong>8.9</strong>
                            <em>Semester 4</em>
                        </div>
                    </div>
                    <section className="panel" id="attendance">
                        <div className="panel-head">
                            <div>
                                <h2>Attendance summary</h2>
                                <p>Subject-wise attendance for this semester</p>
                            </div>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Subject</th>
                                    <th>Classes held</th>
                                    <th>Attended</th>
                                    <th>Attendance</th>
                                    <th />
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <strong>Data Structures</strong>
                                    </td>
                                    <td>42</td>
                                    <td>38</td>
                                    <td>90%</td>
                                    <td>
                                        <div className="bar">
                                            <i style={{ width: "90%" }} />
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <strong>Database Systems</strong>
                                    </td>
                                    <td>40</td>
                                    <td>34</td>
                                    <td>85%</td>
                                    <td>
                                        <div className="bar">
                                            <i style={{ width: "85%" }} />
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <strong>Mathematics III</strong>
                                    </td>
                                    <td>38</td>
                                    <td>31</td>
                                    <td>82%</td>
                                    <td>
                                        <div className="bar">
                                            <i style={{ width: "82%" }} />
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <strong>Operating Systems</strong>
                                    </td>
                                    <td>36</td>
                                    <td>33</td>
                                    <td>92%</td>
                                    <td>
                                        <div className="bar">
                                            <i style={{ width: "92%" }} />
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <strong>English Communication</strong>
                                    </td>
                                    <td>24</td>
                                    <td>17</td>
                                    <td>71%</td>
                                    <td>
                                        <div className="bar">
                                            <i className="gold" style={{ width: "71%" }} />
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>
                    <div className="grid-2">
                        <section className="panel" id="fees">
                            <div className="panel-head">
                                <div>
                                    <h2>Fee status</h2>
                                    <p>Current semester</p>
                                </div>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Item</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Tuition fee</td>
                                        <td>&#8377;45,000</td>
                                        <td>
                                            <span className="badge ok">Paid</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Library fee</td>
                                        <td>&#8377;2,000</td>
                                        <td>
                                            <span className="badge ok">Paid</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Exam fee</td>
                                        <td>&#8377;3,500</td>
                                        <td>
                                            <span className="badge warn">Due 30 Dec</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </section>
                        <section className="panel" id="timetable">
                            <div className="panel-head">
                                <div>
                                    <h2>Today's timetable</h2>
                                    <p>Monday</p>
                                </div>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Time</th>
                                        <th>Subject</th>
                                        <th>Room</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>09:00</td>
                                        <td>Data Structures</td>
                                        <td>A-204</td>
                                    </tr>
                                    <tr>
                                        <td>11:00</td>
                                        <td>Database Systems</td>
                                        <td>A-206</td>
                                    </tr>
                                    <tr>
                                        <td>14:00</td>
                                        <td>Mathematics III</td>
                                        <td>B-110</td>
                                    </tr>
                                    <tr>
                                        <td>15:30</td>
                                        <td>Operating Systems Lab</td>
                                        <td>Lab 2</td>
                                    </tr>
                                </tbody>
                            </table>
                        </section>
                    </div>
                    <section className="panel" id="assignments">
                        <div className="panel-head">
                            <div>
                                <h2>Assignments</h2>
                                <p>Upcoming submissions</p>
                            </div>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Assignment</th>
                                    <th>Subject</th>
                                    <th>Due date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Linked list implementation</td>
                                    <td>Data Structures</td>
                                    <td>18 Dec 2026</td>
                                    <td>
                                        <span className="badge warn">Pending</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>ER diagram for library system</td>
                                    <td>Database Systems</td>
                                    <td>20 Dec 2026</td>
                                    <td>
                                        <span className="badge warn">Pending</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Unit 3 problem set</td>
                                    <td>Mathematics III</td>
                                    <td>12 Dec 2026</td>
                                    <td>
                                        <span className="badge ok">Submitted</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>
                    <section className="panel" id="results">
                        <div className="panel-head">
                            <div>
                                <h2>Exam results</h2>
                                <p>Last semester</p>
                            </div>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Subject</th>
                                    <th>Internal</th>
                                    <th>External</th>
                                    <th>Grade</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Data Structures</td>
                                    <td>38 / 40</td>
                                    <td>54 / 60</td>
                                    <td>
                                        <span className="badge info">A+</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Database Systems</td>
                                    <td>35 / 40</td>
                                    <td>49 / 60</td>
                                    <td>
                                        <span className="badge info">A</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Mathematics III</td>
                                    <td>33 / 40</td>
                                    <td>46 / 60</td>
                                    <td>
                                        <span className="badge info">A</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Operating Systems</td>
                                    <td>36 / 40</td>
                                    <td>51 / 60</td>
                                    <td>
                                        <span className="badge info">A+</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>
                    <section className="panel" id="announcements">
                        <div className="panel-head">
                            <div>
                                <h2>Announcements</h2>
                                <p>Latest from the college</p>
                            </div>
                        </div>
                        <ul className="list">
                            <li>
                                <div className="date">
                                    <b>20</b>
                                    DEC
                                </div>
                                <div>
                                    <h3>Semester exam timetable released</h3>
                                    <p>Check the Exams section for dates and venues.</p>
                                </div>
                            </li>
                            <li>
                                <div className="date">
                                    <b>24</b>
                                    DEC
                                </div>
                                <div>
                                    <h3>Winter break begins</h3>
                                    <p>College reopens on 2 January.</p>
                                </div>
                            </li>
                            <li>
                                <div className="date">
                                    <b>02</b>
                                    JAN
                                </div>
                                <div>
                                    <h3>Fee payment last date</h3>
                                    <p>Pay pending exam fees to avoid late charges.</p>
                                </div>
                            </li>
                        </ul>
                    </section>
                    <p className="sample-note">Names, numbers and dates on this page are sample data for the prototype.</p>
                </main>
            </div>
        </Layout>
    );
}

export default StudentDashboard;
