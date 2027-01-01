import Cerceve from "../../Cerceve";
import { Baslik, Bos } from "../../Parcalar";
import { gecmis } from "@/lib/portal/veri";
import { zamanYaz } from "@/lib/portal/tarih";

export default function Gecmis({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Cerceve params={params} ic={async (p) => {
      const l = await gecmis(p.id);
      return (
        <>
          <Baslik ad="Güncelleme Geçmişi">Yayınlanan güncellemeler, raporlar ve verdiğiniz kararlar.</Baslik>
          {l.length ? (
            <ol className="prt-liste">{l.map((g) => (
              <li key={`${g.tur}-${g.id}`} style={{ gridTemplateColumns: "minmax(0,1fr)", paddingBlock: 18 }}>
                <p className="soluk kucuk">{zamanYaz(g.zaman)}</p><h3>{g.baslik}</h3>{g.metin && <p className="metin mt-1">{g.metin}</p>}
              </li>
            ))}</ol>
          ) : <Bos>Henüz yayınlanan bir güncelleme yok.</Bos>}
        </>
      );
    }} />
  );
}
