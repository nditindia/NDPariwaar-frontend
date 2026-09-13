import React, { useState, useEffect, useCallback } from "react";
import api from "../utils/apiClient";
import { BASE_URL, DIRECTORY_ENDPOINTS, MEMBER_ENDPOINTS } from "../config/api";
import Professions from ".././components/Professions.json";


// ── Search filter fields — add more filters here easily ─────────────────────
const FILTER_FIELDS = [
  { id: "name", label: "Name", type: "text", placeholder: "Search by name…" },
  { id: "city", label: "City", type: "text", placeholder: "e.g. Jabalpur" },
  { id: "profession", label: "Profession", type: "select", },
];
const getInitials = (fullName = "") => {
  const words = fullName.trim().split(" ").filter(Boolean);

  if (words.length === 0) return "";

  if (words.length === 1) return words[0][0].toUpperCase()

  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
};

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

export default function DirectoryPage() {
  const [filters, setFilters] = useState(Object.fromEntries(FILTER_FIELDS.map((f) => [f.id, ""])));
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageNumber, setpageNumber] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const PAGE_SIZE = 12;

  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const [selectedMember, setSelectedMember] = useState(null);
  const fetchMembers = useCallback(async () => {
    setLoading(true);

    try {
      const params = {
        ...filters,
        pageNumber,
        pageSize: PAGE_SIZE,
      };

      const res = await api.post(
        DIRECTORY_ENDPOINTS.allUsersProfiles,
        params // ✅ correct
      );

      const response = res.data?.data;

      setMembers(response?.data || []);

      if (response) {
        setTotalItems(response.total);
      }
    } catch (error) {
      console.error(error);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  }, [filters, pageNumber]);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    setpageNumber(1);
  };

  const handleClear = () => {
    setFilters(Object.fromEntries(FILTER_FIELDS.map((f) => [f.id, ""])));
    setpageNumber(1);
  };

  // Client-side filter fallback (when using mock data)
  const displayed = (members || []).filter((m) => {
    return (
      (!filters.name ||
        m.fullName.toLowerCase().includes(filters.name.toLowerCase())) &&
      (!filters.city ||
        m.city?.toLowerCase().includes(filters.city.toLowerCase())) &&
      (!filters.profession ||
        m.profession?.toLowerCase().includes(filters.profession.toLowerCase()))
    );
  });
  const getProfileImageUrl = (data, fallback = "") => {
    const imageData = data?.data || data || {};
    const imagePath =
      imageData.photoUrl ||
      imageData.profileImageUrl ||
      imageData.profileImage ||
      imageData.profileimage ||
      imageData.avatarUrl ||
      fallback;

    if (!imagePath || imagePath.startsWith("data:") || imagePath.startsWith("blob:")) {
      return imagePath;
    }

    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    const normalizedPath = imagePath.replace(/\\/g, "/").replace(/^\/+/, "");
    const backendOrigin = BASE_URL.replace(/\/api\/?$/, "");

    return `${backendOrigin}/${normalizedPath}`;
  };
  const fetchUserFullDetails = async (userID) => {
    const res = await api.get(
      `${DIRECTORY_ENDPOINTS.userInfo}?profileUserId=${userID}`
    );
    // console.log(res);
    setSelectedMember(res.data?.data);
  };

  function MemberCard({ member }) {
    const initials = getInitials(member.fullName);
    const profileImageUrl = getProfileImageUrl(member);

    return (
      <div onClick={() => fetchUserFullDetails(member.profileUserId)} className="bg-white rounded-xl shadow-md p-5 border border-saffron-100 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-start gap-4">
        {profileImageUrl
          ? (
            <img src={profileImageUrl} alt={`${member.fullName || "Member"} profile`} className="w-14 h-14 rounded-full object-cover flex-shrink-0 border-2 border-saffron-300" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-saffron-400 to-gold flex items-center justify-center flex-shrink-0 text-white font-display font-bold text-lg">
              {initials}
            </div>
          )}
        <div className="min-w-0">
          <h3 className="font-display font-bold text-gray-800 truncate">
            {member.fullName}
          </h3>
          <p className="font-body text-sm text-narmada-600 mt-0.5">{member.profession || "—"}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-body text-gray-500">
            {member.city && <span>📍 {member.city}</span>}
            {member.phoneNumber && <a href={`tel:${member.phoneNumber}`} className="text-saffron-600 hover:underline">📞 {member.phoneNumber}</a>}
            {member.email && <a href={`mailto:${member.email}`} className="text-saffron-600 hover:underline">✉️ {member.email}</a>}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-saffron-600 to-gold py-8 px-4 text-center text-white">
        <h1 className="font-display text-3xl font-bold">Community Directory</h1>
        <p className="font-body text-white/80 mt-1 text-sm">Find and connect with fellow samaj members</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filters */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-8 border border-saffron-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FILTER_FIELDS.map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="block text-xs font-body font-medium text-gray-500 mb-1 uppercase tracking-wide">
                  {f.label}
                </label>
                {f.type === "select" ? (
                  <select
                    id={f.id}
                    value={filters[f.id]}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-saffron-400 font-body text-sm"
                  >
                    <option value="">All Professions</option>
                    {Professions
                      .slice() // avoid mutating original array
                      .sort((a, b) => a.name.localeCompare(b.name))
                      .map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                  </select>
                ) : (
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={filters[f.id]}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-saffron-400 font-body text-sm"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-3 gap-2">
            <button onClick={handleClear} className="px-4 py-2 rounded-lg text-sm font-body text-gray-600 border border-gray-300 hover:bg-gray-50">
              Clear
            </button>
            <button onClick={fetchMembers} className="px-5 py-2 rounded-lg text-sm font-body bg-saffron-600 text-white hover:bg-saffron-700">
              Search
            </button>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((x) => <div key={x} className="h-28 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : displayed.length === 0 ? (
          <div className="text-center py-16 font-body text-gray-500">
            No members found matching your search.
          </div>
        ) : (
          <>
            <p className="font-body text-sm text-gray-500 mb-3">{members.length} member(s) found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayed.map((m) => <MemberCard key={m.id} member={m} />)}
            </div>
            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                // disabled={page === 1}
                onClick={() => setpageNumber((p) => p - 1)}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Prev
              </button>

              <span>
                Page {pageNumber} of {totalPages || 1}
              </span>

              <button
                // disabled={page === totalPages || totalPages === 0}
                onClick={() => setpageNumber((p) => p + 1)}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
            {selectedMember && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden relative">

                  {/* 🔶 Header */}
                  <div className="bg-gradient-to-r from-saffron-600 to-gold px-5 py-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-white">
                      {selectedMember.fullName}
                    </h2>

                    <button
                      onClick={() => setSelectedMember(null)}
                      className="text-white/80 hover:text-white text-lg"
                    >
                      ✖
                    </button>
                  </div>

                  {/* 🔸 Body */}
                  <div className="p-6">

                    {/* Profile Section */}
                    <div className="flex items-center gap-4 mb-4">
                      {getProfileImageUrl(selectedMember) ? (
                        <img
                          src={getProfileImageUrl(selectedMember)}
                          alt={`${selectedMember.fullName || "Member"} profile`}
                          className="w-20 h-20 rounded-full object-cover border-2 border-saffron-300 shadow-sm"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-saffron-400 to-gold flex items-center justify-center text-white font-bold text-lg">
                          {getInitials(selectedMember.fullName)}
                        </div>
                      )}

                      <div>
                        <p className="font-display font-semibold text-gray-800">
                          {selectedMember.fullName}
                        </p>
                        <p className="text-sm text-narmada-600">
                          {selectedMember.profession || "—"}
                        </p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-3 text-sm text-gray-600 font-body">
                      {selectedMember.city && (
                        <div className="flex items-center gap-2">
                          <span>📍</span>
                          <span>{selectedMember.city}</span>
                        </div>
                      )}

                      {selectedMember.phoneNumber && (
                        <div className="flex items-center gap-2">
                          <span>📞</span>
                          <a
                            href={`tel:${selectedMember.phoneNumber}`}
                            className="text-saffron-600 hover:underline"
                          >
                            {selectedMember.phoneNumber}
                          </a>
                        </div>
                      )}

                      {selectedMember.email && (
                        <div className="flex items-center gap-2">
                          <span>✉️</span>
                          <a
                            href={`mailto:${selectedMember.email}`}
                            className="text-saffron-600 hover:underline"
                          >
                            {selectedMember.email}
                          </a>
                        </div>
                      )}
                      {selectedMember.linkedinUrl && (
                        <div className="flex items-center gap-2">
                          <span>🔗</span>
                          <a
                            href={selectedMember.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-saffron-600 hover:underline truncate"
                          >
                            View LinkedIn Profile
                          </a>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            )}
          </>
        )}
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
    </div>
  );
}
