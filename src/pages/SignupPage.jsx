import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

// ── Field definitions — add/remove fields here easily ──────────────────────
const SIGNUP_FIELDS = [
  { id: "firstName",   label: "First Name",    type: "text",  placeholder: "Ramesh",        required: true,  half: true },
  { id: "lastName",    label: "Last Name",     type: "text",  placeholder: "Sharma",        required: true,  half: true },
  { id: "email",       label: "Email Address", type: "email", placeholder: "you@example.com", required: true, half: false },
  { id: "phoneNumber",       label: "Phone Number",  type: "tel",   placeholder: "+91 9876543210", required: true,  half: false },
  // { id: "city",        label: "City",          type: "text",  placeholder: "Jabalpur",       required: false, half: true },
  // { id: "profession",  label: "Profession",    type: "text",  placeholder: "Engineer",       required: false, half: true },
  { id: "password",    label: "Password",      type: "password", placeholder: "Min 8 characters", required: true, half: false },
 // { id: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Re-enter password", required: true, half: false },
];

const INITIAL_FORM = Object.fromEntries(SIGNUP_FIELDS.map((f) => [f.id, ""]));

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate    = useNavigate();
  const [form, setForm]     = useState(INITIAL_FORM);
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    // if (form.password !== form.confirmPassword) {
    //   setError("Passwords do not match.");
    //   return;
    // }
    setLoading(true);
    try {
      // confirmPassword is not sent to the API
      const { confirmPassword, ...payload } = form;
      await signup(payload);
      navigate("/Login");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Group fields into rows (half-width fields share a row)
  const rows = [];
  let i = 0;
  while (i < SIGNUP_FIELDS.length) {
    const f = SIGNUP_FIELDS[i];
    if (f.half && SIGNUP_FIELDS[i + 1]?.half) {
      rows.push([f, SIGNUP_FIELDS[i + 1]]);
      i += 2;
    } else {
      rows.push([f]);
      i++;
    }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="font-devanagari text-saffron-600 text-2xl">नर्मदे हर!</p>
          <h1 className="font-display text-3xl font-bold text-saffron-800 mt-1">
            Join Our Samaj
          </h1>
          <p className="font-body text-gray-500 text-sm mt-1">
            Create your community account
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-saffron-100">
          {error && (
            <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm font-body">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {rows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className={row.length === 2 ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : ""}
              >
                {row.map((field) => (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="block text-sm font-body font-medium text-gray-700 mb-1"
                    >
                      {field.label}
                      {field.required && <span className="text-saffron-600 ml-1">*</span>}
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
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-saffron-600 to-gold text-white font-body font-semibold text-base shadow-md hover:shadow-lg hover:from-saffron-700 transition-all disabled:opacity-60 mt-2"
            >
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <p className="mt-5 text-center font-body text-gray-600 text-sm">
            Already a member?{" "}
            <Link to="/login" className="text-saffron-600 font-semibold hover:text-saffron-800">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
