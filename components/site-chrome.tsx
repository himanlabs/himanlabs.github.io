import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { NavLinks } from "@/components/interactive";
import { ThemeToggle } from "@/components/theme";
import { basePath, profile } from "@/lib/data";

const iconBtn =
  "flex size-9 items-center justify-center rounded-lg border border-transparent bg-muted/80 text-muted-foreground transition-colors duration-150 hover:border-border hover:bg-muted hover:text-foreground active:scale-[0.98]";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 px-4 py-6 sm:px-6 md:py-8">
      <NavLinks />
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <ThemeToggle />
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className={iconBtn}
        >
          <Linkedin size={15} strokeWidth={1.5} />
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="flex h-9 items-center gap-1.5 rounded-lg border border-transparent bg-muted/80 px-2.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-border hover:bg-muted hover:text-foreground active:scale-[0.98] sm:px-3"
        >
          <Github size={15} strokeWidth={1.5} />
          <span className="hidden sm:inline">{profile.githubHandle}</span>
        </a>
      </div>
    </header>
  );
}

export const SiteFooter = () => (
  <footer className="mx-auto mt-16 w-full max-w-3xl border-t px-4 py-12 text-center text-sm sm:px-6">
    <a href={`mailto:${profile.email}`} className="font-medium underline-offset-4 hover:underline">
      {profile.email}
    </a>
    <p className="mt-2 text-xs text-muted-foreground">
      {profile.name} · {profile.title}
    </p>
    <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-muted-foreground">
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
        href={`${basePath}${profile.resume}`}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-foreground"
      >
        Resume
      </a>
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
