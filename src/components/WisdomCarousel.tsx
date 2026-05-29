"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { wisdomSnippets } from "@/lib/data";

export default function WisdomCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % wisdomSnippets.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  const snippet = wisdomSnippets[current];

  return (
    <div className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-dark via-charcoal to-charcoal-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="text-xs tracking-[0.3em] text-gold uppercase">
            Wisdom Snippets
          </span>
        </motion.div>

        <div className="min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={snippet.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="space-y-6"
            >
              <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-ivory/90 leading-relaxed italic">
                &ldquo;{snippet.text}&rdquo;
              </p>
              <p className="text-sm tracking-wider text-gold">
                {snippet.reference}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-2 mt-10">
          {wisdomSnippets.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-2 bg-gold"
                  : "w-2 h-2 bg-ivory/20 hover:bg-ivory/40"
              }`}
              aria-label={`Go to wisdom snippet ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
