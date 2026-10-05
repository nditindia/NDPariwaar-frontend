import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../hooks/useAuth";
import api from "../utils/apiClient";
import { BASE_URL, MEMBER_ENDPOINTS } from "../config/api";
import { Pencil } from "lucide-react";
import Professions from "../components/Professions.json";
import MembershipCard from "../components/MembershipCard";

// ── Profile fields ─────────────────────────────────
const PROFILE_FIELDS = [
  { id: "firstName", label: "First Name", type: "text", placeholder: "Enter First Name", required: true, half: false },
  { id: "lastName", label: "Last Name", type: "text", placeholder: "Enter Last Name", required: true, half: false },

  { id: "goutra", label: "Goutra", type: "text", placeholder: "Enter Goutra", required: true, half: true },
  { id: "profession", label: "Profession", type: "text", placeholder: "Enter Profession", required: true, half: true },

  { id: "nativePlace", label: "Native Place", type: "text", placeholder: "Enter Native Place", required: true, half: true },
  { id: "ikai", label: "IKAI", type: "text", placeholder: "Enter IKAI", required: true, half: true },

  { id: "city", label: "City", type: "text", placeholder: "Enter City", required: true, half: true },
  { id: "district", label: "District", type: "text", placeholder: "Enter District", required: true, half: true },

  { id: "state", label: "State", type: "text", placeholder: "Enter State", half: true },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "Enter Phone Number", half: true },

  { id: "email", label: "Email", type: "email", placeholder: "Enter Email", required: true, half: false },

  { id: "shortBio", label: "Short Bio", type: "textarea", placeholder: "Enter Short Bio", half: false },
  { id: "skills", label: "Skills", type: "text", placeholder: "Enter Skills", half: false },

  // BUSINESS OPTION
  { id: "IsBusiness", label: "Is Business", type: "checkbox", half: false },

  // BUSINESS FIELDS
  { id: "businessName", label: "Business Name", type: "text", placeholder: "Enter Business Name", half: true },
  { id: "businessType", label: "Business Type", type: "text", placeholder: "Enter Business Type", half: true },

  { id: "address", label: "Address", type: "textarea", placeholder: "Enter Address", half: false },
  { id: "services", label: "Services Offered", type: "textarea", placeholder: "Enter Services Offered", half: false },

  { id: "facebook", label: "Facebook", type: "url", placeholder: "Enter Facebook link", half: true },
  { id: "instagram", label: "Instagram", type: "url", placeholder: "Enter Instagram link", half: true },

  { id: "linkedin", label: "LinkedIn", type: "url", placeholder: "Enter LinkedIn link", half: true },
  { id: "website", label: "Website", type: "url", placeholder: "Enter Website link", half: true }
];

