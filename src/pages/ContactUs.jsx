import React from "react";

// Har member ke "photo" field me apni image ka path daaliye (public folder se, "/" se shuru).
// Colors inline style se diye hain — Tailwind config par depend nahi karte.

const COLORS = {
  headerFrom: "#7A3714",
  headerVia: "#D2691E",
  headerTo: "#B8860B",
  heroFrom: "#7A3714",
  heroVia: "#D2691E",
  heroTo: "#E8933A",
  cream: "#FBF3E7",
  accent: "#C9611F",
  accentDark: "#7A2E1D",
  textDark: "#4A2F27",
  frameBg: "#F4E9D8",
  frameBorder: "#E8933A",
  cardBorder: "#EFE2CF",
  footerFrom: "#8B3A1E",
  footerTo: "#C9611F",
};

const team = [
  { id: 1, name: "Rohit Bhatt", mobile: "+91 7032659002", designation: "Cloud, Security & IT Solution Expert", photo: "/Images/ContactUs/Rohit Bhatt.jpg" },
  { id: 2, name: "Raghav Billore", mobile: "+91 9575586711", designation: "Technical Architect M365", photo: "/Images/ContactUs/Raghav Billore.jpg" },
  { id: 3, name: "Amay Mandloi", mobile: "+91 7247524663", designation: "Full Stack Developer", photo: "/Images/ContactUs/Amay Mandloi.png" },
  { id: 4, name: "Gautam Sharma", mobile: "+91 9754697317", designation: "Full Stack Developer", photo: "/Images/ContactUs/Gautam Sharma.jpg" },
  { id: 5, name: "Shivam Dongre", mobile: "+91 9074934968", designation: "Full Stack Developer", photo: "/Images/ContactUs/Shivam Dongre.jpg" },
];

const navItems = ["Home", "Directory", "Mahasabha", "Find Jobs", "Matrimonial", "My Profile"];

const UserIcon = ({ size = 20, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const PhoneIcon = ({ size = 14, color = "#7A2E1D" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const BriefcaseIcon = ({ size = 28, color = "#F4C9A0" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export default function ContactUs() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: COLORS.cream, fontFamily: "'Poppins', 'Noto Sans Devanagari', sans-serif" }}>
      {/* Header */}
      
      {/* Hero */}
      <section
        style={{
          background: `linear-gradient(to bottom right, ${COLORS.heroFrom}, ${COLORS.heroVia}, ${COLORS.heroTo})`,
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <span
          style={{
            display: "inline-block",
            padding: "6px 20px",
            borderRadius: "9999px",
            backgroundColor: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.3)",
            color: "#fff",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 32,
          }}
        >
          Contact Us
        </span>

        <div
          style={{
            width: 64,
            height: 64,
            margin: "0 auto 20px",
            borderRadius: 16,
            backgroundColor: COLORS.accentDark,
          }}
          className="flex items-center justify-center"
        >
          <BriefcaseIcon size={28} color="#F4C9A0" />
        </div>

        <h1 style={{ fontSize: 44, fontWeight: 800, color: "#fff", marginBottom: 12 }}>नर्मदे हर!</h1>
        <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 18 }}>
          किसी भी सवाल या समस्या के लिए कृपया हमारी IT टीम से संपर्क करें।
        </p>
      </section>

      {/* Our Team */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span
            style={{
              display: "inline-block",
              padding: "4px 16px",
              borderRadius: "9999px",
              backgroundColor: "rgba(201,97,31,0.1)",
              color: COLORS.accent,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Meet Us
          </span>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: COLORS.accentDark, margin: 0 }}>Our IT Team</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {team.map((member) => (
            <div
              key={member.id}
              style={{
                backgroundColor: "#fff",
                borderRadius: 16,
                border: `1px solid ${COLORS.cardBorder}`,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
              className="p-5 flex flex-row items-center gap-5"
            >
              {/* Square photo frame — fixed path, no upload */}
              <div
                style={{
                  width: 96,
                  height: 96,
                  flexShrink: 0,
                  borderRadius: 12,
                  overflow: "hidden",
                  backgroundColor: COLORS.frameBg,
                  border: `2px solid ${COLORS.frameBorder}`,
                }}
                className="flex items-center justify-center"
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => {
                      // Agar path galat ho to fallback icon dikhayein
                      e.target.style.display = "none";
                    }}
                  />
                ) : (
                  <UserIcon size={44} color="rgba(201,97,31,0.5)" />
                )}
              </div>

              {/* Details */}
              <div style={{ textAlign: "left" }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
                  {member.name}
                </h3>

                <p style={{ color: COLORS.accent, fontWeight: 500, fontSize: 14, margin: "4px 0 0" }}>
                  {member.designation}
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                  <PhoneIcon size={14} color={COLORS.accentDark} />
                  <span style={{ color: COLORS.accentDark, fontSize: 14 }}>{member.mobile}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: `linear-gradient(to right, ${COLORS.footerFrom}, ${COLORS.footerTo})`,
          textAlign: "center",
          padding: "24px 0",
        }}
      >
        <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 14, margin: 0 }}>
          © {new Date().getFullYear()} NDIT India (NITI) Team — All rights reserved.
        </p>
      </footer>
    </div>
  );
}
