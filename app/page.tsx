import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/interactive";
import { Projects, Stack, About, Experience, FounderFocus } from "@/components/sections";
import { basePath, profile } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="px-1 pt-8 sm:px-2 sm:pt-12">
        <Image
          src={`${basePath}/joshim.jpeg`}
          alt={profile.name}
          width={88}
          height={88}
          priority
          className="size-20 rounded-xl border border-orange-500/35 object-cover object-[50%_18%] p-0.5 bg-surface shadow-sm"
        />
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="size-1.5 rounded-full bg-orange-600 dark:bg-orange-500" aria-hidden="true" />
          {profile.title}
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-[-0.025em] sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] font-medium leading-relaxed text-muted-foreground">
          {profile.tagline}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            <Mail size={15} strokeWidth={1.5} />
            Email me
          </a>
          <a
            href={`${basePath}${profile.resume}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-orange-500/45 hover:bg-muted/70 active:scale-[0.98]"
          >
            Resume PDF
            <ArrowUpRight size={15} strokeWidth={1.5} className="text-muted-foreground" />
          </a>
          <CopyEmailButton email={profile.email} />
        </div>
      </section>
      <Projects href="/projects" link="View all" count={4} />
      <Stack />
      <About />
      <Experience />
      <FounderFocus />
    </>
  );
}
