import type { AtolyeProje } from "@/lib/atolye";
import { getAtolye } from "@/lib/atolye";
import type { DilKodu } from "@/lib/diller";
import { ATOLYE_SOZLUK, atolyeYolu } from "@/lib/atolye-dil";
import Goz from "./Goz";
import Sahne from "./Sahne";
import Tezgah, { TezgahSatiri } from "./Tezgah";
import "./atolye.css";

function DevBaslik({
  satirlar,
  duzey: H,
}: {
  satirlar: [string, string];
  duzey: "h1" | "h2";
}) {
  return (
    <H className="display at-dev">
      {satirlar.map((s, i) => (
        <span key={s}>
          <span>{i ? s : `${s} `}</span>
        </span>
      ))}
    </H>
  );
}

/**
 * İki bölüm: devam edenler ve yeni tamamlananlar.
 * `secili` ana sayfa içindir: `vitrin` işaretli işler görselli, kalanlar
 * tek satır olarak listelenir. /atolye sayfası hepsini görselli gösterir.
 */
export default async function AcikAtolye({
  dil,
  secili = false,
  bolum,
}: {
  dil: DilKodu;
  secili?: boolean;
  /** Verilirse yalnızca o yarısı çizilir (ana sayfada araya hizmetler girer). */
  bolum?: "devam" | "tamam";
}) {
  const t = ATOLYE_SOZLUK[dil];
  const hepsi = await getAtolye();
  if (!hepsi.length) return null;
  const ayir = (durum: AtolyeProje["durum"]) => {
    const l = hepsi.filter((p) => p.durum === durum);
    return secili
      ? { gorselli: l.filter((p) => p.vitrin), satir: l.filter((p) => !p.vitrin && !(durum === "tamam" && p.kategori === "original")) }
      : { gorselli: l, satir: [] };
  };
  const devam = ayir("devam");
  const tamam = ayir("tamam");

  return (
    <div className="at" id={bolum === "tamam" ? undefined : "atolye"} lang={dil}>
      {bolum !== "tamam" && <Goz />}
      {bolum !== "tamam" && (devam.gorselli.length > 0 || devam.satir.length > 0) && (
        <section className="at-bolum at-devam">
          <div className="gutter at-bas">
            <div data-goz="">
              <p className="mono at-etiket">
                {t.atolye}
                <span>{t.devamEtiket}</span>
              </p>
              <DevBaslik satirlar={t.devamBaslik} duzey={secili ? "h2" : "h1"} />
            </div>
            <p className="at-giris">{t.devamMetin}</p>
          </div>
          <ul className="gutter tz-izgara">
            {devam.gorselli.map((p) => (
              <Tezgah key={p.slug} p={p} dil={dil} />
            ))}
          </ul>
          {devam.satir.length > 0 && (
            <ul className="gutter ts-liste">
              {devam.satir.map((p) => (
                <TezgahSatiri key={p.slug} p={p} dil={dil} />
              ))}
            </ul>
          )}
        </section>
      )}

      {bolum !== "devam" && (tamam.gorselli.length > 0 || tamam.satir.length > 0) && (
        <section className="at-bolum at-tamam">
          <div className="gutter at-bas">
            <div data-goz="">
              <p className="mono at-etiket">
                {t.atolye}
                <span>{t.tamamEtiket}</span>
              </p>
              <DevBaslik satirlar={t.tamamBaslik} duzey="h2" />
            </div>
            <p className="at-giris">{t.tamamMetin}</p>
          </div>
          <ul className="sh-akis">
            {tamam.gorselli.map((p) => (
              <Sahne key={p.slug} p={p} dil={dil} />
            ))}
          </ul>
          {tamam.satir.length > 0 && (
            <ul className="gutter ts-liste">
              {tamam.satir.map((p) => (
                <TezgahSatiri key={p.slug} p={p} dil={dil} />
              ))}
            </ul>
          )}
        </section>
      )}

      {secili && bolum !== "devam" && (
        <div className="gutter at-tumu">
          <a href={atolyeYolu(dil)} className="display">
            {t.tumu}
            <span aria-hidden> →</span>
          </a>
        </div>
      )}
    </div>
  );
}
