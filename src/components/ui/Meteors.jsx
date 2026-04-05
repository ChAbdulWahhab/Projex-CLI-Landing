import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function createMeteors(number) {
  return Array.from({ length: number }, (_, idx) => ({
    id: idx,
    top: Math.floor(Math.random() * 100) + "%",
    left: Math.floor(Math.random() * 100) + "%",
    delay: Math.random() * 0.6 + 0.2 + "s",
    duration: Math.floor(Math.random() * 8 + 2) + "s",
  }));
}

export const Meteors = ({ number = 20, className }) => {
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    setMeteors(createMeteors(number));
  }, [number]);

  return (
    <>
      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className={cn(
            "animate-meteor-effect absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-brand shadow-[0_0_0_1px_rgba(2,199,83,0.2)]",
            "before:absolute before:top-1/2 before:h-[1px] before:w-[50px] before:-translate-y-[50%] before:transform before:bg-gradient-to-r before:from-[#02C753] before:to-transparent before:content-['']",
            className
          )}
          style={{
            top: meteor.top,
            left: meteor.left,
            animationDelay: meteor.delay,
            animationDuration: meteor.duration,
          }}
        />
      ))}
    </>
  );
};
