import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import { getNowText, loadRecords, saveRecords } from "../utils/submissions";
import "../styles/submissions.css";

const FILTERS = ["All", "Admissions", "General Enquiry", "Login", "Other"];
const MAIN_PURPOSES = ["Admissions", "General Enquiry", "Login"];

function badgeClass(purpose) {
    if (purpose === "Admissions") return "admission";
    if (purpose === "General Enquiry") return "enquiry";
    if (purpose === "Login") return "login";
    return "other";
}

const csvValue = (value) => '"' + String(value).split('"').join('""') + '"';

// reads CSV text and returns a list of rows, each row is a list of cells
function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const ch = text.charAt(i);
        if (inQuotes) {
            if (ch === '"') {
                if (text.charAt(i + 1) === '"') {
                    cell += '"';
                    i++;
                } else {
                    inQuotes = false;
                }
            } else {
                cell += ch;
            }
        } else if (ch === '"') {
            inQuotes = true;
        } else if (ch === ",") {
            row.push(cell);
            cell = "";
        } else if (ch === "\n") {
            row.push(cell);
            rows.push(row);
            row = [];
            cell = "";
        } else if (ch !== "\r") {
            cell += ch;
        }
    }
    if (cell !== "" || row.length > 0) {
        row.push(cell);
        rows.push(row);
    }
    return rows;
}

