"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Boxes,
  Braces,
  Briefcase,
  Check,
  ChevronDown,
  Container,
  Copy,
  Cpu,
  Database,
  Github,
  Home,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
  Triangle,
  User,
  Wallet,
  Workflow,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  type ExperienceItem,
  type Project,
  type StackItem,
  stackDetails,
} from "@/lib/data";

const navItems = [
  ["/", "Home", Home],
  ["/projects", "Projects", Briefcase],
  ["/about", "About", User],
] as const;

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1.5" aria-label="Primary">
      {navItems.map(([href, label, Icon]) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-label={label}
            aria-current={active ? "page" : undefined}
            title={label}
            className={`flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-all sm:h-9 ${
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-foreground/80 hover:bg-border hover:text-foreground"
            }`}
          >
            <Icon size={15} />
            <span className="hidden sm:inline">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy email address"
      className="inline-flex h-9 items-center gap-1.5 rounded-full border bg-muted/70 px-3 text-xs font-semibold text-foreground/85 transition-colors hover:bg-muted"
    >
      {copied ? (
        <>
          <Check size={13} className="text-emerald-600 dark:text-emerald-400" />
          Copied!
        </>
      ) : (
        <>
          <Copy size={13} />
          Copy email
        </>
      )}
    </button>
  );
}

const defaultVis = [
  {
    cls: "bg-neutral-950 text-white dark:bg-neutral-900",
    icons: [ShieldCheck, Zap],
  },
  {
    cls: "bg-gradient-to-br from-neutral-100 to-neutral-300 text-neutral-900 dark:from-neutral-800 dark:to-neutral-950 dark:text-white",
    icons: [Sparkles],
  },
  {
    cls: "bg-gradient-to-r from-sky-200 via-slate-300 to-orange-200 text-slate-800 dark:from-sky-900 dark:via-slate-800 dark:to-orange-900 dark:text-white",
    icons: [Mail, Activity],
  },
  {
    cls: "bg-background",
    icons: [Wallet],
  },
];

const projectVis: Record<string, (typeof defaultVis)[number]> = {
  Stenix: defaultVis[0],
  AstroGenius: defaultVis[1],
  EmailMarketing: defaultVis[2],
  FinTrack: defaultVis[3],
};

const filters = ["All", "Go", "AI", "TypeScript", "Backend"] as const;

