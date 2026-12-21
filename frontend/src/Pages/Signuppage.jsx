import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/signup.css";

function Signuppage() {
    return (
        <Layout page="signup" title="Sign Up | UNIVIA" nav="public">
            <main className="auth">
                <section className="auth-side">
                    <img src="/assets/campus.jpg" alt="" />
                    <span className="eyebrow">UNIVIA</span>
                    <h2>
                        Start with{" "}
                        <span>UNIVIA.</span>
                    </h2>
                    <p>One account gives you access to your college portal.</p>
                    <ul className="auth-points">
                        <li>Student, faculty and admin portals</li>
                        <li>Attendance, fees and results online</li>
                        <li>Simple and secure sign in</li>
                    </ul>
                </section>
                <section className="auth-main">
                    <div className="auth-card">
                        <h1>Create your account</h1>
                        <p>Join UNIVIA in a few steps.</p>
                        <form action="/login" method="get" noValidate>
                            <div className="field">
                                <label htmlFor="name">Full name</label>
                                <input id="name" name="name" type="text" placeholder="Your full name" required />
                            </div>
                            <div className="field">
                                <label htmlFor="email">Email address</label>
                                <input id="email" name="email" type="email" placeholder="you@example.com" required />
                            </div>
                            <div className="field-row">
                                <div className="field">
                                    <label htmlFor="password">Password</label>
                                    <div className="password-input-wrap">
                                        <input id="password" name="password" type="password" placeholder="Create password" required />
                                        <button type="button" className="password-toggle" data-toggle-password="password" aria-label="Show password" title="Show password">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="field">
                                    <label htmlFor="confirm">Confirm password</label>
                                    <div className="password-input-wrap">
                                        <input id="confirm" name="confirm" type="password" placeholder="Repeat password" required />
                                        <button type="button" className="password-toggle" data-toggle-password="confirm" aria-label="Show password" title="Show password">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="field">
                                <label htmlFor="role">I am a</label>
                                <select id="role" name="role" required>
                                    <option value="">Select your role</option>
                                    <option>Student</option>
                                    <option>Faculty</option>
                                    <option>Administrator</option>
                                </select>
                            </div>
                            <div className="auth-row" style={{ marginTop: "6px" }}>
                                <label>
                                    <input type="checkbox" required />
                                    {" "}I agree to the&nbsp;
                                    <Link to="/terms">Terms</Link>
                                    &nbsp;and&nbsp;
                                    <Link to="/privacy">Privacy Policy</Link>
                                </label>
                            </div>
                            <button className="btn" type="submit">Create account</button>
                        </form>
                        <div className="auth-foot">
                            <p>
                                Already have an account?{" "}
                                <Link to="/login">Login</Link>
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}

export default Signuppage;
