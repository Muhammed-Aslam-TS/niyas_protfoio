export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Professional Video Editing",
    subtitle: "Narrative Rhythm & Precision Cuts",
    description:
      "Story-first editorial assembly across commercials, documentaries, branded features, and multi-cam productions.",
    deliverables: ["Offline & Online Edit", "Rhythmic Assembly", "Multi-format Mastering"],
  },
  {
    number: "02",
    title: "Motion Graphics",
    subtitle: "Kinetic Identity & Broadcast Systems",
    description:
      "Bespoke animated typography, sleek UI/HUD overlays, and cohesive visual systems built to command attention.",
    deliverables: ["Title Sequences", "Broadcast Packages", "Kinetic Typography"],
  },
  {
    number: "03",
    title: "After Effects Animation",
    subtitle: "Procedural Rigging & Compositing",
    description:
      "Complex expressions, seamless cleanup, sky/screen replacements, and polished visual effects finishing.",
    deliverables: ["VFX Compositing", "Procedural Rigs", "Modular Templates"],
  },
  {
    number: "04",
    title: "2D & 3D Animation",
    subtitle: "Dimensional Worlds & Hybrid Craft",
    description:
      "Stylized Cinema 4D and Blender product films, architectural motion studies, and hybrid 2D/3D sequences.",
    deliverables: ["3D Product Renders", "Camera Choreography", "Hybrid Cel + 3D"],
  },
  {
    number: "05",
    title: "Color Grading",
    subtitle: "Theatrical Look Development",
    description:
      "Scene-referred ACES pipelines in DaVinci Resolve crafting rich skin tones, halation, and cinema print depth.",
    deliverables: ["Custom Look LUTs", "ACES Color Pipeline", "Shot Matching"],
  },
  {
    number: "06",
    title: "Cinematic Editing",
    subtitle: "Trailers, Shorts & Music Films",
    description:
      "Emotion-driven montage blending sound architecture, pacing tension, and atmospheric visual storytelling.",
    deliverables: ["Director's Cuts", "Theatrical Trailers", "Music Film Assembly"],
  },
  {
    number: "07",
    title: "Promotional Videos",
    subtitle: "Product Launches & Brand Anthems",
    description:
      "High-converting launch films engineered to elevate brand prestige across keynotes, web heroes, and retail.",
    deliverables: ["Launch Hero Films", "Keynote Visuals", "Campaign Cutdowns"],
  },
  {
    number: "08",
    title: "Social Media Content",
    subtitle: "High-Retention Vertical Storytelling",
    description:
      "Thumb-stopping 9:16 reels, kinetic hooks, and fast-paced editorial sprints built for modern social feeds.",
    deliverables: ["Reels & TikTok Edits", "Hook Optimization", "Multi-Ratio Exports"],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Understanding the Vision",
    duration: "Days 1–2",
    description:
      "Deep-dive discovery into your brand voice, audience emotion, creative references, and campaign objectives before touching a single frame.",
    output: "Creative Brief & Mood Reel",
  },
  {
    step: "02",
    title: "Concept & Storyboarding",
    duration: "Days 3–5",
    description:
      "Building visual styleframes, pacing blueprints, typography direction, and rhythmic animatics so every beat is intentional.",
    output: "Styleframes & Beat Sheet",
  },
  {
    step: "03",
    title: "Editing & Motion Design",
    duration: "Days 6–12",
    description:
      "Crafting the narrative assembly, precision match cuts, 2D/3D motion sequences, and composited transitions at frame-accurate fidelity.",
    output: "Fine Cut & Motion Pass",
  },
  {
    step: "04",
    title: "Sound Design & Color Grading",
    duration: "Days 13–15",
    description:
      "Sculpting sub-bass risers, foley textures, and cinematic DaVinci Resolve color grades that unify every shot into a cohesive film.",
    output: "Master Grade & Audio Mix",
  },
  {
    step: "05",
    title: "Final Delivery",
    duration: "Day 16+",
    description:
      "Delivering broadcast ProRes masters, web-optimized 4K H.264/H.265 reels, and tailored multi-aspect social cutdowns ready to launch.",
    output: "Multi-Format Master Suite",
  },
];
