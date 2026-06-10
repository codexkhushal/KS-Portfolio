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
}

export const PortfolioView: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  // Simulated live counter for GymNexus
  const [gymCheckins, setGymCheckins] = useState(42);
  const [bidValue, setBidValue] = useState(290);
  const [newsFeed, setNewsFeed] = useState<string[]>([
    "System Update: Backend server successfully scaled to 3 instances.",
    "Feature Released: JWT encryption updated to HS384.",
  ]);

  const addMockNews = () => {
    const alerts = [
      "Breaking: Spring Boot garbage collection optimization finished.",
      "Update: Database replica synced in 1.4ms.",
      "New Article: Full Stack architectural paradigms in 2026.",
      "Alert: WebSocket handshake successfully validated.",
    ];
    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    setNewsFeed((prev) => [randomAlert, prev[0]]);
  };

  const projects: Project[] = [
    {
      id: "gymnexus",
      title: "GymNexus SaaS",
      subtitle: "Live SaaS Gym Management Platform",
      color: "#ffd54f", // Yellow theme
      tags: ["React.js", "Spring Boot", "MySQL", "WebSockets", "Docker"],
      description:
        "A multi-tenant SaaS application that enables gym owners to automate memberships, schedule classes, track daily check-ins in real-time, and run monthly recurring billing audits.",
      stats: (
        <div className="p-4 bg-neutral-50 neo-border rounded-lg flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-pixel text-neutral-500">SYSTEM STATUS:</span>
            <span className="px-2 py-0.5 bg-[#22c55e] text-white text-[9px] font-pixel rounded-full animate-pulse">
              ONLINE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-white p-2 neo-border">
              <div className="text-[9px] font-pixel text-neutral-400">ACTIVE MEMB.</div>
              <div className="text-sm font-bold font-pixel">247</div>
            </div>
            <div className="bg-white p-2 neo-border">
              <div className="text-[9px] font-pixel text-neutral-400">CHECK-INS</div>
              <div className="text-sm font-bold font-pixel text-[#7d1c2b] flex items-center justify-center gap-1">
                <span>{gymCheckins}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setGymCheckins((c) => c + 1);
                  }}
                  className="px-1.5 py-0.5 bg-neutral-100 neo-border hover:bg-neutral-200 text-[8px] active:translate-y-0.5"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "campuskart",
      title: "CampusKart",
      subtitle: "Student Bid & Trade Marketplace",
      color: "#d5a6ff", // Purple theme
      tags: ["React", "Spring Boot", "MySQL", "REST APIs"],
      description:
        "A secure peer-to-peer campus marketplace restricting access to authenticated university emails. Built with a real-time bidding console and secure trade-meetup verification checks.",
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
      title: "TrueWire News",
      subtitle: "WebSocket Powered News Platform",
      color: "#ff8080", // Red theme
      tags: ["React.js", "Java", "JWT Security", "WebSockets"],
      description:
        "A real-time news ingestion and broadcasting feed. Features dynamic article updates pushing immediately to readers, secure content moderation portals, and custom JWT auth guards.",
      stats: (
        <div className="p-4 bg-neutral-50 neo-border rounded-lg flex flex-col gap-3 h-[105px] overflow-hidden">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-pixel text-neutral-500">LIVE FEED:</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                addMockNews();
              }}
              className="px-2 py-0.5 bg-neutral-200 neo-border text-[8px] font-pixel hover:bg-neutral-300"
            >
              TRIGGER FEED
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
                      <h3 className="font-sans font-extrabold text-2xl text-black mt-1">
                        {proj.title}
                      </h3>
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
