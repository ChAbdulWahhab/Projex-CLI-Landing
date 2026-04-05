import { cn } from "@/lib/utils";

export function BentoGrid({ className, children }) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-6xl grid-cols-1 gap-5 md:auto-rows-[17rem] md:grid-cols-3",
        className
      )}>
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
}) {
  return (
    <div
      className={cn(
        "group/bento row-span-1 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-brand/40 hover:bg-white/[0.05] hover:shadow-[0_25px_80px_rgba(2,199,83,0.12)]",
        className
      )}>
      {header}
      <div className="transition duration-300 group-hover/bento:translate-x-1.5">
        {icon}
        <div className="mb-2 mt-4 font-sans text-xl font-bold text-white">
          {title}
        </div>
        <div className="max-w-sm font-sans text-sm leading-6 text-white/55">
          {description}
        </div>
      </div>
    </div>
  );
}
