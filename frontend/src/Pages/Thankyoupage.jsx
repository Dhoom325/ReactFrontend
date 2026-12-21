import { Link } from "react-router-dom";
import Layout from "../Components/Layout";
import "../styles/thank-you.css";

function Thankyoupage() {
    return (
        <Layout page="thank-you" title="Thank you | UNIVIA" nav="public">
            <main>
                <section className="thanks">
                    <div className="container">
                        <div className="tick">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12.5l4.5 4.5L19 7.5" />
                            </svg>
                        </div>
                        <h1>Thank you!</h1>
                        <p>We have received your message. Our team will get back to you soon.</p>
                        <Link to="/" className="btn btn-blue">Back to home</Link>
                    </div>
                </section>
            </main>
        </Layout>
    );
}

export default Thankyoupage;
