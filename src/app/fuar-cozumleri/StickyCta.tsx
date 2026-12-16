"use client";

import { useEffect, useState } from "react";

/**
 * Mobilde ekranın altında rahatsız etmeyen sabit "Ücretsiz Ön Analiz Al"
 * butonu. Hero geçilince belirir, formun kendisi görünürken gizlenir.
 * Sadece mobil/tablet (lg altı). Analitik: fair_sticky_cta_click.
 */
export default function StickyCta() {
  const [gorunur, setGorunur] = useState(false);

  useEffect(() => {
    const form = document.getElementById("analiz");
    let formGorunur = false;

    const gozlemci = form
      ? new IntersectionObserver(
          ([e]) => {
            formGorunur = e.isIntersecting;
            guncelle();
          },
          { rootMargin: "0px 0px -40% 0px" }
        )
      : null;
    if (form && gozlemci) gozlemci.observe(form);

    const guncelle = () => {
      setGorunur(window.scrollY > 560 && !formGorunur);
    };

    window.addEventListener("scroll", guncelle, { passive: true });
    guncelle();
    return () => {
      window.removeEventListener("scroll", guncelle);
      gozlemci?.disconnect();
    };
  }, []);

  const tikla = () => {
    try {
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
        "event",
        "fair_sticky_cta_click"
      );
    } catch {
      /* analitik yoksa sorun değil */
    }
  };

  return (
    <div
      aria-hidden={!gorunur}
      className={`fixed inset-x-0 bottom-0 z-40 lg:hidden transition-transform duration-300 ${
        gorunur ? "translate-y-0" : "translate-y-[130%]"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="border-t border-[var(--line)] bg-[#0a0a0f]/92 px-4 py-3 backdrop-blur-md">
        <a
          href="#analiz"
          onClick={tikla}
          tabIndex={gorunur ? 0 : -1}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#3B6EF0] text-[15px] font-semibold text-white"
        >
          Ücretsiz Ön Analiz Al
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
