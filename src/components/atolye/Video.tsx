"use client";

import { useEffect, useRef, useState } from "react";
import Gorsel from "./Gorsel";

/**
 * Sessiz, dönen kısa video. Ekrana yaklaşınca yüklenir, ekrandan çıkınca
 * durur. Hareketi azaltan ya da veri tasarrufu açık cihazda kendiliğinden
 * başlamaz. Düğme, videoyu durdurmak isteyen ziyaretçi için.
 */
export function Dongu({
  src,
  poster,
  alt,
  sizes,
  odak,
  oynat,
  durdur,
  dugme = true,
}: {
  src: string;
  poster: string;
  alt: string;
  sizes?: string;
  odak?: string;
  oynat: string;
  durdur: string;
  dugme?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [calisiyor, setCalisiyor] = useState(false);
  const elle = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const ag = (navigator as { connection?: { saveData?: boolean } }).connection;
    elle.current =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || !!ag?.saveData;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return v.pause();
        if (elle.current) return;
        if (!v.src) v.src = src;
        v.play().catch(() => {});
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  const degistir = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      elle.current = false;
      if (!v.src) v.src = src;
      v.play().catch(() => {});
    } else {
      elle.current = true;
      v.pause();
    }
  };

  return (
    <>
      <Gorsel src={poster} alt={alt} sizes={sizes} odak={odak} />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        className="at-video"
        data-acik={calisiyor || undefined}
        style={odak ? { objectPosition: odak } : undefined}
        onPlaying={() => setCalisiyor(true)}
        onPause={() => setCalisiyor(false)}
      />
      {dugme && (
        <button
          type="button"
          className="at-durdur"
          onClick={degistir}
          aria-label={calisiyor ? durdur : oynat}
        >
          <svg viewBox="0 0 16 16" aria-hidden fill="currentColor">
            {calisiyor ? (
              <path d="M4.5 3h2v10h-2zM9.5 3h2v10h-2z" />
            ) : (
              <path d="M5 3l8 5-8 5z" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}

/** Sesli tanıtım filmi: önce kapak, tıklanınca oynatıcı. */
export function Film({
  src,
  poster,
  alt,
  ac,
}: {
  src: string;
  poster: string;
  alt: string;
  ac: string;
}) {
  const [acik, setAcik] = useState(false);
  if (acik)
    return (
      <video
        src={src}
        poster={poster}
        controls
        autoPlay
        playsInline
        className="at-film-video"
        aria-label={alt}
      />
    );
  return (
    <button
      type="button"
      className="at-film-ac"
      onClick={() => setAcik(true)}
      aria-label={`${ac}: ${alt}`}
    >
      <Gorsel src={poster} alt="" sizes="(min-width: 900px) 34vw, 90vw" />
      <span className="at-film-yazi">
        <svg viewBox="0 0 16 16" aria-hidden fill="currentColor">
          <path d="M5 3l8 5-8 5z" />
        </svg>
        {ac}
      </span>
    </button>
  );
}
