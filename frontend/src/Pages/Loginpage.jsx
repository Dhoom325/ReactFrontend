import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/login.css";

function Loginpage() {
    return (
        <Layout page="login" title="Login | UNIVIA" nav="public">
            <main className="auth">
                <section className="auth-side">
                    <img src="/assets/campus.jpg" alt="" />
                    <span className="eyebrow">UNIVIA</span>
                    <h2>
                        Welcome{" "}
                        <span>back.</span>
                    </h2>
                    <p>Sign in to see your timetable, attendance, fees and results.</p>
                    <ul className="auth-points">
                        <li>Student, faculty and admin portals</li>
                        <li>Attendance, fees and results online</li>
                        <li>Simple and secure sign in</li>
                    </ul>
                </section>
                <section className="auth-main">
                    <div className="auth-card">
                        <h1>Welcome back</h1>
                        <p>Login to your UNIVIA account.</p>
                        <form action="/student-dashboard" method="get" noValidate>
                            <div className="field">
                                <label htmlFor="email">Email address</label>
                                <input id="email" name="email" type="email" placeholder="you@example.com" required />
                            </div>
                            <div className="field">
                                <label htmlFor="password">Password</label>
                                <div className="password-input-wrap">
                                    <input id="password" name="password" type="password" placeholder="Enter your password" required />
                                    <button type="button" className="password-toggle" data-toggle-password="password" aria-label="Show password" title="Show password">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div className="auth-row">
                                <label>
                                    <input type="checkbox" name="remember" />
                                    {" "}Remember me
                                </label>
                                <Link to="/forgot-password">Forgot password?</Link>
                            </div>
                            <p className="signin-as">Sign in as</p>
                            <div className="role-buttons">
                                <button className="btn" type="submit" formAction="/student-dashboard">Student</button>
                                <button className="btn btn-ghost-dark" type="submit" formAction="/faculty-dashboard">Faculty</button>
                                <button className="btn btn-ghost-dark" type="submit" formAction="/admin-dashboard">Admin</button>
                            </div>
                        </form>
                        <div className="auth-foot">
                            <p>
                                Don't have an account?{" "}
                                <Link to="/signup">Sign up</Link>
                            </p>
                            <p>
                                <Link to="/">Back to home</Link>
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}

export default Loginpage;
