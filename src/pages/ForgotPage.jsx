import { useState } from "react";
import { Link } from "react-router-dom";
import { AUTH_ENDPOINTS } from "../config/api";
import api from "../utils/apiClient";
const narmadaImage = "/Images/NarmadajiImage1.jpeg";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const isValid = email.trim().length > 3;
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isValid || loading) return;

        try {
            setLoading(true);
            const res = await api.post(
                AUTH_ENDPOINTS.forgotPassword,
                {
                    email: email,
                }
            );
            const response = res;
            if (response.status == 200) {
                if (response.data == "Password reset link has been sent to your email") {
                    setSent(true);
                }
            } else {
               // console.log("API Error:", data.message);
            }

        } catch (err) {
            console.error("Forgot Password Error:", err);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen flex flex-col">
            {/* Top Nav Bar */}

            {/* Main Content */}
            <div className="flex flex-1">
                {/* Left Panel */}
                <div
                    className="hidden lg:flex flex-col items-center justify-center w-1/2 relative overflow-hidden"
                    style={{
                        background: "linear-gradient(135deg, #e05e08 0%, #c9922a 50%, #1d6274 100%)",
                    }}
                >
                    <div className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: `${narmadaImage}` }}
                    />
                    <img
                        src={narmadaImage}
                        alt="Maa Narmada"
                        className="w-64 h-64 object-cover rounded-full border-4 border-cream shadow-2xl mb-6 relative z-10"
                        onError={(e) => {
                            e.target.src = `${narmadaImage}`;
                        }}
                    />
                    <h2 className="font-devanagari text-cream text-3xl relative z-10">नर्मदे हर!</h2>
                    <p className="font-display text-cream text-xl mt-2 relative z-10 text-center px-8">
                        अखिल भारतीय नार्मदीय ब्राह्मण समाज
                    </p>
                    <p className="font-body text-cream/80 text-sm mt-3 relative z-10 text-center px-12">
                        वसुधैव कुटुम्बकम्
                    </p>
                </div>

                {/* Right Panel */}
                <div
                    className="flex flex-col justify-center px-12 py-16 w-full md:w-[520px] flex-shrink-0"
                    style={{ background: "#F5F0E8" }}
                >
                    {sent == false ? (
                        <>
                            <h1
                                className="text-3xl font-bold mb-1"
                                style={{ color: "#7B2D00", fontFamily: "Georgia, serif" }}
                            >
                                Forgot Password?
                            </h1>
                            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                                Enter your registered email or phone number to receive a reset link.
                            </p>

                            <form onSubmit={handleSubmit}>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Email Address / Phone Number
                                </label>
                                <input
                                    type="text"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email or phone number"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:ring-2 focus:border-orange-400 mb-6 transition"
                                    style={{ "--tw-ring-color": "rgba(200,90,0,0.3)" }}
                                />

                                <button
                                    type="submit"
                                    disabled={!isValid || loading}
                                    className="w-full py-3.5 rounded-xl text-white font-semibold text-base transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                    style={{
                                        background: "linear-gradient(90deg, #D4560A, #E07820)",
                                        boxShadow: isValid && !loading ? "0 4px 16px rgba(200,80,0,0.3)" : "none",
                                    }}
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                                <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                                            </svg>
                                            Sending…
                                        </span>
                                    ) : (
                                        "Send Reset Link"
                                    )}
                                </button>
                            </form>

                            <p className="text-center mt-6 text-sm text-gray-500">
                                Remember your password?{" "}
                                <Link
                                    to="/login"
                                    className="font-semibold"
                                    style={{ color: "#C85A00" }}
                                >
                                    Sign In
                                </Link>
                            </p>
                        </>
                    ) : (
                        <>
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                                style={{ background: "rgba(200,90,0,0.12)" }}
                            >
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                                    <path d="M5 15l6 6L23 7" stroke="#C85A00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>

                            <h1
                                className="text-3xl font-bold mb-2"
                                style={{ color: "#7B2D00", fontFamily: "Georgia, serif" }}
                            >
                                Link Sent!
                            </h1>
                            <p className="text-gray-500 text-sm mb-1">
                                We've sent a password reset link to:
                            </p>
                            <p className="font-semibold text-base mb-6" style={{ color: "#C85A00" }}>
                                {email}
                            </p>
                            <p className="text-gray-400 text-xs mb-8 leading-relaxed">
                                The link will expire in 30 minutes. Please check your spam folder if you don't see it in your inbox.
                            </p>

                            <button
                                onClick={() => { setSent(false); setEmail(""); }}
                                className="w-full py-3.5 rounded-xl font-semibold text-base transition-all duration-200 border-2 mb-4"
                                style={{ borderColor: "#C85A00", color: "#C85A00", background: "transparent" }}
                            >
                                Try a different email
                            </button>

                            <p className="text-center text-sm text-gray-500">
                                {/* <a href="#" className="font-semibold" style={{ color: "#C85A00" }}>
                  ← Back to Sign In
                </a> */}
                                <Link to="/reset-password" className="text-sm font-body text-narmada-600 hover:text-narmada-800">
                                    Back to Sign In
                                </Link>
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
