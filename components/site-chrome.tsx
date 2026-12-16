import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { NavLinks } from "@/components/interactive";
import { ThemeToggle } from "@/components/theme";
import { profile } from "@/lib/data";

const pill =
  "flex size-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-border sm:size-9";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 px-4 py-5 sm:px-6 md:px-10 md:py-8">
      <NavLinks />
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <ThemeToggle />
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className={pill}
        >
          <Linkedin size={15} />
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="flex h-10 items-center gap-1.5 rounded-full bg-muted px-3 text-xs font-semibold transition-colors hover:bg-border sm:h-9 sm:gap-2"
        >
          <Github size={16} />
          <span className="hidden sm:inline">{profile.githubHandle}</span>
        </a>
      </div>
    </header>
  );
}

export const SiteFooter = () => (
  <footer className="mx-auto mt-10 w-full max-w-3xl border-t px-4 py-14 text-center text-sm sm:px-6">
    <a href={`mailto:${profile.email}`} className="font-semibold underline-offset-4 hover:underline">
      {profile.email}
    </a>
    <p className="mt-2 text-xs font-medium text-muted-foreground">
      {profile.name} · {profile.title}
    </p>
    <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-muted-foreground">
      <Link href="/" className="transition-colors hover:text-foreground">
        Home
      </Link>
      <Link href="/projects" className="transition-colors hover:text-foreground">
        Projects
      </Link>
      <Link href="/about" className="transition-colors hover:text-foreground">
        About
      </Link>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-foreground"
      >
        GitHub
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-foreground"
      >
        LinkedIn
      </a>
    </div>
  </footer>
);
