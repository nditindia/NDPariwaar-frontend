import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../hooks/useAuth";
import api from "../utils/apiClient";
import { MEMBER_ENDPOINTS } from "../config/api";
import { Pencil } from "lucide-react";
import Professions from ".././components/Professions.json";

// ── Profile fields ─────────────────────────────────
const PROFILE_FIELDS = [
  { id: "firstName", label: "First Name", type: "text", placeholder: "Ramesh", required: true, half: false },
  { id: "lastName", label: "Last Name", type: "text", placeholder: "Sharma", required: true, half: false },
  { id: "goutra", label: "Goutra", type: "text", placeholder: "Kashyap", required: true, half: true },
  { id: "profession", label: "Profession", type: "text", placeholder: "Engineer", required: true, half: true },

  { id: "nativePlace", label: "Native Place", type: "text", placeholder: "Indore", required: true, half: true },
  { id: "ikai", label: "IKAI", type: "text", placeholder: "IKAI", required: true, half: true },

  { id: "city", label: "City", type: "text", placeholder: "Bhopal", required: true, half: true },
  { id: "district", label: "District", type: "text", placeholder: "Bhopal", required: true, half: true },

  { id: "state", label: "State", type: "text", placeholder: "Madhya Pradesh", half: true },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 9876543210", half: true },

  { id: "email", label: "Email", type: "email", placeholder: "you@example.com", required: true, half: false },

  { id: "shortBio", label: "Short Bio", type: "textarea", placeholder: "Tell about yourself", half: false },
  { id: "skills", label: "Skills", type: "text", placeholder: "React, .NET", half: false },

  { id: "businessName", label: "Business Name", type: "text", placeholder: "My Company", half: true },
  { id: "businessType", label: "Business Type", type: "text", placeholder: "IT Services", half: true },

  { id: "address", label: "Address", type: "textarea", placeholder: "Full address", half: false },
  { id: "services", label: "Services Offered", type: "textarea", placeholder: "Development, Consulting", half: false },

  { id: "facebook", label: "Facebook", type: "url", placeholder: "Facebook link", half: true },
  { id: "instagram", label: "Instagram", type: "url", placeholder: "Instagram link", half: true },

  { id: "linkedin", label: "LinkedIn", type: "url", placeholder: "LinkedIn link", half: true },
  { id: "website", label: "Website", type: "url", placeholder: "Website link", half: true }
];

const INITIAL_FORM = Object.fromEntries(PROFILE_FIELDS.map(f => [f.id, ""]));

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const fileRef = useRef(null);

  const [formItem, setFormItem] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [preview, setPreview] = useState(null);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const mapFormToApi = (formItem, user) => {
    return {
      firstName: formItem.firstName,
      lastName: formItem.lastName,
      goutra: formItem.goutra || "",

      profileImageUrl: user?.photoUrl || "",

      profession: formItem.profession || "",
      nativePlace: formItem.nativePlace || "",
      ikai: formItem.ikai || "",

      city: formItem.city || "",
      district: formItem.district || "",
      region: "",
      postalCode: "",

      state: formItem.state || "",
      country: "India",

      phone: formItem.phone || "",
      whatsApp: "",
      alternatePhone: "",

      email: formItem.email || "",

      address: formItem.address || "",
      bio: formItem.shortBio || "",              // ✅ FIX
      skills: formItem.skills || "",

      servicesOffered: formItem.services || "",  // ✅ FIX

      facebookUrl: formItem.facebook || "",
      twitterUrl: "",
      linkedInUrl: formItem.linkedin || "",      // ✅ FIX
      instagramUrl: formItem.instagram || "",    // ✅ FIX
      personalWebsite: formItem.website || "",   // ✅ FIX

      highestQualification: "",
      degree: "",
      specialization: "",
      universityOrCollege: "",
      instituteName: "",
      passingYear: 0,
      percentage: 0,
      grade: "",

      businessName: formItem.businessName || "",
      businessType: formItem.businessType || "",

      avatarUrl: ""
    };
  };
  // Prefill
  // useEffect(() => {
  //   if (user) {
  //     const updated = { ...INITIAL_FORM };
  //     PROFILE_FIELDS.forEach(f => {
  //       updated[f.id] = user[f.id] || "";
  //     });
  //     setFormItem(updated);

  //     if (user.photoUrl) setPreview(user.photoUrl);
  //   }
  // }, [user]);
