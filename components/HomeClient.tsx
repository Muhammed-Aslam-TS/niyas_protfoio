"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { MotionMarquee } from "@/components/MotionMarquee";
import { AnimatedDivider } from "@/components/AnimatedDivider";
import { Projects } from "@/components/Projects";

const Showreel = dynamic(() =>
  import("@/components/Showreel").then((mod) => mod.Showreel)
);
const Services = dynamic(() =>
  import("@/components/Services").then((mod) => mod.Services)
);
const About = dynamic(() =>
  import("@/components/About").then((mod) => mod.About)
);
const CreativeProcess = dynamic(() =>
  import("@/components/CreativeProcess").then((mod) => mod.CreativeProcess)
);
const Testimonials = dynamic(() =>
  import("@/components/Testimonials").then((mod) => mod.Testimonials)
);
const Contact = dynamic(() =>
  import("@/components/Contact").then((mod) => mod.Contact)
);

export function HomeClient() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <Hero ready={preloaderDone} />
      <MotionMarquee />
      <Showreel />
      <AnimatedDivider />
      <Projects />
      <AnimatedDivider />
      <Services />
      <About />
      <CreativeProcess />
      <Testimonials />
      <AnimatedDivider />
      <Contact />
    </>
  );
}
