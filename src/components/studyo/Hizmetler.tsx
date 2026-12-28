import type { CSSProperties, ReactNode } from "react";
import type { DilKodu } from "@/lib/diller";
import { ATOLYE_SOZLUK, atolyeYolu, cevir } from "@/lib/atolye-dil";
import type { AtolyeProje } from "@/lib/atolye";
import type { Project } from "@/lib/projects";
import { projeleriCevir } from "@/lib/proje-ceviri";
import { hizmetler, hizmetYolu, wa, type Hizmet, type HizmetKodu } from "@/lib/hizmetler";
import { STUDYO, yol } from "@/lib/studyo-dil";
import { DUVAR_SIZES, duvarGorseli } from "@/lib/mockup";
import Gorsel from "@/components/atolye/Gorsel";
import { Dongu, Film } from "@/components/atolye/Video";
import "@/components/atolye/atolye.css";
import "./studyo.css";

/** Duvarda akan siteler: /public/mockup içindeki gerçek ekran görüntüleri. */
const DUVAR = [
  ["locksansafety", "gaziefendibaklava", "derengigi"],
  ["sunpide", "otocentermarket", "koseisguvenligi"],
  ["beyperde", "sofilx", "lockoutturkey"],
];

function Web({ hemen }: { hemen: boolean }) {
  return (
    <div className="hz-duvar" aria-hidden>
      {DUVAR.map((s, i) => (
        <div key={i} className="hz-sutun">
          {s.map((a, sira) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={a}
              {...duvarGorseli(a)}
              sizes={DUVAR_SIZES}
              alt=""
              loading={hemen && sira < 2 ? "eager" : "lazy"}
              decoding="async"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function Yazilim({ dil }: { dil: DilKodu }) {
  const t = ATOLYE_SOZLUK[dil];
  const alt = STUDYO[dil].hizmet.ornekVeri;
  return (
    <div className="hz-paneller">
      <div className="hz-pencere arka">
        <Dongu
          src="/atolye/salonkolay-panel-hafta.mp4"
          poster="/atolye/salonkolay-panel-hafta.webp"
          alt=""
          sizes="(min-width: 900px) 52vw, 90vw"
          oynat={t.oynat}
          durdur={t.durdur}
          dugme={false}
        />
      </div>
      <div className="hz-pencere on">
        <Dongu
          src="/atolye/salonkolay-panel-gun.mp4"
          poster="/atolye/salonkolay-panel-gun.webp"
          alt={alt}
          sizes="(min-width: 900px) 52vw, 90vw"
          oynat={t.oynat}
          durdur={t.durdur}
        />
      </div>
    </div>
  );
}

function Mobil({ dil }: { dil: DilKodu }) {
  const t = ATOLYE_SOZLUK[dil];
  return (
    <div className="hz-telefonlar">
      <div className="hz-tel">
        <Dongu
          src="/atolye/salonkolay-uyg.mp4"
          poster="/atolye/salonkolay-uyg.webp"
          alt="SalonKolay"
          oynat={t.oynat}
          durdur={t.durdur}
          dugme={false}
        />
      </div>
      <div className="hz-tel orta">
        <Gorsel src="/atolye/stoicum-2.webp" alt="STOICUM" />
      </div>
      <div className="hz-tel">
        <Dongu
          src="/atolye/salonkolay-randevu.mp4"
          poster="/atolye/salonkolay-randevu.webp"
          alt="SalonKolay"
          oynat={t.oynat}
          durdur={t.durdur}
        />
      </div>
    </div>
  );
}

function Oyun() {
  return (
    <div className="hz-oyun">
      {["istanbul-life", "istanbul-life-istiklal", "istanbul-life-tramvay"].map((g) => (
        <Gorsel
          key={g}
          src={`/atolye/${g}.webp`}
          alt={g === "istanbul-life" ? "İstiklal Caddesi, Leartes Studios" : ""}
          sizes="100vw"
        />
      ))}
    </div>
  );
}

const FILMLER = [
  { ad: "film-ai", film: "/atolye/film-ai.mp4" },
  { ad: "film-yazilim", film: "/atolye/film-yazilim.mp4" },
  { ad: "film-salonkolay", film: "/atolye/film-salonkolay.mp4" },
  { ad: "film-sunpide", film: "/atolye/sunpide-film.mp4" },
];

function Filmler({ dil, sesli }: { dil: DilKodu; sesli: boolean }) {
  const t = ATOLYE_SOZLUK[dil];
  return (
    <div className="hz-filmler">
      {FILMLER.map((f, i) => (
        <div className="hz-film" key={f.ad}>
          {sesli ? (
            <Film
              src={f.film}
              poster={`/atolye/${f.ad}.webp`}
              alt={`Medya 333, ${i + 1}`}
              ac={t.filmiAc}
            />
          ) : (
            <Dongu
              src={`/atolye/${f.ad}-k.mp4`}
              poster={`/atolye/${f.ad}.webp`}
              alt={`Medya 333, ${i + 1}`}
              sizes="(min-width: 900px) 18vw, 60vw"
              oynat={t.oynat}
              durdur={t.durdur}
              dugme={i === FILMLER.length - 1}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function gorsel(kod: HizmetKodu, dil: DilKodu, sesli: boolean, hemen: boolean): ReactNode {
  switch (kod) {
    case "web":
      return <Web hemen={hemen} />;
    case "yazilim":
      return <Yazilim dil={dil} />;
    case "mobil":
      return <Mobil dil={dil} />;
    case "oyun":
      return <Oyun />;
    case "film":
      return <Filmler dil={dil} sesli={sesli} />;
  }
}

/** Sahnelerin ilk ekranda görünen kareleri: [adres, sizes]. Sekmenin üstüne gelince önden istenir. */
export const ILK_KARELER: Record<HizmetKodu, [string, string?][]> = {
  web: DUVAR.flatMap((s) => s.slice(0, 2)).map((a) => [`/mockup/${a}-d.webp`, DUVAR_SIZES]),
  yazilim: [
    ["/atolye/salonkolay-panel-hafta.webp", "(min-width: 900px) 52vw, 90vw"],
    ["/atolye/salonkolay-panel-gun.webp", "(min-width: 900px) 52vw, 90vw"],
  ],
  mobil: [
    ["/atolye/salonkolay-uyg.webp", "100vw"],
    ["/atolye/stoicum-2.webp", "100vw"],
    ["/atolye/salonkolay-randevu.webp", "100vw"],
  ],
  oyun: [["/atolye/istanbul-life.webp", "100vw"]],
  film: FILMLER.map((f) => [`/atolye/${f.ad}.webp`, "(min-width: 900px) 34vw, 90vw"]),
};

/** Her disiplinin altında gösterilecek işler, projenin türünden bulunur. */
export const ILGILI: Record<HizmetKodu, (p: AtolyeProje) => boolean> = {
  web: (p) => p.tur === "web",
  yazilim: (p) => p.tur === "yazilim",
  mobil: (p) =>
    p.tur === "mobil" || p.slug === "salonkolay" || p.slug === "alti-ustu-futbol",
  oyun: (p) => p.tur === "oyun",
  film: (p) => p.tur === "film",
};

/**
 * Hizmetin altında gösterilecek işler: biten iş varsa yalnızca bitenler.
 * Devam edenler Açık Atölye'de durur; hiç biteni olmayan hizmette (oyun)
 * devam edenler gösterilir.
 */
export function gosterilecek(isler: AtolyeProje[], kod: HizmetKodu) {
  const l = isler.filter(ILGILI[kod]);
  const biten = l.filter((p) => p.durum === "tamam");
  return biten.length ? biten : l;
}

/** Yayındaki siteler hangi hizmetin altında dursun? */
export const SITELER: Partial<Record<HizmetKodu, (p: Project) => boolean>> = {
  web: (p) => p.category !== "Platform",
  yazilim: (p) => p.category === "Platform",
};
export const sade = (s: string) =>
  s.toLocaleLowerCase("tr").replace(/[^a-z0-9çğıöşü]/g, "");

/** /hizmetler sayfasında web tasarımın altında adı geçen işler, bu sırayla. */
export const ONE_CIKAN = ["Locksan Safety", "Oto Center Market", "Sofilx Filtre", "Sunpide"];

type Satir = { ad: string; bilgi: string; yol: string; disari?: boolean };

/** /hizmetler sayfasındaki kısa iş listesi. */
function satirlar(
  kod: HizmetKodu,
  dil: DilKodu,
  isler: AtolyeProje[],
  siteler: Project[]
): Satir[] {
  const atolyeden = gosterilecek(isler, kod).map((p) => ({
    ad: p.ad,
    bilgi: cevir(p.hizmet, dil),
    yol: atolyeYolu(dil, p.slug),
  }));
  const olur = SITELER[kod];
  if (!olur) return atolyeden;
  const siteden = projeleriCevir(siteler.filter(olur), dil).map((p) => ({
    ad: p.title,
    bilgi: p.category,
    yol: p.url,
    disari: true,
  }));
  const varolan = new Set(atolyeden.map((s) => sade(s.ad)));
  const hepsi: Satir[] = [
    ...atolyeden,
    ...siteden.filter((s) => !varolan.has(sade(s.ad)) && s.ad !== "Stoicum"),
  ];
  if (kod !== "web") return hepsi;
  return ONE_CIKAN.flatMap((ad) => hepsi.find((s) => sade(s.ad) === sade(ad)) ?? []);
}

/** Bir disiplinin sinema karesi: görsel, iddia, kısa metin ve kendi iletişim düğmesi. */
export function HizmetSahnesi({
  h,
  dil,
  sesli = false,
  hemen = sesli,
  duzey: B = "h3",
  bagli = false,
}: {
  h: Hizmet;
  dil: DilKodu;
  /** Filmler sesli oynatıcıyla mı gelsin? */
  sesli?: boolean;
  /**
   * Görseller beklemeden mi istensin? Yalnızca sahne ilk ekrandaysa: React,
   * "eager" görseli panel kapalıyken bile önden indirtiyor.
   */
  hemen?: boolean;
  duzey?: "h1" | "h2" | "h3";
  /** İddia, hizmetin kendi sayfasına bağlansın mı? */
  bagli?: boolean;
}) {
  const t = STUDYO[dil].hizmet;
  const not: Partial<Record<HizmetKodu, string>> = {
    yazilim: t.ornekVeri,
    mobil: t.ornekVeri,
    oyun: t.oyunNot,
  };
  return (
    <div className="hz-sahne">
      {gorsel(h.kod, dil, sesli, hemen)}
      <div className="hz-yazi">
        <p className="hz-ad">{h.ad[dil]}</p>
        <B className="display">
          {bagli ? <a href={hizmetYolu(dil, h.kod)}>{h.baslik[dil]}</a> : h.baslik[dil]}
        </B>
        <p className="hz-metin">{h.metin[dil]}</p>
        <a
          href={wa(dil, h.kod)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn hz-btn"
        >
          {t.konus}
        </a>
        {not[h.kod] && <p className="hz-not">{not[h.kod]}</p>}
      </div>
    </div>
  );
}

/**
 * Beş disiplin, beş sahne.
 *
 * Ana sayfada sahneler üst üste kapanan perdeler gibi ilerler (yalnızca CSS
 * `position: sticky`, betik yok). /hizmetler sayfasında aynı sahnelerin
 * altına kapsam ve ilgili işler eklenir.
 */
export default function Hizmetler({
  dil,
  ayrinti = false,
  isler = [],
  siteler = [],
}: {
  dil: DilKodu;
  ayrinti?: boolean;
  isler?: AtolyeProje[];
  siteler?: Project[];
}) {
  const t = STUDYO[dil].hizmet;
  const B = ayrinti ? "h1" : "h2";

  return (
    <section className={`hz ${ayrinti ? "hz-uzun" : ""}`} id="hizmetler" lang={dil}>
      <div className="gutter hz-bas">
        <B className="display at-dev">
          {t.baslik.map((s, i) => (
            <span key={s}>
              <span>{i ? s : `${s} `}</span>
            </span>
          ))}
        </B>
        <p className="at-giris">{t.metin}</p>
      </div>

      <div className="hz-yigin">
        {hizmetler.map((h, i) => {
          const ilgili = ayrinti ? satirlar(h.kod, dil, isler, siteler) : [];
          return (
            <article key={h.kod} id={h.kod} className={`hz-kare hz-${h.kod}`}>
              <HizmetSahnesi h={h} dil={dil} sesli={ayrinti} bagli duzey={ayrinti ? "h2" : "h3"} />
              {ayrinti && (
                <div className="gutter hz-ek">
                  <div>
                    <h3>{t.kapsam}</h3>
                    <ul>
                      {h.kapsam[dil].map((k) => (
                        <li key={k}>{k}</li>
                      ))}
                    </ul>
                  </div>
                  {ilgili.length > 0 && (
                    <div>
                      <h3>{t.ornekler}</h3>
                      <ul className="hz-isler">
                        {ilgili.map((p) => (
                          <li key={p.ad}>
                            <a
                              href={p.yol}
                              {...(p.disari && { target: "_blank", rel: "noopener noreferrer" })}
                            >
                              <span className="display">{p.ad}</span>
                              <span>
                                {p.bilgi}
                                {p.disari && " ↗"}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              <span
                aria-hidden
                className="hz-sira"
                style={{ "--i": i } as CSSProperties}
              />
            </article>
          );
        })}
      </div>

      {!ayrinti && (
        <div className="gutter at-tumu hz-tumu">
          <a href={yol(dil, "/hizmetler")} className="display">
            {t.hepsi}
            <span aria-hidden> →</span>
          </a>
        </div>
      )}
    </section>
  );
}
