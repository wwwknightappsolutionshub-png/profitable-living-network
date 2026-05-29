"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPlay, FiMaximize2 } from "react-icons/fi";

interface FloatingPlayerProps {
  videoId: string;
  title: string;
  onClose: () => void;
}

export default function FloatingPlayer({
  videoId,
  title,
  onClose,
}: FloatingPlayerProps) {
  const [minimized, setMinimized] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        drag
        dragConstraints={{ top: -400, bottom: 0, left: -600, right: 0 }}
        className={`fixed bottom-6 right-6 z-50 rounded-lg overflow-hidden shadow-2xl shadow-black/50 border border-gold/20 ${
          minimized ? "w-72" : "w-96"
        }`}
      >
        <div className="bg-charcoal-dark flex items-center justify-between px-3 py-2">
          <span className="text-xs text-ivory/70 truncate mr-2">{title}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMinimized(!minimized)}
              className="p-1 text-ivory/50 hover:text-ivory transition-colors"
              aria-label={minimized ? "Expand player" : "Minimize player"}
            >
              {minimized ? <FiMaximize2 size={12} /> : <FiPlay size={12} />}
            </button>
            <button
              onClick={onClose}
              className="p-1 text-ivory/50 hover:text-red-400 transition-colors"
              aria-label="Close player"
            >
              <FiX size={12} />
            </button>
          </div>
        </div>
        {!minimized && (
          <div className="aspect-video bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
