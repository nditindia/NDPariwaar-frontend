import { useState, useEffect } from "react";

const FEATURES = [
  { title: "Detailed Profiles", desc: "Horoscope, education, family info" },
  { title: "Verified Members", desc: "Samaj-authenticated profiles only" },
  { title: "Private Messaging", desc: "Family-level privacy controls" },
  { title: "Pan-India Reach", desc: "Connect across all states" },
];

const STATS = [
  { num: "500+", label: "Pre-registrations" },
  { num: "100%", label: "Community verified" },
  { num: "Free", label: "For samaj members" },
];

const TRUST = ["Secure & Private", "Family Managed", "No Fake Profiles"];

const NAV_LINKS = ["Home", "Directory", "Mahasabha", "My Profile", "Find Jobs", "Matrimonial"];

function pad(n) {
  return String(n).padStart(2, "0");
}

function getCountdown(target) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hrs: Math.floor((diff % 86400000) / 3600000),
    mins: Math.floor((diff % 3600000) / 60000),
    secs: Math.floor((diff % 60000) / 1000),
  };
}

export default function Matrimonial() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState(false);
  const target = Date.now() + 90 * 86400000;
  const [cd, setCd] = useState(getCountdown(target));

  useEffect(() => {
    const id = setInterval(() => setCd(getCountdown(target)), 1000);
    return () => clearInterval(id);
  }, []);

  function handleNotify() {
    if (!email.includes("@")) {
      setErr(true);
      setTimeout(() => setErr(false), 1500);
      return;
    }
    setSubmitted(true);
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ fontFamily: "'Poppins', sans-serif", background: "#fdf6ec" }}
    >
    

      {/* ── Hero ── */}
      <div
        className="text-center px-5 py-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(120deg, #8b1a4a 0%, #c4376b 50%, #e07b1a 100%)",
        }}
      >
        <span
          className="inline-block text-white text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-4 border border-white border-opacity-30"
          style={{ background: "rgba(255,255,255,0.22)" }}
        >
          Matrimonial
        </span>
        <div className="text-5xl mb-2">💍</div>
        <h1
          className="text-3xl text-white mb-1"
          style={{ fontFamily: "'Tiro Devanagari Hindi', serif" }}
        >
          नर्मदे हर!
        </h1>
        <p className="text-sm text-white text-opacity-90">
          Welcome to Narmadiya Brahmin Samaj — United, Strong, Together
        </p>
      </div>

      {/* ── Main Card ── */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 py-10">
        <div
          className="bg-white rounded-2xl px-9 py-10 text-center"
          style={{
            border: "1.5px solid #f5d0e0",
            boxShadow: "0 6px 28px rgba(196,55,107,0.07)",
          }}
        >
          {/* Badge */}
          <span
            className="inline-block text-white text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-5"
            style={{
              background: "linear-gradient(90deg, #c4376b, #e07b1a)",
            }}
          >
            Coming Soon
          </span>

          {/* Title & Desc */}
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#8b1a4a" }}>
            Matrimonial Portal
          </h2>
         
        </div>
      </main>
    </div>
  );
}