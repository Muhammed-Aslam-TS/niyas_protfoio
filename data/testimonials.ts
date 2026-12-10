export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  project: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Kai didn't just assemble our footage — he found an emotional pulse we didn't even know was hiding in the dailies. The final cut carried our entire global launch.",
    name: "Elena Rostova",
    role: "Executive Creative Director",
    company: "Polestar Performance Lab",
    project: "Nocturne Commercial Film",
  },
  {
    id: "t2",
    quote:
      "Rarely do you meet someone equally fluent in narrative editing, After Effects expressions, and Cinema 4D lookdev. Every transition feels physically inevitable.",
    name: "Marcus Lindqvist",
    role: "Head of Brand Design",
    company: "Atelier Nord",
    project: "Monolith Monograph Film",
  },
  {
    id: "t3",
    quote:
      "Our keynote motion package looked like an A24 opening title sequence. Turnaround was surgical, communication was effortless, and the energy in the room was electric.",
    name: "Soren Takahashi",
    role: "Commercial Film Director",
    company: "Klangwerk / Unit 09",
    project: "Kinetix OS Identity",
  },
  {
    id: "t4",
    quote:
      "From the very first assembly cut, Kai elevated our music video with razor-sharp rhythmic intuition and fearless DaVinci color grading.",
    name: "Juno Mercer",
    role: "Music Video Director",
    company: "Sony Music UK",
    project: "Velvet Static Tour Film",
  },
];
