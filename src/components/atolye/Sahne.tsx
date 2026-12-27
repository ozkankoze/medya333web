import type { CSSProperties } from "react";
import type { AtolyeProje } from "@/lib/atolye";
import type { DilKodu } from "@/lib/diller";
import { ATOLYE_SOZLUK, atolyeYolu, cevir } from "@/lib/atolye-dil";
import { STUDYO } from "@/lib/studyo-dil";
import Gorsel from "./Gorsel";
import { Marka } from "./Tezgah";
import { Dongu } from "./Video";

/** Tamamlanan iş: kaydırdıkça perdeden açılan geniş kare. */
export default function Sahne({ p, dil }: { p: AtolyeProje; dil: DilKodu }) {
  const t = ATOLYE_SOZLUK[dil];
  const alt = `${p.ad}, ${cevir(p.hizmet, dil)}`;
  const donguler = p.medya.filter((m) => m.tur === "dongu").slice(0, 3);
  const perde = p.boy === "film" && donguler.length > 1;

  return (
    <li
      className={`sh sh-${p.boy}`}
      style={{ "--renk": p.renk } as CSSProperties}
      data-goz=""
    >
      {perde ? (
        <div className="sh-perdeler">
          {donguler.map((m) => (
            <div className="sh-perde" key={m.src}>
              <Dongu
                src={m.src}
                poster={m.poster ?? ""}
                alt={`${p.ad}: ${cevir(m.aciklama, dil)}`}
                sizes="(min-width: 900px) 34vw, 70vw"
                oynat={t.oynat}
                durdur={t.durdur}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="sh-kadraj" style={{ viewTransitionName: `at-${p.slug}` }}>
          {p.onizleme ? (
            <Dongu
              src={p.onizleme}
              poster={p.kapak}
              alt={alt}
              sizes="100vw"
              odak={p.odak}
              oynat={t.oynat}
              durdur={t.durdur}
            />
          ) : (
            <Gorsel
              src={p.kapak}
              alt={alt}
              sizes={
                p.boy === "tam"
                  ? "100vw"
                  : p.boy === "butun"
                    ? "(min-width: 900px) 66vw, 100vw"
                    : "(min-width: 900px) 56vw, 100vw"
              }
              odak={p.odak}
            />
          )}
        </div>
      )}
      <a href={atolyeYolu(dil, p.slug)} className="sh-kunye">
        <h3 className="display sh-ad">{p.ad}</h3>
        <span className="sh-hizmet">
          {cevir(p.hizmet, dil)}
          {p.kategori === "original" && <Marka />}
        </span>
        <span className="sh-ozet">{cevir(p.ozet, dil)}</span>
        {(p.kapakEtiketi?.tr || p.kapakSahne) && (
        <span className="tz-etiket">
          {p.kapakEtiketi?.tr ? cevir(p.kapakEtiketi, dil) : STUDYO[dil].konsept}
        </span>
      )}
        <span className="at-incele">{t.incele}</span>
      </a>
    </li>
  );
}