useEffect(() => {
  const loadUser = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(
        MEMBER_ENDPOINTS.userprofile,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUser(res.data.data);
      setFormItem(res.data.data);
     

setPreview(imageUrl);
      // backup
      localStorage.setItem("mockUser", JSON.stringify(res.data));
    } catch (err) {
      const local = localStorage.getItem("mockUser");
      if (local) setUser(JSON.parse(local));
    }
  };

  loadUser();
}, []);
  // Change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormItem(prev => ({ ...prev, [id]: value }));
  };

  // File preview
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  // Validation
  const validateForm = () => {
    const errors = {};

    PROFILE_FIELDS.forEach(field => {
      const value = (formItem[field.id] || "").trim();

      if (field.required && !value) {
        errors[field.id] = `${field.label} is required`;
      }

      if (field.id === "email" && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errors.email = "Invalid email";
        }
      }

      if (field.id === "phone" && value) {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value)) {
          errors.phone = "Phone must be 10 digits";
        }
      }
    });

    return errors;
  };

  // Upload photo
  const handlePhotoUpload = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) return null;

    const fd = new FormData();
    fd.append("profileimage", file);

    const token = localStorage.getItem("token");

    const res = await api.post(
      MEMBER_ENDPOINTS.uploadPic,
      fd,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`
        }
      }
    );

    return res.data?.data?.profileImageUrl || null;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      let updatedUser = { ...user, ...formItem };

      if (fileRef.current?.files?.[0]) {
        const photoUrl = await handlePhotoUpload();
        if (photoUrl) updatedUser.photoUrl = photoUrl;
      }

      const token = localStorage.getItem("token");
      const payload = mapFormToApi(formItem, user);

      const res = await api.post(
        MEMBER_ENDPOINTS.updateProfile,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      updatedUser = { ...updatedUser, ...res.data };

      setUser(updatedUser);
      localStorage.setItem("mockUser", JSON.stringify(updatedUser));

      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const initials =
    `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase() || "U";

  // Group fields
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
        <p className="text-white/80 text-sm mt-1">Keep your profile updated</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Photo */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6 text-center">

          {/* IMAGE WRAPPER */}
          <div className="relative w-28 h-28 mx-auto">

            {preview ? (
              <img
                src={preview}
                className="w-28 h-28 rounded-full border-4 border-saffron-300 object-cover"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-saffron-400 to-gold flex items-center justify-center text-white text-3xl">
                {initials}
              </div>
            )}

            {/* EDIT ICON */}
            <button
              type="button"
              onClick={() => fileRef.current.click()}
              className="absolute bottom-0 right-0 bg-white shadow-md p-2 rounded-full border hover:bg-gray-100"
            >
              <Pencil size={16} />
            </button>

            {/* HIDDEN INPUT */}
            <input
              type="file"
              ref={fileRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
          </div>

          {/* UPDATE BUTTON */}
          <button
            onClick={handlePhotoUpload}
            className="mt-4 bg-saffron-500 hover:bg-saffron-600 text-white px-5 py-2 rounded-xl shadow"
          >
            Update Profile Image
          </button>
        </div>

        {/* Alerts */}
        {success && <div className="bg-green-50 text-green-700 p-3 mb-4 rounded">{success}</div>}
        {error && <div className="bg-red-50 text-red-700 p-3 mb-4 rounded">{error}</div>}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md space-y-4">

          {rows.map((row, idx) => (
            <div key={idx} className={row.length === 2 ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : ""}>
              {row.map(field => (
                <div key={field.id}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label}
                    {field.required && <span className="text-saffron-600 ml-1">*</span>}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      id={field.id}
                      placeholder={field.placeholder}
                      value={formItem[field.id]}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saffron-400 text-sm"
                    />
                  ) : (
                    <input
                      id={field.id}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formItem[field.id]}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saffron-400 text-sm"
                    />
                  )}

                  {formErrors[field.id] && (
                    <p className="text-red-500 text-xs mt-1">
                      {formErrors[field.id]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ))}

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-saffron-600 to-gold text-white font-semibold"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </form>
      </div>
    </div>
  );
}