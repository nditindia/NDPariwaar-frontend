import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const NAV_LINKS = [
  { label: "Home",       path: "/" },
  { label: "Directory",  path: "/directory" },
  { label: "Mahasabha",  path: "/mahasabha" },
  { label: "Profile",    path: "/profile" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-saffron-700 via-saffron-600 to-gold sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Narmada_river_icon.svg/120px-Narmada_river_icon.svg.png"
              alt="Maa Narmada"
              className="h-10 w-10 rounded-full border-2 border-cream object-cover"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=80&h=80&fit=crop";
              }}
            />
            <div className="leading-tight">
              <p className="text-cream font-devanagari text-sm">नर्मदे हर!</p>
              <p className="text-cream font-display font-bold text-base tracking-wide">
                Narmadiya Brahmin Samaj
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-all ${
                    location.pathname === l.path
                      ? "bg-cream text-saffron-700"
                      : "text-cream hover:bg-saffron-800"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="ml-3 px-4 py-2 rounded-md text-sm font-body font-medium bg-narmada-600 text-white hover:bg-narmada-700 transition-all"
              >
                Logout
              </button>
            </div>
          )}

          {/* Mobile hamburger */}
          {user && (
            <button
              className="md:hidden text-cream"
              onClick={() => setOpen(!open)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {open && user && (
        <div className="md:hidden bg-saffron-800 px-4 pb-4 space-y-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className={`block px-4 py-2 rounded-md text-sm font-body font-medium ${
                location.pathname === l.path
                  ? "bg-cream text-saffron-700"
                  : "text-cream hover:bg-saffron-700"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 rounded-md text-sm font-body font-medium bg-narmada-600 text-white"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
