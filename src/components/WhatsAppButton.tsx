"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show the button after scrolling down 300px
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    // Initial check
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-20 lg:bottom-6 right-6 z-50 flex items-center gap-3"
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="hidden md:block bg-surface border border-border/80 px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-xl backdrop-blur-md whitespace-nowrap"
              >
                Chat on WhatsApp
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Button */}
          <motion.a
            href="https://wa.me/923095693653"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="relative w-14 h-14 rounded-full flex items-center justify-center text-white bg-gradient-to-br from-[#25D366] to-[#128C7E] shadow-[0_8px_30px_rgb(37,211,102,0.3)] hover:shadow-[0_8px_30px_rgb(37,211,102,0.6)] cursor-pointer outline-none border-none overflow-visible"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Pulsing Ripple outer rings */}
            <span className="absolute -inset-2 rounded-full bg-[#25D366]/10 animate-ping pointer-events-none" />
            <span className="absolute -inset-4 rounded-full bg-[#25D366]/5 animate-pulse pointer-events-none" />
            
            <FaWhatsapp size={28} className="relative z-10 filter drop-shadow-md" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
