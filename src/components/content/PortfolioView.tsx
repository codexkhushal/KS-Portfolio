import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronRight, Layers } from "lucide-react";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  color: string;
  stats: React.ReactNode;
  url?: string;
}

interface PortfolioViewProps {
  gymSsIdx: number;
  setGymSsIdx: React.Dispatch<React.SetStateAction<number>>;
  isScreenshotOpen: boolean;
  setIsScreenshotOpen: (open: boolean) => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  gymSsIdx,
  setGymSsIdx,
  isScreenshotOpen,
  setIsScreenshotOpen,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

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

  // Simulated live counter for GymNexus
  const [gymCheckins, setGymCheckins] = useState(42);
  const [bidValue, setBidValue] = useState(290);
  const [newsFeed, setNewsFeed] = useState<string[]>([
    "Tech: Next.js 16 releases stable Turbopack compiler.",
    "Science: NASA Mars rover discovers new water channels.",
  ]);

  const addMockNews = () => {
    const alerts = [
      "Business: Global market shares reach record high.",
      "Sports: Championship finals set for next Sunday.",
      "Tech: Quantum computing breakthroughs in 2026.",
      "Science: Deep ocean exploration reveals new marine species.",
    ];
    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    setNewsFeed((prev) => [randomAlert, prev[0]]);
  };