const INITIAL_FORM = Object.fromEntries(
  PROFILE_FIELDS.map(f => [
    f.id,
    f.type === "checkbox" ? false : ""
  ])
);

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

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const fileRef = useRef(null);
  const [showCard, setShowCard] = useState(false);
  const [formItem, setFormItem] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const [selectedImageFile, setSelectedImageFile] = useState(null);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const getProfileImageUrl = (data, fallback = "") => {
    const imageData = data?.data || data || {};
    const imagePath =
      imageData.photoUrl ||
      imageData.profileImageUrl ||
      imageData.profileImage ||
      imageData.profileimage ||
      imageData.avatarUrl ||
      fallback;

    if (!imagePath || imagePath.trim().toLowerCase() === "string") {
      return "";
    }

    if (imagePath.startsWith("data:") || imagePath.startsWith("blob:")) {
      return imagePath;
    }

    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    const normalizedPath = imagePath.replace(/\\/g, "/").replace(/^\/+/, "");
    const backendOrigin = BASE_URL.replace(/\/api\/?$/, "");

    return `${backendOrigin}/${normalizedPath}`;
  };

  const mapFormToApi = (formItem, user) => {
    const profileImageUrl = getProfileImageUrl(user);

    return {
      firstName: formItem.firstName,
      lastName: formItem.lastName,
      goutra: formItem.goutra || "",

      profileImageUrl,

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
      bio: formItem.shortBio || "",
      skills: formItem.skills || "",

      servicesOffered: formItem.services || "",

      facebookUrl: formItem.facebook || "",
      twitterUrl: "",
      linkedInUrl: formItem.linkedin || "",
      instagramUrl: formItem.instagram || "",
      personalWebsite: formItem.website || "",

      businessName: formItem.businessName || "",
      businessType: formItem.businessType || "",

      avatarUrl: profileImageUrl
    };
  };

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

        // Backend response me photoUrl na ho to purani local (base64) photo bachaye rakho
        const localSaved = localStorage.getItem("mockUser");
        const localParsed = localSaved ? JSON.parse(localSaved) : null;

        const responseUser = res.data.data || {};
        const photoUrl = getProfileImageUrl(responseUser, localParsed?.photoUrl || null);
        const mergedUser = {
          ...responseUser,
          photoUrl,
          profileImage: photoUrl,
          profileimage: photoUrl,
        };

        setUser(mergedUser);

        setFormItem({
          ...INITIAL_FORM,
          ...mergedUser
        });

        if (mergedUser.photoUrl) {
          setPreview(mergedUser.photoUrl);
        }

        localStorage.setItem("mockUser", JSON.stringify(mergedUser));
      } catch (err) {
        const local = localStorage.getItem("mockUser");

        if (local) {
          const parsed = JSON.parse(local);
          setUser(parsed);
          setFormItem({
            ...INITIAL_FORM,
            ...parsed
          });

          const photoUrl = getProfileImageUrl(parsed);

          if (photoUrl) {
            setPreview(photoUrl);
          }
        }
      }
    };

    loadUser();
  }, []);

  // Change
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;

    setFormItem(prev => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value
    }));
  };

  // File preview + save as base64 (localStorage me persist rahega)
  const handleFileChange = (e) => {
    if (e.target.files?.length > 1) {
      setSelectedImageFile(null);
      e.target.value = "";
      setError("Please select only one image at a time.");
      return;
    }

    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setSelectedImageFile(null);
      e.target.value = "";
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setSelectedImageFile(null);
      e.target.value = "";
      setError("Photo size should be under 1MB.");
      return;
    }

    setSelectedImageFile(file);

    const reader = new FileReader();

    reader.onload = () => {
      const base64String = reader.result;
      setPreview(base64String);
      setError("");

      const updatedUser = { ...user, photoUrl: base64String };
      setUser(updatedUser);
      localStorage.setItem("mockUser", JSON.stringify(updatedUser));
    };

    reader.onerror = () => {
      setError("Failed to read image file.");
    };

    reader.readAsDataURL(file);
  };

  // Validation
  const validateForm = () => {
    const errors = {};

    PROFILE_FIELDS.forEach(field => {
      if (field.type === "checkbox") return;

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

  // Save profile photo (updates backend & local storage)
  const handlePhotoUpload = async () => {
    if (!selectedImageFile) {
      setError("Please select a photo first.");
      return null;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = new FormData();
      payload.append("profileimage", selectedImageFile);

      const res = await api.post(
        MEMBER_ENDPOINTS.uploadPic,
        payload,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      const photoUrl = getProfileImageUrl(res.data, preview);
      const updatedUser = {
        ...user,
        photoUrl,
        profileImage: photoUrl,
        profileimage: photoUrl,
      };

      setUser(updatedUser);
      setPreview(photoUrl);
      setSelectedImageFile(null);
      localStorage.setItem("mockUser", JSON.stringify(updatedUser));

      setSuccess("Profile image saved successfully!");
      setError("");

      return updatedUser.photoUrl;
    } catch (err) {
      console.error("Photo upload error:", err);

      // Save locally if API request fails so user changes are not lost
      const updatedUser = {
        ...user,
        photoUrl: preview,
      };
      setUser(updatedUser);
      localStorage.setItem("mockUser", JSON.stringify(updatedUser));

      setSuccess("Profile image saved locally.");
      setError("");

      return updatedUser.photoUrl;
    } finally {
      setSaving(false);
    }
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

      // Photo ab sirf local (base64) me save hoti hai, backend upload nahi hota
      if (preview) {
        updatedUser.photoUrl = preview;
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

      // Agar backend response me photoUrl khali aaye to local preview wali photo bani rahe
      if (!updatedUser.photoUrl && preview) {
        updatedUser.photoUrl = preview;
      }

      setUser(updatedUser);

      localStorage.setItem(
        "mockUser",
        JSON.stringify(updatedUser)
      );

      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Failed to update profile."
      );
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
        <h1 className="font-display text-3xl font-bold">
          My Profile
        </h1>

        <p className="text-white/80 text-sm mt-1">
          Keep your profile updated
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Photo */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6 text-center">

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

            <button
              type="button"
              onClick={() => fileRef.current.click()}
              className="absolute bottom-0 right-0 bg-white shadow-md p-2 rounded-full border hover:bg-gray-100"
            >
              <Pencil size={16} />
            </button>

            <input
              type="file"
              ref={fileRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              multiple={false}
            />
          </div>

          <button
            type="button"
            onClick={handlePhotoUpload}
            disabled={saving || !selectedImageFile}
            className="mt-4 bg-saffron-500 hover:bg-saffron-600 text-white px-5 py-2 rounded-xl shadow"
          >
            {saving ? "Uploading..." : "Update Profile Image"}
          </button>

          <button
            type="button"
            onClick={() => setShowCard(true)}
            className="mt-3 ml-3 bg-narmada-600 hover:bg-narmada-700 text-white px-5 py-2 rounded-xl shadow"
          >
            Download Certificate
          </button>
        </div>

        {/* Alerts */}
        {success && (
          <div className="bg-green-50 text-green-700 p-3 mb-4 rounded">
            {success}
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-700 p-3 mb-4 rounded">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-md space-y-4"
        >

          {rows.map((row, idx) => (
            <div
              key={idx}
              className={
                row.length === 2
                  ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
                  : ""
              }
            >

              {row.map(field => {

                // HIDE BUSINESS FIELDS
                if (
                  !formItem.IsBusiness &&
                  ["businessName", "businessType", "address", "services"].includes(field.id)
                ) {
                  return null;
                }

                return (
                  <div key={field.id}>

                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.label}

                      {field.required && (
                        <span className="text-saffron-600 ml-1">*</span>
                      )}
                    </label>

                    {/* CHECKBOX */}
                    {field.type === "checkbox" ? (
                      <div className="flex px-5">
                        <input
                          id={field.id}
                          type="checkbox"
                          checked={formItem[field.id] || false}
                          onChange={handleChange}
                          className="h-5 w-5 accent-orange-500 cursor-pointer"
                        />

                      </div>

                    ) : field.id === "profession" ? (

                      <select
                        id={field.id}
                        value={formItem[field.id]}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-saffron-400 font-body text-sm"
                      >
                        <option value="">
                          All Professions
                        </option>

                        {Professions
                          .slice()
                          .sort((a, b) =>
                            a.name.localeCompare(b.name)
                          )
                          .map((p) => (
                            <option
                              key={p.id}
                              value={p.name}
                            >
                              {p.name}
                            </option>
                          ))}
                      </select>

                    ) : field.type === "textarea" ? (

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
                );
              })}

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

        {showCard && (
          <MembershipCard
            profile={{
              photoUrl:
                preview ||
                user?.photoUrl ||
                user?.PhotoUrl ||
                user?.profileImageUrl ||
                user?.ProfileImageUrl ||
                user?.profileImage ||
                user?.ProfileImage ||
                user?.avatarUrl ||
                user?.AvatarUrl,
              fullName: `${formItem.firstName} ${formItem.lastName}`.trim(),
              presentCity: formItem.city,
              gotra: formItem.goutra,
              profession: formItem.profession,
              nativePlace: formItem.nativePlace,
              phone: formItem.phone,
            }}
            onClose={() => setShowCard(false)}
          />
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