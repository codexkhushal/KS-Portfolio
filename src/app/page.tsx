"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameLoader } from "../components/GameLoader";
import { GameBoard } from "../components/GameBoard";
import { Navigation } from "../components/Navigation";
import { AboutView } from "../components/content/AboutView";
import { PortfolioView } from "../components/content/PortfolioView";
import { ContactView } from "../components/content/ContactView";

type ViewState = "loading" | "game" | "about" | "portfolio" | "contact";

export default function Home() {
  const [view, setView] = useState<ViewState>("loading");

  return (
    <main className="w-full min-h-screen relative overflow-x-hidden">
      {/* 1. Loading Screen overlay */}
      <AnimatePresence>
        {view === "loading" && (
          <GameLoader key="loader" onComplete={() => setView("game")} />
        )}
      </AnimatePresence>

      {/* 2. Main content viewport */}
      {view !== "loading" && (
        <div className="w-full min-h-screen dot-grid flex flex-col items-center justify-center py-6 md:py-20 px-4 md:px-8 relative selection:bg-[#d5a6ff] selection:text-black">
          
          {/* Floating Navigation Menu */}
          <Navigation currentPage={view} onNavigate={(page) => setView(page)} />

          {/* Draggable/Animated Page Panel */}
          <div className="w-full max-w-5xl flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="w-full flex justify-center"
              >
                {view === "game" && (
                  <div className="w-full max-w-5xl">
                    <GameBoard onSelectFolder={(folder) => setView(folder)} />
                  </div>
                )}

                {view === "about" && (
                  <div className="w-full bg-white neo-border neo-shadow-lg rounded-lg p-2 md:p-6 min-h-[500px]">
                    {/* Window Controls Decorator */}
                    <div className="hidden md:flex gap-1.5 px-4 py-2 border-b-2 border-black/5 mb-6 -mx-6 -mt-6 bg-neutral-50 rounded-t-lg items-center">
                      <div className="w-3 h-3 rounded-full bg-[#ff8080] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#ffd54f] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#4dff4d] border border-black" />
                      <span className="font-pixel text-[8px] text-neutral-400 ml-3 uppercase tracking-wider">
                        about_me.txt
                      </span>
                    </div>
                    <AboutView />
                  </div>
                )}

                {view === "portfolio" && (
                  <div className="w-full bg-white neo-border neo-shadow-lg rounded-lg p-2 md:p-6 min-h-[500px]">
                    {/* Window Controls Decorator */}
                    <div className="hidden md:flex gap-1.5 px-4 py-2 border-b-2 border-black/5 mb-6 -mx-6 -mt-6 bg-neutral-50 rounded-t-lg items-center">
                      <div className="w-3 h-3 rounded-full bg-[#ff8080] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#ffd54f] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#4dff4d] border border-black" />
                      <span className="font-pixel text-[8px] text-neutral-400 ml-3 uppercase tracking-wider">
                        portfolio_manager.exe
                      </span>
                    </div>
                    <PortfolioView />
                  </div>
                )}

                {view === "contact" && (
                  <div className="w-full bg-white neo-border neo-shadow-lg rounded-lg p-2 md:p-6 min-h-[500px]">
                    {/* Window Controls Decorator */}
                    <div className="hidden md:flex gap-1.5 px-4 py-2 border-b-2 border-black/5 mb-6 -mx-6 -mt-6 bg-neutral-50 rounded-t-lg items-center">
                      <div className="w-3 h-3 rounded-full bg-[#ff8080] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#ffd54f] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#4dff4d] border border-black" />
                      <span className="font-pixel text-[8px] text-neutral-400 ml-3 uppercase tracking-wider">
                        contact_terminal.sh
                      </span>
                    </div>
                    <ContactView />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}
    </main>
  );
}
