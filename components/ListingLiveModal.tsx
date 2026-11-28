"use client";

// ✅ Props ki types define kar di
interface ListingLiveModalProps {
  show: boolean;
  onClose: () => void;
}

export default function ListingLiveModal({ show, onClose }: ListingLiveModalProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl animate-[popIn_0.4s_ease]">
        
        {/* Zunlly Logo */}
        <img
          src="/logo.png"
          alt="Zunlly"
          className="w-28 mx-auto mb-6"
        />

        {/* Heading */}
        <h2 className="text-2xl font-bold text-green-600 mb-2">
          🎉 Your Listing is Live!
        </h2>

        {/* Message */}
        <p className="text-gray-600 text-sm mb-8">
          Aapki listing successfully publish ho gayi hai aur ab live hai.
        </p>

        {/* Button */}
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3.5 rounded-full font-bold hover:scale-105 transition-transform"
        >
          Great, Thanks!
        </button>
      </div>
    </div>
  );
}