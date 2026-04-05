import React, { useState, useRef } from "react";

export const HoverBorderGradient = ({
  children,
  containerClassName,
  className,
  ...props
}) => {
  const [hovered, setHovered] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={[
        "relative rounded-2xl p-px overflow-hidden",
        containerClassName,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div
        className="absolute inset-0 rounded-2xl transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(220px circle at ${position.x}px ${position.y}px, rgba(2,199,83,0.45), transparent 70%)`,
        }}
      />
      <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />
      <div className={["relative z-10 bg-[#000] rounded-[calc(1rem-1px)] w-full h-full", className].filter(Boolean).join(" ")}>
        {children}
      </div>
    </div>
  );
};