  const projects: Project[] = [
    {
      id: "gymnexus",
      title: "GymNexus",
      subtitle: "Live SaaS Gym Management Platform",
      color: "#ffd54f", // Yellow theme
      url: "https://gymnexus-seven.vercel.app/",
      tags: ["React.js", "Spring Boot", "Java", "MySQL", "Spring Security (JWT)", "REST API"],
      description:
        "A gym management SaaS covering member lifecycle, financial ledgers, and automated profile archiving, featuring Spring cron audits, automated HTML mailers, and digital QR passes.",
      stats: (
        <div className="p-3 bg-neutral-50 neo-border rounded-lg flex flex-col gap-2 relative h-[140px] overflow-hidden justify-between select-none">
          <div className="flex justify-between items-center text-[9px] font-pixel">
            <span className="text-neutral-500">GYMNEXUS SCREENSHOTS:</span>
            <span className="text-neutral-400">{gymSsIdx + 1} / {gymScreenshots.length}</span>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-8">
            {/* Scroll Left Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setGymSsIdx((prev) => (prev - 1 + gymScreenshots.length) % gymScreenshots.length);
              }}
              className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-white neo-btn flex items-center justify-center font-pixel text-[8px] z-20 hover:bg-neutral-100 cursor-pointer"
            >
              ◀
            </button>

            {/* Stack container */}
            <div className="relative w-full h-[80px] flex items-center justify-center">
              {gymScreenshots.map((src, i) => {
                const relativeIdx = (i - gymSsIdx + gymScreenshots.length) % gymScreenshots.length;
                
                // Only render top 3 cards in the stack for visual clarity & performance
                if (relativeIdx >= 3) return null;
                
                const isFront = relativeIdx === 0;

                // Rotations and offsets for stack effect
                const rotateDeg = relativeIdx === 0 ? 0 : relativeIdx === 1 ? 4 : -4;
                const translateVal = relativeIdx === 0 ? "0px" : relativeIdx === 1 ? "4px" : "-4px";
                const scaleVal = relativeIdx === 0 ? 1 : relativeIdx === 1 ? 0.92 : 0.85;
                const zIndexVal = 10 - relativeIdx;

                return (
                  <div
                    key={src}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isFront) {
                        setIsScreenshotOpen(!isScreenshotOpen);
                      }
                    }}
                    style={{
                      transform: `scale(${scaleVal}) rotate(${rotateDeg}deg) translateY(${translateVal})`,
                      zIndex: zIndexVal,
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      cursor: isFront ? "pointer" : "default",
                    }}
                    className={`absolute w-[140px] h-[75px] bg-neutral-900 border border-black rounded shadow-[2px_2px_0px_0px_#000] overflow-hidden ${
                      isFront ? "hover:scale-105 active:scale-95" : "brightness-50"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`GymNexus SS ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}
            </div>

            {/* Scroll Right Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setGymSsIdx((prev) => (prev + 1) % gymScreenshots.length);
              }}
              className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-white neo-btn flex items-center justify-center font-pixel text-[8px] z-20 hover:bg-neutral-100 cursor-pointer"
            >
              ▶
            </button>
          </div>
        </div>
      ),
    },
    {
      id: "campuskart",
      title: "CampusKart",
      subtitle: "Student Bid & Trade Marketplace",
      color: "#d5a6ff", // Purple theme
      tags: ["React.js", "Spring Boot", "MySQL", "WebSockets", "REST API"],
      description:
        "A college marketplace enabling peer-to-peer exchange, built with a layered Spring Boot architecture, REST APIs, real-time chat via WebSockets, and secure trade verification.",
      stats: (
        <div className="p-4 bg-neutral-50 neo-border rounded-lg flex flex-col gap-3">
          <div className="flex justify-between items-center text-[10px] font-pixel">
            <span className="text-neutral-500">ITEM: MacBook Pro M2</span>
            <span className="text-neutral-400">3 Bids</span>
          </div>
          <div className="bg-white p-3 neo-border flex justify-between items-center">
            <div>
              <div className="text-[8px] font-pixel text-neutral-400">CURRENT PRICE:</div>
              <div className="text-sm font-bold font-pixel">${bidValue}</div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setBidValue((b) => b + 10);
              }}
              className="px-3 py-1.5 bg-[#d5a6ff] neo-btn font-pixel text-[9px] text-black"
            >
              BID +$10
            </button>
          </div>
        </div>
      ),
    },
    {
      id: "truewire",
      title: "TrueWire",
      subtitle: "Lightweight News API Platform",
      color: "#ff8080", // Red theme
      tags: ["HTML5", "CSS", "JavaScript", "News API"],
      description:
        "A lightweight news feed fetching live headlines across 8+ categories. Lazy-renders cards on selection to maintain a load under 50 KB with zero framework dependency.",
      stats: (
        <div className="p-4 bg-neutral-50 neo-border rounded-lg flex flex-col gap-3 h-[105px] overflow-hidden">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-pixel text-neutral-500">NEWS API FETCH:</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                addMockNews();
              }}
              className="px-2 py-0.5 bg-neutral-200 neo-border text-[8px] font-pixel hover:bg-neutral-300"
            >
              REFRESH FEED
            </button>
          </div>
          <div className="space-y-1.5 overflow-hidden text-[9px] font-sans">
            {newsFeed.slice(0, 2).map((feed, i) => (
              <div key={i} className="flex gap-2 text-neutral-600 truncate">
                <span className="text-[#ff8080] font-bold">●</span>
                <span className="truncate">{feed}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "portfolio-site",
      title: "Interactive SDE Portfolio",
      subtitle: "Retro OS-Style Developer Portfolio",
      color: "#4d88ff", // Blue theme
      tags: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
      description:
        "A game-style SDE portfolio designed to simulate a desktop operating system environment. Features responsive coordinates bounds checking, interactive avatar dragging, preloaded sprite assets, and zero layout overflow.",
      stats: (
        <div className="p-4 bg-neutral-50 neo-border rounded-lg flex flex-col gap-3">
          <div className="flex justify-between items-center text-[10px] font-pixel">
            <span className="text-neutral-500">HOST STATUS:</span>
            <span className="px-2 py-0.5 bg-[#22c55e] text-white text-[9px] font-pixel rounded-full animate-pulse">
              ACTIVE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center text-[9px] font-pixel">
            <div className="bg-white p-2 neo-border">
              <div className="text-neutral-400 text-[8px] mb-1">LOAD SPEED</div>
              <div className="text-xs font-bold text-green-600">323ms</div>
            </div>
            <div className="bg-white p-2 neo-border">
              <div className="text-neutral-400 text-[8px] mb-1">FPS RATE</div>
              <div className="text-xs font-bold text-blue-600">60 FPS</div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const cycleStack = () => {
    setActiveIdx((prev) => (prev + 1) % projects.length);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-3 py-6 md:px-6 md:py-16 select-none custom-cursor flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-between">
      
      {/* Left Column: Warped Name Logo & Bio highlights */}
      <div className="w-full md:w-[45%] flex flex-col justify-center items-center md:items-start text-center md:text-left">
        <svg
          viewBox="0 0 420 120"
          width="100%"
          className="max-w-[340px] md:max-w-[380px] drop-shadow-[4px_4px_0px_rgba(213,166,255,0.7)]"
        >
          <defs>
            <path id="wavyPath" d="M 10,65 Q 110,15 210,65 T 410,65" fill="none" />
          </defs>
          <text className="font-pixel text-[24px] font-bold tracking-tight fill-black">
            <textPath href="#wavyPath" startOffset="50%" textAnchor="middle">
              KHUSHAL SHARMA
            </textPath>
          </text>
        </svg>

        <p className="font-sans text-sm md:text-base text-neutral-500 mt-6 max-w-sm leading-relaxed">
          Cycle through the stacked browser windows to interact with simulated live features of my flagship SaaS projects.
        </p>

        {/* Stack Cycle Button */}
        <button
          onClick={cycleStack}
          className="mt-8 px-6 py-3 bg-white neo-btn flex items-center gap-3 font-pixel text-xs text-black"
        >
          <Layers size={14} />
          <span>CYCLE PROJECT STACK</span>
        </button>
      </div>

      {/* Right Column: Isometric Stacked Browser Windows */}
      <div className="w-full md:w-[50%] flex flex-col items-center">
        <div className="relative w-full max-w-md h-[380px] sm:h-[430px] flex items-center justify-center">
          
          <span className="absolute top-0 right-4 font-pixel text-[9px] text-neutral-400 uppercase tracking-widest">
            the room of unfinished things
          </span>

          <AnimatePresence mode="popLayout">
            {projects.map((proj, idx) => {
              // Calculate index relative to the active index
              const relativeIdx = (idx - activeIdx + projects.length) % projects.length;
              const isFront = relativeIdx === 0;

              // Hide cards that are far back to optimize rendering
              if (relativeIdx > 2) return null;

              return (
                <motion.div
                  key={proj.id}
                  onClick={() => {
                    if (!isFront) {
                      setActiveIdx(idx);
                    }
                  }}
                  style={{
                    zIndex: 10 - relativeIdx,
                  }}
                  animate={{
                    y: -relativeIdx * 20,
                    scale: 1 - relativeIdx * 0.04,
                    opacity: 1 - relativeIdx * 0.25,
                    rotateX: 10, // Slight perspective angle
                    rotateY: -5,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className={`absolute w-full max-w-[380px] bg-white neo-border neo-shadow-lg rounded-t-lg overflow-hidden ${
                    isFront ? "cursor-default" : "cursor-pointer hover:-translate-y-1 hover:brightness-95"
                  }`}
                >
                  {/* Browser Header Bar */}
                  <div className="h-9 bg-neutral-100 border-b-[3px] border-black px-3 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#ff8080] neo-border shrink-0" />
                      <div className="w-3.5 h-3.5 rounded-full bg-[#ffd54f] neo-border shrink-0" />
                      <div className="w-3.5 h-3.5 rounded-full bg-[#4dff4d] neo-border shrink-0" />
                    </div>
                    <span className="font-pixel text-[8px] text-neutral-400 truncate max-w-[150px]">
                      {proj.id}.sys
                    </span>
                    <div className="w-4" /> {/* Spacer */}
                  </div>

                  {/* Browser Body Panel */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between min-h-[260px] sm:min-h-[300px]">
                    <div>
                      {/* Project Header */}
                      <span className="font-pixel text-[8px] text-neutral-400 uppercase">
                        PROJECT_FILE_v1.0
                      </span>
                      <div className="flex items-center justify-between mt-1">
                        <h3 className="font-sans font-extrabold text-2xl text-black">
                          {proj.title}
                        </h3>
                        {proj.url && (
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1 px-2 py-1 bg-white border border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all font-pixel text-[8px] text-black shrink-0 hover:bg-neutral-50 cursor-pointer"
                          >
                            <span>OPEN</span>
                            <ExternalLink size={9} />
                          </a>
                        )}
                      </div>
                      <p className="font-sans text-xs text-neutral-500 mt-1 font-semibold">
                        {proj.subtitle}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-neutral-100 border border-black rounded text-[9px] font-pixel text-neutral-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Description */}
                      <p className="font-sans text-xs text-neutral-700 mt-4 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    {/* Interactive Stats Panel */}
                    <div className="mt-5">
                      {proj.stats}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