function Submissionspage() {
    const [records, setRecords] = useState(loadRecords);
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchText, setSearchText] = useState("");
    const fileRef = useRef(null);

    const update = (list) => {
        setRecords(list);
        if (!saveRecords(list)) window.alert("Could not save the data in this browser.");
    };

    // ---------- filter and search ----------
    const search = searchText.trim().toLowerCase();
    const visible = records.filter((r) => {
        let matchesFilter;
        if (activeFilter === "All") matchesFilter = true;
        else if (activeFilter === "Other") matchesFilter = !MAIN_PURPOSES.includes(r.purpose);
        else matchesFilter = r.purpose === activeFilter;
        const allText = (r.name + " " + r.email + " " + r.purpose + " " + r.details).toLowerCase();
        return matchesFilter && (search === "" || allText.indexOf(search) !== -1);
    });
    const count = (purpose) => records.filter((r) => r.purpose === purpose).length;

    // ---------- delete ----------
    const deleteOne = (record) => {
        if (window.confirm("Delete this entry from " + record.name + "?")) {
            update(records.filter((r) => r.id !== record.id));
        }
    };

    const deleteUser = (record) => {
        if (window.confirm("Delete ALL data saved for " + record.email + "?")) {
            update(records.filter((r) => r.email.toLowerCase() !== record.email.toLowerCase()));
        }
    };

    const deleteAll = () => {
        if (records.length === 0) {
            window.alert("There is nothing to delete.");
            return;
        }
        if (window.confirm("Delete ALL stored submissions? This cannot be undone.")) update([]);
    };

    // ---------- export to CSV ----------
    const exportCsv = () => {
        if (visible.length === 0) {
            window.alert("There are no records to export.");
            return;
        }
        const lines = ["ID,Name,Email,Purpose,Details,Date"];
        visible.forEach((r) => {
            lines.push([r.id, r.name, r.email, r.purpose, r.details, r.date].map(csvValue).join(","));
        });
        const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "univia-submissions.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // ---------- import from CSV ----------
    const importCsvText = (text) => {
        if (text.charCodeAt(0) === 65279) text = text.substring(1);
        const rows = parseCsv(text);
        if (rows.length === 0) {
            window.alert("The file is empty.");
            return;
        }

        // find the column positions from the first row (header)
        const first = rows[0].map((cell) => cell.trim().toLowerCase());
        let nameCol = 0, emailCol = 1, purposeCol = 2, detailsCol = 3, dateCol = 4;
        let start = 0;
        if (first.indexOf("email") !== -1) {
            nameCol = first.indexOf("name");
            emailCol = first.indexOf("email");
            purposeCol = first.indexOf("purpose");
            detailsCol = first.indexOf("details");
            dateCol = first.indexOf("date");
            start = 1;
        }

        const list = [...records];
        let added = 0;
        let skipped = 0;
        for (let i = start; i < rows.length; i++) {
            const cells = rows[i];
            let name = "", email = "", purpose = "Other", details = "", date = getNowText();

            if (nameCol !== -1 && cells[nameCol]) name = cells[nameCol].trim();
            if (emailCol !== -1 && cells[emailCol]) email = cells[emailCol].trim();
            if (purposeCol !== -1 && cells[purposeCol] && cells[purposeCol].trim() !== "") purpose = cells[purposeCol].trim();
            if (detailsCol !== -1 && cells[detailsCol]) details = cells[detailsCol].trim();
            if (dateCol !== -1 && cells[dateCol] && cells[dateCol].trim() !== "") date = cells[dateCol].trim();

            const duplicate = list.some((r) => r.email === email && r.details === details && r.date === date);
            if ((name === "" && email === "") || duplicate) {
                skipped++;
            } else {
                list.push({ id: Date.now() + i, name, email, purpose, details, date });
                added++;
            }
        }

        update(list);
        window.alert("Import finished. Added " + added + " record(s), skipped " + skipped + ".");
    };

    const onFileChosen = (event) => {
        const input = event.target;
        const file = input.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => importCsvText(reader.result);
        reader.readAsText(file);
        input.value = "";
    };

    // ---------- add a record by hand ----------
    const addRecord = (event) => {
        event.preventDefault();
        const form = event.target;
        update([
            {
                id: Date.now(),
                name: form.elements["f-name"].value.trim(),
                email: form.elements["f-email"].value.trim(),
                purpose: form.elements["f-purpose"].value,
                details: form.elements["f-details"].value.trim(),
                date: getNowText(),
            },
            ...records,
        ]);
        form.reset();
        window.alert("Record saved.");
    };

    return (
        <Layout page="submissions" title="Form Submissions | UNIVIA" nav="submissions">
            <div className="dash">
                <aside className="sidebar">
                    <div className="who">
                        <small>Administrator</small>
                        <strong>Rajesh Kumar</strong>
                    </div>
                    <Link to="/admin-dashboard#admissions">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 3h9l4 4v14H6z" />
                            <path d="M9 12h7M9 16h7" />
                        </svg>
                        {" "}Admissions
                    </Link>
                    {" "}
                    <Link to="/submissions" className="active">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5h16v14H4z" />
                            <path d="M8 10h8M8 14h5" />
                        </svg>
                        {" "}Form Submissions
                    </Link>
                    {" "}
                    <Link to="/admin-dashboard#fees">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 6h18v13H3zM3 10h18M7 15h4" />
                        </svg>
                        {" "}Fees
                    </Link>
                    {" "}
                    <Link to="/admin-dashboard#departments">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="9" cy="8" r="3.5" />
                            <path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M18 20a6 6 0 00-3-5.2" />
                        </svg>
                        {" "}Departments
                    </Link>
                    <div className="side-bottom">
                        <Link to="/">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M3 11l9-8 9 8M5 10v10h14V10" />
                            </svg>
                            {" "}Back to website
                        </Link>
                        {" "}
                        <Link to="/login">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                            {" "}Logout
                        </Link>
                    </div>
                </aside>
                <main className="dash-main">
                    <section className="welcome">
                        <div>
                            <small>Records &amp; Enquiries</small>
                            <h1>Form Submissions &amp; Login Activity</h1>
                            <p>Everything students and faculty send through the website forms is listed here. Search, delete, export or import it as CSV.</p>
                        </div>
                    </section>

                    <div className="stats">
                        <div className="stat">
                            <span>Total Records</span>
                            <strong>{records.length}</strong>
                            <em>All stored submissions</em>
                        </div>
                        <div className="stat">
                            <span>Admissions Received</span>
                            <strong>{count("Admissions")}</strong>
                            <em>Admission applications</em>
                        </div>
                        <div className="stat">
                            <span>General Enquiries</span>
                            <strong>{count("General Enquiry")}</strong>
                            <em>Contact &amp; quick enquiries</em>
                        </div>
                        <div className="stat">
                            <span>Portal Logins</span>
                            <strong>{count("Login")}</strong>
                            <em>Users logged in via form</em>
                        </div>
                    </div>

                    <section className="panel">
                        <div className="panel-head">
                            <div>
                                <h2>Stored Submissions</h2>
                                <p>Filter by purpose, delete one entry or a whole user, export or import CSV</p>
                            </div>
                        </div>

                        <p className="hint">Contact, quick enquiry, login, sign up and forgot password forms are saved here automatically. Passwords are never saved. Data is kept in this browser on this computer.</p>

                        <div className="toolbar">
                            <div className="filter-tabs" id="filter-tabs">
                                {FILTERS.map((filter) => (
                                    <button
                                        key={filter}
                                        type="button"
                                        className={"tab-btn" + (activeFilter === filter ? " active" : "")}
                                        onClick={() => setActiveFilter(filter)}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                            <div className="toolbar-actions">
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Search..."
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                />
                                <button type="button" className="tool-btn light" onClick={() => fileRef.current.click()}>Import CSV</button>
                                <input type="file" ref={fileRef} accept=".csv,text/csv" hidden onChange={onFileChosen} />
                                <button type="button" className="tool-btn" onClick={exportCsv}>Export CSV</button>
                                <button type="button" className="tool-btn danger" onClick={deleteAll}>Delete all</button>
                            </div>
                        </div>

                        <div className="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Purpose</th>
                                        <th>Details / Message</th>
                                        <th>Date</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visible.length === 0 ? (
                                        <tr>
                                            <td className="empty-state" colSpan={6}>No submissions to show yet. Fill in any form on the website and it will appear here.</td>
                                        </tr>
                                    ) : (
                                        visible.map((r) => (
                                            <tr key={r.id}>
                                                <td style={{ fontWeight: "700" }}>{r.name}</td>
                                                <td>{r.email}</td>
                                                <td><span className={"badge " + badgeClass(r.purpose)}>{r.purpose}</span></td>
                                                <td>{r.details}</td>
                                                <td>{r.date}</td>
                                                <td className="actions">
                                                    <button type="button" className="btn-small" onClick={() => deleteOne(r)}>Delete</button>
                                                    <button type="button" className="btn-small danger" onClick={() => deleteUser(r)}>Delete user</button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="panel" id="add-record">
                        <div className="panel-head">
                            <div>
                                <h2>Record New Submission / Login</h2>
                                <p>Add a login record, admission application, or general enquiry directly to storage</p>
                            </div>
                        </div>
                        <form onSubmit={addRecord}>
                            <div className="field-row three">
                                <div className="field">
                                    <label htmlFor="f-name">Full Name</label>
                                    <input id="f-name" type="text" placeholder="e.g. Ananya Sharma" required />
                                </div>
                                <div className="field">
                                    <label htmlFor="f-email">Email Address</label>
                                    <input id="f-email" type="email" placeholder="e.g. ananya@example.com" required />
                                </div>
                                <div className="field">
                                    <label htmlFor="f-purpose">Purpose</label>
                                    <select id="f-purpose" required>
                                        <option value="Admissions">Admissions</option>
                                        <option value="General Enquiry">General Enquiry</option>
                                        <option value="Login">Login</option>
                                        <option value="Fees">Fees</option>
                                        <option value="Technical Support">Technical Support</option>
                                    </select>
                                </div>
                            </div>
                            <div className="field">
                                <label htmlFor="f-details">Details / Course / Role / Message</label>
                                <textarea id="f-details" placeholder="Enter course applied for, login role (Student/Faculty/Admin), or enquiry message" required></textarea>
                            </div>
                            <button className="btn btn-blue" type="submit">Save Record</button>
                        </form>
                    </section>
                </main>
            </div>
        </Layout>
    );
}

export default Submissionspage;
