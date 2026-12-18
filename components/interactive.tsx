"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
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
  Terminal,
  Triangle,
  User,
  Workflow,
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
    <nav className="flex items-center gap-1" aria-label="Primary">
      {navItems.map(([href, label, Icon]) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-label={label}
            aria-current={active ? "page" : undefined}
            title={label}
            className={`flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors duration-150 active:scale-[0.98] sm:px-3 ${
              active
                ? "border-orange-500/45 bg-surface text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                : "border-transparent text-muted-foreground hover:border-border hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            <Icon size={15} strokeWidth={1.5} />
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
      className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/70 hover:text-foreground active:scale-[0.98]"
    >
      {copied ? (
        <>
          <Check size={14} strokeWidth={1.5} className="text-emerald-600 dark:text-emerald-400" />
          Copied
        </>
      ) : (
        <>
          <Copy size={14} strokeWidth={1.5} />
          Copy email
        </>
      )}
    </button>
  );
}

function ProjectPreview({ title, meta }: { title: string; meta: string }) {
  if (title === "Stenix") {
    return (
      <div className="flex aspect-[1.6] flex-col justify-between rounded-lg border bg-foreground/[0.03] p-4 font-mono text-xs text-muted-foreground dark:bg-foreground/[0.04]">
        <div className="flex items-center justify-between text-subtle-foreground">
          <span className="flex items-center gap-1.5 text-foreground">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            stenix-proxy
          </span>
          <span className="font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
            &lt;1 ms
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-foreground">
          <span className="rounded border bg-surface px-2 py-1">client</span>
          <ArrowRight size={13} strokeWidth={1.5} className="text-subtle-foreground" />
          <span className="rounded border border-amber-500/35 bg-surface px-2 py-1 text-amber-700 dark:text-amber-300">
            prune
          </span>
          <ArrowRight size={13} strokeWidth={1.5} className="text-subtle-foreground" />
          <span className="rounded border border-amber-500/35 bg-surface px-2 py-1 text-amber-700 dark:text-amber-300">
            scan
          </span>
          <ArrowRight size={13} strokeWidth={1.5} className="text-subtle-foreground" />
          <span className="rounded border bg-surface px-2 py-1">llm</span>
        </div>
        <div className="flex items-center justify-between text-subtle-foreground">
          <span>kv-cache safe</span>
          <span>go · sqlite</span>
        </div>
      </div>
    );
  }

  if (title === "EmailMarketing") {
    return (
      <div className="flex aspect-[1.6] flex-col justify-between rounded-lg border bg-foreground/[0.03] p-4 font-mono text-xs text-muted-foreground dark:bg-foreground/[0.04]">
        <div className="flex items-center justify-between text-subtle-foreground">
          <span>bullmq-worker</span>
          <span>redis</span>
        </div>
        <div className="space-y-1.5">
          {[
            ["queue", "dispatch", "bg-amber-500"],
            ["smtp", "delivered", "bg-emerald-500"],
            ["pixel", "open tracked", "bg-sky-500"],
          ].map(([stage, state, dot]) => (
            <div
              key={stage}
              className="flex items-center justify-between rounded border bg-surface px-2.5 py-1.5"
            >
              <span className="flex items-center gap-2 text-foreground">
                <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
                {stage}
              </span>
              <span className="text-subtle-foreground">{state}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (title === "AstroGenius") {
    return (
      <div className="flex aspect-[1.6] flex-col justify-between rounded-lg border bg-foreground/[0.03] p-4 font-mono text-xs text-muted-foreground dark:bg-foreground/[0.04]">
        <div className="flex items-center justify-between text-subtle-foreground">
          <span>birth-chart</span>
          <span>next.js</span>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative flex size-20 items-center justify-center rounded-full border border-dashed border-amber-500/35">
            <div className="flex size-12 items-center justify-center rounded-full border border-foreground/20 bg-surface">
              <div className="size-2.5 rounded-full bg-amber-500" />
            </div>
            <span className="absolute -top-1 size-1.5 rounded-full bg-amber-400" />
            <span className="absolute right-1 bottom-2 size-1.5 rounded-full bg-sky-400" />
            <span className="absolute bottom-0 left-3 size-1.5 rounded-full bg-foreground/50" />
          </div>
        </div>
        <div className="flex items-center justify-between text-subtle-foreground">
          <span>planetary breakdown</span>
          <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            live
          </span>
        </div>
      </div>
    );
  }

  if (title === "FinTrack") {
    return (
      <div className="flex aspect-[1.6] flex-col justify-between rounded-lg border bg-foreground/[0.03] p-4 font-mono text-xs text-muted-foreground dark:bg-foreground/[0.04]">
        <div className="flex items-center justify-between text-subtle-foreground">
          <span>fintrack-api</span>
          <span>jwt · mysql</span>
        </div>
        <div className="space-y-1.5">
          {[
            ["auth", "spring boot", "bg-emerald-500"],
            ["ledger", "rest api", "bg-sky-500"],
            ["runtime", "docker", "bg-amber-500"],
          ].map(([k, v, dot]) => (
            <div
              key={k}
              className="flex items-center justify-between rounded border bg-surface px-2.5 py-1.5"
            >
              <span className="flex items-center gap-2 text-foreground">
                <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
                {k}
              </span>
              <span className="text-subtle-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[1.6] items-center justify-center rounded-lg border bg-foreground/[0.03] p-4 font-mono text-xs text-muted-foreground dark:bg-foreground/[0.04]">
      {meta}
    </div>
  );
}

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
                className={`h-8 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 active:scale-[0.98] ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {visible.map((p) => {
          const primaryHref = p.liveUrl ?? p.href;
          return (
            <article
              key={p.title}
              className="group flex h-full flex-col rounded-2xl border bg-surface p-2 transition-colors duration-150 hover:border-orange-500/45"
            >
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 flex-col"
              >
                <ProjectPreview title={p.title} meta={p.meta} />
                <div className="mt-4 flex items-center justify-between gap-2 px-2">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-subtle-foreground">
                      {p.meta}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-subtle-foreground transition-colors duration-150 group-hover:text-foreground"
                  />
                </div>
                <p className="mt-2.5 px-2 text-sm font-medium leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 px-2 pt-4">
                  {p.tech.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </a>
              <div className="mt-3 flex items-center gap-2 border-t px-2 pt-3 pb-1">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title} GitHub repository`}
                  className="inline-flex h-7 items-center gap-1.5 rounded-md border bg-background px-2.5 text-xs font-medium text-foreground/85 transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  <Github size={13} strokeWidth={1.5} />
                  GitHub
                </a>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} live site`}
                    className="inline-flex h-7 items-center gap-1 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-opacity duration-150 hover:opacity-90"
                  >
                    Live
                    <ArrowUpRight size={13} strokeWidth={1.5} />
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
              className={`flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-2.5 transition-colors duration-150 active:scale-[0.98] md:aspect-square ${
                active
                  ? "border-orange-500/50 bg-surface text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "border-border bg-muted/40 text-muted-foreground hover:border-orange-500/30 hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon
                size={18}
                strokeWidth={1.5}
                className={`shrink-0 ${active ? "text-orange-600 dark:text-orange-500" : ""}`}
              />
              <span className="max-w-full truncate text-center text-xs font-medium leading-tight">
                {s}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 rounded-xl border bg-surface px-4 py-3 text-sm font-medium leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">{selected}: </span>
        {stackDetails[selected]}
      </div>
    </div>
  );
}

export function InteractiveExperienceList({ items }: { items: ExperienceItem[] }) {
  const [expanded, setExpanded] = useState<string | null>(items[0]?.company ?? null);

  return (
    <ul className="space-y-3">
      {items.map((e) => {
        const key = `${e.company}-${e.role}`;
        const hasHighlights = Boolean(e.highlights?.length);
        const isOpen = expanded === e.company;

        return (
          <li
            key={key}
            className="rounded-xl border border-transparent p-3 text-sm transition-colors duration-150 hover:border-border hover:bg-surface"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {e.company}
                    <ArrowUpRight size={14} strokeWidth={1.5} className="shrink-0 text-subtle-foreground" />
                  </a>
                ) : (
                  <p className="font-medium text-foreground">{e.company}</p>
                )}
                <p className="mt-1 text-muted-foreground">{e.role}</p>
                <p className="mt-0.5 font-mono text-xs text-subtle-foreground tabular-nums">
                  {e.years}
                </p>
              </div>
              {hasHighlights && (
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : e.company)}
                  aria-expanded={isOpen}
                  className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border bg-background px-2.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  {isOpen ? "Less" : "Details"}
                  <ChevronDown
                    size={13}
                    strokeWidth={1.5}
                    className={`transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              )}
            </div>
            {e.summary && (
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-muted-foreground">
                {e.summary}
              </p>
            )}
            {hasHighlights && isOpen && (
              <ul className="mt-3 space-y-1.5 border-l-2 border-orange-500/55 pl-3 text-xs font-medium leading-relaxed text-muted-foreground">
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
