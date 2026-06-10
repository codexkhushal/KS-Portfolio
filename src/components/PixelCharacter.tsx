import React from "react";

interface PixelCharacterProps {
  direction: "up" | "down" | "left" | "right";
  isMoving: boolean;
  frame: number; // Kept in interface for prop compatibility
}

export const PixelCharacter: React.FC<PixelCharacterProps> = ({
  direction,
  isMoving,
  frame,
}) => {
  const isLeft = direction === "left";

  // Select the sprite image based on the direction
  let spriteSrc = "/char_front.png";
  if (direction === "up") {
    spriteSrc = "/char_back.png";
  } else if (direction === "left" || direction === "right") {
    spriteSrc = "/char_side.png";
  }

  return (
    <div className="relative select-none [perspective:1000px]">
      {/* 3D Character wrapper with smooth 3D rotation */}
      <div
        className="relative w-[70px] h-[105px] sm:w-[100px] sm:h-[150px] md:w-[140px] md:h-[210px] origin-bottom"
        style={{
          transform: isLeft ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transformStyle: "preserve-3d",
        }}
      >
        <img
          src={spriteSrc}
          alt="Khushal Sharma 3D Character"
          className={`w-full h-full object-contain object-bottom origin-bottom ${
            isMoving ? "animate-walk-bob" : ""
          }`}
        />
      </div>
      
      {/* Soft floor shadow underneath the feet */}
      <div
        className="absolute bottom-[-3px] left-1/2 w-8 h-1.5 sm:w-12 sm:h-2.5 md:w-16 md:h-3.5 rounded-full blur-[1px] pointer-events-none"
        style={{
          transform: "translateX(-50%)",
          background: "radial-gradient(ellipse, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0) 100%)",
        }}
      />
    </div>
  );
};


