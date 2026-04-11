import React, { useState, useEffect } from "react";
import api from "../utils/apiClient";
import { MAHASABHA_ENDPOINTS } from "../config/api";
const yuvaImge = "/Images/yuvaPrabal.jpg";
const mahasabha = "/Images/MahasabhaRajeshJi.jpg";
const mahilaMahasabha ="/Images/mahilaShital.jpg";
// ── Mahasabha card definitions ─────────────────────────────────────────────
const MAHASABHA_TYPES = [
  {
    key: "mahasabha",
    title: "Mahasabha",
    subtitle: "मुख्य महासभा",
    description: "The central governing body of Narmadiya Brahmin Samaj",
    icon: `${mahasabha}`,
    gradient: "from-saffron-600 to-gold",
  },
  {
    key: "yuva",
    title: "Yuva Mahasabha",
    subtitle: "युवा महासभा",
    description: "Youth wing empowering the next generation",
    icon: `${yuvaImge}`,
    gradient: "from-narmada-600 to-narmada-400",
  },
  {
    key: "mahila",
    title: "Mahila Mahasabha",
    subtitle: "महिला महासभा",
    description: "Women's wing fostering strength and unity",
    icon: `${mahilaMahasabha}`,
    gradient: "from-pink-500 to-rose-400",
  },
];

// ── Designation definitions — update here when positions change ─────────────
const DESIGNATIONS = [
  { key: "adhyaksh", label: "Adhyaksh (President)" },
  { key: "upadhyaksh", label: "Upadhyaksh (Vice President)" },
  { key: "mahasachiv", label: "Mahasachiv (General Secretary)" },
  { key: "sachiv", label: "Sachiv (Secretary)" },
  { key: "koshAdhyaksh", label: "Kosh Adhyaksh (Treasurer)" },
  { key: "sanyuktSachiv", label: "Sanyukt Sachiv (Joint Secretary)" },
  { key: "karyasamiti", label: "Karyasamiti Sadasya (Executive Members)" },
];

// Mock team data — replaced by API
const MOCK_TEAMS = {
  mahasabha: {
    adhyaksh: [{ name: "Pt. Ramchandra Sharma", city: "Jabalpur", phone: "+91 9111111111" }],
    upadhyaksh: [{ name: "Ramesh Kumar Mishra", city: "Bhopal", phone: "+91 9111111112" }],
    mahasachiv: [{ name: "Vivek Pandey", city: "Indore", phone: "+91 9111111113" }],
    sachiv: [{ name: "Suresh Trivedi", city: "Ujjain", phone: "+91 9111111114" }],
    koshAdhyaksh: [{ name: "Dinesh Tiwari", city: "Jabalpur", phone: "+91 9111111115" }],
    sanyuktSachiv: [{ name: "Manoj Dubey", city: "Rewa", phone: "+91 9111111116" }],
    karyasamiti: [
      { name: "Anil Shastri", city: "Sagar" },
      { name: "Prakash Joshi", city: "Mandla" },
      { name: "Hemant Upadhyay", city: "Katni" },
    ],
  },
  yuva: {
    adhyaksh: [{ name: "Rohit Sharma", city: "Jabalpur", phone: "+91 9222222221" }],
    upadhyaksh: [{ name: "Amit Mishra", city: "Bhopal", phone: "+91 9222222222" }],
    mahasachiv: [{ name: "Nikhil Pandey", city: "Indore", phone: "+91 9222222223" }],
    sachiv: [{ name: "Gaurav Trivedi", city: "Ujjain", phone: "+91 9222222224" }],
    koshAdhyaksh: [{ name: "Rajan Tiwari", city: "Bhopal", phone: "+91 9222222225" }],
    karyasamiti: [
      { name: "Shubham Joshi", city: "Indore" },
      { name: "Yash Dubey", city: "Jabalpur" },
    ],
  },
  mahila: {
    adhyaksh: [{ name: "Smt. Sunita Sharma", city: "Jabalpur", phone: "+91 9333333331" }],
    upadhyaksh: [{ name: "Smt. Rekha Mishra", city: "Bhopal", phone: "+91 9333333332" }],
    mahasachiv: [{ name: "Smt. Priya Pandey", city: "Indore", phone: "+91 9333333333" }],
    sachiv: [{ name: "Smt. Kavita Trivedi", city: "Ujjain", phone: "+91 9333333334" }],
    koshAdhyaksh: [{ name: "Smt. Asha Tiwari", city: "Bhopal", phone: "+91 9333333335" }],
    karyasamiti: [
      { name: "Smt. Neetu Dubey", city: "Rewa" },
      { name: "Smt. Anita Shastri", city: "Sagar" },
    ],
  },
};

