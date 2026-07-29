"use client";

import { useRef } from "react";
import { sections } from "@/lib/sections";
import { useActiveSection } from "@/hooks/useActiveSection";
import { GraphicPanel } from "@/components/GraphicPanel";

export function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(
    sections.map((s) => s.id),
    containerRef
  );

  return (
    <div ref={containerRef} className="mx-auto max-w-6xl px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10">
        {/* Left column: prose, scrolls normally */}
        <div className="flex flex-col gap-32 py-24">
          {sections.map((section) => (
            <article
              key={section.id}
              data-section-id={section.id}
              className="min-h-[40vh] flex flex-col justify-center gap-4"
            >
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-[var(--foreground)]/85">
                  {p}
                </p>
              ))}
            </article>
          ))}
        </div>

        {/* Right column: sticky graphic panel, content keyed to active section */}
        <div className="hidden md:block">
          <div className="sticky top-16">
            <GraphicPanel active={active} />
            <p className="mt-3 text-xs text-center text-[var(--muted)] font-mono">
              active section: {active}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
