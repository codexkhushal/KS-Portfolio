import React, { useEffect, useRef, useState } from "react";
import { useKeyboard } from "../hooks/useKeyboard";
import { PixelCharacter } from "./PixelCharacter";
import { PixelFolder } from "./PixelFolder";

interface GameBoardProps {
  onSelectFolder: (folder: "about" | "portfolio" | "contact") => void;
  initialFolder?: "about" | "portfolio" | "contact" | null;
}

export const GameBoard: React.FC<GameBoardProps> = ({ onSelectFolder, initialFolder }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const keys = useKeyboard();

  // Percentage coordinates (0% to 100% of game container width/height)
  // Starts at bottom center (x: 50%, y: 75%)
  const [playerPos, setPlayerPos] = useState({ x: 50, y: 75 });
  const [direction, setDirection] = useState<"up" | "down" | "left" | "right">("down");
  const [isMoving, setIsMoving] = useState(false);
  const [frame, setFrame] = useState(0);
  const [activeFolder, setActiveFolder] = useState<"about" | "portfolio" | "contact" | null>(null);

  // Dynamic container size measurement for precise edge boundaries
  const [containerSize, setContainerSize] = useState({ width: 800, height: 480 });

  // Track container dimensions on load and resize
  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Sprite animation tick (alternates walking frame)
  useEffect(() => {
    if (!isMoving) return;
    const interval = setInterval(() => {
      setFrame((f) => (f === 0 ? 1 : 0));
    }, 150);
    return () => clearInterval(interval);
  }, [isMoving]);

  // Main game tick loop (updates percentage position at 60fps)
  useEffect(() => {
    let animationFrameId: number;

    const gameTick = () => {
      const speed = 0.8; // percentage points per frame
      let dx = 0;
      let dy = 0;

      if (keys.left) {
        dx = -speed;
        setDirection("left");
      } else if (keys.right) {
        dx = speed;
        setDirection("right");
      }

      if (keys.up) {
        dy = -speed;
        setDirection("up");
      } else if (keys.down) {
        dy = speed;
        setDirection("down");
      }

      const currentlyMoving = dx !== 0 || dy !== 0;
      setIsMoving(currentlyMoving);

      if (currentlyMoving) {
        setPlayerPos((prev) => {
          let nx = prev.x + dx;
          let ny = prev.y + dy;

          // Character pixel size (140px wide, 210px high)
          const charWidth = 140;
          const charHeight = 210;

          // Container bounds
          const containerW = containerSize.width || 800;
          const containerH = containerSize.height || 480;

          // Convert to boundary percentages based on the visual character size
          // Visual character is 140px wide and 140px high, placed at the bottom of the 210px container.
          const minX = (70 / containerW) * 100;
          const maxX = 100 - (70 / containerW) * 100;
          const minY = (30 / containerH) * 100; // Allows head to go right up to the top border
          const maxY = 100 - (105 / containerH) * 100; // Feet touch the bottom border

          if (nx < minX) nx = minX;
          if (nx > maxX) nx = maxX;
          if (ny < minY) ny = minY;
          if (ny > maxY) ny = maxY;

          return { x: nx, y: ny };
        });
      }

      animationFrameId = requestAnimationFrame(gameTick);
    };

    animationFrameId = requestAnimationFrame(gameTick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [keys, containerSize]);

  // Folder center positions in percentages
  const folderCenters = {
    about: { x: 22, y: 40 },
    portfolio: { x: 50, y: 40 },
    contact: { x: 78, y: 40 },
  };

  // Collision detection check (pure percentage-based distance)
  useEffect(() => {
    let detected: "about" | "portfolio" | "contact" | null = null;

    (["about", "portfolio", "contact"] as const).forEach((type) => {
      const coords = folderCenters[type];
      const distX = Math.abs(playerPos.x - coords.x);
      const distY = Math.abs(playerPos.y - coords.y);

      // Hitbox range in percentage units (tightened for better walkable area)
      if (distX < 7.5 && distY < 8) {
        detected = type;
      }
    });

    setActiveFolder(detected);
  }, [playerPos]);

  // On-screen mobile movement helpers using percentage steps
  const handleMobileMove = (dir: "up" | "down" | "left" | "right") => {
    const step = 4; // 4% steps
    setDirection(dir);
    setIsMoving(true);
    setPlayerPos((prev) => {
      let nx = prev.x;
      let ny = prev.y;
      if (dir === "left") nx -= step;
      if (dir === "right") nx += step;
      if (dir === "up") ny -= step;
      if (dir === "down") ny += step;

      const charWidth = 140;
      const charHeight = 210;
      const containerW = containerSize.width || 800;
      const containerH = containerSize.height || 480;

      const minX = (70 / containerW) * 100;
      const maxX = 100 - (70 / containerW) * 100;
      const minY = (30 / containerH) * 100;
      const maxY = 100 - (105 / containerH) * 100;

      return {
        x: Math.max(minX, Math.min(nx, maxX)),
        y: Math.max(minY, Math.min(ny, maxY)),
      };
    });
    setTimeout(() => setIsMoving(false), 100);
  };

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full h-[320px] sm:h-[420px] md:h-[520px] neo-border neo-shadow bg-white dot-grid overflow-hidden flex flex-col justify-between items-center py-6 select-none custom-cursor"
      >
        {/* Title Header */}
        <div className="text-center z-10 px-4">
          <h2 className="font-pixel text-lg sm:text-xl md:text-2xl font-black text-black tracking-wide mb-2.5">
            KHUSHAL SHARMA
          </h2>
          <p className="font-pixel text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 uppercase tracking-widest">
            Full Stack Software Engineer (SDE)
          </p>
        </div>

        {/* Folders Layout Row - positioned absolutely in percentage coords */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {/* About Me Folder */}
          <div
            className="absolute -translate-x-1/2 pointer-events-auto transition-transform hover:scale-105"
            style={{ left: "22%", top: "30%" }}
          >
            <PixelFolder
              type="about"
              isActive={activeFolder === "about"}
              onFillComplete={() => onSelectFolder("about")}
              onClick={() => onSelectFolder("about")}
            />
          </div>

          {/* Portfolio Folder */}
          <div
            className="absolute -translate-x-1/2 pointer-events-auto transition-transform hover:scale-105"
            style={{ left: "50%", top: "30%" }}
          >
            <PixelFolder
              type="portfolio"
              isActive={activeFolder === "portfolio"}
              onFillComplete={() => onSelectFolder("portfolio")}
              onClick={() => onSelectFolder("portfolio")}
            />
          </div>

          {/* Contact Me Folder */}
          <div
            className="absolute -translate-x-1/2 pointer-events-auto transition-transform hover:scale-105"
            style={{ left: "78%", top: "30%" }}
          >
            <PixelFolder
              type="contact"
              isActive={activeFolder === "contact"}
              onFillComplete={() => onSelectFolder("contact")}
              onClick={() => onSelectFolder("contact")}
            />
          </div>
        </div>

        {/* Character Render (Percentage offset with translate-50% centering) */}
        <div
          className="absolute z-20 pointer-events-none"
          style={{
            left: `${playerPos.x}%`,
            top: `${playerPos.y}%`,
            transform: "translate3d(-50%, -50%, 0)",
          }}
        >
          <PixelCharacter direction={direction} isMoving={isMoving} frame={frame} />
        </div>

        {/* Instructions footer */}
        <div className="text-center z-10 mt-auto hidden md:block">
          <p className="font-pixel text-[8px] md:text-[9px] text-neutral-400 tracking-wider">
            Use W A S D or Arrow Key to move
          </p>
        </div>
      </div>

      {/* Mobile Virtual D-Pad Overlay (Rendered outside the board for full space) */}
      <div className="flex md:hidden flex-col items-center gap-1.5 mt-6 w-full select-none">
        <button
          onClick={() => handleMobileMove("up")}
          className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-lg flex items-center justify-center font-pixel text-xs active:bg-[#ffd54f]"
        >
          ▲
        </button>
        <div className="flex gap-6">
          <button
            onClick={() => handleMobileMove("left")}
            className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-lg flex items-center justify-center font-pixel text-xs active:bg-[#ffd54f]"
          >
            ◀
          </button>
          <button
            onClick={() => handleMobileMove("right")}
            className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-lg flex items-center justify-center font-pixel text-xs active:bg-[#ffd54f]"
          >
            ▶
          </button>
        </div>
        <button
          onClick={() => handleMobileMove("down")}
          className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-lg flex items-center justify-center font-pixel text-xs active:bg-[#ffd54f]"
        >
          ▼
        </button>
      </div>
    </>
  );
};
