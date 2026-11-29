import React, { useState, useEffect } from "react";
import api from "../utils/apiClient";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { EVENT_ENDPOINTS, BUSINESS_ENDPOINTS } from "../config/api";
import EmergencyButton from "./EmergencyButton";
import EmergencyPopup from "./EmergencyPopup";
const bhoomiPujan = "/Images/HomePage/BhoomiPujan.png";
const omkarji = "/Images/Omkarji.jpeg";
const MOCK_EVENTS = [
  {
    id: 1,
    title: "Ujjain Niyukti Patra Samaroh",
    date: "2026-07-12",
    location: "Ujjain, MP",
    description: "Youth wing annual convention with workshops on career and community leadership.",
    image: "/Images/Ujjain1.jpeg",
  },
  {
    id: 2,
    title: "Ujjain Niyukti Patra Samaroh",
    date: "2026-07-12",
    location: "Ujjain, MP",
    description: "Youth wing annual convention with workshops on career and community leadership.",
    image: "/Images/Ujjain2.jpeg",
  },
  {
    id: 3,
    title: "Ujjain Niyukti Patra Samaroh",
    date: "2026-07-12",
    location: "Ujjain, MP",
    description: "Youth wing annual convention with workshops on career and community leadership.",
    image: "/Images/Ujjain3.jpeg",
  },
  {
    id: 1,
    title: "Samagam Bhumi Pujan",
    date: "2025-01-05",
    location: "Indore, MP",
    description: "Grand celebration of Maa Narmada's birth anniversary with cultural programs and puja.",
    image: "/Images/HomePage/BhoomiPujan.png",
  },
  {
    id: 2,
    title: "ND-IT Conference",
    date: "2025-01-11",
    location: "Jabalpur, MP",
    description: "Annual gathering of Narmadiya Brahmin Samaj members from across the state.",
    image: "/Images/HomePage/NDITTeamSamman.JPG",
  },
  {
    id: 3,
    title: "MukhyaPandal",
    date: "2025-01-11",
    location: "Indore, MP",
    description: "Youth wing annual convention with workshops on career and community leadership.",
    image: "/Images/HomePage/MukhyaPandal.JPG",
  },
];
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
const MOCK_BUSINESSES = [
  { id: 1, name: "Techrobbers", owner: "Mr. Raghav Billore", category: "IT/Software", city: "Indore", phone: "+91 9575586711" },
  { id: 2, name: "CareerMulya", owner: "Mr. Rohit Bhatt", category: "Carrer Guidence", city: "Indore", phone: "+91 7032659002" },
  { id: 3, name: "Chartered Accountancy Services", owner: " CA Utkarsh Sohni", category: "Chartered Accountant", city: "Indore", phone: "+91 9425046440" },
  { id: 4, name: "Krishnaithub & Solution Pvt. Ltd.", owner: "Akshat Sharma", category: "IT/Software", city: "Indore", phone: "+91 7869761814" },
  // { id: 5, name: "Akshay Urjha", owner: "Akshay Sharma", category: "Solar & Company", city: "Indore", phone: "+91 9826017660" },
  { id: 5, name: "Pearl Eye Care Clinic", owner: "Dr. Garima Sohni", category: "Ophthalmologist", city: "Indore", phone: "+91 7389621159" },

];

