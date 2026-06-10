import React, { useEffect, useState } from "react";
import { PixelCharacter } from "./PixelCharacter";

interface GameLoaderProps {
  onComplete: () => void;
}

const statusMessages = [
  "Booting KhushalOS v2.6.0...",
  "Loading Spring Boot reactive dependencies...",
  "Initializing JWT security filters...",
  "Compiling 450+ LeetCode solution trees...",
  "Assembling portfolio grid pages...",
  "Calibrating orbital skill galaxy...",
  "Loading completed successfully! Press start."
];

export const GameLoader: React.FC<GameLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  // Preload character sprites and avatar on mount to avoid visual pop-in
  useEffect(() => {
    const imagesToPreload = ["/char_front.png", "/char_back.png", "/char_side.png", "/avatar.jpg"];
    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    // Increment progress counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Increment by a random value for a natural loading feel
        const step = Math.floor(Math.random() * 4) + 1;
        const next = Math.min(prev + step, 100);
        return next;
      });
    }, 40);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // Map progress thresholds to status message indexes
    const idx = Math.min(
      Math.floor((progress / 100) * statusMessages.length),
      statusMessages.length - 1
    );
    setStatusIdx(idx);

    // Call onComplete when we reach 100
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 500); // Small pause at 100% for smooth transition
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);
  // Determine walk/idle frame for loading character
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const frameInterval = setInterval(() => {
      setFrame((f) => (f === 0 ? 1 : 0));
    }, 250);
    return () => clearInterval(frameInterval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-between py-16 px-4 z-50 select-none custom-cursor">
      {/* Top Header & Progress Bar */}
      <div className="flex flex-col items-center w-full max-w-md mt-10">
        <h1 className="font-pixel text-xl md:text-2xl tracking-wider text-black mb-6">
          LOADING
        </h1>
        
        {/* Retro Progress Bar Container */}
        <div className="w-full h-8 border-[3px] border-black bg-white p-[3px] mb-4">
          <div
            className="h-full bg-[#22c55e] transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Percentage text */}
        <span className="font-pixel text-sm text-black">
          {progress}%
        </span>
      </div>

      {/* Centered Character with smooth 3D revolving effect */}
      <div className="flex flex-col items-center justify-center my-auto [perspective:1000px]">
        <div className="animate-spin-y">
          <PixelCharacter
            direction="down"
            isMoving={progress < 100}
            frame={frame}
          />
        </div>
      </div>

      {/* Bottom Status messages */}
      <div className="w-full max-w-xl text-center mb-10 h-12 flex items-center justify-center">
        <p className="font-pixel text-[10px] md:text-xs text-neutral-500 animate-pulse">
          {statusMessages[statusIdx]}
        </p>
      </div>
    </div>
  );
};
