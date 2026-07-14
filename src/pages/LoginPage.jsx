import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
const narmadaImage = "/Images/NarmadajiImage1.jpeg";
// ── Field definitions — easy to add/remove fields ──────────────────────────
const LOGIN_FIELDS = [
  {
    id: "email",
    label: "Email Address / Phone Number ",
    type: "String",
    placeholder: "Enter your email or phone number",
    required: true,
  },
  {
    id: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    required: true,
  },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/home");
    } catch (err) {
      setError(
        err?.response?.data?.message || "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  const openForgotPage = () => {
    navigate("/forgot-password")
  }
  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left panel — decorative */}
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

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <p className="font-devanagari text-saffron-600 text-2xl">नर्मदे हर!</p>
            <p className="font-display text-saffron-700 text-xl font-bold">
              Narmadiya Brahmin Samaj
            </p>
          </div>

          <h1 className="font-display text-3xl font-bold text-saffron-800 mb-2">
            Welcome Back
          </h1>
          <p className="font-body text-gray-500 mb-8">
            Sign in to your community account
          </p>

          {/* ── MOCK MODE BANNER — remove when API is live ── */}
          {/* <div className="mb-5 p-4 bg-amber-50 border border-amber-300 rounded-xl font-body text-sm">
            <p className="font-semibold text-amber-800">🧪 Test / Demo Mode</p>
            <p className="text-amber-700 mt-1">Use these credentials (no backend needed):</p>
            <p className="mt-1 text-amber-900">
              <span className="font-mono bg-amber-100 px-1 rounded">test@samaj.com</span>
              {" / "}
              <span className="font-mono bg-amber-100 px-1 rounded">test123</span>
            </p>
          </div> */}

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm font-body">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {LOGIN_FIELDS.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="block text-sm font-body font-medium text-gray-700 mb-1"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={form[field.id]}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-saffron-400 focus:border-transparent font-body text-gray-800 bg-white transition"
                />
              </div>
            ))}

            <div className="text-right" onClick={openForgotPage}>
              <Link
                to="/forgot-password"
                className="text-sm font-body text-narmada-600 hover:text-narmada-800"
              >
                Forgot Password?
              </Link>
              {/* <a href="#" className="text-sm font-body text-narmada-600 hover:text-narmada-800">
                Forgot Password?
              </a> */}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-saffron-600 to-gold text-white font-body font-semibold text-base shadow-md hover:shadow-lg hover:from-saffron-700 hover:to-saffron-600 transition-all disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center font-body text-gray-600 text-sm">
            New to the community?{" "}
            <Link
              to="/signup"
              className="text-saffron-600 font-semibold hover:text-saffron-800"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
