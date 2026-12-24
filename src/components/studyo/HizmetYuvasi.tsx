"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import type { HizmetKodu } from "@/lib/hizmetler";
import type { DilKodu } from "@/lib/diller";
import "./studyo.css";

/**
 * SAYFA İÇİNDE SAYFA
 *
 * İlk ekranın altındaki beş hizmet, altındaki alanın sahibidir: hiçbiri
 * seçili değilken ana sayfa bölümleri, biri seçilince yalnızca o hizmetin
 * sayfası görünür. Sayfa yenilenmez; adres çubuğu gerçek adrese
 * (/hizmetler/<slug>) geçer, o adres doğrudan da açılır.
 *
 * Geçiş, tarayıcının View Transitions özelliğiyle çizilir: şerit bir perde
 * gibi yukarı çıkar ve altındaki sayfayı açar. Desteklemeyen tarayıcıda ya da
 * hareket azaltıldığında içerik beklemeden değişir.
 *
 * Seçili olmayan hizmetler sayfada hiç bulunmaz, görsel ve videoları da
 * istenmez.
 */

export type Sekme = {
  kod: HizmetKodu;
  ad: string;
  yol: string;
  /** Tarayıcı sekmesinde görünen başlık. */
  baslik: string;
  /** Üstüne gelince önden istenen ilk kareler. */
  onden: { src: string; srcSet?: string; sizes?: string }[];
};
type Gorunum = HizmetKodu | null;
type Yon = "ac" | "kapa" | "ileri" | "geri";
type Gecis = { finished: Promise<void>; ready: Promise<void> };

const duz = (y: string) => y.replace(/\/+$/, "") || "/";
/** Yeni sahnenin ilk kareleri için en fazla bu kadar beklenir. */
const EN_COK = 450;
/** Belge bu sayfayla mı açıldı, yoksa site içinden mi gelindi? */
let belgeyleAcildi = true;

