import type { CSSProperties } from "react";
import type { AtolyeProje } from "@/lib/atolye";
import type { DilKodu } from "@/lib/diller";
import { ATOLYE_SOZLUK, atolyeYolu, cevir, yuzde } from "@/lib/atolye-dil";
import { STUDYO } from "@/lib/studyo-dil";
import Gorsel from "./Gorsel";

/**
 * YAPIM ÇİZGİSİ
 *
 * İlerleme ayrı bir çubuk değil, görselin kendisi: ışık çizgisinin solunda
 * iş bitmiş, sağında hâlâ taslak. Çizgi projenin yüzdesinde durur.
 */
export function Kadraj({
  p,
  dil,
  genis = false,
  oncelik = false,
  sizes,
}: {
  p: AtolyeProje;
  dil: DilKodu;
  /** Detay sayfası: geniş açılış karesini kullan. */
  genis?: boolean;
  oncelik?: boolean;
  sizes: string;
}) {
  const t = ATOLYE_SOZLUK[dil];
  const kapak = (genis && p.sahne) || p.kapak;
  const taslak = genis && p.sahne ? p.sahneTaslak : p.taslak;
  const alt = `${p.ad}, ${cevir(p.hizmet, dil)}`;
  return (
    <>
      <span className="tz-kadraj" style={{ viewTransitionName: `at-${p.slug}` }}>
        <span className={`tz-taslak ${taslak ? "" : "tz-karart"}`}>
          <Gorsel src={taslak || kapak} alt="" sizes={sizes} odak={p.odak} oncelik={oncelik} />
        </span>
        <span className="tz-bitmis">
          <Gorsel src={kapak} alt={alt} sizes={sizes} odak={p.odak} oncelik={oncelik} />
        </span>
        <span className="tz-isik" aria-hidden />
      </span>
      <span
        className="tz-cetvel"
        role="progressbar"
        aria-label={`${p.ad}, ${t.ilerleme}`}
        aria-valuenow={p.ilerleme}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={yuzde(p.ilerleme, dil)}
      >
        <span className="tz-dolu" aria-hidden />
        <span className="tz-sayi" aria-hidden data-once={dil === "tr" || undefined} />
      </span>
    </>
  );
}

export const cizgiStili = (p: AtolyeProje) =>
  ({
    "--n": `${p.ilerleme}%`,
    "--say": p.ilerleme,
    "--renk": p.renk,
  }) as CSSProperties;

/** Medya333 Originals işareti. */
export function Marka() {
  return (
    <span className="or-marka">
      Medya333 <i>Originals</i>
    </span>
  );
}

const ALAN: Record<string, string> = {
  tam: "100vw",
  yatay: "(min-width: 900px) 64vw, 100vw",
  dikey: "(min-width: 900px) 33vw, 100vw",
  film: "100vw",
  butun: "100vw",
};

/** Devam eden iş kartı. */
export default function Tezgah({
  p,
  dil,
  ozetli = false,
}: {
  p: AtolyeProje;
  dil: DilKodu;
  /** Künyede projenin tek cümlelik özeti de görünsün mü? */
  ozetli?: boolean;
}) {
  const t = ATOLYE_SOZLUK[dil];
  return (
    <li className={`tz tz-${p.boy}`} style={cizgiStili(p)} data-goz="">
      <a href={atolyeYolu(dil, p.slug)} className="tz-bag">
        <Kadraj p={p} dil={dil} sizes={ALAN[p.boy]} />
        <div className="tz-kunye">
          <h3 className="display tz-ad">{p.ad}</h3>
          <span className="tz-hizmet">
            {cevir(p.hizmet, dil)}
            {p.kategori === "original" && <Marka />}
          </span>
          {(p.kapakEtiketi?.tr || p.kapakSahne) && (
            <span className="tz-etiket">
              {p.kapakEtiketi?.tr ? cevir(p.kapakEtiketi, dil) : STUDYO[dil].konsept}
            </span>
          )}
          {ozetli && <span className="tz-ozet">{cevir(p.ozet, dil)}</span>}
          <span className="at-incele">{t.incele}</span>
        </div>
      </a>
    </li>
  );
}

/** Ana sayfada görselsiz duran işler: tek satır, altı ilerleme kadar aydınlık. */
export function TezgahSatiri({ p, dil }: { p: AtolyeProje; dil: DilKodu }) {
  const t = ATOLYE_SOZLUK[dil];
  return (
    <li className="ts" style={cizgiStili(p)} data-goz="">
      <a href={atolyeYolu(dil, p.slug)}>
        <span className="display ts-ad">{p.ad}</span>
        <span className="ts-hizmet">{cevir(p.hizmet, dil)}</span>
        {p.durum === "devam" && (
          <span className="display ts-sayi">
            <span className="sr-only">{t.ilerleme} </span>
            {yuzde(p.ilerleme, dil)}
          </span>
        )}
        <span className="at-incele">{t.incele}</span>
      </a>
    </li>
  );
}
