import Menu from "@/components/studyo/Menu";
import type { DilKodu } from "@/lib/diller";
import type { ProjeTuru } from "@/lib/atolye";
import { ATOLYE_SOZLUK, atolyeDilleri } from "@/lib/atolye-dil";
import { wa } from "@/lib/hizmetler";

/** Atölye sayfalarının üst çubuğu. Detayda WhatsApp o işin türüyle açılır. */
export default function UstCubuk({
  dil,
  slug,
  tur,
}: {
  dil: DilKodu;
  slug?: string;
  tur?: ProjeTuru;
}) {
  return (
    <div className="gutter relative z-[4]">
      <Menu dil={dil} waHref={wa(dil, tur)} yollar={atolyeDilleri(slug)} />
    </div>
  );
}

export function Konusalim({ dil, tur }: { dil: DilKodu; tur?: ProjeTuru }) {
  const t = ATOLYE_SOZLUK[dil];
  const m =
    tur === "grafik"
      ? t.grafikKonus
      : { baslik: t.konusBaslik, metin: t.konusMetin, dugme: t.konus };
  return (
    <section className="gutter" id="iletisim">
      <div className={`at-konus ${tur === "grafik" ? "at-konus-genis" : ""}`}>
        <h2 className="display">{m.baslik}</h2>
        <p>{m.metin}</p>
        <a href={wa(dil, tur)} target="_blank" rel="noopener noreferrer" className="btn">
          {m.dugme}
        </a>
      </div>
    </section>
  );
}
