"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { GaleriMetni } from "@/lib/atolye-dil";
import Gorsel, { gorselOrani } from "./Gorsel";

type Kare = { src: string; alt: string; yazi: string };

/**
 * Kırpılmayan galeri: görseller ikişer ikişer dizilir, sütunlar en/boy
 * oranına göre paylaşıldığı için aynı sıradaki iki kare aynı boyda durur.
 *
 * Tıklanan görsel tarayıcının kendi <dialog> penceresinde açılır; Esc ile
 * kapanma, odağın içeride kalması ve geri dönmesi tarayıcıdan gelir.
 */
export default function Galeri({ kareler, t }: { kareler: Kare[]; t: GaleriMetni }) {
  const pencere = useRef<HTMLDialogElement>(null);
  const [secili, setSecili] = useState<number | null>(null);
  const [yakin, setYakin] = useState(false);

  const ac = (i: number) => {
    setSecili(i);
    setYakin(false);
    pencere.current?.showModal();
  };
  const kapat = () => pencere.current?.close();
  const git = (yon: number) => {
    setYakin(false);
    setSecili((i) => ((i ?? 0) + yon + kareler.length) % kareler.length);
  };
  const tus = (e: KeyboardEvent) => {
    // Yakınlaştırılmış görselde oklar görseli kaydırır.
    if (yakin || kareler.length < 2) return;
    if (e.key === "ArrowRight") git(1);
    else if (e.key === "ArrowLeft") git(-1);
  };

  const siralar: Kare[][] = [];
  for (let i = 0; i < kareler.length; i += 2) siralar.push(kareler.slice(i, i + 2));
  const k = secili === null ? null : kareler[secili];

  return (
    <div className="ga">
      {siralar.map((s, si) => (
        <div
          key={s[0].src}
          className="ga-sira"
          style={
            {
              "--sutun": s.map((x) => `minmax(0, ${gorselOrani(x.src).toFixed(4)}fr)`).join(" "),
            } as CSSProperties
          }
        >
          {s.map((x, xi) => (
            <figure key={x.src}>
              <button
                type="button"
                className="ga-ac"
                onClick={() => ac(si * 2 + xi)}
                aria-label={`${t.ac}: ${x.alt}`}
                aria-haspopup="dialog"
              >
                <Gorsel src={x.src} alt={x.alt} sizes="(min-width: 900px) 56vw, 100vw" />
                <span className="ga-isaret" aria-hidden>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor">
                    <path d="M9.5 2.5h4v4M13.5 2.5l-5 5M6.5 13.5h-4v-4M2.5 13.5l5-5" />
                  </svg>
                </span>
              </button>
              <figcaption>{x.yazi}</figcaption>
            </figure>
          ))}
        </div>
      ))}

      <dialog
        ref={pencere}
        className="ga-pencere"
        aria-label={k?.yazi}
        onClose={() => {
          setSecili(null);
          setYakin(false);
        }}
        onKeyDown={tus}
        onClick={(e) => {
          if ((e.target as HTMLElement).dataset.zemin !== undefined) kapat();
        }}
      >
        {k && (
          <>
            <div className="ga-alan" data-yakin={yakin || undefined} data-zemin="">
              <button
                type="button"
                className="ga-buyuk"
                onClick={() => setYakin((y) => !y)}
                aria-label={`${t.yakinlas}: ${k.alt}`}
                aria-pressed={yakin}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={k.src} src={k.src} alt="" decoding="async" />
              </button>
            </div>
            <div className="ga-alt">
              <p aria-live="polite">
                {k.yazi}
                <span>
                  {(secili ?? 0) + 1} / {kareler.length}
                </span>
              </p>
              {kareler.length > 1 && (
                <>
                  <button type="button" onClick={() => git(-1)} aria-label={t.onceki}>
                    <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor">
                      <path d="M10 3L5 8l5 5" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => git(1)} aria-label={t.sonraki}>
                    <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor">
                      <path d="M6 3l5 5-5 5" />
                    </svg>
                  </button>
                </>
              )}
              <button type="button" onClick={kapat} aria-label={t.kapat}>
                <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor">
                  <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
                </svg>
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
