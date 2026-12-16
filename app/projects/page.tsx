import type { Metadata } from "next";
import { Projects } from "@/components/sections";
import { profile, siteUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: `Featured open-source and full-stack projects by ${profile.name}, including Stenix, AstroWebApp, EmailMarketing, and FinTrack.`,
  alternates: { canonical: `${siteUrl}/projects` },
  openGraph: {
    title: `Projects | ${profile.name}`,
    description: `Featured open-source and full-stack projects by ${profile.name}, including Stenix, AstroWebApp, EmailMarketing, and FinTrack.`,
    url: `${siteUrl}/projects`,
  },
};

export default function Page() {
  return (
    <div className="-mt-8 sm:-mt-12">
      <Projects showFilter />
    </div>
  );
}
