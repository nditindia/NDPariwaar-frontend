import { AlertTriangle } from "lucide-react";

const EmergencyButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-[9999]
      flex items-center gap-2
      bg-red-600 hover:bg-red-700
      text-white
      px-5 py-3
      rounded-full
      shadow-2xl
      animate-pulse
      transition-all duration-300"
    >
      <AlertTriangle size={24} />
      <span className="font-semibold hidden md:block">
        आपातकालीन नार्मदीय संकट मोचन
      </span>
    </button>
  );
};

export default EmergencyButton;