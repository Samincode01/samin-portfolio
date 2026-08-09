"use client";

import { useEffect, useState } from "react";
import { SCROLL } from "@/lib/constants";

export function useScrolled(offset = SCROLL.navbarOffset) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return scrolled;
}

export function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const idsKey = ids.join("|");

  useEffect(() => {
    const idList = idsKey.split("|").filter(Boolean);
    const sections = idList
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const ratios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        });

        let nextId = null;
        let bestRatio = 0;

        for (const id of idList) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            nextId = id;
          }
        }

        // Prefer the top-most intersecting section when ratios are close
        // to reduce flicker near section boundaries.
        if (bestRatio > 0 && nextId) {
          const close = idList.filter((id) => {
            const ratio = ratios.get(id) ?? 0;
            return ratio > 0 && Math.abs(ratio - bestRatio) < 0.08;
          });

          if (close.length > 1) {
            let topMost = close[0];
            let topY = Number.POSITIVE_INFINITY;

            close.forEach((id) => {
              const el = document.getElementById(id);
              if (!el) return;
              const y = el.getBoundingClientRect().top;
              if (y < topY) {
                topY = y;
                topMost = id;
              }
            });

            nextId = topMost;
          }

          setActiveId((current) => (current === nextId ? current : nextId));
        }
      },
      {
        // Offset for fixed navbar (~72px) + mid-viewport band for stability
        rootMargin: SCROLL.spyRootMargin,
        threshold: SCROLL.spyThreshold,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [idsKey]);

  return [activeId, setActiveId];
}

export function useBodyScrollLock(locked) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = locked ? "hidden" : previous;
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}
