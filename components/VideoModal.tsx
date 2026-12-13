"use client";
import React from "react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  youtubeId: string;
}

export default function VideoModal({ isOpen, onClose, youtubeId }: VideoModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-emerald-500/30"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-black/70 hover:bg-emerald-600 text-white w-9 h-9 rounded-full flex items-center justify-center transition"
          aria-label="Close video"
        >
          ✕
        </button>

        <iframe
          className="w-full h-full"
         src={"https://youtube-nocookie.com"/embed/ + youtubeId + "?autoplay=1&rel=0"}
          title="AFGI Global Vision"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
