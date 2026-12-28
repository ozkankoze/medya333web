import { kategoriler, konular, tumKayitlar } from "@/lib/blog-db";
import { mdYazilar } from "@/lib/blog";
import Kabuk, { alan, dugme, etiket } from "../Kabuk";
import { kategoriKaydetAction, kategoriSilAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: "Blog kategorileri" };

export default function Kategoriler() {
  return Kabuk({ yol: "/panel/blog/kategoriler", baslik: "Kategoriler", ic: icerik });
}

async function icerik() {
  const [l, k, t] = await Promise.all([kategoriler(), tumKayitlar(), konular()]);
  const yazi = (ad: string) =>
    k.filter((x) => x.etiket === ad).length + mdYazilar().filter((m) => m.etiket === ad && !k.some((x) => x.slug === m.slug)).length;
  const bekleyen = (ad: string) => t.filter((x) => x.kategori === ad && x.durum === "bekliyor").length;
  return (
    <>
      <form action={kategoriKaydetAction} className="card mt-6 flex flex-wrap items-end gap-3 p-5">
        <label className="min-w-[220px] flex-1"><span className={etiket}>Yeni kategori</span><input name="ad" required maxLength={40} className={alan} /></label>
        <label><span className={etiket}>Renk</span><input type="color" name="renk" defaultValue="#6b5cf0" className="h-[42px] w-16 rounded-lg border border-line bg-paper-2" /></label>
        <button className={dugme}>Ekle</button>
      </form>
      <ul className="mt-5 space-y-3">
        {l.map((x) => (
          <li key={x.ad} className="card flex flex-wrap items-center gap-4 px-5 py-4">
            <span className="min-w-[180px] flex-1 text-[15px] font-semibold">{x.ad}</span>
            <span className="text-[13px] text-muted">{yazi(x.ad)} yazı, {bekleyen(x.ad)} bekleyen konu</span>
            <form action={kategoriKaydetAction} className="flex items-center gap-2">
              <input type="hidden" name="ad" value={x.ad} />
              <input type="color" name="renk" key={x.renk} defaultValue={x.renk} aria-label={`${x.ad} rengi`} className="h-[36px] w-12 rounded-lg border border-line bg-paper-2" />
              <button className={dugme}>Rengi kaydet</button>
            </form>
            {yazi(x.ad) + bekleyen(x.ad) === 0 && (
              <form action={kategoriSilAction}><input type="hidden" name="ad" value={x.ad} /><button className={dugme}>Sil</button></form>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
