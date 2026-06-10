import React, { useState, useEffect } from "react";

interface PixelFolderProps {
  type: "about" | "portfolio" | "contact";
  isActive: boolean;
  onFillComplete?: () => void;
  onClick?: () => void;
}

// 24x20 Pixel Art Folder Matrix
// . = Transparent
// X = Black Outline (#000000)
// F = Folder Main Color
// S = Shadow Color (darker body)
// L = Light Highlight Color
// D = Folder Paper Contents (White/Grey)

const folderMap = [
  "......XXXXXXX...........",
  ".....XDDDDDDDX..........",
  "....XDDDDDDDDDX.........",
  "..XXXFLLLLLLLLXXXXXX....",
  ".XFFFLLLLLLLLLLFFFFFX...",
  "XFFFFFLLLLLLLLLLFFFFFX..",
  "XFFSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSFFFFFFFFFFFFFFFFFFX.",
  "XFSSSFFFFFFFFFFFFFFFFFX.",
  ".XFSSSSSSSSSSSSSSSSSSX.",
  "..XXXXXXXXXXXXXXXXXXX.."
];

interface FolderTheme {
  main: string;
  shadow: string;
  light: string;
  paper: string;
  label: string;
  labelText: string;
  labelColor: string;
}

const themes: Record<string, FolderTheme> = {
  about: {
    main: "#4d88ff",
    shadow: "#2b5cb8",
    light: "#80aaff",
    paper: "#ffffff",
    label: "About Me",
    labelText: "About Me",
    labelColor: "#2b5cb8",
  },
  portfolio_red: {
    main: "#ff4d4d",
    shadow: "#b82b2b",
    light: "#ff8080",
    paper: "#ffffff",
    label: "Portfolio",
    labelText: "Portfolio",
    labelColor: "#b82b2b",
  },
  portfolio_green: {
    main: "#4dff4d",
    shadow: "#2bb82b",
    light: "#80ff80",
    paper: "#ffffff",
    label: "Portfolio",
    labelText: "Portfolio",
    labelColor: "#2bb82b",
  },
  contact: {
    main: "#ffd11a",
    shadow: "#b38f00",
    light: "#ffe066",
    paper: "#ffffff",
    label: "Contact Me",
    labelText: "Contact Me",
    labelColor: "#b38f00",
  },
};

export const PixelFolder: React.FC<PixelFolderProps> = ({
  type,
  isActive,
  onFillComplete,
  onClick,
}) => {
  const [fillProgress, setFillProgress] = useState(0);

  // Animate the charge progress from 0 to 100 when active (charges in exactly 1 second)
  useEffect(() => {
    if (!isActive) {
      setFillProgress(0);
      return;
    }

    const interval = setInterval(() => {
      let isDone = false;
      
      setFillProgress((prev) => {
        const next = prev + 4;
        if (next >= 100) {
          isDone = true;
          return 100;
        }
        return next;
      });

      if (isDone) {
        clearInterval(interval);
        if (onFillComplete) {
          // Trigger parent navigation on the next tick to prevent React render warnings
          setTimeout(() => {
            onFillComplete();
          }, 0);
        }
      }
    }, 40);

    return () => clearInterval(interval);
  }, [isActive, onFillComplete]);

  // Determine themes
  let themeKey = type as string;
  if (type === "portfolio") {
    themeKey = "portfolio_red"; // Keep red as base, fill green slowly on top!
  }
  const defaultTheme = themes[themeKey] || themes.about;
  const greenTheme = themes.portfolio_green;

  const colorResolver = (char: string, activeGreen = false): string => {
    const currentTheme = activeGreen ? greenTheme : defaultTheme;
    switch (char) {
      case "X":
        return "#000000";
      case "F":
        return currentTheme.main;
      case "S":
        return currentTheme.shadow;
      case "L":
        return currentTheme.light;
      case "D":
        return currentTheme.paper;
      default:
        return "transparent";
    }
  };

  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center cursor-pointer group select-none transition-transform hover:scale-105 w-[90px] sm:w-[130px] md:w-[160px]"
    >
      {/* Folder Sprite Container */}
      <div className="relative w-16 h-14 sm:w-22 sm:h-18 md:w-28 md:h-24 mb-1.5 md:mb-3 transition-transform duration-200 group-hover:-translate-y-1">
        
        {/* Underneath: Default Folder SVG */}
        <svg
          viewBox="0 0 24 20"
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          className="block pixelated"
        >
          {folderMap.map((row, y) =>
            row.split("").map((char, x) => {
              const color = colorResolver(char, false);
              if (color === "transparent") return null;
              return (
                <rect
                  key={`default-${x}-${y}`}
                  x={x}
                  y={y}
                  width={1.05}
                  height={1.05}
                  fill={color}
                />
              );
            })
          )}
        </svg>

        {/* Overlay: Green Charging Folder SVG (reveals from bottom to top) */}
        {fillProgress > 0 && (
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-75"
            style={{
              clipPath: `inset(${100 - fillProgress}% 0px 0px 0px)`,
            }}
          >
            <svg
              viewBox="0 0 24 20"
              width="100%"
              height="100%"
              xmlns="http://www.w3.org/2000/svg"
              className="block pixelated"
            >
              {folderMap.map((row, y) =>
                row.split("").map((char, x) => {
                  const color = colorResolver(char, true);
                  if (color === "transparent") return null;
                  return (
                    <rect
                      key={`green-${x}-${y}`}
                      x={x}
                      y={y}
                      width={1.05}
                      height={1.05}
                      fill={color}
                    />
                  );
                })
              )}
            </svg>
          </div>
        )}
      </div>

      {/* Retro outline label underneath */}
      <span
        className="font-pixel text-[8px] sm:text-xs tracking-wider text-center"
        style={{
          color: defaultTheme.labelColor,
          fontWeight: "bold",
        }}
      >
        {defaultTheme.labelText}
      </span>
    </div>
  );
};
