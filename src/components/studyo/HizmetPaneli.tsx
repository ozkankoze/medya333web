import type { DilKodu } from "@/lib/diller";
import type { AtolyeProje } from "@/lib/atolye";
import type { Project } from "@/lib/projects";
import { ATOLYE_SOZLUK, cevir } from "@/lib/atolye-dil";
import { projeleriCevir } from "@/lib/proje-ceviri";
import type { Hizmet } from "@/lib/hizmetler";
import { STUDYO } from "@/lib/studyo-dil";
import Goz from "@/components/atolye/Goz";
import Sahne from "@/components/atolye/Sahne";
import Tezgah from "@/components/atolye/Tezgah";
import { Konusalim } from "@/components/atolye/UstCubuk";
import { Film } from "@/components/atolye/Video";
import { HizmetSahnesi, ILGILI } from "./Hizmetler";
import ProjeListesi from "./ProjeListesi";
import "@/components/atolye/atolye.css";
import "./studyo.css";

/** Yayındaki siteler hangi hizmetin altında dursun? */
const SITELER: Partial<Record<Hizmet["kod"], (p: Project) => boolean>> = {
  web: (p) => p.category !== "Platform",
  yazilim: (p) => p.category === "Platform",
};
const sade = (s: string) => s.toLocaleLowerCase("tr").replace(/[^a-z0-9çğıöşü]/g, "");

/**
 * Tek bir hizmetin sayfası: sahne, yapılan işler, atölyedeki projeler,
 * tanıtım filmleri, yayındaki siteler ve o hizmetin iletişim düğmesi.
 * Hepsi sitede zaten bulunan verilerden kurulur; içeriği olmayan bölüm çıkmaz.
 */
export default function HizmetPaneli({
  h,
  dil,
  isler,
  siteler,
  duzey,
}: {
  h: Hizmet;
  dil: DilKodu;
  isler: AtolyeProje[];
  siteler: Project[];
  /** Hizmetin kendi adresinde iddia sayfanın ana başlığıdır. */
  duzey: "h1" | "h2";
}) {
  const t = STUDYO[dil].hizmet;
  const a = ATOLYE_SOZLUK[dil];
  const ilgili = isler.filter(ILGILI[h.kod]);
  // Boydan boya duran iş başa geçer; tek kalan dikey kart künyesini yanına alır.
  const devam = ilgili
    .filter((p) => p.durum === "devam")
    .sort((x, y) => Number(y.boy === "tam") - Number(x.boy === "tam"));
  const yalniz = !devam.some((p) => p.boy === "yatay");
  const tamam = ilgili.filter((p) => p.durum === "tamam");
  // AI filmlerin tamamı zaten sahnede, sesli oynatıcıyla duruyor.
  const filmler =
    h.kod === "film"
      ? []
      : ilgili.flatMap((p) =>
          p.medya.filter((m) => m.tur === "film").map((m) => ({ ...m, proje: p.ad }))
        );
  const gorulen = new Set(ilgili.map((p) => sade(p.ad)));
  const olur = SITELER[h.kod];
  const liste = olur
    ? projeleriCevir(
        siteler.filter((p) => olur(p) && !gorulen.has(sade(p.title)) && sade(p.title) !== "stoicum"),
        dil
      )
    : [];

  return (
    <div className="at hz hz-uzun" lang={dil}>
      <Goz />
      <section className={`hz-kare hz-${h.kod}`}>
        <HizmetSahnesi h={h} dil={dil} sesli duzey={duzey} />
      </section>

      <section className="gutter hz-ek">
        <h3>{t.kapsam}</h3>
        <ul>
          {h.kapsam[dil].map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </section>

      {ilgili.length > 0 && (
        <section className="hs-isler">
          <h3 className="gutter display hs-baslik">{t.ornekler}</h3>
          {devam.length > 0 && (
            <ul className={`gutter tz-izgara ${yalniz ? "tz-yalniz" : ""}`}>
              {devam.map((p) => (
                <Tezgah key={p.slug} p={p} dil={dil} ozetli />
              ))}
            </ul>
          )}
          {tamam.length > 0 && (
            <ul className="sh-akis">
              {tamam.map((p) => (
                <Sahne key={p.slug} p={p} dil={dil} />
              ))}
            </ul>
          )}
        </section>
      )}

      {filmler.length > 0 && (
        <section className="gutter hs-filmler md-filmler">
          {filmler.map((m) => (
            <figure key={m.src}>
              <div className="md-film">
                <Film
                  src={m.src}
                  poster={m.poster ?? ""}
                  alt={`${m.proje}: ${cevir(m.aciklama, dil)}`}
                  ac={a.filmiAc}
                />
              </div>
              <figcaption>
                {m.proje}. {cevir(m.aciklama, dil)}
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      {liste.length > 0 && (
        <section className="hs-siteler">
          <h3 className="gutter display hs-baslik">{STUDYO[dil].projeler.baslik.join(" ")}</h3>
          <ProjeListesi projeler={liste} duzey="h3" />
        </section>
      )}

      <Konusalim dil={dil} tur={h.kod} />
    </div>
  );
}
