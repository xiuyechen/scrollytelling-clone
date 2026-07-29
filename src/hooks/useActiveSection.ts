"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "@/lib/sections";

/**
 * Watches a set of section elements (by data-section-id attribute) and reports
 * which one is currently most "in view" near the vertical center of the viewport.
 *
 * This is the mechanism behind ai-2027.com's scroll-synced right-rail graphic:
 * IntersectionObserver with a rootMargin that shrinks the trigger zone to a thin
 * band near the middle of the screen, so "active section" changes exactly when
 * a heading crosses that band — not on arbitrary scroll-pixel thresholds.
 */
export function useActiveSection(
  sectionIds: SectionId[],
  containerRef: React.RefObject<HTMLElement | null>
): SectionId {
  const [active, setActive] = useState<SectionId>(sectionIds[0]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = sectionIds
      .map((id) => container.querySelector<HTMLElement>(`[data-section-id="${id}"]`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Among all sections currently intersecting the center band, pick the
        // one whose intersection ratio is highest (i.e. most centered).
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;

        const best = visible.reduce((a, b) =>
          a.intersectionRatio > b.intersectionRatio ? a : b
        );
        const id = (best.target as HTMLElement).dataset.sectionId as SectionId | undefined;
        if (id) setActive(id);
      },
      {
        // Shrink the observation window to a thin horizontal band near the
        // vertical middle of the viewport: top and bottom margins are large
        // negative values, leaving roughly the middle 20% as the trigger zone.
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, containerRef]);

  return active;
}
