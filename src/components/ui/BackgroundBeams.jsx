import React from "react";

export const BackgroundBeams = ({ className }) => {
  const beams = [
    { top: "20%", left: "10%", delay: "0s", duration: "8s" },
    { top: "40%", left: "30%", delay: "1s", duration: "10s" },
    { top: "60%", left: "50%", delay: "2s", duration: "7s" },
    { top: "80%", left: "70%", delay: "0.5s", duration: "9s" },
    { top: "30%", left: "80%", delay: "1.5s", duration: "6s" },
    { top: "70%", left: "20%", delay: "3s", duration: "11s" },
  ];

  return (
    <div
      className={[
        "absolute inset-0 overflow-hidden pointer-events-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Animated gradient beams */}
      {beams.map((beam, i) => (
        <div
          key={i}
          className="absolute w-px opacity-20"
          style={{
            top: beam.top,
            left: beam.left,
            height: "40%",
            background:
              "linear-gradient(to bottom, transparent, rgba(2,199,83,0.9), transparent)",
            animationName: "beamFall",
            animationDuration: beam.duration,
            animationDelay: beam.delay,
            animationIterationCount: "infinite",
            animationTimingFunction: "linear",
          }}
        />
      ))}

      {/* Radial glow center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,199,83,0.08)_0%,transparent_70%)]" />

      <style>{`
        @keyframes beamFall {
          0% { transform: translateY(-100px); opacity: 0; }
          20% { opacity: 0.3; }
          80% { opacity: 0.3; }
          100% { transform: translateY(300px); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
