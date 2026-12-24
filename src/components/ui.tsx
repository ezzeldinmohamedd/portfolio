import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Section({
  id,
  title,
  fullHeight = false,
  tinted = false,
  children,
}: {
  id: string;
  title: string;
  fullHeight?: boolean;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`border-t border-line ${fullHeight ? "flex min-h-screen-section items-center" : ""} ${tinted ? "bg-chip/50" : ""}`}>
      <div className="reveal mx-auto w-full max-w-page px-5 py-14 sm:px-8">
        <h2 className={`font-bold tracking-tight ${fullHeight ? "mb-8 text-3xl lg:text-4xl" : "mb-6 text-2xl"}`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
      <Icon className="size-5" aria-hidden />
    </span>
  );
}

// Use this for every link that leaves the site: it opens in a new tab.
export function ExternalLink(props: ComponentProps<"a">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-chip px-3 py-1 text-xs">
          {item}
        </li>
      ))}
    </ul>
  );
}

const buttonBase =
  "inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-colors";

export const primaryButton = `${buttonBase} border-ink bg-ink text-bg hover:border-accent hover:bg-accent`;
export const secondaryButton = `${buttonBase} border-line hover:border-accent hover:text-accent`;
