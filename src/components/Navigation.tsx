import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

interface NavigationProps {
  currentPage: "game" | "about" | "portfolio" | "contact";
  onNavigate: (page: "game" | "about" | "portfolio" | "contact") => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Home", value: "game" as const },
    { label: "About Me", value: "about" as const },
    { label: "Portfolio", value: "portfolio" as const },
    { label: "Contact Me", value: "contact" as const },
  ];

  return (
    <div className="fixed top-6 right-6 z-40 flex flex-col items-end gap-3 select-none custom-cursor">
      {/* Floating Purple Navigate Pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-5 py-2.5 bg-[#d5a6ff] neo-btn rounded-full font-bold text-xs uppercase tracking-wider text-black flex items-center gap-2"
      >
        <span>navigate</span>
        {isOpen ? <X size={14} className="stroke-[3px]" /> : <Menu size={14} className="stroke-[3px]" />}
      </button>

      {/* Expanded Yellow Menu Stack */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="flex flex-col gap-2 mt-1"
          >
            {menuItems.map((item) => {
              // Highlight the current active page by styling it slightly differently or keeping outline thick
              const isActive = currentPage === item.value;
              return (
                <motion.button
                  key={item.value}
                  onClick={() => {
                    onNavigate(item.value);
                    setIsOpen(false);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-2 bg-[#ffe58f] neo-btn rounded-full font-bold text-xs tracking-wide text-black text-right ${
                    isActive ? "ring-2 ring-black bg-[#ffd54f]" : ""
                  }`}
                >
                  {item.label}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
