"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export function OfferingsReveal({ children }: { children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (
      !grid ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".offering-card"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-pending");
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 },
    );

    cards.forEach((card) => {
      if (card.getBoundingClientRect().top >= window.innerHeight) {
        card.classList.add("reveal-pending");
        observer.observe(card);
      }
    });

    return () => {
      observer.disconnect();
      cards.forEach((card) => card.classList.remove("reveal-pending", "reveal-visible"));
    };
  }, []);

  return (
    <div className="offerings-grid" ref={gridRef}>
      {children}
    </div>
  );
}