function EventBanner({ events }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % events.length), 4000);
    return () => clearInterval(t);
  }, [events.length]);

  if (!events.length) return null;
  const ev = events[current];

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-xl h-72 md:h-96">
      <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6 text-white">
        <span className="text-xs font-body bg-saffron-500 px-3 py-1 rounded-full uppercase tracking-wider">
          Event
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-bold mt-2">{ev.title}</h2>
        <p className="font-body text-sm text-white/80 mt-1">
          📅 {new Date(ev.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} &nbsp;|&nbsp; 📍 {ev.location}
        </p>
        <p className="font-body text-sm text-white/70 mt-1 line-clamp-2">{ev.description}</p>
      </div>
      {/* Dots */}
      <div className="absolute bottom-4 right-4 flex gap-1.5">
        {events.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2 h-2 rounded-full transition-all ${idx === current ? "bg-saffron-400 w-4" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}
function BusinessCard({ biz }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-orange-100 hover:shadow-lg transition-all duration-300 p-5 h-[220px] flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-block bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">
              {biz.category}
            </span>

            <h3 className="text-lg font-bold text-gray-800 mt-3">
              {biz.name}
            </h3>

            <p className="text-sm text-gray-500">
              By {biz.owner}
            </p>
          </div>

          <span className="text-3xl">🏢</span>
        </div>
      </div>

      <div className="border-t pt-3 mt-4 text-sm text-gray-600">
        <div>📍 {biz.city}</div>

        <a
          href={`tel:${biz.phone}`}
          className="text-orange-600 font-semibold hover:underline"
        >
          📞 {biz.phone}
        </a>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [businesses, setBusinesses] = useState(MOCK_BUSINESSES);
  const [loadingEv, setLoadingEv] = useState(false);
  const [loadingBiz, setLoadingBiz] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  useEffect(() => {
    // Fetch real events
    setLoadingEv(true);
    api.get(EVENT_ENDPOINTS.upcoming)
      .then((r) => { if (r.data?.length) setEvents(r.data); })
      .catch(() => { }) // fallback to mock
      .finally(() => setLoadingEv(false));

    // Fetch real businesses
    setLoadingBiz(true);
    api.get(BUSINESS_ENDPOINTS.list)
      .then((r) => { if (r.data?.length) setBusinesses(r.data); })
      .catch(() => { })
      .finally(() => setLoadingBiz(false));
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      {/* Notification Marquee Bar */}
      <div className="bg-purple-600 text-white py-1.5 sm:py-2 overflow-hidden whitespace-nowrap shadow-md">
        <div className="flex animate-marquee sm:animate-marquee motion-safe:animate-[marquee_14s_linear_infinite] sm:motion-safe:animate-[marquee_20s_linear_infinite]">
          <span className="font-medium text-xs sm:text-sm md:text-base px-4 shrink-0">
            📢 ND परिवार की वेबसाइट का डेवलपमेंट चल रहा है (शुरुआती चरण)
            और IT टीम इसे बेहतर बनाने के लिए काम कर रही है।
            यदि आप को कोई भी प्रश्न या समस्या हो तो Contact Us Tab
            में आईटी टीम से संपर्क करें
          </span>
          <span className="font-medium text-xs sm:text-sm md:text-base px-4 shrink-0">
            📢 ND परिवार की वेबसाइट का डेवलपमेंट चल रहा है (शुरुआती चरण)
            और IT टीम इसे बेहतर बनाने के लिए काम कर रही है।
            यदि आप को कोई भी प्रश्न या समस्या हो तो Contact Us Tab
            में आईटी टीम से संपर्क करें
          </span>
        </div>
      </div>
      {/* Hero strip */}
      <div
        className="text-center py-8 px-4"
        style={{ background: "linear-gradient(135deg, #f97316 0%, #c9922a 100%)" }}
      >
        <p className="font-devanagari text-white text-4xl">नर्मदे हर!</p>
        <p className="font-body text-white/90 text-base mt-1">
          नार्मदीय ब्राह्मण समाज में आपका स्वागत है - एकजुट, मजबूत, एक साथ
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Upcoming Events */}
        <section>
          <h2 className="font-display text-2xl font-bold text-saffron-800 mb-4">
            🎉 Events
          </h2>
          {loadingEv ? (
            <div className="h-72 bg-gray-100 rounded-2xl animate-pulse" />
          ) : (
            <EventBanner events={events} />
          )}
        </section>

        {/* Community Businesses */}
        <section>
          <h2 className="font-display text-2xl font-bold text-saffron-800 mb-4">
            🏪 Our Community Businesses
          </h2>
          {loadingBiz ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((x) => <div key={x} className="h-36 bg-gray-100 rounded-xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {businesses.map((biz) => <BusinessCard key={biz.id} biz={biz} />)}
            </div>
          )}
        </section>

        {/* Narmada image block */}
        <section className="rounded-2xl overflow-hidden relative h-48 shadow-lg">
          <img
            src={omkarji}
            alt="Maa Narmada"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <p className="font-devanagari text-white text-3xl drop-shadow-lg">
              नर्मदा मैया की जय!
            </p>
          </div>
        </section>
      </div>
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
      <>
        <EmergencyButton
          onClick={() => setShowEmergency(true)}
        />

        {showEmergency && (
          <EmergencyPopup
            isOpen={showEmergency}
            onClose={() => setShowEmergency(false)}
          />
        )}
      </>
    </div>
  );
}
