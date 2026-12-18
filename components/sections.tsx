import Link from "next/link";
import {
  InteractiveExperienceList,
  InteractiveProjects,
  InteractiveStack,
} from "@/components/interactive";
import { experience, founderFocus, profile, projects, skills, stack } from "@/lib/data";

export function H({ title, href, link }: { title: string; href?: string; link?: string }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4 px-1 sm:mb-6 sm:px-2">
      <h2 className="text-lg font-medium tracking-[-0.015em] sm:text-xl">{title}</h2>
      {href && (
        <Link
          href={href}
          className="shrink-0 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          {link}
        </Link>
      )}
    </div>
  );
}

export const Section = ({ children }: { children: React.ReactNode }) => (
  <section className="mt-16 sm:mt-20">{children}</section>
);

export function Projects({
  count = projects.length,
  href,
  link,
  showFilter = false,
}: {
  count?: number;
  href?: string;
  link?: string;
  showFilter?: boolean;
}) {
  return (
    <Section>
      <H title={href ? "Selected projects" : "Projects"} href={href} link={link} />
      <InteractiveProjects items={projects.slice(0, count)} showFilter={showFilter} />
    </Section>
  );
}

export const Stack = () => (
  <Section>
    <H title="Core stack" />
    <InteractiveStack items={stack} />
  </Section>
);

export const Paras = ({ items }: { items: string[] }) => (
  <div className="space-y-4 px-1 text-[15px] font-medium leading-7 text-muted-foreground sm:px-2">
    {items.map((b) => (
      <p key={b}>{b}</p>
    ))}
  </div>
);

export function About() {
  return (
    <Section>
      <H title="About" />
      <Paras items={profile.bio} />
    </Section>
  );
}

export function Experience() {
  return (
    <Section>
      <H title="Experience" />
      <div className="grid gap-10 px-1 sm:px-2 md:grid-cols-2">
        <InteractiveExperienceList items={experience} />
        <div className="text-sm">
          <p className="font-medium text-foreground">Technical breadth</p>
          <ul className="mt-3 space-y-2.5 font-medium text-muted-foreground">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function FounderFocus() {
  return (
    <Section>
      <H title="How I help founders" />
      <div className="grid gap-4 px-1 sm:grid-cols-2 sm:px-2">
        {founderFocus.map((item, i) => (
          <div
            key={item.title}
            className="rounded-xl border border-border border-t-2 border-t-orange-600/60 bg-surface p-5 transition-colors duration-150 hover:border-orange-500/40 hover:border-t-orange-600 dark:border-t-orange-500/65 dark:hover:border-t-orange-500"
          >
            <p className="font-mono text-xs font-medium text-orange-600 tabular-nums dark:text-orange-500">
              0{i + 1}
            </p>
            <h3 className="mt-3 text-sm font-medium text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-muted-foreground">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Background() {
  const groups: [string, string[]][] = [
    ["Education & open source", profile.education],
    ["Certifications", profile.certifications],
  ];
  return (
    <Section>
      <div className="space-y-12 px-1 sm:space-y-16 sm:px-2">
        {groups.map(([t, l]) => (
          <div key={t} className="grid gap-4 sm:grid-cols-2">
            <h2 className="text-lg font-medium tracking-[-0.015em]">{t}</h2>
            <ul className="space-y-3 text-sm font-medium leading-relaxed text-muted-foreground">
              {l.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
