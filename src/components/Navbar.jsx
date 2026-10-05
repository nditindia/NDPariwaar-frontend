import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
const logo = "/Images/logo.jpg";
import { jwtDecode } from "jwt-decode";
import api from "../utils/apiClient";
import { NavBar_ENDPOINTS, BASE_URL } from "../config/api";

function getProfileImageUrl(imagePath) {
  if (!imagePath || imagePath.trim().toLowerCase() === "string") return "";
  if (imagePath.startsWith("data:") || imagePath.startsWith("blob:")) return imagePath;
  if (/^https?:\/\//i.test(imagePath)) return imagePath;

  const normalizedPath = imagePath.replace(/\\/g, "/").replace(/^\/+/, "");
  const backendOrigin = BASE_URL.replace(/\/api\/?$/, "");
  return `${backendOrigin}/${normalizedPath}`;
}

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Directory", path: "/directory" },
  { label: "Mahasabha", path: "/mahasabha" },
  { label: "Find Jobs", path: "/findJobs" },
  { label: "Matrimonial", path: "/matrimonial" },
  // { label: "Super Admin", path: "/superadmin" },
  { label: "My Profile", path: "/profile" },
  { label: "Contact Us", path: "/contactus" },

];

const PUBLIC_NAV_LINKS = NAV_LINKS.filter((link) =>
  ["/", "/mahasabha"].includes(link.path)
);

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentUserDetails, setCurrentUserDetails] = useState(null)
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  useEffect(() => {
    if (loading) return;
    if (!user) {
      setCurrentUserDetails(null);
      return;
    }

    fetchUserDetailsUsingToken();
  }, [loading, user])

  const fetchUserDetailsUsingToken = async () => {

    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const res = await api.get(
        NavBar_ENDPOINTS.currentUser,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCurrentUserDetails(res.data?.data || res.data || {});
    } catch (error) {
      console.error("Unable to load current user details", error);
    }
  }

  const profileImage =
    currentUserDetails?.profileImageUrl ||
    currentUserDetails?.ProfileImageUrl ||
    currentUserDetails?.profileImage ||
    currentUserDetails?.ProfileImage ||
    currentUserDetails?.profileimage ||
    currentUserDetails?.photoUrl ||
    currentUserDetails?.PhotoUrl ||
    currentUserDetails?.avatarUrl ||
    currentUserDetails?.AvatarUrl;
  return (
    <nav className="bg-gradient-to-r from-saffron-700 via-saffron-600 to-gold sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Maa Narmada"
              className="h-10 w-10 rounded-full border-2 border-cream object-cover"
              onError={(e) => {
                e.target.src = `${logo}`;
              }}
            />
            <div className="leading-tight">
              <p className="text-cream font-devanagari text-sm">नर्मदे हर!</p>
              <p className="text-cream font-display font-bold text-base tracking-wide">
                अखिल भारतीय नार्मदीय ब्राह्मण समाज
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          {user && (
            // <div className="hidden md:flex items-center gap-1">
            //   {NAV_LINKS.map((l) => (
            //     <Link
            //       key={l.path}
            //       to={l.path}
            //       className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-all ${
            //         location.pathname === l.path
            //           ? "bg-cream text-saffron-700"
            //           : "text-cream hover:bg-saffron-800"
            //       }`}
            //     >
            //       {l.label}
            //     </Link>
            //   ))}
            //   <button
            //     onClick={handleLogout}
            //     className="ml-3 px-4 py-2 rounded-md text-sm font-body font-medium bg-narmada-600 text-white hover:bg-narmada-700 transition-all"
            //   >
            //     Logout
            //   </button>
            // </div>
            <div className="hidden md:flex items-center gap-3 relative">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-all ${location.pathname === l.path
                    ? "bg-cream text-saffron-700"
                    : "text-cream hover:bg-saffron-800"
                    }`}
                >
                  {l.label}
                </Link>
              ))}

              {/* 👤 User Info */}
              <div className="relative inline-block ml-3">
                {/* User Image */}
                <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <img
                    src={
                      getProfileImageUrl(profileImage) ||
                      "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    }
                    alt="user"
                    className="h-9 w-9 rounded-full  bg-white border-2 border-white object-cover"
                  />
                </div>

                {/* 🔽 Dropdown */}
                {showDropdown && (
                  <div className="absolute right-0 top-full mt-[15px] w-48 bg-white rounded-xl shadow-lg border z-50">
                    {/* User Info */}
                    <div className="px-4 py-3 border-b">
                      <p className="text-sm font-semibold text-gray-800">
                        {currentUserDetails?.userName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {currentUserDetails?.email}
                      </p>
                    </div>

                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100 rounded-b-xl"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {!user && (
            <div className="hidden md:flex items-center gap-3">
              {PUBLIC_NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-all ${location.pathname === link.path
                    ? "bg-cream text-saffron-700"
                    : "text-cream hover:bg-saffron-800"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/login"
                className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-all ${location.pathname === "/login"
                  ? "bg-cream text-saffron-700"
                  : "text-cream hover:bg-saffron-800"
                  }`}
              >
                Login
              </Link>
            </div>
          )}

          {/* Mobile hamburger */}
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
              className={`block px-4 py-2 rounded-md text-sm font-body font-medium ${location.pathname === l.path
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

      {open && !user && (
        <div className="md:hidden bg-saffron-800 px-4 pb-4 space-y-1">
          {PUBLIC_NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`block px-4 py-2 rounded-md text-sm font-body font-medium ${location.pathname === link.path
                ? "bg-cream text-saffron-700"
                : "text-cream hover:bg-saffron-700"
                }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className={`block px-4 py-2 rounded-md text-sm font-body font-medium ${location.pathname === "/login"
              ? "bg-cream text-saffron-700"
              : "text-cream hover:bg-saffron-700"
              }`}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
