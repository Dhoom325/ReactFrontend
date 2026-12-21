import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <Link to="/">
                        <img src="/assets/univia-logo.png" alt="UNIVIA" />
                    </Link>
                    <p>One platform for admissions, attendance, fees, exams and results - built for students, faculty and administrators.</p>
                </div>
                <div>
                    <h4>Explore</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/modules">Modules</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4>Support</h4>
                    <ul>
                        <li><Link to="/faq">FAQ</Link></li>
                        <li><Link to="/terms">Terms &amp; Conditions</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                        <li><Link to="/contact">Help &amp; Enquiries</Link></li>
                    </ul>
                </div>
                <div>
                    <h4>Portals</h4>
                    <ul>
                        <li><Link to="/login">Student Login</Link></li>
                        <li><Link to="/login">Faculty Login</Link></li>
                        <li><Link to="/login">Admin Login</Link></li>
                        <li><Link to="/signup">Create Account</Link></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <span>&copy; 2026 UNIVIA. All rights reserved. College Management System.</span>
                    <span>
                        <Link to="/terms">Terms</Link>
                        <Link to="/privacy">Privacy</Link>
                        <Link to="/faq">FAQ</Link>
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
