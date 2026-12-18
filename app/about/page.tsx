import type { Metadata } from "next";
import Image from "next/image";
import { Background, FounderFocus, H, Paras, Projects, Section, Stack } from "@/components/sections";
import { basePath, profile, siteUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `Background, engineering experience, education, and certifications of ${profile.name}.`,
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: `About | ${profile.name}`,
    description: `Background, engineering experience, education, and certifications of ${profile.name}.`,
    url: `${siteUrl}/about`,
  },
};

export default function Page() {
  return (
    <>
      <section className="grid items-center gap-6 px-1 pt-6 sm:grid-cols-[1fr_210px] sm:gap-8 sm:px-2 sm:pt-10">
        <div>
          <p className="text-sm text-muted-foreground">
            {profile.title}
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-[-0.025em] sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-[15px] font-medium leading-relaxed text-muted-foreground">
            {profile.tagline}
          </p>
        </div>
        <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-2xl border border-orange-500/35 bg-surface p-0.5 shadow-sm sm:max-w-none">
          <Image
            src={`${basePath}/joshim.jpeg`}
            alt={profile.name}
            width={440}
            height={550}
            priority
            className="aspect-[4/5] w-full rounded-[14px] object-cover object-top"
          />
        </div>
      </section>
      <Section>
        <H title="Story" />
        <Paras items={profile.story} />
      </Section>
      <Background />
      <Stack />
      <Projects count={2} href="/projects" link="View all" />
      <FounderFocus />
    </>
  );
}
