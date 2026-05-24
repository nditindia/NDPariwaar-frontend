import { useState, useEffect } from "react";

const FEATURES = [
  { title: "Job Search", desc: "Filter by role, city, and sector" },
  { title: "Resume Upload", desc: "Showcase your skills easily" },
  { title: "Company Profiles", desc: "Know who you are applying to" },
  { title: "Referrals", desc: "Get referred by samaj members" },
];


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

export default function FindJobs() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState(false);
  const target = Date.now() + 80 * 86400000;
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
          background: "linear-gradient(120deg, #c4620a 0%, #e07b1a 55%, #f5a94e 100%)",
        }}
      >
        <span
          className="inline-block text-white text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-4 border border-white border-opacity-30"
          style={{ background: "rgba(255,255,255,0.22)" }}
        >
          Find Jobs
        </span>
        <div className="text-5xl mb-2">💼</div>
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
            border: "1.5px solid #f0d5b0",
            boxShadow: "0 6px 28px rgba(224,123,26,0.08)",
          }}
        >
          {/* Badge */}
          <span
            className="inline-block text-white text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-5"
            style={{ background: "#e07b1a" }}
          >
            Coming Soon
          </span>

          {/* Title & Desc */}
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#c4620a" }}>
            Job Portal
          </h2>
          
        </div>
      </main>

    </div>
  );
}