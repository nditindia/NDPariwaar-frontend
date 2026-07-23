import React, { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { User, MapPin, Users, Briefcase, Phone, Download, X } from "lucide-react";
//const narmadaImage = "/Images/NarmadajiImage1.jpeg";
export default function MembershipCard({ profile, onClose }) {
  const cardRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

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
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-2xl relative my-4">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        <h2 className="font-display text-lg sm:text-xl font-bold text-center text-saffron-800 mb-4">
          Your Membership Card
        </h2>

        <div className="flex flex-col items-center gap-5">
          <div
            ref={cardRef}
            className="
    relative
    w-full
    max-w-[520px]
    min-h-[560px]
    rounded-[24px] sm:rounded-[30px]
    overflow-hidden
    border-[3px] sm:border-[4px]
    border-orange-600
    bg-gradient-to-br
    from-orange-50
    via-yellow-50
    to-orange-100
    shadow-2xl
    p-4 sm:p-6
  "
          >
            {/* Inner Border */}
            <div className="absolute inset-2 sm:inset-3 rounded-[20px] sm:rounded-[24px] border-2 border-yellow-500 pointer-events-none"></div>

            {/* ================= HEADER ================= */}

            <div className="relative flex flex-col items-center justify-center mb-6 sm:mb-8">

              {/* Maa Narmada */}

              <div className="absolute left-0 top-0">
                <img
                  src="/images/NarmadajiImage1.jpeg"
                  alt="Maa Narmada"
                  crossOrigin="anonymous"
                  className="
          w-16 h-16
          sm:w-24 sm:h-24
          rounded-full
          border-4 border-yellow-600
          object-cover
          shadow-xl
        "
                />
              </div>

              <div className="text-center px-10 sm:px-0">

                <h2 className="font-devanagari text-base sm:text-xl font-bold text-orange-900">
                  अखिल भारतीय
                </h2>

                <h1 className="font-devanagari text-xl sm:text-3xl font-extrabold text-orange-950 leading-tight">
                  नार्मदीय ब्राह्मण समाज
                </h1>

                <div className="mt-3">
                  <span className="inline-block px-4 sm:px-6 py-2 rounded-full bg-gradient-to-r from-orange-600 to-orange-700 text-white text-xs sm:text-sm font-semibold shadow-lg">
                    सदस्यता कार्ड
                  </span>
                </div>

              </div>

            </div>

            {/* ================= BODY ================= */}

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

              {/* Member Photo */}

              <div className="flex-shrink-0">

                <div
                  className="
          w-32 h-40
          sm:w-36 sm:h-48
          md:w-40 md:h-52
          rounded-2xl
          overflow-hidden
          border-4 border-yellow-600
          bg-white
          shadow-xl
        "
                >
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={profile.fullName}
                      crossOrigin="anonymous"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-orange-400">
                      <User size={60} />
                    </div>
                  )}
                </div>

              </div>

              {/* Details */}

              <div className="flex-1 w-full flex flex-col gap-3">

                <DetailRow
                  icon={<User size={16} />}
                  label="नाम"
                  value={profile.fullName}
                />

                <DetailRow
                  icon={<MapPin size={16} />}
                  label="वर्तमान शहर"
                  value={profile.presentCity}
                />

                <DetailRow
                  icon={<Users size={16} />}
                  label="गोत्र"
                  value={profile.gotra}
                />

                <DetailRow
                  icon={<Briefcase size={16} />}
                  label="व्यवसाय"
                  value={profile.profession}
                />

                <DetailRow
                  icon={<MapPin size={16} />}
                  label="मूल निवास"
                  value={profile.nativePlace}
                />

                <DetailRow
                  icon={<Phone size={16} />}
                  label="फ़ोन"
                  value={profile.phone}
                />

              </div>

            </div>

            {/* ================= FOOTER ================= */}

            <div className="mt-6 sm:mt-8 pt-4 border-t border-orange-300">

              <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg py-2 px-3 text-center text-[10px] sm:text-xs font-semibold text-white shadow">
                नर्मदा परिक्रमा • हमारी पहचान • एकता • सेवा • संस्कार • सम्मान
              </div>

            </div>

          </div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-narmada-600 hover:bg-narmada-700 text-white font-medium shadow-md transition disabled:opacity-60"
          >
            <Download size={18} />
            {downloading ? "तैयार हो रहा है..." : "Download Certificate"}
          </button>
        </div>
      </div>
    </div>
  );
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