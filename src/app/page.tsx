"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameLoader } from "../components/GameLoader";
import { GameBoard } from "../components/GameBoard";
import { Navigation } from "../components/Navigation";
import { AboutView } from "../components/content/AboutView";
import { PortfolioView } from "../components/content/PortfolioView";
import { ContactView } from "../components/content/ContactView";

type ViewState = "loading" | "game" | "about" | "portfolio" | "contact";

const gymScreenshots = [
  "/gymnexus_ss_1.png",
  "/gymnexus_ss_2.png",
  "/gymnexus_ss_3.png",
  "/gymnexus_ss_4.png",
  "/gymnexus_ss_5.png",
  "/gymnexus_ss_6.png",
  "/gymnexus_ss_7.png",
  "/gymnexus_ss_8.png",
  "/gymnexus_ss_9.png",
];

export default function Home() {
  const [view, setView] = useState<ViewState>("loading");
  const [gymSsIdx, setGymSsIdx] = useState(0);
  const [isScreenshotOpen, setIsScreenshotOpen] = useState(false);

  useEffect(() => {
    if (gymSsIdx >= gymScreenshots.length) {
      setGymSsIdx(0);
    }
  }, [gymSsIdx]);

  return (
    <main className="w-full min-h-screen relative overflow-x-hidden custom-cursor">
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
          <Navigation currentPage={view} onNavigate={(page) => { setView(page); setIsScreenshotOpen(false); }} />

          {/* Draggable/Animated Page Panel */}
          <div className={`w-full transition-all duration-300 flex items-center justify-center ${view === "portfolio" && isScreenshotOpen ? "max-w-6xl" : "max-w-5xl"}`}>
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
                    <GameBoard onSelectFolder={(folder) => { setView(folder); setIsScreenshotOpen(false); }} />
                  </div>
                )}

                {view === "about" && (
                  <div className="w-full bg-white neo-border neo-shadow-lg rounded-lg p-2 md:p-6 min-h-[500px]">
                    <div className="flex gap-1.5 px-3 py-2 border-b-2 border-black/5 mb-4 md:mb-6 -mx-2 -mt-2 md:-mx-6 md:-mt-6 bg-neutral-50 rounded-t-lg items-center">
                      <div
                        onClick={() => setView("game")}
                        className="w-3 h-3 rounded-full bg-[#ff8080] border border-black cursor-pointer hover:bg-[#ff4d4d] transition-colors"
                        title="Close window"
                      />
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
                  <div className="w-full flex flex-col lg:flex-row gap-6 items-start justify-center transition-all duration-300">
                    <div className={`bg-white neo-border neo-shadow-lg rounded-lg p-2 md:p-6 min-h-[500px] transition-all duration-300 ${isScreenshotOpen ? "w-full lg:w-[60%] shrink-0" : "w-full"}`}>
                      {/* Window Controls Decorator */}
                      <div className="flex gap-1.5 px-3 py-2 border-b-2 border-black/5 mb-4 md:mb-6 -mx-2 -mt-2 md:-mx-6 md:-mt-6 bg-neutral-50 rounded-t-lg items-center">
                        <div
                          onClick={() => {
                            setView("game");
                            setIsScreenshotOpen(false);
                          }}
                          className="w-3 h-3 rounded-full bg-[#ff8080] border border-black cursor-pointer hover:bg-[#ff4d4d] transition-colors"
                          title="Close window"
                        />
                        <div className="w-3 h-3 rounded-full bg-[#ffd54f] border border-black" />
                        <div className="w-3 h-3 rounded-full bg-[#4dff4d] border border-black" />
                        <span className="font-pixel text-[8px] text-neutral-400 ml-3 uppercase tracking-wider">
                          portfolio_manager.exe
                        </span>
                      </div>
                      <PortfolioView gymSsIdx={gymSsIdx} setGymSsIdx={setGymSsIdx} isScreenshotOpen={isScreenshotOpen} setIsScreenshotOpen={setIsScreenshotOpen} />
                    </div>

                    {isScreenshotOpen && (
                      <div className="w-full lg:w-[38%] bg-white neo-border neo-shadow-lg rounded-lg p-2 md:p-4 min-h-[400px] lg:min-h-[500px] flex flex-col transition-all duration-300 shrink-0">
                        {/* Screenshot Window Header */}
                        <div className="flex gap-1.5 px-3 py-2 border-b-2 border-black/5 mb-4 -mx-2 -mt-2 md:-mx-4 md:-mt-4 bg-neutral-50 rounded-t-lg items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <div
                              onClick={() => setIsScreenshotOpen(false)}
                              className="w-3 h-3 rounded-full bg-[#ff8080] border border-black cursor-pointer hover:bg-[#ff4d4d] transition-colors"
                              title="Close window"
                            />
                            <div className="w-3 h-3 rounded-full bg-[#ffd54f] border border-black" />
                            <div className="w-3 h-3 rounded-full bg-[#4dff4d] border border-black" />
                            <span className="font-pixel text-[8px] text-neutral-400 ml-3 uppercase tracking-wider">
                              gymnexus_screenshot_{gymSsIdx + 1}.png
                            </span>
                          </div>
                          <span className="font-pixel text-[8px] text-neutral-400">
                            {gymSsIdx + 1} / {gymScreenshots.length}
                          </span>
                        </div>
                        {/* Body showing the enlarged screenshot with white background and back/forward navigation */}
                        <div className="flex-1 flex flex-col justify-center items-center p-2 relative">
                          <img
                            src={gymScreenshots[gymSsIdx]}
                            alt={`GymNexus Screenshot ${gymSsIdx + 1}`}
                            className="w-full h-auto object-contain max-h-[300px] lg:max-h-[360px] neo-border rounded shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                          />
                          
                          <div className="flex gap-3 mt-6 justify-center items-center w-full select-none">
                            <button
                              onClick={() => setGymSsIdx((prev) => (prev - 1 + gymScreenshots.length) % gymScreenshots.length)}
                              className="px-3.5 py-1.5 bg-white neo-btn flex items-center justify-center font-pixel text-[8px] hover:bg-neutral-100 cursor-pointer"
                            >
                              ◀ BACKWARD
                            </button>
                            <button
                              onClick={() => setGymSsIdx((prev) => (prev + 1) % gymScreenshots.length)}
                              className="px-3.5 py-1.5 bg-white neo-btn flex items-center justify-center font-pixel text-[8px] hover:bg-neutral-100 cursor-pointer"
                            >
                              FORWARD ▶
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {view === "contact" && (
                  <div className="w-full bg-white neo-border neo-shadow-lg rounded-lg p-2 md:p-6 min-h-[500px]">
                    <div className="flex gap-1.5 px-3 py-2 border-b-2 border-black/5 mb-4 md:mb-6 -mx-2 -mt-2 md:-mx-6 md:-mt-6 bg-neutral-50 rounded-t-lg items-center">
                      <div
                        onClick={() => setView("game")}
                        className="w-3 h-3 rounded-full bg-[#ff8080] border border-black cursor-pointer hover:bg-[#ff4d4d] transition-colors"
                        title="Close window"
                      />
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
