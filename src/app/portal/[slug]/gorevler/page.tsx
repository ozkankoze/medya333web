import Link from "next/link";
import Cerceve from "../../Cerceve";
import { Baslik, Bos, GorevSatiri } from "../../Parcalar";
import { plan } from "@/lib/portal/veri";
import { DURUM_ADI, GOREV_DURUMLARI } from "@/lib/portal/tur";

export default function Gorevler({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ durum?: string | string[] }> }) {
  return (
    <Cerceve params={params} ic={async (p) => {
      const istenen = (await searchParams).durum;
      const sec = GOREV_DURUMLARI.find((d) => d === istenen);
      const hepsi = (await plan(p.id)).flatMap((a) => a.gorevler.map((g) => ({ ...g, asama: a.ad })));
      const l = sec ? hepsi.filter((g) => g.durum === sec) : hepsi;
      const sayi = (d?: string) => (d ? hepsi.filter((g) => g.durum === d).length : hepsi.length);
      return (
        <>
          <Baslik ad="Görevler">Görevlerin durumunu Medya333 günceller, siz buradan takip edersiniz.</Baslik>
          <nav aria-label="Duruma göre süz" className="mb-6 flex flex-wrap gap-2">
            {[undefined, ...GOREV_DURUMLARI].map((d) => (
              <Link key={d ?? "hepsi"} prefetch={false} href={`/${p.slug}/gorevler${d ? `?durum=${d}` : ""}`} aria-current={d === sec ? "true" : undefined}
                className={`tus ${d === sec ? "" : "ikinci"}`} style={{ minHeight: 44, padding: "0 16px", fontSize: 14 }}>
                {d ? DURUM_ADI[d] : "Hepsi"} ({sayi(d)})
              </Link>
            ))}
          </nav>
          {l.length ? <ul className="prt-liste">{l.map((g) => <GorevSatiri key={g.id} g={g} asama={g.asama} />)}</ul> : <Bos>Bu durumda görev yok.</Bos>}
        </>
      );
    }} />
  );
}