export default function HizmetYuvasi({
  dil,
  ilk = null,
  ev,
  sekmeler,
  paneller,
  etiket,
  children,
}: {
  dil: DilKodu;
  /** Sayfa doğrudan bir hizmet adresiyle açıldıysa o hizmet. */
  ilk?: Gorunum;
  ev: { yol: string; ad: string; baslik: string };
  sekmeler: Sekme[];
  paneller: Record<HizmetKodu, ReactNode>;
  etiket: string;
  /** Ana sayfanın kendi bölümleri. */
  children: ReactNode;
}) {
  const [kod, setKod] = useState<Gorunum>(ilk);
  // Ana sayfa bölümleri bir kez açılınca sayfada kalır (yazılan mesaj silinmesin).
  const [evAcildi, setEvAcildi] = useState(ilk === null);
  const [yapisik, setYapisik] = useState(false);

  const simdi = useRef<Gorunum>(ilk);
  const isaret = useRef<HTMLDivElement>(null);
  const serit = useRef<HTMLElement>(null);
  const liste = useRef<HTMLUListElement>(null);
  const alan = useRef<HTMLDivElement>(null);
  const konum = useRef(new Map<Gorunum, number>());
  const sira = useRef(0);

  /** Adresin hangi görünüme ait olduğu; bu sayfaya ait değilse undefined. */
  const bul = useCallback(
    (y: string): Gorunum | undefined =>
      duz(y) === duz(ev.yol) ? null : sekmeler.find((s) => s.yol === duz(y))?.kod,
    [ev.yol, sekmeler]
  );

  const seritYeri = () =>
    Math.ceil((isaret.current?.getBoundingClientRect().top ?? 0) + window.scrollY);

  const olc = useCallback(() => {
    const ust = isaret.current?.getBoundingClientRect().top ?? 1;
    setYapisik(simdi.current !== null && ust <= 0.5);
  }, []);

  /** Telefonda seçili hizmet şeridin ortasına gelsin. */
  const ortala = useCallback((yumusak: boolean) => {
    const u = liste.current;
    const a = u?.querySelector<HTMLElement>("[aria-current]");
    if (!u) return;
    const sol = a ? a.offsetLeft - u.offsetLeft - (u.clientWidth - a.offsetWidth) / 2 : 0;
    u.scrollTo({ left: sol, behavior: yumusak ? "smooth" : "instant" });
  }, []);

  const gec = useCallback(
    (yeni: Gorunum, y: number | "serit", aninda = false) => {
      const eski = simdi.current;
      if (eski !== yeni) konum.current.set(eski, window.scrollY);
      simdi.current = yeni;
      const no = ++sira.current;

      const degistir = () => {
        flushSync(() => {
          setKod(yeni);
          if (yeni === null) setEvAcildi(true);
        });
        window.scrollTo({ top: y === "serit" ? seritYeri() : y, behavior: "instant" });
        flushSync(olc);
        document.title =
          yeni === null ? ev.baslik : sekmeler.find((s) => s.kod === yeni)!.baslik;
        ortala(!aninda);
      };

      const d = document as Document & {
        startViewTransition?: (f: () => Promise<void> | void) => Gecis;
      };
      const sakin = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (aninda || sakin || !d.startViewTransition || document.hidden) {
        degistir();
        return;
      }

      const kok = document.documentElement;
      const nerede = (k: Gorunum) => sekmeler.findIndex((s) => s.kod === k);
      const yon: Yon =
        eski === null
          ? "ac"
          : yeni === null
            ? "kapa"
            : nerede(yeni) > nerede(eski)
              ? "ileri"
              : "geri";
      // Perdenin kenarı şeridin durduğu yerden başlar.
      const kenar = () => {
        const r = serit.current?.getBoundingClientRect();
        const h = window.innerHeight;
        const k = r && r.bottom > 0 && r.top < h ? r.top : h;
        kok.style.setProperty("--perde-y", `${Math.max(0, Math.round(k))}px`);
      };
      kok.dataset.perde = yon;
      kenar();

      const g = d.startViewTransition(async () => {
        degistir();
        if (yon === "kapa") kenar();
        // Perde boş bir kareye açılmasın: ekrandaki ilk görselleri kısaca bekle.
        const h = window.innerHeight;
        const kareler = Array.from(alan.current?.querySelectorAll("img") ?? []).filter((i) => {
          const r = i.getBoundingClientRect();
          return r.width > 0 && r.bottom > 0 && r.top < h && r.right > 0 && r.left < window.innerWidth;
        });
        await Promise.race([
          Promise.all(
            kareler.map((i) => {
              i.loading = "eager";
              return i.decode().catch(() => {});
            })
          ),
          new Promise((r) => setTimeout(r, EN_COK)),
        ]);
      });
      g.ready.catch(() => {});
      g.finished
        .catch(() => {})
        .finally(() => {
          if (no !== sira.current) return;
          delete kok.dataset.perde;
          kok.style.removeProperty("--perde-y");
        });
    },
    [ev.baslik, olc, ortala, sekmeler]
  );

  /* Adres ile görünüm ilk açılışta ayrı düşebilir (başka sayfadan geri dönüş). */
  useLayoutEffect(() => {
    const k = bul(window.location.pathname);
    if (k !== undefined && k !== simdi.current) gec(k, k ? "serit" : 0, true);
    // Dil değişince de hizmetin başında kalınsın (Next sayfayı en üste alır).
    const siteIcinden = !belgeyleAcildi;
    belgeyleAcildi = false;
    if (siteIcinden && simdi.current)
      requestAnimationFrame(() =>
        window.scrollTo({ top: seritYeri(), behavior: "instant" })
      );
    ortala(false);
    olc();
  }, [bul, gec, olc, ortala]);

  useEffect(() => {
    /* Bu sayfanın adreslerine giden her bağlantı (şerit, logo, sahne başlığı)
       yerinde açılır. Yeni sekme ve kısayol tuşları tarayıcıya kalır. */
    const tikla = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      // Perde açılırken şerit bir görüntüdür, tıklama altına düşer: hangi
      // hizmete basıldığını yerinden bul, geçişin bitmesi beklenmesin.
      const perdede = document.documentElement.dataset.perde
        ? Array.from(serit.current?.querySelectorAll("a") ?? []).find((s) => {
            const r = s.getBoundingClientRect();
            return (
              e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
            );
          })
        : undefined;
      const a = perdede ?? (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || !a.href) return;
      const u = new URL(a.href);
      if (u.origin !== window.location.origin) return;
      if (u.hash) {
        konum.current.set(simdi.current, window.scrollY);
        return;
      }
      if (a.target && a.target !== "_self") return;
      const k = bul(u.pathname);
      if (k === undefined) return;
      e.preventDefault();
      if (k === simdi.current) {
        window.scrollTo({ top: k ? seritYeri() : 0, behavior: "smooth" });
        return;
      }
      window.history.pushState(null, "", u.pathname);
      gec(k, k ? "serit" : 0);
    };

    const gez = (e: PopStateEvent) => {
      const k = bul(window.location.pathname);
      if (k === undefined) return;
      if (k === simdi.current) {
        const hedef = window.location.hash.slice(1);
        const el = hedef && document.getElementById(hedef);
        if (el) el.scrollIntoView();
        else window.scrollTo({ top: konum.current.get(k) ?? (k ? seritYeri() : 0) });
        return;
      }
      // Telefonda kaydırarak geri gelirken tarayıcı kendi geçişini zaten çizer.
      const hazir = (e as PopStateEvent & { hasUAVisualTransition?: boolean })
        .hasUAVisualTransition;
      gec(k, konum.current.get(k) ?? (k ? "serit" : 0), hazir);
    };

    // Yer hatırlama bu sayfada bize ait; ayrılırken tarayıcıya geri verilir.
    const al = () => {
      window.history.scrollRestoration = "manual";
    };
    const ver = () => {
      window.history.scrollRestoration = "auto";
    };
    al();
    document.addEventListener("click", tikla, true);
    window.addEventListener("popstate", gez);
    window.addEventListener("scroll", olc, { passive: true });
    window.addEventListener("resize", olc, { passive: true });
    window.addEventListener("pageshow", al);
    window.addEventListener("pagehide", ver);
    return () => {
      ver();
      document.removeEventListener("click", tikla, true);
      window.removeEventListener("popstate", gez);
      window.removeEventListener("scroll", olc);
      window.removeEventListener("resize", olc);
      window.removeEventListener("pageshow", al);
      window.removeEventListener("pagehide", ver);
    };
  }, [bul, gec, olc]);

  /** Niyet belli olunca yalnızca o hizmetin ilk kareleri önden istenir. */
  const istendi = useRef(new Set<HizmetKodu>());
  const onden = (s: Sekme) => {
    if (istendi.current.has(s.kod)) return;
    istendi.current.add(s.kod);
    for (const g of s.onden) {
      const i = new Image();
      if (g.sizes) i.sizes = g.sizes;
      if (g.srcSet) i.srcset = g.srcSet;
      i.src = g.src;
    }
  };

  return (
    <>
      <div ref={isaret} id="hizmet-serit" className="ds-isaret" aria-hidden />
      <nav
        ref={serit}
        className="gutter ds"
        aria-label={etiket}
        lang={dil}
        data-secili={kod ? "" : undefined}
        data-yapisik={yapisik ? "" : undefined}
      >
        <div>
          <a
            href={ev.yol}
            className="ds-ev"
            aria-hidden={kod ? undefined : true}
            tabIndex={kod ? undefined : -1}
          >
            <span>
              <svg viewBox="0 0 18 18" aria-hidden>
                <path d="M15.5 9h-13M7.5 4l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <span>{ev.ad}</span>
            </span>
          </a>
          <ul ref={liste}>
            {sekmeler.map((s) => (
              <li key={s.kod}>
                <a
                  href={s.yol}
                  className="display"
                  aria-current={kod === s.kod ? "page" : undefined}
                  onPointerEnter={() => onden(s)}
                  onPointerDown={() => onden(s)}
                  onFocus={() => onden(s)}
                >
                  {s.ad}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div ref={alan}>
        {kod && (
          <div key={kod} className="hs">
            {paneller[kod]}
          </div>
        )}
        {evAcildi && <div hidden={kod !== null}>{children}</div>}
      </div>

      {ilk && (
        /* Hizmet adresiyle gelen ziyaretçi, ilk boyamadan önce hizmetin
           başına alınır. Yenileme ve geri tuşunda yeri tarayıcı bilir. */
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var n=performance.getEntriesByType('navigation')[0];if(location.hash||(n&&n.type!=='navigate'))return;var s=document.getElementById('hizmet-serit');if(s)scrollTo({top:Math.ceil(s.getBoundingClientRect().top+scrollY),behavior:'instant'})})()",
          }}
        />
      )}
    </>
  );
}
