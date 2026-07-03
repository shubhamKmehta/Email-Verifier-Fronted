import { useState } from "react";
import ResultCard from "./components/ResultCard";
import { verifyEmail } from "./services/emailService";
import "./index.css";

function App() {

    const [email,   setEmail]   = useState("");
    const [result,  setResult]  = useState(null);
    const [loading, setLoading] = useState(false);
    const [error,   setError]   = useState(null);

    const handleVerify = async () => {
        if (!email.trim()) {
            setError("Email daalo pehle!");
            return;
        }
        setLoading(true);
        setResult(null);
        setError(null);
        try {
            const data = await verifyEmail(email.trim());
            setResult(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleVerify();
    };

    return (
        <div className="container">
            <h1 className="title">📧 Email Verifier</h1>
            <p className="subtitle">
                Check karo ki email active hai ya nahi — bhejne se pehle!
            </p>
            <div className="input-wrapper">
                <input
                    type="email"
                    className="email-input"
                    placeholder="example@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={loading}
                />
                <button
                    className="verify-btn"
                    onClick={handleVerify}
                    disabled={loading}
                >
                    {loading ? "Checking..." : "Verify"}
                </button>
            </div>
            {loading && (
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Email verify ho rahi hai...</p>
                </div>
            )}
            {error && (
                <div className="error-box">⚠️ {error}</div>
            )}
            {result && !loading && (
                <ResultCard result={result} />
            )}
        </div>
    );
}

export default App;