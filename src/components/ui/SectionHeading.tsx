import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "mb-10 flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <div className={cn("flex w-full flex-col gap-4", align === "center" && "items-center", action ? "sm:flex-row sm:items-end sm:justify-between" : "")}>
        <div className={cn("max-w-2xl", align === "center" && "text-center")}>
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 className="heading-display text-2xl font-black text-white sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
