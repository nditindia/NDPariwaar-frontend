import React, { useState, useEffect } from "react";
import api from "../utils/apiClient";
import { EVENT_ENDPOINTS, BUSINESS_ENDPOINTS } from "../config/api";

// ── Mock data — replaced by API when backend is ready ─────────────────────
const MOCK_EVENTS = [
  {
    id: 1,
    title: "Narmada Jayanti Mahotsav 2025",
    date: "2025-02-19",
    location: "Amarkantak, MP",
    description: "Grand celebration of Maa Narmada's birth anniversary with cultural programs and puja.",
    image: "https://images.unsplash.com/photo-1567591370078-a5d0b6f7a4cf?w=800&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Samaj Sammelan 2025",
    date: "2025-03-15",
    location: "Jabalpur, MP",
    description: "Annual gathering of Narmadiya Brahmin Samaj members from across the state.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Yuva Mahasabha Convention",
    date: "2025-04-10",
    location: "Bhopal, MP",
    description: "Youth wing annual convention with workshops on career and community leadership.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop",
  },
];

const MOCK_BUSINESSES = [
  { id: 1, name: "Sharma Medical Centre", owner: "Dr. Rajesh Sharma", category: "Healthcare", city: "Jabalpur", phone: "+91 9876543210" },
  { id: 2, name: "Mishra Law Associates",  owner: "Adv. Priya Mishra", category: "Legal",      city: "Bhopal",   phone: "+91 9876543211" },
  { id: 3, name: "Pandey IT Solutions",    owner: "Vivek Pandey",      category: "Technology", city: "Indore",   phone: "+91 9876543212" },
  { id: 4, name: "Trivedi Jewellers",      owner: "Suresh Trivedi",    category: "Retail",     city: "Ujjain",   phone: "+91 9876543213" },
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
          Upcoming Event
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
    <div className="bg-white rounded-xl shadow-md p-5 border border-saffron-100 hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-body bg-narmada-100 text-narmada-700 px-2 py-0.5 rounded-full">
            {biz.category}
          </span>
          <h3 className="font-display font-bold text-gray-800 mt-2">{biz.name}</h3>
          <p className="font-body text-sm text-gray-500 mt-0.5">by {biz.owner}</p>
        </div>
        <span className="text-2xl">🏢</span>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-body text-gray-500">
        <span>📍 {biz.city}</span>
        <a href={`tel:${biz.phone}`} className="text-saffron-600 font-semibold hover:underline">
          {biz.phone}
        </a>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [events,     setEvents]     = useState(MOCK_EVENTS);
  const [businesses, setBusinesses] = useState(MOCK_BUSINESSES);
  const [loadingEv,  setLoadingEv]  = useState(false);
  const [loadingBiz, setLoadingBiz] = useState(false);

  useEffect(() => {
    // Fetch real events
    setLoadingEv(true);
    api.get(EVENT_ENDPOINTS.upcoming)
      .then((r) => { if (r.data?.length) setEvents(r.data); })
      .catch(() => {}) // fallback to mock
      .finally(() => setLoadingEv(false));

    // Fetch real businesses
    setLoadingBiz(true);
    api.get(BUSINESS_ENDPOINTS.list)
      .then((r) => { if (r.data?.length) setBusinesses(r.data); })
      .catch(() => {})
      .finally(() => setLoadingBiz(false));
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero strip */}
      <div
        className="text-center py-8 px-4"
        style={{ background: "linear-gradient(135deg, #f97316 0%, #c9922a 100%)" }}
      >
        <p className="font-devanagari text-white text-4xl">नर्मदे हर!</p>
        <p className="font-body text-white/90 text-base mt-1">
          Welcome to Narmadiya Brahmin Samaj — United, Strong, Together
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Upcoming Events */}
        <section>
          <h2 className="font-display text-2xl font-bold text-saffron-800 mb-4">
            🎉 Upcoming Events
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
              {[1,2,3,4].map((x) => <div key={x} className="h-36 bg-gray-100 rounded-xl animate-pulse" />)}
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
            src="https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=1200&h=400&fit=crop"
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
    </div>
  );
}
