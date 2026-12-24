import type { CSSProperties } from "react";
import type { DilKodu } from "@/lib/diller";
import type { AtolyeProje } from "@/lib/atolye";
import { ATOLYE_SOZLUK, atolyeYolu, cevir, yuzde } from "@/lib/atolye-dil";
import { STUDYO, yol } from "@/lib/studyo-dil";
import Gorsel from "@/components/atolye/Gorsel";
import "@/components/atolye/atolye.css";
import "./studyo.css";

/** Afişlerin sırası; listede olmayan yeni ürün sona eklenir. */
const SIRA = ["istanbul-life", "alti-ustu-futbol", "stoicum", "salonkolay"];
const sirasi = (s: string) => (SIRA.includes(s) ? SIRA.indexOf(s) : SIRA.length);

/**
 * MEDYA333 ORIGINALS
 *
 * Kendi ürünlerimiz film afişi gibi yan yana durur; üstüne gelinen afiş
 * genişler. Liste, verideki `kategori: "original"` işaretinden oluşur.
 */
export default function Originals({
  dil,
  isler,
  sayfa = false,
}: {
  dil: DilKodu;
  isler: AtolyeProje[];
  sayfa?: boolean;
}) {
  const t = STUDYO[dil];
  const a = ATOLYE_SOZLUK[dil];
  const liste = isler
    .filter((p) => p.kategori === "original")
    .sort((x, y) => sirasi(x.slug) - sirasi(y.slug));
  if (!liste.length) return null;
  const B = sayfa ? "h1" : "h2";

  return (
    <section className="or" id="originals" lang={dil}>
      <div className="gutter or-bas">
        <B className="or-yazi">
          <span>Medya333</span> <i>Originals</i>
        </B>
        <div>
          <p className="or-iddia">{t.originals.metin}</p>
          <p className="at-giris">{t.originals.aciklama}</p>
        </div>
      </div>

      <ul className="or-afisler">
        {liste.map((p) => (
          <li key={p.slug} style={{ "--renk": p.renk } as CSSProperties}>
            <a href={atolyeYolu(dil, p.slug)}>
              <Gorsel
                src={p.kapak}
                alt=""
                odak={p.odak}
                sizes="(min-width: 900px) 46vw, 80vw"
              />
              <span className="or-kunye">
                <strong className="display">{p.ad}</strong>
                <span>{cevir(p.hizmet, dil)}</span>
                <span className="or-durum">
                  {p.durum === "devam"
                    ? `${a.uretiliyor}, ${yuzde(p.ilerleme, dil)}`
                    : p.gunluk?.asama.tr
                      ? cevir(p.gunluk.asama, dil)
                      : a.tamamlandi}
                </span>
                {(p.kapakEtiketi?.tr || p.kapakSahne) && (
                  <span className="or-kaynak">
                    {p.kapakEtiketi?.tr ? cevir(p.kapakEtiketi, dil) : t.konsept}
                  </span>
                )}
              </span>
            </a>
          </li>
        ))}
      </ul>

      {sayfa ? (
        <div className="gutter or-uzun">
          {liste.map((p) => (
            <article key={p.slug}>
              <h2 className="display">
                <a href={atolyeYolu(dil, p.slug)}>{p.ad}</a>
              </h2>
              <div>
                <p>{cevir(p.ozet, dil)}</p>
                <p>{cevir(p.metin, dil).split(/\n\s*\n/)[0]}</p>
                <a href={atolyeYolu(dil, p.slug)} className="at-incele">
                  {a.incele}
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="gutter at-tumu">
          <a href={yol(dil, "/originals")} className="display">
            {t.originals.hepsi}
            <span aria-hidden> →</span>
          </a>
        </div>
      )}
    </section>
  );
}
