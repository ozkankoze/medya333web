"use client";

import { useEffect } from "react";

/**
 * Kaydırma gözü: `data-goz` taşıyan parçalar ekrana girince canlanır.
 *
 * JavaScript çalışmazsa her şey zaten son halinde görünür; bekleme durumu
 * yalnızca burada, ekranın altında kalan parçalara verilir.
 */
export default function Goz() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hepsi = Array.from(document.querySelectorAll<HTMLElement>("[data-goz]"));
    const io = new IntersectionObserver(
      (g) => {
        for (const e of g) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.goz = "gordu";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0.08 }
    );
    for (const el of hepsi) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      el.dataset.goz = "bekle";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of hepsi) if (el.dataset.goz === "bekle") el.dataset.goz = "";
    };
  }, []);
  return null;
}
