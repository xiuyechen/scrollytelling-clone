export type SectionId = "intro" | "compute" | "agents" | "takeoff";

export interface Section {
  id: SectionId;
  heading: string;
  paragraphs: string[];
}

// Demo prose. Content is a stand-in narrative (not a factual forecast) whose only job
// is to give each section enough scroll height to trigger the IntersectionObserver
// and to motivate a distinct right-rail graphic per beat.
export const sections: Section[] = [
  {
    id: "intro",
    heading: "Mid 2027",
    paragraphs: [
      "A fictional AI lab has just shipped an agent that can independently carry out multi-day coding tasks. Internally, the team treats this less as a product launch and more as a checkpoint: research velocity is starting to bend.",
      "The graphic on the right will change as you scroll — each section below drives a different chart in the sticky panel. This is a teaching clone of ai-2027.com's scrollytelling mechanism, not a reproduction of its content or forecasts.",
      "Keep scrolling to see the panel switch from a compute-growth chart, to an agent capability comparison, to a takeoff-speed curve.",
    ],
  },
  {
    id: "compute",
    heading: "Compute keeps compounting",
    paragraphs: [
      "Training compute for frontier runs continues to scale roughly 4-5x per year, driven by larger clusters and better utilization. The right panel now shows a simple log-scale compute curve — this is the kind of chart the real site uses to ground its narrative in a quantitative trend.",
      "Notice that the graphic swapped as soon as this heading crossed into view. That handoff is driven by an IntersectionObserver watching each section's heading, not by tracking raw scroll pixels — which is what makes the sync feel precise regardless of viewport height.",
    ],
  },
  {
    id: "agents",
    heading: "Agents start doing real research",
    paragraphs: [
      "The lab's internal agent can now run experiments, read the results, and propose the next experiment with minimal human review. The right panel switches to a bar comparison: human researcher-hours vs. agent-hours spent per week on a fixed research goal.",
      "In the real site this is where a lot of the labor lives — not the scroll mechanism, but authoring a new bespoke chart for every narrative beat. This clone intentionally keeps that part small: three charts, not twenty.",
    ],
  },
  {
    id: "takeoff",
    heading: "Takeoff",
    paragraphs: [
      "As agents take over more of the research loop, the time between meaningful capability jumps compresses. The final graphic shows a stylized 'takeoff' curve — capability against time, with the slope steepening.",
      "That's the whole mechanism: sticky right column, scroll-driven section detection, and a small library of SVG components keyed to section id. Everything else is content-authoring volume.",
    ],
  },
];
