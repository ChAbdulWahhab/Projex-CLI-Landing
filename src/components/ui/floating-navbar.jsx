import React, { useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { cn } from "@/lib/utils";

export function FloatingNav({
  navItems,
  activeHref,
  className,
}) {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current !== "number") return;
    const direction = current - scrollYProgress.getPrevious();

    if (scrollYProgress.get() < 0.05) {
      setVisible(true);
      return;
    }

    setVisible(direction < 0);
  });

  return (
    <AnimatePresence>
      <Motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -100 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className={cn(
          "fixed inset-x-0 top-4 z-50 mx-auto flex w-[min(1120px,calc(100%-1.5rem))] items-center justify-center",
          className
        )}>
        <div className="flex min-w-0 items-center gap-1 rounded-full border border-white/10 bg-black/55 p-1 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          {navItems.map((navItem) => {
            const isActive = activeHref === navItem.link;
            const isBrand = navItem.name === "Projex";

            return (
              <a
                key={navItem.link}
                href={navItem.link}
                className={cn(
                  "relative flex items-center gap-2 rounded-full px-3 py-2 text-sm text-white/70 transition-colors hover:text-brand sm:px-4",
                  isActive && "text-brand",
                  isBrand && "font-bold text-white"
                )}>
                {isActive ? (
                  <Motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-full border border-brand/50 bg-brand/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {isBrand ? (
                  <img
                    src={navItem.image}
                    alt={navItem.name}
                    className="relative z-10 h-7 w-7 rounded-full object-cover"
                  />
                ) : null}
                {!isBrand && navItem.icon ? (
                  <span className="relative z-10">{navItem.icon}</span>
                ) : null}
                <span className="relative z-10">{navItem.name}</span>
              </a>
            );
          })}
        </div>
      </Motion.div>
    </AnimatePresence>
  );
}
