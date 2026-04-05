"use client";
import React, { useId, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { cn } from "@/lib/utils";

export const SparklesCore = (props) => {
  const {
    id,
    className,
    background,
    minSize,
    maxSize,
    speed,
    particleColor,
    particleDensity,
  } = props;
  const [particles, setParticles] = useState([]);
  const controls = useAnimation();

  useEffect(() => {
    const generatedParticles = Array.from({ length: particleDensity || 50 }).map(
      (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * (maxSize - minSize) + minSize,
        duration: Math.random() * 10 + 10 / (speed || 1),
        delay: Math.random() * 5,
      })
    );
    setParticles(generatedParticles);
  }, [maxSize, minSize, particleDensity, speed]);

  return (
    <motion.div
      animate={controls}
      className={cn("opacity-0", className)}
      transition={{ duration: 1 }}
      onViewportEnter={() => controls.start({ opacity: 1 })}
      id={id || "sparkles"}>
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
          className="absolute rounded-full"
          style={{
            top: `${particle.y}%`,
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particleColor || "#FFF",
          }}
        />
      ))}
    </motion.div>
  );
};
