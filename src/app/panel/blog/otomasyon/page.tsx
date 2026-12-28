import Link from "next/link";
import { tarihYaz } from "@/lib/blog";
import { blogAyari } from "@/lib/blog-db";
import { calismalar, EN_COK_DENEME } from "@/lib/blog-robot";
import Kabuk, { dugme } from "../Kabuk";
import { ayarAction, simdiUretAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: "Blog otomasyonu" };
// "Şimdi taslak üret" bu sayfanın içinde çalışır.
export const maxDuration = 300;

const DURUM = { calisiyor: "Çalışıyor", bekliyor: "Sonraki denemede sürecek", tamam: "Tamamlandı", hata: "Hata" } as const;

export default async function Otomasyon({ searchParams }: { searchParams: Promise<{ mesaj?: string }> }) {
  const { mesaj } = await searchParams;
  return Kabuk({ yol: "/panel/blog/otomasyon", baslik: "Otomasyon", ic: () => icerik(mesaj) });
}

const saat = (t: string) => new Date(t).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" });

async function icerik(mesaj?: string) {
  const [ayar, l] = await Promise.all([blogAyari(), calismalar()]);
  const anahtar = Boolean(process.env.ANTHROPIC_API_KEY);
  const gizli = (process.env.CRON_SECRET ?? "").length >= 16;
  return (
    <>
      {mesaj && <p role="status" className="card mt-5 p-4 text-[14px]">{mesaj}</p>}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="text-[17px] font-semibold">Günlük taslak üretimi: {ayar.uretim ? "açık" : "kapalı"}</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Açıkken her sabah 07.00–09.59 arasında bir taslak hazırlanır. Claude API ücretli çalışır.
          </p>
          <form action={ayarAction} className="mt-4">
            <input type="hidden" name="anahtar" value="uretim" />
            <button name="deger" value={ayar.uretim ? "kapat" : "ac"} disabled={!ayar.uretim && !(anahtar && gizli)} className={`${dugme} disabled:opacity-40`}>
              {ayar.uretim ? "Üretimi durdur" : "Üretimi aç"}
            </button>
          </form>
        </section>
        <section className="card p-6">
          <h2 className="text-[17px] font-semibold">Otomatik yayın: {ayar.otoyayin ? "açık" : "kapalı"}</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Kapalıyken bütün yazılar taslakta onayınızı bekler. Açıkken yalnızca denetimi geçen yazı saat 10.00&apos;da yayına girer.
          </p>
          <form action={ayarAction} className="mt-4 flex flex-wrap items-center gap-4">
            <input type="hidden" name="anahtar" value="otoyayin" />
            {!ayar.otoyayin && (
              <label className="flex items-center gap-2 text-[13.5px] text-muted">
                <input type="checkbox" name="onay" required className="h-4 w-4 accent-[#6b5cf0]" />
                Yazıların ben okumadan yayınlanmasını onaylıyorum
              </label>
            )}
            <button name="deger" value={ayar.otoyayin ? "kapat" : "ac"} className={dugme}>{ayar.otoyayin ? "Otomatik yayını kapat" : "Otomatik yayını aç"}</button>
          </form>
        </section>
      </div>
      <section className="card mt-4 p-6">
        <h2 className="text-[17px] font-semibold">Kurulum</h2>
        <ul className="mt-3 space-y-1.5 text-[14px]">
          {([["ANTHROPIC_API_KEY", anahtar], ["CRON_SECRET (en az 16 karakter)", gizli]] as const).map(([ad, v]) => (
            <li key={ad} className={v ? "text-emerald-300" : "text-amber-300"}>{ad}: {v ? "tanımlı" : "tanımlı değil"}</li>
          ))}
        </ul>
        <form action={simdiUretAction} className="mt-5">
          <button disabled={!anahtar} className={`${dugme} disabled:opacity-40`}>Şimdi bir deneme taslağı üret</button>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            API kullanım ücreti doğar ve birkaç dakika sürer. Bugünün hakkını kullanır; sonuç her zaman taslaktır.
          </p>
        </form>
      </section>

      <h2 className="mt-10 text-[19px] font-semibold">Çalışma kayıtları</h2>
      <div className="mt-4 space-y-3">
        {l.length === 0 && <p className="text-[14.5px] text-muted">Henüz çalışma yok.</p>}
        {l.map((c) => (
          <details key={c.gun} className="card">
            <summary className="flex cursor-pointer flex-wrap items-center gap-x-5 gap-y-1 px-5 py-4 text-[14px]">
              <b className="font-semibold">{tarihYaz(c.gun)}</b>
              <span className={c.durum === "hata" ? "text-red-300" : c.durum === "tamam" ? "text-emerald-300" : "text-amber-300"}>{DURUM[c.durum]}</span>
              <span className="text-muted">{c.deneme} / {EN_COK_DENEME} deneme</span>
              {c.hata && <span className="text-muted">{c.hata}</span>}
            </summary>
            <div className="border-t border-line px-5 py-4">
              <ol className="space-y-2 text-[13.5px] leading-[1.5]">
                {c.kayit.map((k, i) => (
                  <li key={i}><span className="text-muted-2">{saat(k.zaman)}</span> <b className="font-semibold">{k.adim}:</b> <span className="text-muted">{k.sonuc}</span></li>
                ))}
              </ol>
              {c.yazi_id && <Link href={`/panel/blog/${c.yazi_id}`} className={`${dugme} mt-4 inline-block`}>Yazıyı aç</Link>}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
