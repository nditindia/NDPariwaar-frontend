import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../hooks/useAuth";
import api from "../utils/apiClient";
import { MEMBER_ENDPOINTS } from "../config/api";
import { jwtDecode } from "jwt-decode";


// ── Profile fields — add/remove fields here ─────────────────────────────────
const PROFILE_FIELDS = [
  { id: "fullName", label: "Full Name", type: "text", placeholder: "Ramesh Sharma", required: true, half: false },

  { id: "goutra", label: "Goutra", type: "text", placeholder: "Kashyap",
    required:true, half: true },
  { id: "profession", label: "Profession", type: "text", placeholder: "Engineer", required:true, half: true },

  { id: "nativePlace", label: "Native Place", type: "text", placeholder: "Indore",  required:true,half: true },
  { id: "ikai", label: "IKAI", type: "text", placeholder: "IKAI",  required:true,half: true },

  { id: "city", label: "City", type: "text", placeholder: "Bhopal",  required:true,half: true },
  { id: "district", label: "District", type: "text", placeholder: "Bhopal", required:true,half: true },

  { id: "state", label: "State", type: "text", placeholder: "Madhya Pradesh", half: true },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 9876543210", half: true },

  { id: "email", label: "Email", type: "email", placeholder: "you@example.com", required: true, half: false },

  { id: "shortBio", label: "Short Bio", type: "textarea", placeholder: "Tell about yourself", half: false },

  { id: "skills", label: "Skills", type: "text", placeholder: "React, .NET", half: false },

  { id: "businessName", label: "Business Name", type: "text", placeholder: "My Company", half: true },
  { id: "businessType", label: "Business Type", type: "text", placeholder: "IT Services", half: true },

  { id: "address", label: "Address", type: "textarea", placeholder: "Full address", half: false },

  { id: "services", label: "Services Offered", type: "textarea", placeholder: "Development, Consulting", half: false },

  { id: "facebook", label: "Facebook", type: "url", placeholder: "Facebook profile link", half: true },
  { id: "instagram", label: "Instagram", type: "url", placeholder: "Instagram profile link", half: true },

  { id: "linkedin", label: "LinkedIn", type: "url", placeholder: "LinkedIn profile link", half: true },
  { id: "website", label: "Personal Website", type: "url", placeholder: "Website link", half: true }
];

const INITIAL_FORM = Object.fromEntries(PROFILE_FIELDS.map((f) => [f.id, ""]));

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const fileRef = useRef();
  const [form, setForm] = useState(INITIAL_FORM);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [currentUserDetails,setCurrentUserDetails]=useState([]);
  // Pre-fill form with current user data
  useEffect(() => {
    if (user) {
      fetchUserDetailsUsingToken();
      setForm((prev) => ({
        ...prev,
        ...Object.fromEntries(PROFILE_FIELDS.map((f) => [f.id, user[f.id] || ""])),
      }));
      if (user.photoUrl) setPreview(user.photoUrl);
    }
  }, [user]);


  const fetchUserDetailsUsingToken = () => {

    const token = localStorage.getItem("token");
    if (token) {
      const user = jwtDecode(token);
      console.log(user);
      setCurrentUserDetails(user);
    }
  }
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));

  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  const handlePhotoUpload = async () => {
    const file = fileRef.current.files[0];
    if (!file || !user?.id) return;
    const fd = new FormData();
    fd.append("photo", file);
    try {
      const res = await api.post(MEMBER_ENDPOINTS.uploadPic(user.id), fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUser((prev) => ({ ...prev, photoUrl: res.data.photoUrl }));
    } catch {
      setError("Photo upload failed.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    setSaving(true);
    try {
      await new Promise((r) => setTimeout(r, 500)); // simulate save delay

      let updatedUser = { ...user, ...form };

      // Try real API; silently fall back in mock/offline mode
      try {
        if (fileRef.current?.files[0]) await handlePhotoUpload();
        const res = await api.put(MEMBER_ENDPOINTS.update(user?.id), form);
        updatedUser = { ...updatedUser, ...res.data };
      } catch (_) {
        // In mock mode, just update local state
        if (preview && fileRef.current?.files[0]) updatedUser.photoUrl = preview;
      }

      setUser(updatedUser);
      // Persist mock user so session survives refresh
      localStorage.setItem("mockUser", JSON.stringify(updatedUser));
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const initials = `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase() || "U";

  // Group fields into rows
  const rows = [];
  let i = 0;
  while (i < PROFILE_FIELDS.length) {
    const f = PROFILE_FIELDS[i];
    if (f.half && PROFILE_FIELDS[i + 1]?.half) {
      rows.push([f, PROFILE_FIELDS[i + 1]]);
      i += 2;
    } else {
      rows.push([f]);
      i++;
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-saffron-600 to-gold py-8 px-4 text-center text-white">
        <h1 className="font-display text-3xl font-bold">My Profile</h1>
        <p className="font-body text-white/80 mt-1 text-sm">Keep your community profile up to date</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Photo upload card */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-saffron-100 mb-6 flex flex-col items-center">
          <div className="relative">
            {preview ? (
              <img src={preview} alt="Profile" className="w-28 h-28 rounded-full object-cover border-4 border-saffron-300 shadow-md" />
            ) : (
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-saffron-400 to-gold flex items-center justify-center text-white font-display font-bold text-4xl border-4 border-saffron-300 shadow-md">
                {initials}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileRef.current.click()}
              className="absolute bottom-0 right-0 bg-saffron-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:bg-saffron-700"
            >
              ✏️
            </button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          <p className="font-body text-xs text-gray-400 mt-3">Click the pencil to change your photo</p>
        </div>

        {/* Profile form */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-saffron-100">
          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-body">
              ✅ {success}
            </div>
          )}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm font-body">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {rows.map((row, rowIdx) => (
              <div key={rowIdx} className={row.length === 2 ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : ""}>
                {row.map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="block text-sm font-body font-medium text-gray-700 mb-1">
                      {field.label}
                      {field.required && <span className="text-saffron-600 ml-1">*</span>}
                    </label>
                    {field.type === "textarea" ? (
                      <textarea
                        id={field.id}
                        placeholder={field.placeholder}
                        value={form[field.id]}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-saffron-400 font-body text-gray-800 text-sm resize-none"
                      />
                    ) : (
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        required={field.required}
                        value={form[field.id]}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-saffron-400 font-body text-gray-800 text-sm"
                      />
                    )}
                  </div>
                ))}
              </div>
            ))}

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-saffron-600 to-gold text-white font-body font-semibold shadow-md hover:shadow-lg hover:from-saffron-700 transition-all disabled:opacity-60 mt-2"
            >
              {saving ? "Saving…" : "Save Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
