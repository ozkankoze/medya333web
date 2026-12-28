import { kategoriler, konular, type KonuKaydi } from "@/lib/blog-db";
import { onerilenGun } from "@/lib/blog-takvim";
import { tarihYaz } from "@/lib/blog";
import { tumHizmetler } from "@/lib/hizmet-rehberi";
import Kabuk, { alan, dugme, etiket } from "../Kabuk";
import { konuDurumAction, konuKaydetAction, konuSiraAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: "Konu takvimi" };

const DURUM = { bekliyor: "Bekliyor", uretildi: "Yazıldı", atlandi: "Atlandı" } as const;

export default async function Takvim({ searchParams }: { searchParams: Promise<{ mesaj?: string }> }) {
  const { mesaj } = await searchParams;
  return Kabuk({ yol: "/panel/blog/takvim", baslik: "Konu takvimi", ic: () => icerik(mesaj) });
}

function KonuFormu({ k, kat }: { k?: KonuKaydi; kat: string[] }) {
  return (
    <form action={konuKaydetAction} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="eski" value={k?.slug ?? ""} />
      <label className="sm:col-span-2"><span className={etiket}>Başlık *</span><input name="baslik" required defaultValue={k?.baslik} className={alan} /></label>
      <label><span className={etiket}>Hedef anahtar kelime *</span><input name="anahtar" required defaultValue={k?.anahtar} className={alan} /></label>
      <label><span className={etiket}>Müşterinin sorusu</span><input name="soru" defaultValue={k?.soru} className={alan} /></label>
      <label><span className={etiket}>Arama niyeti</span>
        <select name="niyet" defaultValue={k?.niyet} className={alan}>
          {["Bilgi", "Karar öncesi araştırma", "Sorun çözme", "Satın alma"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label><span className={etiket}>Kategori</span>
        <select name="kategori" defaultValue={k?.kategori} className={alan}>{kat.map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <label className="sm:col-span-2"><span className={etiket}>Yazıda mutlaka olsun</span><textarea name="aci" rows={3} defaultValue={k?.aci} className={alan} /></label>
      <label className="sm:col-span-2"><span className={etiket}>Kullanılabilecek gerçek proje bilgisi (yalnızca doğrulanmış)</span><textarea name="gercek" rows={2} defaultValue={k?.gercek} className={alan} /></label>
      <div className="grid gap-x-5 gap-y-2 text-[13.5px] text-muted sm:col-span-2 sm:grid-cols-3">
        {tumHizmetler.map((h) => (
          <label key={h.slug} className="flex items-center gap-2">
            <input type="checkbox" name="hizmetler" value={h.slug} defaultChecked={k?.hizmetler.includes(h.slug)} className="h-4 w-4 accent-[#6b5cf0]" />
            {h.ad}
          </label>
        ))}
      </div>
      <div><button className={dugme}>{k ? "Konuyu kaydet" : "Konuyu ekle"}</button></div>
    </form>
  );
}

async function icerik(mesaj?: string) {
  const l = await konular();
  const kat = (await kategoriler()).map((k) => k.ad);
  const bekleyen = l.filter((k) => k.durum === "bekliyor");
  return (
    <>
      <p className="mt-3 max-w-[70ch] text-[14.5px] leading-relaxed text-muted">
        Otomasyon her gün bekleyen ilk konuyu alır. Tarihler plandır; bir gün atlanırsa sıra kayar.
      </p>
      {mesaj && <p role="status" className="card mt-5 p-4 text-[14px]">{mesaj}</p>}
      <details className="card mt-6">
        <summary className="cursor-pointer px-5 py-4 text-[15px] font-semibold">Yeni konu ekle</summary>
        <div className="px-5 pb-6"><KonuFormu kat={kat} /></div>
      </details>
      <div className="mt-6 space-y-3">
        {l.map((k) => {
          const i = bekleyen.findIndex((b) => b.slug === k.slug);
          return (
            <article key={k.slug} className="card">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
                {i >= 0 && (
                  <form action={konuSiraAction} className="flex gap-1">
                    <input type="hidden" name="slug" value={k.slug} />
                    <button name="yon" value="yukari" disabled={i === 0} aria-label={`${k.baslik}: yukarı`} className={`${dugme} disabled:opacity-30`}>↑</button>
                    <button name="yon" value="asagi" disabled={i === bekleyen.length - 1} aria-label={`${k.baslik}: aşağı`} className={`${dugme} disabled:opacity-30`}>↓</button>
                  </form>
                )}
                <div className="min-w-[240px] flex-1">
                  <h2 className="text-[15px] font-semibold">{k.baslik}</h2>
                  <p className="mt-1 text-[13px] text-muted">
                    {DURUM[k.durum]}{k.durum === "bekliyor" && `, plan: ${tarihYaz(onerilenGun(k.sira))}`}, {k.kategori}, {k.niyet}, kelime: {k.anahtar}
                    {k.aciklama && `. ${k.aciklama}`}
                  </p>
                </div>
                {k.durum !== "uretildi" && (
                  <form action={konuDurumAction}>
                    <input type="hidden" name="slug" value={k.slug} />
                    <button name="durum" value={k.durum === "bekliyor" ? "atlandi" : "bekliyor"} className={dugme}>
                      {k.durum === "bekliyor" ? "Atla" : "Sıraya al"}
                    </button>
                  </form>
                )}
              </div>
              {k.durum !== "uretildi" && (
                <details className="border-t border-line">
                  <summary className="cursor-pointer px-5 py-3 text-[13.5px] text-muted">Konuyu düzenle</summary>
                  <div className="px-5 pb-6 pt-2"><KonuFormu k={k} kat={kat} /></div>
                </details>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
