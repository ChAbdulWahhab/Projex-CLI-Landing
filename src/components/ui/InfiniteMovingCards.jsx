import React, { useEffect, useRef } from "react";

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "fast",
  mobileSpeed,
  pauseOnHover = true,
  className,
}) {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);
  const hasDuplicatedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return;

    if (!hasDuplicatedRef.current) {
      const children = Array.from(scrollerRef.current.children);
      children.forEach((item) => {
        scrollerRef.current.appendChild(item.cloneNode(true));
      });
      hasDuplicatedRef.current = true;
    }

    const isMobile = window.innerWidth < 768;
    const finalSpeed = (isMobile && mobileSpeed) ? mobileSpeed : speed;

    containerRef.current.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse"
    );
    containerRef.current.style.setProperty(
      "--animation-duration",
      finalSpeed === "fast" ? "20s" : finalSpeed === "normal" ? "40s" : "80s"
    );
  }, [direction, speed, mobileSpeed]);

  return (
    <div
      ref={containerRef}
      className={[
        "relative z-20 max-w-7xl overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,white_14%,white_86%,transparent)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}>
      <ul
        ref={scrollerRef}
        className={[
          "flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap",
          "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]",
        ]
          .filter(Boolean)
          .join(" ")}>
        {items.map((item, idx) => (
          <li
            key={`${item.name}-${idx}`}
            className="group relative w-[280px] sm:w-[320px] max-w-full flex-shrink-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] px-6 py-6 transition-all duration-300 hover:border-brand/50 hover:shadow-[0_22px_60px_rgba(2,199,83,0.16)]">
            <blockquote className="relative flex h-full flex-col">
              <div className="mb-6 text-sm leading-relaxed text-white/65">
                {item.quote}
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <span className="text-base font-semibold text-brand">
                  {item.name}
                </span>
                <span className="inline-flex w-fit rounded-full border border-brand/20 bg-black px-3 py-1 font-mono text-xs text-white/80">
                  {item.title}
                </span>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
}
