import type { Metadata } from "next";
import { PageTransition } from "@/components/PageTransition";
import { Contact } from "@/components/Contact";
import { Testimonials } from "@/components/Testimonials";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Collaborate & Book a Cut",
  description: `Book ${SITE_CONFIG.name} for commercial video editing, After Effects motion design, 3D animation, or DaVinci Resolve color grading.`,
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Contact />
        <Testimonials />
      </div>
    </PageTransition>
  );
}
