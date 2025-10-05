// src/components/microgravity/VideoOverlay.jsx
import React from "react";

export default function VideoOverlay({ videoUrl, title, onClose }) {
  if (!videoUrl) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[9999]"
      onClick={onClose}
    >
      <div
        className="relative bg-slate-900 border border-slate-700 rounded-2xl p-4 shadow-2xl max-w-4xl w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white text-2xl hover:text-red-400 transition"
        >
          ✖
        </button>
        <h2 className="text-center text-sky-300 text-xl font-semibold mb-4">
          {title}
        </h2>
        <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg">
          <iframe
            src={`${videoUrl}?autoplay=1`}
            title={title}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
