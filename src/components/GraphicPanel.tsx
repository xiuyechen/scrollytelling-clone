import type { SectionId } from "@/lib/sections";
import { IntroGraphic } from "@/components/graphics/IntroGraphic";
import { ComputeGraphic } from "@/components/graphics/ComputeGraphic";
import { AgentsGraphic } from "@/components/graphics/AgentsGraphic";
import { TakeoffGraphic } from "@/components/graphics/TakeoffGraphic";

const graphicBySection: Record<SectionId, () => React.ReactNode> = {
  intro: () => <IntroGraphic />,
  compute: () => <ComputeGraphic />,
  agents: () => <AgentsGraphic />,
  takeoff: () => <TakeoffGraphic />,
};

export function GraphicPanel({ active }: { active: SectionId }) {
  return (
    <div
      data-testid="graphic-panel"
      data-active-section={active}
      className="graph-border-box aspect-[4/3] w-full rounded-xl border border-black/10 dark:border-white/15 shadow-sm overflow-hidden"
    >
      {graphicBySection[active]()}
    </div>
  );
}
