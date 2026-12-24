import DilSecici from "@/components/DilSecici";
import { WA_MESAJ, type DilKodu } from "@/lib/diller";
import { ATOLYE_SOZLUK, atolyeDilleri } from "@/lib/atolye-dil";
import { site, waLink } from "@/lib/site";

export const atolyeWa = (dil: DilKodu) =>
  dil === "tr"
    ? waLink
    : `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(WA_MESAJ[dil])}`;

/** Atölye sayfalarının üst çubuğu: ana sayfadakiyle aynı düzen. */
export default function UstCubuk({ dil, slug }: { dil: DilKodu; slug?: string }) {
  const t = ATOLYE_SOZLUK[dil];
  return (
    <div className="gutter relative z-[4]">
      <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 py-[15px]">
        <a
          href={dil === "tr" ? "/" : `/${dil}`}
          className="pill justify-self-start transition-colors hover:bg-white/20"
        >
          {t.anaSayfa}
        </a>
        <a href={dil === "tr" ? "/" : `/${dil}`} className="justify-self-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mockup/logo-beyaz.webp"
            alt={site.name}
            width={300}
            height={133}
            className="block h-[26px] w-auto lg:h-[30px]"
          />
        </a>
        <span className="justify-self-end">
          <DilSecici aktif={dil} yollar={atolyeDilleri(slug)} />
        </span>
      </header>
    </div>
  );
}

export function Konusalim({ dil }: { dil: DilKodu }) {
  const t = ATOLYE_SOZLUK[dil];
  return (
    <section className="gutter">
      <div className="at-konus">
        <h2 className="display">{t.konusBaslik}</h2>
        <p>{t.konusMetin}</p>
        <a href={atolyeWa(dil)} target="_blank" rel="noopener noreferrer" className="btn">
          {t.konus}
        </a>
      </div>
    </section>
  );
}
