import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoverText, setHoverText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  // Track mouse movement
  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Custom cursor circle */}
      <div
        className="fixed z-[9999] pointer-events-none transition-all duration-150 ease-out"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="w-6 h-6 rounded-full bg-black opacity-40 mix-blend-difference" />
      </div>

      {/* Hover text */}
      {isVisible && (
        <div
          className="fixed z-[9999] pointer-events-none text-white text-sm px-3 py-1 rounded bg-black/70 backdrop-blur-sm transition-all duration-300 animate-fade-in"
          style={{
            left: position.x + 20,
            top: position.y + 20,
          }}
        >
          {hoverText}
        </div>
      )}
    </>
  );
};

export default CustomCursor;
