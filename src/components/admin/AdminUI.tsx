import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-[#02040a]/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={cn("glass-strong my-6 w-full rounded-2xl", wide ? "max-w-3xl" : "max-w-xl")}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div>
            <h2 className="heading-game text-lg text-white">{title}</h2>
            {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} className="btn-icon h-9 w-9" aria-label="Close dialog">
            <Icon name="close" size={17} />
          </button>
        </header>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("glass rounded-2xl p-5", className)}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="heading-game text-base text-white">{title}</h2>}
            {description && <p className="mt-1 text-xs text-slate-400">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  icon,
  accent = "cyan",
}: {
  label: string;
  value: string | number;
  icon: string;
  accent?: "cyan" | "violet" | "blue" | "amber";
}) {
  const tones = {
    cyan: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
    violet: "border-violet-400/25 bg-violet-400/10 text-violet-300",
    blue: "border-blue-400/25 bg-blue-400/10 text-blue-300",
    amber: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  } as const;
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center justify-between">
        <p className="ui-font text-[0.55rem] tracking-[0.2em] text-slate-500">{label}</p>
        <span className={cn("grid h-8 w-8 place-items-center rounded-lg border", tones[accent])}>
          <Icon name={icon} size={16} />
        </span>
      </div>
      <p className="mt-2 font-orbitron text-2xl font-black text-white">{value}</p>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed border-white/12 px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
        <Icon name={icon} size={22} />
      </span>
      <h3 className="heading-game mt-4 text-base text-white">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-400">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
