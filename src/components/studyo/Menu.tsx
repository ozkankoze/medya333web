"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import DilSecici from "@/components/DilSecici";
import type { DilKodu } from "@/lib/diller";
import { site } from "@/lib/site";
import { STUDYO, ucYol, yol } from "@/lib/studyo-dil";
import "./studyo.css";

const WA =
  "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07s.9 2.4 1.02 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z";

/**
 * Sitenin tek üst çubuğu.
 * Geniş ekranda dört bağlantı solda durur; telefonda düğmeyle açılan tam
 * ekran menüye geçer. `yollar` verilirse bayraklar aynı sayfanın diğer
 * dillerine gider.
 */
export default function Menu({
  dil,
  waHref,
  yollar,
}: {
  dil: DilKodu;
  /** WhatsApp düğmesinin adresi; sayfanın hizmetine göre mesajı değişir. */
  waHref: string;
  yollar?: Record<DilKodu, string>;
}) {
  const t = STUDYO[dil].menu;
  const [acik, setAcik] = useState(false);
  const yer = usePathname();
  const dugme = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // İletişim bölümü ana sayfada; başka sayfadaysak oraya götür.
  // Hizmet sekmeleri de ana sayfanın içindedir, iletişim orada da vardır.
  const hizmette = yer.startsWith(yol(dil, "/hizmetler/"));
  const evde = yer === yol(dil) || hizmette;
  const diller =
    yollar ?? (hizmette ? ucYol(dil === "tr" ? yer : yer.slice(dil.length + 1)) : undefined);
  const bag = [
    { ad: t.hizmetler, y: yol(dil, "/hizmetler") },
    { ad: t.atolye, y: yol(dil, "/atolye") },
    { ad: t.projeler, y: yol(dil, "/projeler") },
    { ad: t.iletisim, y: `${evde ? "" : yol(dil)}#iletisim` },
  ];

  useEffect(() => {
    if (!acik) return;
    const eski = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const tus = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAcik(false);
        dugme.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      // Odak menünün içinde dönsün
      const o = Array.from(
        panel.current.querySelectorAll<HTMLElement>("a, button")
      );
      const ilk = o[0];
      const son = o[o.length - 1];
      if (e.shiftKey && document.activeElement === ilk) {
        e.preventDefault();
        son.focus();
      } else if (!e.shiftKey && document.activeElement === son) {
        e.preventDefault();
        ilk.focus();
      }
    };
    const genis = window.matchMedia("(min-width: 1024px)");
    const kapat = () => genis.matches && setAcik(false);
    document.addEventListener("keydown", tus);
    genis.addEventListener("change", kapat);
    return () => {
      document.body.style.overflow = eski;
      document.removeEventListener("keydown", tus);
      genis.removeEventListener("change", kapat);
    };
  }, [acik]);

  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/mockup/logo-beyaz.webp"
      alt={site.name}
      width={300}
      height={133}
      className="block h-[26px] w-auto lg:h-[30px]"
    />
  );

  return (
    <header
      lang={dil}
      className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 py-[15px]"
    >
      <div className="justify-self-start">
        <nav aria-label={t.ad} className="hidden items-center gap-6 lg:flex">
          {bag.map((b) => (
            <a
              key={b.y}
              href={b.y}
              aria-current={yer === b.y ? "page" : undefined}
              className="py-1 text-[14px] text-chalk/80 transition-colors hover:text-chalk aria-[current=page]:text-chalk aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-[7px]"
            >
              {b.ad}
            </a>
          ))}
        </nav>
        <button
          ref={dugme}
          type="button"
          onClick={() => setAcik(true)}
          aria-expanded={acik}
          aria-label={t.ac}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.09] backdrop-blur-[14px] lg:hidden"
        >
          <svg viewBox="0 0 18 18" aria-hidden className="h-[18px] w-[18px]">
            <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>
      </div>

      <a href={yol(dil)} className="justify-self-center">
        {logo}
      </a>

      <div className="flex items-center gap-2.5 justify-self-end">
        <DilSecici aktif={dil} yollar={diller} />
        <a
          href={`tel:${site.phoneRaw}`}
          className="mono hidden text-chalk xl:inline"
        >
          {site.phoneDisplay}
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="hidden h-8 w-8 place-items-center rounded-full bg-white/[0.09] backdrop-blur-[14px] transition-colors hover:bg-white/20 min-[420px]:grid"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="block h-[15px] w-[15px]">
            <path d={WA} />
          </svg>
        </a>
      </div>

      {/* Hero kendi katmanında durduğu için menü doğrudan body'ye çizilir. */}
      {acik && createPortal(
        <div
          ref={panel}
          lang={dil}
          role="dialog"
          aria-modal="true"
          aria-label={t.ad}
          className="mn-panel"
        >
          <div className="flex items-center justify-between">
            {logo}
            <button
              type="button"
              onClick={() => {
                setAcik(false);
                dugme.current?.focus();
              }}
              aria-label={t.kapat}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.09]"
            >
              <svg viewBox="0 0 18 18" aria-hidden className="h-[18px] w-[18px]">
                <path d="M3.5 3.5l11 11M14.5 3.5l-11 11" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>
          <nav aria-label={t.ad} className="mn-bag">
            {bag.map((b) => (
              <a key={b.y} href={b.y} onClick={() => setAcik(false)} className="display">
                {b.ad}
              </a>
            ))}
            <a
              href={yol(dil, "/originals")}
              onClick={() => setAcik(false)}
              className="or-marka mn-originals"
            >
              Medya333 <i>Originals</i>
            </a>
          </nav>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-mute">
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={`tel:${site.phoneRaw}`}>{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
