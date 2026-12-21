import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/faculty-dashboard.css";

function FacultyDashboard() {
    return (
        <Layout page="faculty-dashboard" title="Faculty Dashboard | UNIVIA" nav="faculty">
            <div className="dash">
                <aside className="sidebar">
                    <div className="who">
                        <small>Faculty</small>
                        <strong>Dr. Ananya Rao</strong>
                    </div>
                    <a href="#classes" className="active">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                        </svg>
                        My Classes
                    </a>
                    <a href="#attendance">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                            <path d="M8.5 15l2.5 2.5 4.5-4.5" />
                        </svg>
                        Attendance
                    </a>
                    <a href="#marks">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 20h16M7 20v-7M12 20V5M17 20v-10" />
                        </svg>
                        Marks
                    </a>
                    <a href="#material">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                        </svg>
                        Study Material
                    </a>
                    <a href="#announcements">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0" />
                        </svg>
                        Notices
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
                    <section className="welcome" id="classes">
                        <div>
                            <small>Faculty portal</small>
                            <h1>Welcome back, Dr.</h1>
                            <p>Department of Computer Science &middot; Faculty ID [Faculty ID]</p>
                        </div>
                    </section>
                    <div className="stats">
                        <div className="stat">
                            <span>Classes today</span>
                            <strong>3</strong>
                            <em>Next at 11:00</em>
                        </div>
                        <div className="stat">
                            <span>Students</span>
                            <strong>182</strong>
                            <em>Across 3 classes</em>
                        </div>
                        <div className="stat">
                            <span>Marks pending</span>
                            <strong>1</strong>
                            <em>Due 20 Dec</em>
                        </div>
                        <div className="stat">
                            <span>Materials shared</span>
                            <strong>14</strong>
                            <em>This semester</em>
                        </div>
                    </div>
                    <section className="panel" id="classes">
                        <div className="panel-head">
                            <div>
                                <h2>Today's classes</h2>
                                <p>Monday</p>
                            </div>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Time</th>
                                    <th>Class</th>
                                    <th>Subject</th>
                                    <th>Room</th>
                                    <th />
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>09:00</td>
                                    <td>B.Tech CSE - Sem 5</td>
                                    <td>Data Structures</td>
                                    <td>A-204</td>
                                    <td>
                                        <span className="badge ok">Completed</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>11:00</td>
                                    <td>B.Tech CSE - Sem 3</td>
                                    <td>Algorithms</td>
                                    <td>A-210</td>
                                    <td>
                                        <span className="badge info">Next</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>14:00</td>
                                    <td>B.Tech IT - Sem 5</td>
                                    <td>Data Structures</td>
                                    <td>B-105</td>
                                    <td>
                                        <span className="badge warn">Upcoming</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>
                    <section className="panel" id="attendance">
                        <div className="panel-head">
                            <div>
                                <h2>Mark attendance</h2>
                                <p>B.Tech CSE - Sem 5 &middot; Data Structures</p>
                            </div>
                        </div>
                        <form action="/faculty-dashboard#attendance" method="get" noValidate>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Roll no.</th>
                                        <th>Student</th>
                                        <th>Present</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>01</td>
                                        <td>Aarav Sharma</td>
                                        <td>
                                            <input type="checkbox" name="r01" defaultChecked />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>02</td>
                                        <td>Diya Menon</td>
                                        <td>
                                            <input type="checkbox" name="r02" defaultChecked />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>03</td>
                                        <td>Kabir Singh</td>
                                        <td>
                                            <input type="checkbox" name="r03" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>04</td>
                                        <td>Meera Nair</td>
                                        <td>
                                            <input type="checkbox" name="r04" defaultChecked />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>05</td>
                                        <td>Rohan Das</td>
                                        <td>
                                            <input type="checkbox" name="r05" defaultChecked />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <div style={{ marginTop: "22px" }}>
                                <button className="btn btn-blue" type="submit">Save attendance</button>
                            </div>
                        </form>
                    </section>
                    <section className="panel" id="marks">
                        <div className="panel-head">
                            <div>
                                <h2>Upload internal marks</h2>
                                <p>Out of 40</p>
                            </div>
                        </div>
                        <form action="/faculty-dashboard#marks" method="get" noValidate>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Roll no.</th>
                                        <th>Student</th>
                                        <th>Marks</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>01</td>
                                        <td>Aarav Sharma</td>
                                        <td>
                                            <input type="number" name="m01" min="0" max="40" defaultValue="38" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>02</td>
                                        <td>Diya Menon</td>
                                        <td>
                                            <input type="number" name="m02" min="0" max="40" defaultValue="35" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>03</td>
                                        <td>Kabir Singh</td>
                                        <td>
                                            <input type="number" name="m03" min="0" max="40" defaultValue="29" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>04</td>
                                        <td>Meera Nair</td>
                                        <td>
                                            <input type="number" name="m04" min="0" max="40" defaultValue="36" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <div style={{ marginTop: "22px" }}>
                                <button className="btn btn-blue" type="submit">Save marks</button>
                            </div>
                        </form>
                    </section>
                    <section className="panel" id="material">
                        <div className="panel-head">
                            <div>
                                <h2>Share study material</h2>
                                <p>Upload notes or assignments for your classes</p>
                            </div>
                        </div>
                        <form action="/faculty-dashboard#material" method="get" noValidate>
                            <div className="field-row">
                                <div className="field">
                                    <label htmlFor="mt">Title</label>
                                    <input id="mt" name="title" type="text" placeholder="e.g. Unit 4 notes" required />
                                </div>
                                <div className="field">
                                    <label htmlFor="mc">Class</label>
                                    <select id="mc" name="class">
                                        <option>B.Tech CSE - Sem 5</option>
                                        <option>B.Tech CSE - Sem 3</option>
                                        <option>B.Tech IT - Sem 5</option>
                                    </select>
                                </div>
                            </div>
                            <div className="field">
                                <label htmlFor="mf">File</label>
                                <input id="mf" name="file" type="file" />
                            </div>
                            <button className="btn btn-blue" type="submit">Upload</button>
                        </form>
                    </section>
                    <section className="panel" id="announcements">
                        <div className="panel-head">
                            <div>
                                <h2>Notices</h2>
                                <p>For faculty</p>
                            </div>
                        </div>
                        <ul className="list">
                            <li>
                                <div className="date">
                                    <b>18</b>
                                    DEC
                                </div>
                                <div>
                                    <h3>Internal marks deadline</h3>
                                    <p>Submit internal marks before 20 December.</p>
                                </div>
                            </li>
                            <li>
                                <div className="date">
                                    <b>22</b>
                                    DEC
                                </div>
                                <div>
                                    <h3>Department meeting</h3>
                                    <p>Computer Science department, 11:00 AM.</p>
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

export default FacultyDashboard;
