export const PROJECT_CATEGORIES = [
  "All",
  "Commercial Films",
  "Motion Graphics",
  "Brand Films",
  "Social Media Videos",
  "Music Videos",
  "Film Editing",
  "2D & 3D Animation",
] as const;

export type ProjectCategory = Exclude<(typeof PROJECT_CATEGORIES)[number], "All">;

export interface ProjectCredit {
  role: string;
  name: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  shortDescription: string;
  description: string;
  editingTechniques: string[];
  softwareUsed: string[];
  credits: ProjectCredit[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "polestar-nocturne",
    slug: "polestar-nocturne",
    title: "NOCTURNE // ELECTRIC SILENCE",
    client: "Polestar Performance Lab",
    category: "Commercial Films",
    year: "2026",
    duration: "01:15",
    thumbnail: "/images/project-commercial.jpg",
    videoUrl: "/videos/project-commercial.mp4",
    shortDescription:
      "Anamorphic night pursuit through rain-soaked Tokyo expressways scored by analog synth pulses.",
    description:
      "Directed editorial pacing and sound-driven match cuts for a global flagship launch film. Built tension from whispered ambient textures into razor-sharp 24fps rhythmic cuts synced to sub-bass transients, finished with a bespoke Kodak 2383 dark-teal print emulation.",
    editingTechniques: [
      "Frame-accurate transient match cuts",
      "Speed-ramped anamorphic whip pans",
      "Sound-first invisible J/L-cut bridges",
      "Custom 2.39:1 ACES film grain grade",
    ],
    softwareUsed: ["Adobe Premiere Pro", "DaVinci Resolve", "Adobe After Effects"],
    credits: [
      { role: "Lead Editor & Colorist", name: "Kai Vance" },
      { role: "Director", name: "Soren Takahashi" },
      { role: "Cinematography", name: "Elena Rostova" },
      { role: "Sound Design", name: "Klangwerk Berlin" },
    ],
    featured: true,
  },
  {
    id: "kinetix-system",
    slug: "kinetix-system",
    title: "KINETIX OS — MOTION IDENTITY",
    client: "Nothing / Telemetry Lab",
    category: "Motion Graphics",
    year: "2026",
    duration: "00:52",
    thumbnail: "/images/project-motion.jpg",
    videoUrl: "/videos/project-motion.mp4",
    shortDescription:
      "Sculptural obsidian glass ribbons, procedural telemetry typography, and tactile 3D product reveals.",
    description:
      "A comprehensive broadcast and keynote motion identity package combining Cinema 4D physical lighting with procedural After Effects typography rigs. Every transition is governed by custom cubic-bezier velocity curves that mirror hardware micro-mechanics.",
    editingTechniques: [
      "Procedural expression-driven HUD",
      "Optical refraction & chromatic split",
      "Velocity-matched kinetic typography",
      "60fps seamless morphing transitions",
    ],
    softwareUsed: ["Adobe After Effects", "Cinema 4D", "Adobe Illustrator"],
    credits: [
      { role: "Motion Director", name: "Kai Vance" },
      { role: "3D Lookdev", name: "Kai Vance & Studio M" },
      { role: "Audio Architecture", name: "Milo K." },
    ],
    featured: true,
  },
  {
    id: "monolith-atelier",
    slug: "monolith-atelier",
    title: "MONOLITH — ARCHITECTURE OF LIGHT",
    client: "Aesop / Brutalist Monograph",
    category: "Brand Films",
    year: "2025",
    duration: "02:08",
    thumbnail: "/images/project-brand.jpg",
    videoUrl: "/videos/project-brand.mp4",
    shortDescription:
      "Meditative architectural brand essay exploring shadow, raw concrete, and quiet human presence.",
    description:
      "Crafted a slow-burn editorial rhythm allowing long-form 35mm locked-off frames to breathe before accelerating into tactile macro close-ups. Graded to preserve delicate highlight roll-off inside stark concrete interiors.",
    editingTechniques: [
      "Long-take contemplative pacing",
      "Diegetic acoustic room-tone weaving",
      "Halation & subtle gate-weave emulation",
      "Minimalist Swiss title cards",
    ],
    softwareUsed: ["Adobe Premiere Pro", "DaVinci Resolve", "Adobe Photoshop"],
    credits: [
      { role: "Film Editor & Finisher", name: "Kai Vance" },
      { role: "Creative Agency", name: "Atelier Nord" },
      { role: "DP", name: "Marcus Lindqvist" },
    ],
    featured: true,
  },
  {
    id: "velvet-static",
    slug: "velvet-static",
    title: "VELVET STATIC — LIVE TOUR VISUALS",
    client: "Kiasmos & Sony Music",
    category: "Music Videos",
    year: "2025",
    duration: "03:24",
    thumbnail: "/images/project-music.jpg",
    videoUrl: "/videos/project-music.mp4",
    shortDescription:
      "Strobe-lit atmospheric music film driven by razor-sharp percussion cuts and optical lens flares.",
    description:
      "Cut an arresting 3-minute music video built around live volumetric laser choreography. Layered 16mm scan overlays, optical prism distortions, and beat-locked flash frames to heighten visceral concert energy.",
    editingTechniques: [
      "BPM-locked stroboscopic montage",
      "Optical prism & 16mm film burn compositing",
      "Time-remapped silhouette choreography",
      "Anamorphic flare grading",
    ],
    softwareUsed: ["Adobe Premiere Pro", "Adobe After Effects", "DaVinci Resolve"],
    credits: [
      { role: "Editor & VFX", name: "Kai Vance" },
      { role: "Director", name: "Juno Mercer" },
      { role: "Label", name: "Sony Music UK" },
    ],
  },
  {
    id: "obsidian-horizon",
    slug: "obsidian-horizon",
    title: "OBSIDIAN HORIZON",
    client: "A24 / Independent Short",
    category: "Film Editing",
    year: "2025",
    duration: "14:10",
    thumbnail: "/images/project-film.jpg",
    videoUrl: "/videos/project-film.mp4",
    shortDescription:
      "Narrative thriller short edited for Sundance & Vimeo Staff Pick consideration, set across volcanic Iceland.",
    description:
      "Assembled over 18 hours of Alexa Mini LF dailies into a taut 14-minute atmospheric drama. Focused on psychological subtext through micro-reaction holds, off-screen sound cues, and stark tonal contrast.",
    editingTechniques: [
      "Narrative tension & L-cut dialogue sculpting",
      "Subtextual reaction-shot pacing",
      "Multi-reel sound stem prep & mixdown",
      "2.39:1 theatrical DCP finishing",
    ],
    softwareUsed: ["Adobe Premiere Pro", "DaVinci Resolve"],
    credits: [
      { role: "Lead Film Editor", name: "Kai Vance" },
      { role: "Writer / Director", name: "Freja Solberg" },
      { role: "Producer", name: "Northlight Pictures" },
    ],
  },
  {
    id: "neo-shibuya-runner",
    slug: "neo-shibuya-runner",
    title: "NEO-SHIBUYA // 2099",
    client: "Riot Games Creative",
    category: "2D & 3D Animation",
    year: "2026",
    duration: "01:05",
    thumbnail: "/images/project-animation.jpg",
    videoUrl: "/videos/project-animation.mp4",
    shortDescription:
      "Hybrid 2D cel-shaded frame-by-frame smears colliding with dynamic Blender 3D rooftop environments.",
    description:
      "Directed a high-impact animated teaser blending Blender camera projection environments with hand-drawn impact frames and After Effects glowing motion trails on 2s and 1s.",
    editingTechniques: [
      "Stepped 12fps/24fps hybrid animation timing",
      "Hand-crafted 2D smear & impact frames",
      "Blender Grease Pencil + 3D camera projection",
      "Multi-pass additive bloom compositing",
    ],
    softwareUsed: ["Blender", "Adobe After Effects", "Adobe Photoshop"],
    credits: [
      { role: "Animation Director & Compositor", name: "Kai Vance" },
      { role: "Character Design", name: "Kenji Sato" },
      { role: "Sound Design", name: "Pulse Foundry" },
    ],
  },
  {
    id: "apex-aero-drop",
    slug: "apex-aero-drop",
    title: "APEX AERO — DROP 04",
    client: "Nike Lab / Global Social",
    category: "Social Media Videos",
    year: "2026",
    duration: "00:28",
    thumbnail: "/images/project-social.jpg",
    videoUrl: "/videos/project-social.mp4",
    shortDescription:
      "High-retention kinetic product campaign engineered for Reels, TikTok, and flagship DOOH billboards.",
    description:
      "Designed a modular 9:16 and 16:9 launch sprint built around macro droplet slow-motion, whip-zoom transitions, and bold kinetic typographic hooks that drove 18M organic impressions in week one.",
    editingTechniques: [
      "First-1.5-second visual hook engineering",
      "Dynamic 9:16 / 16:9 adaptive framing",
      "Macro speed-ramp & sound riser synchronization",
      "High-contrast tactile LUT grading",
    ],
    softwareUsed: ["Adobe After Effects", "Adobe Premiere Pro", "Cinema 4D"],
    credits: [
      { role: "Editor & Motion Designer", name: "Kai Vance" },
      { role: "Studio Photography", name: "Unit 09 London" },
    ],
  },
];
