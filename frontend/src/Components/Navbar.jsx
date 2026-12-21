import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

// Menu links for each kind of page. "end" makes the Home link active only on "/".
const menus = {
    public: {
        links: [
            { to: "/", label: "Home", end: true },
            { to: "/about", label: "About" },
            { to: "/modules", label: "Modules" },
            { to: "/faq", label: "FAQ" },
            { to: "/contact", label: "Contact" },
        ],
        cta: { to: "/login", label: "Login" },
    },
    student: {
        links: [
            { to: "/", label: "Home", end: true },
            { to: "/student-dashboard", label: "Student Dashboard" },
        ],
        cta: { to: "/login", label: "Logout" },
    },
    faculty: {
        links: [
            { to: "/", label: "Home", end: true },
            { to: "/faculty-dashboard", label: "Faculty Dashboard" },
        ],
        cta: { to: "/login", label: "Logout" },
    },
    admin: {
        links: [
            { to: "/", label: "Home", end: true },
            { to: "/admin-dashboard", label: "Admin Dashboard" },
            { to: "/submissions", label: "Submissions" },
        ],
        cta: { to: "/login", label: "Logout" },
    },
};
menus.submissions = menus.admin;

function Navbar({ nav = "public" }) {
    const [open, setOpen] = useState(false);
    const menu = menus[nav] || menus.public;
    const close = () => setOpen(false);

    return (
        <header className="site-header">
            <div className="container nav-bar">
                <Link className="brand" to="/" aria-label="UNIVIA home" onClick={close}>
                    <img src="/assets/univia-logo.png" alt="UNIVIA" />
                </Link>
                <button
                    className="nav-toggle d-lg-none"
                    type="button"
                    aria-controls="mainNav"
                    aria-expanded={open}
                    aria-label="Toggle menu"
                    onClick={() => setOpen(!open)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <nav className={"main-nav collapse d-lg-flex" + (open ? " show" : "")} id="mainNav" aria-label="Main">
                    {menu.links.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
                            onClick={close}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                    <Link className="btn nav-cta" to={menu.cta.to} onClick={close}>
                        {menu.cta.label}
                    </Link>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
