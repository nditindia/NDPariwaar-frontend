import React from "react";
import { ShieldAlert, PhoneCall, X } from "lucide-react";

const EmergencyPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/40 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-[fadeIn_.3s_ease]">

        {/* Header */}
        <div className="bg-gradient-to-r from-orange-700 via-orange-600 to-amber-500 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 animate-pulse" />
            <div>
              <h2 className="font-bold text-lg">
                आपातकालीन सेवा
              </h2>
              <p className="text-sm text-orange-100">
                Emergency Support
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-1 hover:bg-white/20"
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <PhoneCall className="h-8 w-8 text-red-600" />
          </div>

          <h3 className="text-xl font-bold text-orange-700">
            नार्मदीय संकट मोचन
          </h3>

          <p className="mt-2 text-gray-600">
            आपातकालीन सेवा हेतु निम्न नंबरों पर संपर्क करें।
          </p>

          {/* Contact Numbers */}
          <div className="mt-6 space-y-3">

            <a
              href="tel:9827031968"
              className="block rounded-xl border border-orange-200 bg-orange-50 py-3 font-semibold text-orange-700 hover:bg-orange-100"
            >
              📞 9827031968
            </a>

            <a
              href="tel:9826017660"
              className="block rounded-xl border border-orange-200 bg-orange-50 py-3 font-semibold text-orange-700 hover:bg-orange-100"
            >
              📞 9826017660
            </a>

            <a
              href="tel:8719924981"
              className="block rounded-xl border border-orange-200 bg-orange-50 py-3 font-semibold text-orange-700 hover:bg-orange-100"
            >
              📞 8719924981
            </a>

          </div>

          <div className="mt-6 rounded-lg bg-red-50 border border-red-200 p-3">
            <p className="text-sm text-red-700 font-medium">
              कृपया केवल वास्तविक आपातकालीन स्थिति में ही संपर्क करें।
            </p>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full rounded-xl bg-orange-600 py-3 font-semibold text-white hover:bg-orange-700 transition"
          >
            बंद करें
          </button>

        </div>
      </div>
    </div>
  );
};

export default EmergencyPopup;