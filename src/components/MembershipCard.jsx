import React, { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { User, MapPin, Users, Briefcase, Phone, Download, X } from "lucide-react";
import { BASE_URL } from "../config/api";

export default function MembershipCard({ profile, onClose }) {
  const cardRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const profileImageUrl = getProfileImageUrl(profile);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        quality: 1,
        pixelRatio: 3,
        cacheBust: true,
      });
      const link = document.createElement("a");
      link.download = `${(profile.fullName || "member").replace(/\s+/g, "_")}_card.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Card download failed:", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-5 sm:p-6 max-w-2xl w-full relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        <h2 className="font-display text-xl font-bold text-center text-saffron-800 mb-4">
          Your Membership Card
        </h2>

        <div className="flex flex-col items-center gap-5">
          {/* ---- CARD ---- */}
          <div
            ref={cardRef}
            className="relative w-full sm:w-[600px] rounded-2xl overflow-hidden border-4 border-saffron-600 shadow-xl bg-gradient-to-br from-saffron-50 via-saffron-100 to-saffron-200 font-body p-5"
          >
            <div className="absolute inset-2 border-2 border-gold rounded-xl pointer-events-none z-20"></div>

            {/* ---- Maa Narmada image - top right corner ---- */}
            <img
              src="/images/maa-narmada.jpg"
              alt="Maa Narmada"
              crossOrigin="anonymous"
              className="absolute top-3 right-3 w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-3 border-gold shadow-md z-10"
            />

            {/* Header */}
            <div className="relative text-center mb-4">
              <h1 className="font-devanagari text-lg font-bold text-saffron-800 leading-tight">
                अखिल भारतीय
              </h1>
              <h2 className="font-devanagari text-xl font-extrabold text-saffron-900 leading-tight">
                नार्मदीय ब्राह्मण समाज
              </h2>
              <span className="inline-block mt-2 px-4 py-1 rounded-full bg-saffron-600 text-white text-xs font-semibold tracking-wide shadow">
                सदस्यता कार्ड
              </span>
            </div>

            {/* Body */}
            <div className="relative flex gap-4">
              {/* User Photo */}
              <div className="shrink-0">
                <div className="w-24 h-28 rounded-lg overflow-hidden border-2 border-gold bg-white shadow">
                  {profileImageUrl ? (
                    <img
                      src={profileImageUrl}
                      alt={profile.fullName}
                      className="w-full h-full object-cover"
                      crossOrigin="anonymous"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-saffron-400">
                      <User size={36} />
                    </div>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="flex-1 space-y-1.5 text-xs sm:text-sm">
                <DetailRow icon={<User size={13} />} label="नाम" value={profile.fullName} />
                <DetailRow icon={<MapPin size={13} />} label="वर्तमान शहर" value={profile.presentCity} />
                <DetailRow icon={<Users size={13} />} label="गोत्र" value={profile.gotra} />
                <DetailRow icon={<Briefcase size={13} />} label="व्यवसाय" value={profile.profession} />
                <DetailRow icon={<MapPin size={13} />} label="मूल निवास" value={profile.nativePlace} />
                <DetailRow icon={<Phone size={13} />} label="फ़ोन" value={profile.phone} />
              </div>
            </div>

            {/* Footer */}
            <div className="relative mt-4 pt-2 border-t border-gold/50 text-center">
              <p className="font-devanagari text-[10px] text-saffron-800 font-medium">
                नर्मदा परिक्रमा, हमारी पहचान – एकता, सेवा, संस्कार और सम्मान
              </p>
            </div>
          </div>

          {/* ---- DOWNLOAD BUTTON ---- */}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-narmada-600 hover:bg-narmada-700 text-white font-medium shadow-md transition disabled:opacity-60"
          >
            <Download size={18} />
            {downloading ? "तैयार हो रहा है..." : "Download Certificate"}
          </button>
        </div>
      </div>
    </div>
  );
}

function getProfileImageUrl(data) {
  const imageData = data?.data || data || {};
  const imagePath =
    imageData.photoUrl ||
    imageData.PhotoUrl ||
    imageData.profileImageUrl ||
    imageData.ProfileImageUrl ||
    imageData.profileImage ||
    imageData.ProfileImage ||
    imageData.profileimage ||
    imageData.Profileimage ||
    imageData.avatarUrl ||
    imageData.AvatarUrl;

  if (!imagePath || imagePath.startsWith("data:") || imagePath.startsWith("blob:")) {
    return imagePath;
  }

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  const normalizedPath = imagePath.replace(/\\/g, "/").replace(/^\/+/, "");
  const backendOrigin = BASE_URL.replace(/\/api\/?$/, "");

  return `${backendOrigin}/${normalizedPath}`;
}

function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-saffron-600">{icon}</span>
      <span className="font-devanagari text-saffron-700 font-medium min-w-[80px]">
        {label}
      </span>
      <span className="text-gray-700">:</span>
      <span className="text-gray-800 font-medium truncate">{value || "-"}</span>
    </div>
  );
}