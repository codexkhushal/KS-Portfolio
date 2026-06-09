import { useEffect, useState } from "react";

export interface KeyboardDirection {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}

export function useKeyboard(): KeyboardDirection {
  const [directions, setDirections] = useState<KeyboardDirection>({
    up: false,
    down: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          setDirections((prev) => ({ ...prev, up: true }));
          break;
        case "ArrowDown":
        case "s":
        case "S":
          setDirections((prev) => ({ ...prev, down: true }));
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          setDirections((prev) => ({ ...prev, left: true }));
          break;
        case "ArrowRight":
        case "d":
        case "D":
          setDirections((prev) => ({ ...prev, right: true }));
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          setDirections((prev) => ({ ...prev, up: false }));
          break;
        case "ArrowDown":
        case "s":
        case "S":
          setDirections((prev) => ({ ...prev, down: false }));
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          setDirections((prev) => ({ ...prev, left: false }));
          break;
        case "ArrowRight":
        case "d":
        case "D":
          setDirections((prev) => ({ ...prev, right: false }));
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return directions;
}
