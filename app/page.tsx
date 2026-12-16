import Image from "next/image";
import { CopyEmailButton } from "@/components/interactive";
import { Projects, Stack, About, Experience, Graph } from "@/components/sections";
import { basePath, profile } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="px-1 pt-6 sm:px-2 sm:pt-10">
        <Image
          src={`${basePath}/joshim.jpeg`}
          alt={profile.name}
          width={96}
          height={96}
          priority
          className="size-20 rounded-full border object-cover object-[50%_18%] shadow-sm sm:size-22"
        />
        <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:mt-6">
          {profile.title}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
          Hi, I&apos;m {profile.name}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] font-medium leading-relaxed text-muted-foreground sm:mt-4">
          {profile.tagline}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm font-semibold sm:mt-7 sm:gap-x-5">
          <a
            href={`mailto:${profile.email}`}
            className="break-all underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
          <CopyEmailButton email={profile.email} />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            github.com/{profile.githubHandle}
          </a>
        </div>
      </section>
      <Projects href="/projects" link="View all" count={4} />
      <Stack />
      <About />
      <Experience />
      <Graph />
    </>
  );
}
