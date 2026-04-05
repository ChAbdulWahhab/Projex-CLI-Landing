import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  AnimatePresence,
  motion as Motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import React, { useRef } from "react";

export function Navbar({ children, className }) {
  const ref = useRef(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollY, "change", () => {});

  return (
    <Motion.div ref={ref} className={cn("inset-x-0 w-full", className)}>
      {children}
    </Motion.div>
  );
}

export function NavBody({ children, className }) {
  return (
    <Motion.div
      transition={{ type: "spring", stiffness: 200, damping: 50 }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full flex-row items-center justify-between self-start rounded-full border border-white/10 bg-black/60 px-4 py-2 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:flex dark:bg-black/60",
        className
      )}>
      {children}
    </Motion.div>
  );
}

export function NavItems({ items, className, onItemClick }) {
  return (
    <div
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium text-white/70 lg:flex lg:space-x-2",
        className
      )}>
      {items.map((item, idx) => (
        <a
          onClick={onItemClick}
          className="relative px-4 py-2 text-white/70 transition-colors hover:text-brand"
          key={`link-${idx}`}
          href={item.link}>
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </div>
  );
}

export function MobileNav({ children, className }) {
  return (
    <Motion.div
      transition={{ type: "spring", stiffness: 200, damping: 50 }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between rounded-full border border-white/10 bg-black/60 px-3 py-2 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:hidden",
        className
      )}>
      {children}
    </Motion.div>
  );
}

export function MobileNavHeader({ children, className }) {
  return (
    <div className={cn("flex w-full flex-row items-center justify-between", className)}>
      {children}
    </div>
  );
}

export function MobileNavMenu({ children, className, isOpen }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-3xl border border-white/10 bg-black px-4 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)]",
            className
          )}>
          {children}
        </Motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function MobileNavToggle({ isOpen, onClick }) {
  return isOpen ? (
    <IconX className="text-white" onClick={onClick} />
  ) : (
    <IconMenu2 className="text-white" onClick={onClick} />
  );
}

export function NavbarLogo({ href = "#", src, name = "Startup", className }) {
  return (
    <a
      href={href}
      className={cn(
        "relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-white",
        className
      )}>
      <img src={src} alt={name} width={30} height={30} className="rounded-full object-cover" />
      <span className="font-medium text-white">{name}</span>
    </a>
  );
}
