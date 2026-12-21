import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/forgot-password.css";

function Forgotpage() {
    return (
        <Layout page="forgot-password" title="Forgot Password | UNIVIA" nav="public">
            <main className="auth">
                <section className="auth-side">
                    <img src="/assets/campus.jpg" alt="" />
                    <span className="eyebrow">UNIVIA</span>
                    <h2>
                        Locked{" "}
                        <span>out?</span>
                    </h2>
                    <p>It happens. Reset your password and get back to your dashboard.</p>
                    <ul className="auth-points">
                        <li>Enter your registered email</li>
                        <li>Follow the instructions</li>
                        <li>Log in with your new password</li>
                    </ul>
                </section>
                <section className="auth-main">
                    <div className="auth-card">
                        <h1>Forgot password?</h1>
                        <p>Enter your email and we will send reset instructions.</p>
                        <form action="/login" method="get" noValidate>
                            <div className="field">
                                <label htmlFor="email">Email address</label>
                                <input id="email" name="email" type="email" placeholder="you@example.com" required />
                            </div>
                            <button className="btn" type="submit">Send reset link</button>
                        </form>
                        <div className="auth-foot">
                            <p>
                                <Link to="/login">Back to login</Link>
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}

export default Forgotpage;
