import Link from "next/link";
import { mdYazilar, tarihYaz } from "@/lib/blog";
import { tumKayitlar } from "@/lib/blog-db";
import { denetimBaglami } from "@/lib/blog-denetim";
import { denetle, yayinaUygun } from "@/lib/blog-kalite";
import { istanbulGunu } from "@/lib/blog-tur";
import Kabuk, { dugme } from "./Kabuk";
import { gittenAlAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: "Blog yönetimi" };

const SEKME = { hepsi: "Hepsi", taslak: "Taslaklar", zamanli: "Zamanlanmış", yayinda: "Yayında" } as const;
const RENK = {
  taslak: "border-amber-400/50 text-amber-300",
  zamanli: "border-accent/60 text-gold",
  yayinda: "border-emerald-400/50 text-emerald-300",
} as const;

export default async function BlogPanel({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  const { durum = "hepsi" } = await searchParams;
  return Kabuk({ yol: "/panel/blog", baslik: "Yazılar", ic: () => icerik(durum) });
}

async function icerik(durum: string) {
  const kayitlar = await tumKayitlar();
  const git = mdYazilar().filter((m) => !kayitlar.some((k) => k.dil === "tr" && k.slug === m.slug));
  // Ortak bilgiler bir kez hazırlanır; her yazı kendi kaydı hariç denetlenir.
  const baglam = { tr: await denetimBaglami("tr", undefined, kayitlar), en: await denetimBaglami("en", undefined, kayitlar) };
  const simdi = new Date().toISOString();
  const satirlar = [
    ...kayitlar.map((k) => {
      const b = baglam[k.dil];
      const bulgu = denetle(k, { ...b, digerleri: b.digerleri.filter((d) => d.slug !== k.slug) });
      return {
        anahtar: `${k.dil}/${k.slug}`, id: k.id as number | null, slug: k.slug, dil: k.dil, baslik: k.baslik, etiket: k.etiket,
        kelime: k.anahtar, kaynak: k.kaynak === "otomasyon" ? "Otomasyon" : "Panel",
        durum: k.durum === "zamanli" && k.yayin && k.yayin <= simdi ? ("yayinda" as const) : k.durum,
        tarih: istanbulGunu(new Date(k.yayin && k.durum !== "taslak" ? k.yayin : k.guncellendi)),
        hata: yayinaUygun(bulgu) ? 0 : bulgu.filter((x) => x.seviye === "hata").length,
      };
    }),
    ...git.map((m) => ({
      anahtar: `tr/${m.slug}`, id: null as number | null, slug: m.slug, dil: m.dil, baslik: m.baslik, etiket: m.etiket,
      kelime: m.anahtar, kaynak: "Kod", durum: "yayinda" as const, tarih: m.tarih, hata: 0,
    })),
  ].sort((a, b) => (a.tarih < b.tarih ? 1 : -1));
  const liste = durum in SEKME && durum !== "hepsi" ? satirlar.filter((s) => s.durum === durum) : satirlar;

  return (
    <>
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Duruma göre">
        {Object.entries(SEKME).map(([k, ad]) => (
          <Link key={k} href={`/panel/blog?durum=${k}`} aria-current={k === durum ? "page" : undefined}
            className={`${dugme} ${k === durum ? "border-ink text-ink" : ""}`}>
            {ad} ({k === "hepsi" ? satirlar.length : satirlar.filter((s) => s.durum === k).length})
          </Link>
        ))}
      </nav>
      <div className="mt-6 space-y-3">
        {liste.length === 0 && <p className="text-[14.5px] text-muted">Bu bölümde yazı yok.</p>}
        {liste.map((s) => (
          <article key={s.anahtar} className="card flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
            <span className={`rounded-full border px-2.5 py-0.5 text-[11.5px] ${RENK[s.durum]}`}>{s.durum === "taslak" ? "Taslak" : SEKME[s.durum]}</span>
            <div className="min-w-[240px] flex-1">
              <h2 className="text-[15px] font-semibold">{s.baslik}</h2>
              <p className="mt-1 text-[13px] text-muted">
                {tarihYaz(s.tarih)}, {s.etiket}, {s.dil === "en" ? "İngilizce" : "Türkçe"}, {s.kaynak}
                {s.kelime && <>, kelime: {s.kelime}</>}
              </p>
            </div>
            {s.hata > 0 && <span className="text-[13px] text-red-300">{s.hata} denetim hatası</span>}
            {s.durum === "yayinda" && (
              <a href={`${s.dil === "en" ? "/en" : ""}/blog/${s.slug}`} className="text-[13.5px] text-muted hover:text-ink">Sitede gör</a>
            )}
            {s.id ? (
              <Link href={`/panel/blog/${s.id}`} className={dugme}>Düzenle</Link>
            ) : (
              <form action={gittenAlAction}>
                <input type="hidden" name="slug" value={s.slug} />
                <button className={dugme}>Panelde düzenle</button>
              </form>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
