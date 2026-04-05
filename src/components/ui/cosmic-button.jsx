import { cn } from "@/lib/utils"

/**
 * An animated button/link with a cosmic gradient border effect.
 * Renders as an anchor by default; use `as="button"` for button behavior.
 *
 * @example
 * // As link (default)
 * <CosmicButton href="/about">About</CosmicButton>
 *
 * @example
 * // As button
 * <CosmicButton as="button" onClick={handleClick}>Submit</CosmicButton>
 */
export function CosmicButton(
  {
    as,
    className,
    children,
    ...props
  }
) {
  const Element = as ?? "a"
  const isAnchor = Element === "a"

  const baseClassName = cn(
    "group/cosmic relative inline-flex min-h-11 min-w-11 items-center justify-center gap-3 rounded-[15px] p-[3px] transition-transform",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-black",
    className
  )

  const content = (
    <>
      {/* Animated cosmic border - enlarges on hover */}
      <span
        className="absolute inset-0 overflow-hidden rounded-[15px] transition-all duration-300 ease-out group-hover/cosmic:inset-[-3px] group-hover/cosmic:rounded-[15px]">
        <span
          className="absolute inset-[-200%] animate-cosmic-spin bg-[conic-gradient(from_0deg,#02C753,#28df72,#8bf8b2,#02C753,#28df72,#02C753)] opacity-95" />
      </span>

      {/* Noise/texture overlay on the border - enlarges on hover */}
      <span
        className="absolute inset-0 overflow-hidden rounded-[15px] opacity-45 mix-blend-soft-light transition-all duration-300 ease-out group-hover/cosmic:inset-[-3px] group-hover/cosmic:rounded-[15px] dark:opacity-60 dark:mix-blend-overlay">
        <span
          className="absolute inset-[-200%] animate-cosmic-spin-slow bg-[conic-gradient(from_180deg,#9cf5bc_0%,transparent_30%,#02C753_50%,transparent_70%,#42f58b_100%)]" />
      </span>

      {/* Theme-aware inner background */}
      <span
        className="relative z-10 flex items-center gap-3 rounded-[12px] bg-black px-5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(2,199,83,0.2),0_1px_1px_rgba(0,0,0,0.4),0_10px_30px_rgba(2,199,83,0.18)] transition-all duration-300 group-hover/cosmic:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-1px_0_rgba(2,199,83,0.35),0_3px_8px_rgba(0,0,0,0.45),0_18px_40px_rgba(2,199,83,0.22)] active:scale-[0.98]">
        <span className="font-medium text-base tracking-wide text-white">
          {children ?? "Placeholder text"}
        </span>
      </span>
    </>
  )

  if (isAnchor) {
    const { href, rel, target, ...rest } =
      props
    return (
      <a
        className={baseClassName}
        href={href ?? "https://aisdkagents.com"}
        rel={rel ?? "noopener noreferrer"}
        target={target ?? "_blank"}
        {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button className={baseClassName} {...(props)}>
      {content}
    </button>
  );
}
