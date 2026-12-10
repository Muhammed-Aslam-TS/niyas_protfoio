import type { Metadata } from "next";
import { PageTransition } from "@/components/PageTransition";
import { Projects } from "@/components/Projects";
import { Showreel } from "@/components/Showreel";
import { Contact } from "@/components/Contact";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Selected Works & Film Archive",
  description: `Explore commercials, music videos, brand films, and 2D/3D motion graphics edited and directed by ${SITE_CONFIG.name}.`,
};

export default function WorkPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Projects showArchiveLink={false} />
        <Showreel />
        <Contact />
      </div>
    </PageTransition>
  );
}
