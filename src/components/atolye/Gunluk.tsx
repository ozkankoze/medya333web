import type { CSSProperties } from "react";
import type { AtolyeProje } from "@/lib/atolye";
import type { DilKodu } from "@/lib/diller";
import { cevir } from "@/lib/atolye-dil";
import { STUDYO } from "@/lib/studyo-dil";
import Gorsel from "./Gorsel";

const YEREL: Record<DilKodu, string> = { tr: "tr-TR", en: "en-GB", bs: "bs-Latn-BA" };

/** "2026-12-21" → ["21 Aralık", "2026"]. Saat dilimi günü kaydırmasın diye UTC. */
function tarihYaz(t: string, dil: DilKodu): [string, string] {
  const d = new Date(`${t}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return [t, ""];
  return [
    new Intl.DateTimeFormat(YEREL[dil], {
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(d),
    String(d.getUTCFullYear()),
  ];
}

/**
 * GELİŞİM GÜNLÜĞÜ
 * Boş alan çizilmez: bilinmeyen aşama ya da hedef "yok" diye yazılmaz.
 */
export default function Gunluk({ p, dil }: { p: AtolyeProje; dil: DilKodu }) {
  const g = p.gunluk;
  if (!g) return null;
  const t = STUDYO[dil].gunluk;
  const ozet = [
    [t.son, g.son],
    [t.asama, g.asama],
    [t.hedef, g.hedef],
  ] as const;
  const dolu = ozet.filter(([, m]) => m?.tr);
  const notlar = [...(g.notlar ?? [])]
    .filter((n) => n.metin?.tr)
    .sort((a, b) => b.tarih.localeCompare(a.tarih));
  if (!dolu.length && !notlar.length) return null;

  return (
    <section
      className="gutter gn"
      aria-labelledby="gunluk"
      style={{ "--renk": p.renk } as CSSProperties}
    >
      <h2 id="gunluk" className="display gn-baslik">
        {t.baslik}
      </h2>
      {dolu.length > 0 && (
        <dl className="gn-ozet">
          {dolu.map(([ad, m]) => (
            <div key={ad}>
              <dt>{ad}</dt>
              <dd>{cevir(m, dil)}</dd>
            </div>
          ))}
        </dl>
      )}
      {notlar.length > 0 && (
        <ol className="gn-notlar" aria-label={t.notlar}>
          {notlar.map((n) => {
            const [gun, yil] = tarihYaz(n.tarih, dil);
            return (
              <li key={n.tarih + n.metin.tr.slice(0, 20)} data-goz="">
                <time dateTime={n.tarih} className="display">
                  {gun}
                  <span>{yil}</span>
                </time>
                <div>
                  <p>{cevir(n.metin, dil)}</p>
                  {n.gorsel && (
                    <figure>
                      <Gorsel
                        src={n.gorsel}
                        alt={n.gorselAciklama ? cevir(n.gorselAciklama, dil) : p.ad}
                        sizes="(min-width: 900px) 36vw, 90vw"
                      />
                      {n.gorselAciklama?.tr && (
                        <figcaption>{cevir(n.gorselAciklama, dil)}</figcaption>
                      )}
                    </figure>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
