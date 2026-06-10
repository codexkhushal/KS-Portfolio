import React, { useEffect, useRef, useState } from "react";
import { useKeyboard } from "../hooks/useKeyboard";
import { PixelCharacter } from "./PixelCharacter";
import { PixelFolder } from "./PixelFolder";
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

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
  const [isDragging, setIsDragging] = useState(false);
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

  const getCharDimensions = () => {
    const containerW = containerSize.width || 800;
    if (containerW < 640) {
      return { width: 70, height: 105 };
    } else if (containerW < 768) {
      return { width: 100, height: 150 };
    } else {
      return { width: 140, height: 210 };
    }
  };

  const getBounds = () => {
    const containerW = containerSize.width || 800;
    const containerH = containerSize.height || 480;
    const { width: charWidth, height: charHeight } = getCharDimensions();

    const minX = ((charWidth / 2) / containerW) * 100;
    const maxX = 100 - minX;

    const scale = charHeight / 210;
    const minY = ((30 * scale) / containerH) * 100;
    const maxY = 100 - ((charHeight / 2) / containerH) * 100;

    return { minX, maxX, minY, maxY };
  };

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
    if (isDragging) return;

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

          const { minX, maxX, minY, maxY } = getBounds();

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
  }, [keys, containerSize, isDragging]);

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

      // Hitbox range adapts to small screen
      const hitX = containerSize.width < 640 ? 10 : 7.5;
      const hitY = containerSize.width < 640 ? 12 : 8;

      if (distX < hitX && distY < hitY) {
        detected = type;
      }
    });

    setActiveFolder(detected);
  }, [playerPos, containerSize.width]);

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

      const { minX, maxX, minY, maxY } = getBounds();

      return {
        x: Math.max(minX, Math.min(nx, maxX)),
        y: Math.max(minY, Math.min(ny, maxY)),
      };
    });
    setTimeout(() => setIsMoving(false), 100);
  };

  // Pointer dragging handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setIsMoving(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    
    // Relative coordinates
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    // Convert to percentage
    let nx = (relativeX / rect.width) * 100;
    let ny = (relativeY / rect.height) * 100;

    const { minX, maxX, minY, maxY } = getBounds();

    nx = Math.max(minX, Math.min(nx, maxX));
    ny = Math.max(minY, Math.min(ny, maxY));

    setPlayerPos((prev) => {
      const dx = nx - prev.x;
      const dy = ny - prev.y;

      // Only change direction if movement is significant
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        if (Math.abs(dx) > Math.abs(dy)) {
          if (dx > 0) setDirection("right");
          else setDirection("left");
        } else {
          if (dy > 0) setDirection("down");
          else setDirection("up");
        }
      }

      return { x: nx, y: ny };
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    setIsDragging(false);
    setIsMoving(false);

    // Immediate action on drop
    if (activeFolder) {
      onSelectFolder(activeFolder);
    }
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
          className="absolute z-20 pointer-events-auto cursor-grab active:cursor-grabbing touch-none select-none"
          style={{
            left: `${playerPos.x}%`,
            top: `${playerPos.y}%`,
            transform: "translate3d(-50%, -50%, 0)",
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <PixelCharacter direction={direction} isMoving={isMoving} frame={frame} />
        </div>

        {/* Instructions footer */}
        <div className="text-center z-10 mt-auto hidden md:block">
          <p className="font-pixel text-[8px] md:text-[9px] text-neutral-400 tracking-wider">
            Use W A S D / Arrow Keys to move, or drag the character
          </p>
        </div>
      </div>

      {/* Mobile Virtual D-Pad Overlay (Rendered outside the board for full space) */}
      <div className="flex md:hidden flex-col items-center gap-1 mt-4 w-full select-none">
        <div className="flex items-center justify-center gap-1.5">
          <button
            onClick={() => handleMobileMove("left")}
            className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-md flex items-center justify-center font-pixel text-sm active:bg-[#ffd54f] select-none"
          >
            <ChevronLeft className="w-5 h-5 stroke-[3px]" />
          </button>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => handleMobileMove("up")}
              className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-md flex items-center justify-center font-pixel text-sm active:bg-[#ffd54f] select-none"
            >
              <ChevronUp className="w-5 h-5 stroke-[3px]" />
            </button>
            <button
              onClick={() => handleMobileMove("down")}
              className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-md flex items-center justify-center font-pixel text-sm active:bg-[#ffd54f] select-none"
            >
              <ChevronDown className="w-5 h-5 stroke-[3px]" />
            </button>
          </div>
          <button
            onClick={() => handleMobileMove("right")}
            className="w-12 h-12 bg-[#ffe58f] neo-btn rounded-md flex items-center justify-center font-pixel text-sm active:bg-[#ffd54f] select-none"
          >
            <ChevronRight className="w-5 h-5 stroke-[3px]" />
          </button>
        </div>
        <p className="font-pixel text-[7px] text-neutral-400 mt-2">
          Drag avatar or tap buttons to traverse
        </p>
      </div>
    </>
  );
};
