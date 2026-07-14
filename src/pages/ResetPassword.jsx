import { useState } from "react";
import { AUTH_ENDPOINTS } from "../config/api";
import api from "../utils/apiClient";
import { useSearchParams } from "react-router-dom";
const narmadaImage = "/Images/NarmadajiImage1.jpeg";

const SunIllustration = () => (

    <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
        <circle cx="90" cy="70" r="28" fill="#FFE566" opacity="0.9" />
        <circle cx="90" cy="70" r="20" fill="#FFF0A0" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
            <line
                key={i}
                x1="90" y1="70"
                x2={90 + 36 * Math.cos((deg * Math.PI) / 180)}
                y2={70 + 36 * Math.sin((deg * Math.PI) / 180)}
                stroke="#FFD700" strokeWidth="2" opacity="0.7"
            />
        ))}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <ellipse
                key={i}
                cx={90 + 28 * Math.cos((deg * Math.PI) / 180)}
                cy={130 + 10 * Math.sin((deg * Math.PI) / 180)}
                rx="12" ry="18" fill="#FF6B8A" opacity="0.85"
                transform={`rotate(${deg}, ${90 + 28 * Math.cos((deg * Math.PI) / 180)}, ${130 + 10 * Math.sin((deg * Math.PI) / 180)})`}
            />
        ))}
        <ellipse cx="90" cy="118" rx="22" ry="26" fill="#D4380D" opacity="0.9" />
        <circle cx="90" cy="98" r="11" fill="#FFDBB0" />
        <path d="M80 94 L83 82 L90 88 L97 82 L100 94 Z" fill="#FFD700" opacity="0.9" />
    </svg>
);

const EyeIcon = ({ open }) =>
    open ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
    );

function getStrength(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
}

const STRENGTH_META = [
    { label: "", color: "#e0d8cc" },
    { label: "Weak", color: "#e55353" },
    { label: "Fair", color: "#E07820" },
    { label: "Good", color: "#f0a500" },
    { label: "Strong", color: "#4caf50" },
];

