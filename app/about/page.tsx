import type { Metadata } from "next";
import { PageTransition } from "@/components/PageTransition";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { CreativeProcess } from "@/components/CreativeProcess";
import { Contact } from "@/components/Contact";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About & Studio Pipeline",
  description: `Learn about ${SITE_CONFIG.name} — 8+ years crafting commercial films, motion graphics, and color-graded visual stories.`,
};

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <About showFullPageLink={false} />
        <Services />
        <CreativeProcess />
        <Contact />
      </div>
    </PageTransition>
  );
}
