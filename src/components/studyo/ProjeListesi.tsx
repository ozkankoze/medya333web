import { mockupSrc } from "@/lib/mockup";
import { prettyHost, type Project } from "@/lib/projects";
import Gorsel from "@/components/atolye/Gorsel";
import type { AtolyeProje } from "@/lib/atolye";
import { ATOLYE_SOZLUK, atolyeYolu, cevir } from "@/lib/atolye-dil";
import type { DilKodu } from "@/lib/diller";
import "./studyo.css";

/** Yayındaki siteler: ad, açıklama, tür, adres ve gerçek ekran görüntüsü. */
export default function ProjeListesi({
  projeler,
  duzey: B = "h2",
}: {
  projeler: Project[];
  duzey?: "h2" | "h3";
}) {
  return (
    <ul className="gutter pr-liste">
      {projeler.map((p) => (
        <li key={p.id ?? p.url}>
          <a href={p.url} target="_blank" rel="noopener noreferrer">
            <B className="display pr-ad">{p.title}</B>
            <p className="pr-aciklama">{p.description}</p>
            <span className="pr-bilgi">
              <span>{p.category}</span>
              <span>{prettyHost(p.url)} ↗</span>
            </span>
            <span className="pr-gorsel">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mockupSrc(p.image_url).masa}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Grafik tasarım işleri: canlı site yerine kendi detay sayfasına gider. */
export function GrafikListesi({ isler, dil }: { isler: AtolyeProje[]; dil: DilKodu }) {
  return (
    <ul className="gutter pr-liste pr-grafik">
      {isler.map((p) => (
        <li key={p.slug}>
          <a href={atolyeYolu(dil, p.slug)}>
            <h3 className="display pr-ad">{p.ad}</h3>
            <p className="pr-aciklama">{cevir(p.ozet, dil)}</p>
            <span className="pr-bilgi">
              <span>{cevir(p.hizmet, dil)}</span>
              <span>{ATOLYE_SOZLUK[dil].incele} →</span>
            </span>
            <span className="pr-gorsel">
              <Gorsel src={p.kapak} alt="" sizes="(min-width: 900px) 22vw, 100vw" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