export function InteractiveProjects({
  items,
  showFilter = false,
}: {
  items: Project[];
  showFilter?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible =
    filter === "All" ? items : items.filter((p) => p.categories.includes(filter));

  return (
    <>
      {showFilter && (
        <div className="mb-6 flex flex-wrap gap-2 px-1 sm:px-2">
          {filters.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={active}
                className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {visible.map((p, i) => {
          const v = projectVis[p.title] ?? defaultVis[i % defaultVis.length];
          const primaryHref = p.liveUrl ?? p.href;
          return (
            <article
              key={p.title}
              className="group flex h-full flex-col rounded-2xl border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-muted/30 hover:shadow-sm"
            >
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 flex-col"
              >
                <div
                  className={`flex aspect-[1.6] items-center justify-center gap-5 rounded-xl border transition-transform duration-200 group-hover:scale-[0.99] sm:aspect-[1.5] ${v.cls}`}
                >
                  {v.icons.map((I, k) => (
                    <I key={k} size={v.icons.length > 1 ? 34 : 50} strokeWidth={1.5} />
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between px-1 sm:px-2">
                  <h3 className="text-[15px] font-semibold tracking-tight">{p.title}</h3>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  />
                </div>
                <p className="mt-1.5 px-1 text-sm font-medium leading-relaxed text-muted-foreground sm:px-2">
                  {p.desc}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 px-1 pt-3.5 sm:px-2">
                  {p.tech.map((t) => (
                    <Badge key={t} className="font-semibold">
                      {t}
                    </Badge>
                  ))}
                </div>
              </a>
              <div className="mt-3 flex items-center gap-2 border-t border-border/60 px-1 pt-3 pb-0.5 sm:px-2">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title} GitHub repository`}
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border bg-background px-2.5 text-[11px] font-semibold text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Github size={12} />
                  GitHub
                </a>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} live site`}
                    className="inline-flex h-7 items-center gap-1 rounded-full bg-primary px-2.5 text-[11px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Live
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

const stackIcons = {
  Go: Cpu,
  Python: Terminal,
  Kafka: Workflow,
  PostgreSQL: Database,
  Kubernetes: Boxes,
  Docker: Container,
  TypeScript: Braces,
  "Next.js": Triangle,
} as const;

export function InteractiveStack({ items }: { items: readonly StackItem[] }) {
  const [selected, setSelected] = useState<StackItem>("Go");

  return (
    <div>
      <div className="grid grid-cols-4 gap-2 sm:gap-3 md:grid-cols-8">
        {items.map((s) => {
          const Icon = stackIcons[s];
          const active = selected === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setSelected(s)}
              title={s}
              aria-pressed={active}
              className={`flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-2xl border px-1 py-2.5 transition-all md:aspect-square ${
                active
                  ? "border-foreground/40 bg-background text-foreground shadow-sm ring-1 ring-foreground/20"
                  : "bg-muted/60 text-foreground/80 hover:-translate-y-0.5 hover:bg-muted"
              }`}
            >
              <Icon size={20} className="shrink-0" />
              <span className="max-w-full truncate text-center text-[10px] font-semibold leading-tight sm:text-[11px]">
                {s}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 rounded-2xl border bg-muted/40 px-4 py-3 text-sm font-medium leading-relaxed text-muted-foreground">
        <span className="font-semibold text-foreground">{selected}: </span>
        {stackDetails[selected]}
      </div>
    </div>
  );
}

export function InteractiveExperienceList({ items }: { items: ExperienceItem[] }) {
  const [expanded, setExpanded] = useState<string | null>(items[0]?.company ?? null);

  return (
    <ul className="space-y-4">
      {items.map((e) => {
        const key = `${e.company}-${e.role}`;
        const hasHighlights = Boolean(e.highlights?.length);
        const isOpen = expanded === e.company;

        return (
          <li
            key={key}
            className="rounded-xl border border-transparent p-3 text-sm transition-colors hover:border-border/80 hover:bg-muted/20"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
                  >
                    {e.company}
                    <ArrowUpRight size={14} className="shrink-0 text-muted-foreground" />
                  </a>
                ) : (
                  <p className="font-semibold">{e.company}</p>
                )}
                <p className="mt-1 font-medium text-foreground/85">{e.role}</p>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">{e.years}</p>
              </div>
              {hasHighlights && (
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : e.company)}
                  aria-expanded={isOpen}
                  className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full border bg-muted/60 px-2.5 py-1 text-[11px] font-semibold text-foreground/80 transition-colors hover:bg-muted"
                >
                  {isOpen ? "Less" : "Details"}
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              )}
            </div>
            {e.summary && (
              <p className="mt-2 text-sm font-medium leading-relaxed text-muted-foreground">
                {e.summary}
              </p>
            )}
            {hasHighlights && isOpen && (
              <ul className="mt-3 space-y-1.5 border-l-2 pl-3 text-xs font-medium leading-relaxed text-muted-foreground">
                {e.highlights!.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const graphLevels = [
  { cls: "bg-muted", label: "Idle" },
  { cls: "bg-green-200 dark:bg-green-900", label: "Light coding" },
  { cls: "bg-green-400", label: "Steady commits" },
  { cls: "bg-green-500", label: "High activity" },
  { cls: "bg-green-800 dark:bg-green-300", label: "Deep sprint" },
] as const;

export function InteractiveGraph() {
  const [hovered, setHovered] = useState<{ week: number; label: string } | null>(null);
  const cells = Array.from({ length: 52 * 5 }, (_, i) => {
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    return r < 0.3 ? 0 : r < 0.55 ? 1 : r < 0.75 ? 2 : r < 0.9 ? 3 : 4;
  });

  return (
    <div className="px-1 sm:px-2">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
        <span>Engineering cadence</span>
        <span>
          {hovered
            ? `Week ${hovered.week} · ${hovered.label}`
            : "Hover or tap cells to inspect"}
        </span>
      </div>
      <div className="overflow-x-auto pb-2">
        <div
          className="grid min-w-[540px] grid-flow-col grid-rows-5 gap-[3px]"
          onMouseLeave={() => setHovered(null)}
        >
          {cells.map((c, i) => {
            const week = Math.floor(i / 5) + 1;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Week ${week}: ${graphLevels[c].label}`}
                onMouseEnter={() => setHovered({ week, label: graphLevels[c].label })}
                onClick={() => setHovered({ week, label: graphLevels[c].label })}
                className={`aspect-square rounded-[2px] transition-transform duration-150 hover:scale-125 focus-visible:scale-125 ${graphLevels[c].cls}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