export default function ResetPassword() {
    const [newPw, setNewPw] = useState("");
    const [confirmPw, setConfirmPw] = useState("");
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    const score = getStrength(newPw);
    const meta = STRENGTH_META[score];
    const [searchParams] = useSearchParams();

    // Hooks must be here
    const token = searchParams.get("token");
    const reqs = [
        { id: "len", label: "At least 8 characters", ok: newPw.length >= 8 },
        { id: "upper", label: "One uppercase letter", ok: /[A-Z]/.test(newPw) },
        { id: "num", label: "One number", ok: /[0-9]/.test(newPw) },
        { id: "special", label: "One special character", ok: /[^A-Za-z0-9]/.test(newPw) },
    ];

    const passwordsMatch = newPw === confirmPw && confirmPw.length > 0;
    const isValid = score === 4 && passwordsMatch;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isValid || loading) return;

        try {
            setLoading(true);

            // API Call
            const res = await api.post(
                AUTH_ENDPOINTS.resetPassword,
                {
                    Token: token,
                    NewPassword: newPw,
                    ConfirmPassword: confirmPw,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

          //  console.log("Reset Password Success:", res.data);

            setDone(true);
        } catch (error) {
            console.error(
                "Reset Password Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Failed to reset password"
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen flex flex-col">
            {/* Top Nav Bar — same slot as ForgotPassword */}

            <div className="flex flex-1">
                {/* ── Left Panel ── */}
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

                {/* ── Right Panel ── */}
                <div
                    className="flex flex-col justify-center px-12 py-16 w-full md:w-[520px] flex-shrink-0"
                    style={{ background: "#F5F0E8" }}
                >
                    {!done ? (
                        <>
                            <h1
                                className="text-3xl font-bold mb-1"
                                style={{ color: "#7B2D00", fontFamily: "Georgia, serif" }}
                            >
                                Create New Password
                            </h1>
                            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                                Your new password must be different from previously used passwords.
                            </p>

                            <form onSubmit={handleSubmit}>
                                {/* New Password */}
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    New Password
                                </label>
                                <div className="relative mb-2">
                                    <input
                                        type={showNew ? "text" : "password"}
                                        value={newPw}
                                        onChange={(e) => setNewPw(e.target.value)}
                                        placeholder="Enter new password"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-11 text-sm bg-white outline-none focus:ring-2 focus:border-orange-400 transition"
                                        style={{ "--tw-ring-color": "rgba(200,90,0,0.3)" }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNew((v) => !v)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        tabIndex={-1}
                                    >
                                        <EyeIcon open={showNew} />
                                    </button>
                                </div>

                                {/* Strength bar */}
                                {newPw.length > 0 && (
                                    <>
                                        <div className="flex gap-1.5 mb-1">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div
                                                    key={i}
                                                    className="h-1 flex-1 rounded-full transition-all duration-300"
                                                    style={{
                                                        background: i <= score ? meta.color : "#e0d8cc",
                                                    }}
                                                />
                                            ))}
                                        </div>
                                        <p
                                            className="text-xs mb-3"
                                            style={{ color: meta.color }}
                                        >
                                            {meta.label}
                                        </p>
                                    </>
                                )}

                                {/* Requirements */}
                                <div
                                    className="rounded-xl p-3 mb-5 text-xs space-y-1.5"
                                    style={{ background: "rgba(200,90,0,0.07)" }}
                                >
                                    {reqs.map((r) => (
                                        <div
                                            key={r.id}
                                            className="flex items-center gap-2 transition-colors"
                                            style={{ color: r.ok ? "#2e7d32" : "#aaa" }}
                                        >
                                            <span>{r.ok ? "✓" : "✗"}</span>
                                            <span>{r.label}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Confirm Password */}
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Confirm Password
                                </label>
                                <div className="relative mb-1">
                                    <input
                                        type={showConfirm ? "text" : "password"}
                                        value={confirmPw}
                                        onChange={(e) => setConfirmPw(e.target.value)}
                                        placeholder="Re-enter your password"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-11 text-sm bg-white outline-none focus:ring-2 focus:border-orange-400 transition"
                                        style={{ "--tw-ring-color": "rgba(200,90,0,0.3)" }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm((v) => !v)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        tabIndex={-1}
                                    >
                                        <EyeIcon open={showConfirm} />
                                    </button>
                                </div>

                                {/* Match message */}
                                {confirmPw.length > 0 && (
                                    <p
                                        className="text-xs mb-5"
                                        style={{ color: passwordsMatch ? "#2e7d32" : "#c0392b" }}
                                    >
                                        {passwordsMatch ? "✓ Passwords match" : "✗ Passwords do not match"}
                                    </p>
                                )}
                                {confirmPw.length === 0 && <div className="mb-5" />}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={!isValid || loading}
                                    className="w-full py-3.5 rounded-xl text-white font-semibold text-base transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                    style={{
                                        background: "linear-gradient(90deg, #D4560A, #E07820)",
                                        boxShadow:
                                            isValid && !loading
                                                ? "0 4px 16px rgba(200,80,0,0.3)"
                                                : "none",
                                    }}
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg
                                                className="animate-spin w-4 h-4"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <circle
                                                    cx="12" cy="12" r="10"
                                                    stroke="white" strokeWidth="3"
                                                    strokeDasharray="31.4" strokeDashoffset="10"
                                                />
                                            </svg>
                                            Updating…
                                        </span>
                                    ) : (
                                        "Update Password"
                                    )}
                                </button>
                            </form>
                        </>
                    ) : (
                        /* ── Success State ── */
                        <>
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                                style={{ background: "rgba(200,90,0,0.12)" }}
                            >
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                                    <path
                                        d="M5 15l6 6L23 7"
                                        stroke="#C85A00"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <h1
                                className="text-3xl font-bold mb-2"
                                style={{ color: "#7B2D00", fontFamily: "Georgia, serif" }}
                            >
                                Password Updated!
                            </h1>
                            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                                Your password has been changed successfully. You can now sign in
                                with your new password.
                            </p>

                            {/* Replace with your router's <Link to="/login"> */}
                            <a
                                href="/login"
                                className="block w-full py-3.5 rounded-xl text-white font-semibold text-base text-center transition-all duration-200"
                                style={{
                                    background: "linear-gradient(90deg, #D4560A, #E07820)",
                                    boxShadow: "0 4px 16px rgba(200,80,0,0.3)",
                                }}
                            >
                                Go to Sign In
                            </a>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
