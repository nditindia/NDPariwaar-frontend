import React, { useState, useEffect, useCallback } from "react";
import api from "../utils/apiClient";
import { MEMBER_ENDPOINTS } from "../config/api";
import Professions from ".././components/Professions.json";


// ── Search filter fields — add more filters here easily ─────────────────────
const FILTER_FIELDS = [
  { id: "name", label: "Name", type: "text", placeholder: "Search by name…" },
  { id: "city", label: "City", type: "text", placeholder: "e.g. Jabalpur" },
  { id: "profession", label: "Profession", type: "select", },
];

// Mock data for offline/dev use
const MOCK_MEMBERS = [
  { id: 1, firstName: "Ramesh", lastName: "Sharma", city: "Jabalpur", profession: "Doctor", phone: "+91 9000000001", email: "ramesh@example.com", photoUrl: "" },
  { id: 2, firstName: "Priya", lastName: "Mishra", city: "Bhopal", profession: "Advocate", phone: "+91 9000000002", email: "priya@example.com", photoUrl: "" },
  { id: 3, firstName: "Vivek", lastName: "Pandey", city: "Indore", profession: "Engineer", phone: "+91 9000000003", email: "vivek@example.com", photoUrl: "" },
  { id: 4, firstName: "Sunita", lastName: "Trivedi", city: "Ujjain", profession: "Teacher", phone: "+91 9000000004", email: "sunita@example.com", photoUrl: "" },
  { id: 5, firstName: "Ashok", lastName: "Tiwari", city: "Jabalpur", profession: "Businessman", phone: "+91 9000000005", email: "ashok@example.com", photoUrl: "" },
  { id: 6, firstName: "Kavita", lastName: "Dubey", city: "Rewa", profession: "Professor", phone: "+91 9000000006", email: "kavita@example.com", photoUrl: "" },
];

function MemberCard({ member }) {
  const initials = `${member.firstName?.[0] || ""}${member.lastName?.[0] || ""}`.toUpperCase();
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border border-saffron-100 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-start gap-4">
      {member.photoUrl ? (
        <img src={member.photoUrl} alt={initials} className="w-14 h-14 rounded-full object-cover flex-shrink-0 border-2 border-saffron-300" />
      ) : (
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-saffron-400 to-gold flex items-center justify-center flex-shrink-0 text-white font-display font-bold text-lg">
          {initials}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="font-display font-bold text-gray-800 truncate">
          {member.firstName} {member.lastName}
        </h3>
        <p className="font-body text-sm text-narmada-600 mt-0.5">{member.profession || "—"}</p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-body text-gray-500">
          {member.city && <span>📍 {member.city}</span>}
          {member.phone && <a href={`tel:${member.phone}`} className="text-saffron-600 hover:underline">📞 {member.phone}</a>}
          {member.email && <a href={`mailto:${member.email}`} className="text-saffron-600 hover:underline">✉️ {member.email}</a>}
        </div>
      </div>
    </div>
  );
}

export default function DirectoryPage() {
  const [filters, setFilters] = useState(Object.fromEntries(FILTER_FIELDS.map((f) => [f.id, ""])));
  const [members, setMembers] = useState(MOCK_MEMBERS);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 12;

  const fetchMembers = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, page, pageSize: PAGE_SIZE };
      const res = await api.get(MEMBER_ENDPOINTS.list, { params });
      if (res.data?.length) setMembers(res.data);
    } catch {
      // Keep mock data on error
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => { fetchMembers(); }, [fetchMembers]);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    setPage(1);
  };

  const handleClear = () => {
    setFilters(Object.fromEntries(FILTER_FIELDS.map((f) => [f.id, ""])));
    setPage(1);
  };

  // Client-side filter fallback (when using mock data)
  const displayed = members.filter((m) => {
    const fullName = `${m.firstName} ${m.lastName}`.toLowerCase();
    return (
      (!filters.name || fullName.includes(filters.name.toLowerCase())) &&
      (!filters.city || m.city?.toLowerCase().includes(filters.city.toLowerCase())) &&
      (!filters.profession || m.profession?.toLowerCase().includes(filters.profession.toLowerCase()))
    );
  });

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
            <p className="font-body text-sm text-gray-500 mb-3">{displayed.length} member(s) found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayed.map((m) => <MemberCard key={m.id} member={m} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