function TeamModal({ type, onClose }) {
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(MAHASABHA_ENDPOINTS.detail(type.key))
      .then((r) => setTeam(r.data))
      .catch(() => setTeam(MOCK_TEAMS[type.key]))
      .finally(() => setLoading(false));
  }, [type.key]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className={`bg-gradient-to-r ${type.gradient} rounded-t-2xl p-6 text-white`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-devanagari text-2xl">{type.subtitle}</p>
              <h2 className="font-display text-2xl font-bold">{type.title}</h2>
              <p className="font-body text-white/80 text-sm mt-1">{type.description}</p>
            </div>
            <button onClick={onClose} className="text-white/80 hover:text-white text-2xl leading-none">✕</button>
          </div>
        </div>

        {/* Modal body */}
        <div className="p-6 space-y-5">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((x) => <div key={x} className="h-16 bg-gray-100 rounded-lg animate-pulse" />)}
            </div>
          ) : team ? (
            DESIGNATIONS.map((d) => {
              const members = team[d.key];
              if (!members?.length) return null;
              return (
                <div key={d.key} className="border-b border-gray-100 pb-4 last:border-0">
                  <h3 className="font-body text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                    {d.label}
                  </h3>
                  <div className="space-y-2">
                    {members.map((m, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${type.gradient} flex items-center justify-center text-white text-xs font-bold`}>
                            {m.name?.[0]}
                          </div>
                          <div>
                            <p className="font-body font-semibold text-gray-800 text-sm">{m.name}</p>
                            {m.city && <p className="font-body text-xs text-gray-400">📍 {m.city}</p>}
                          </div>
                        </div>
                        {m.phone && (
                          <a href={`tel:${m.phone}`} className="text-xs font-body text-saffron-600 hover:underline">
                            {m.phone}
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center font-body text-gray-500">Could not load team details.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MahasabhaPage() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-saffron-600 to-gold py-8 px-4 text-center text-white">
        <p className="font-devanagari text-3xl">महासभा</p>
        <h1 className="font-display text-3xl font-bold mt-1">Our Governing Bodies</h1>
        <p className="font-body text-white/80 mt-1 text-sm">
          Click on a card to view the complete team
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MAHASABHA_TYPES.map((type) => (
            <button
              key={type.key}
              onClick={() => setSelected(type)}
              className="group text-left"
            >
              <div className={`bg-gradient-to-br ${type.gradient} rounded-2xl p-8 text-white shadow-lg group-hover:shadow-2xl group-hover:-translate-y-1 transition-all duration-200`}>
                <img
                  src={type.icon}
                  className="w-[150px] h-[150px] rounded-full object-cover mx-auto"
                />               {/* <image className="text-5xl">{type.icon}</span> */}
                <p className="font-devanagari text-xl mt-4">{type.subtitle}</p>
                <h3 className="font-display text-2xl font-bold mt-1">{type.title}</h3>
                <p className="font-body text-white/80 text-sm mt-2">{type.description}</p>
                <div className="mt-6 flex items-center gap-1 font-body text-sm font-semibold text-white/90">
                  View Team <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Narmada image */}
        <div className="mt-12 rounded-2xl overflow-hidden relative h-40 shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=1200&h=300&fit=crop"
            alt="Maa Narmada"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <p className="font-devanagari text-white text-3xl">नर्मदा मैया की जय!</p>
          </div>
        </div>
      </div>

      {selected && <TeamModal type={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
