import Cerceve from "../../Cerceve";
import { Baslik, DosyaBag } from "../../Parcalar";
import { dosyalar } from "@/lib/portal/veri";
import { DOSYALAR, KATEGORILER } from "@/lib/portal/tur";
import { zamanYaz } from "@/lib/portal/tarih";

export default function Dosyalar({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Cerceve params={params} ic={async (p) => {
      const l = await dosyalar(p.id);
      return (
        <>
          <Baslik ad="Dosyalar">Sunumlar, test sürümleri ve teslim edilen dosyalar.</Baslik>
          <div className="grid gap-12">
            {DOSYALAR.map((k) => {
              const d = l.filter((x) => x.kategori === k);
              return (
                <section key={k}>
                  <h2 className="mb-4">{KATEGORILER[k]}</h2>
                  {d.length ? (
                    <ul className="prt-liste">{d.map((x) => (
                      <li key={x.id} style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
                        <h3>{x.ad}</h3>{x.aciklama && <p className="soluk kucuk metin">{x.aciklama}</p>}
                        <p className="soluk kucuk">{zamanYaz(x.tarih)}</p><DosyaBag d={x} slug={p.slug} />
                      </li>
                    ))}</ul>
                  ) : <p className="soluk">Henüz eklenmedi.</p>}
                </section>
              );
            })}
          </div>
        </>
      );
    }} />
  );
}
