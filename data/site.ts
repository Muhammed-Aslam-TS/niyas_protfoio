export interface SoftwareSkill {
  name: string;
  shortCode: string;
  category: string;
  proficiency: number;
  detail: string;
}

export const SITE_CONFIG = {
  name: "KAI VANCE",
  initials: "KV",
  studioLabel: "KAI VANCE STUDIO",
  roleLine: "Video Editor | Motion Graphics Artist | Visual Storyteller",
  availability: "Available for Q1–Q2 2026 Commissions",
  location: "Los Angeles · London · Remote Worldwide",
  yearsExperience: "8+",
  stats: [
    { label: "Films & Campaigns", value: "84+" },
    { label: "Global Views", value: "140M+" },
    { label: "Festival & Craft Awards", value: "18" },
  ],
  bioIntro:
    "I'm Kai Vance, an independent film editor and motion graphics director shaping rhythm, tension, and visual identity for global brands, artists, and directors.",
  bioPhilosophy:
    "Every cut is a heartbeat. Whether pacing a 90-second luxury spot, sculpting kinetic typography in After Effects, or grading raw cinema camera negatives in DaVinci Resolve, my focus stays locked on emotional resonance — stripping away noise until only the story remains.",
  profileImage: "/images/profile-director.jpg",
  showreel: {
    heading: "SELECTED SHOWREEL — 2026",
    title: "2026 Director & Editor Reel",
    duration: "01:42",
    videoUrl: "/videos/showreel.mp4",
    heroLoopUrl: "/videos/hero-loop.mp4",
    posterUrl: "/images/showreel-poster.jpg",
    description:
      "A curated 2026 anthology of commercial edits, title sequences, kinetic brand films, and stylized 2D/3D motion design.",
  },
  contact: {
    email: "hello@kaivance.studio",
    whatsapp: "https://wa.me/13105550194",
    whatsappDisplay: "+1 (310) 555-0194",
    socials: [
      { label: "Instagram", href: "https://instagram.com", handle: "@kaivance.film" },
      { label: "Behance", href: "https://behance.net", handle: "behance.net/kaivance" },
      { label: "Vimeo", href: "https://vimeo.com", handle: "vimeo.com/kaivance" },
      { label: "LinkedIn", href: "https://linkedin.com", handle: "in/kaivance" },
    ],
  },
  softwareSkills: [
    {
      name: "Adobe Premiere Pro",
      shortCode: "Pr",
      category: "Offline & Online Editorial",
      proficiency: 98,
      detail: "Multi-cam narrative cutting, rhythmic montage, XML/EDL finishing",
    },
    {
      name: "Adobe After Effects",
      shortCode: "Ae",
      category: "Motion Design & Compositing",
      proficiency: 97,
      detail: "Kinetic typography, HUD systems, rotoscoping, procedural expressions",
    },
    {
      name: "DaVinci Resolve",
      shortCode: "Dr",
      category: "Color Grading & Finishing",
      proficiency: 94,
      detail: "ACES color pipelines, film print emulation, look development",
    },
    {
      name: "Cinema 4D",
      shortCode: "C4D",
      category: "3D Motion & Product Lighting",
      proficiency: 90,
      detail: "MoGraph systems, Redshift/Octane shading, camera choreography",
    },
    {
      name: "Blender",
      shortCode: "Bl",
      category: "3D Lookdev & Simulation",
      proficiency: 88,
      detail: "Hard-surface modeling, cloth/fluid sims, Geometry Nodes",
    },
    {
      name: "Adobe Photoshop",
      shortCode: "Ps",
      category: "Matte & Styleframes",
      proficiency: 93,
      detail: "Key art, frame clean-up, lookbook boards, texture painting",
    },
    {
      name: "Adobe Illustrator",
      shortCode: "Ai",
      category: "Vector & Brand Systems",
      proficiency: 91,
      detail: "Custom title lockups, vector rigging assets, geometric iconography",
    },
  ] satisfies SoftwareSkill[],
};
