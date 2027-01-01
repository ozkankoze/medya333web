/* eslint-disable @next/next/no-html-link-for-pages -- tam sayfa geçişi: panelin geri kalanıyla güvenlik başlıkları farklı */
import { notFound } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { sql } from "@/lib/db";
import { portalTablolari } from "@/lib/portal/sema";
import LoginForm from "../../LoginForm";
import { Dosyalar, Guncellemeler, Kayitlar, Onaylar, Plan, Proje, Raporlar } from "./Bolumler";

const BOLUM = [["plan", "Takvim ve görevler", Plan], ["rapor", "Haftalık raporlar", Raporlar], ["dosya", "Dosyalar", Dosyalar], ["onay", "Onay ve revizeler", Onaylar], ["guncelleme", "Güncellemeler", Guncellemeler], ["proje", "Proje ve erişim", Proje], ["kayit", "İşlem kaydı", Kayitlar]] as const;

export default async function ProjeYonetimi({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!(await isLoggedIn())) return <LoginForm />;
  const { id } = await params;
  if (!sql || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) notFound();
  await portalTablolari();
  const [p] = await sql`SELECT id, slug, ad, ajans, tur, asama, surum, platformlar, ekran_yonu, kapsam, konsept_etiketi, baslangic::text AS baslangic, teslim::text AS teslim, durum, tema, kapak_id, erisim_acik,
    sifre_ozet IS NOT NULL AS sifreli, arsiv IS NOT NULL AS arsiv FROM portal_projeleri WHERE id = ${id}`;
  if (!p) notFound();
  const q = await searchParams;
  const [kod, , Bolum] = BOLUM.find(([k]) => k === q.b) ?? BOLUM[0];
  const mesaj = typeof q.mesaj === "string" ? q.mesaj : "", hata = typeof q.hata === "string" ? q.hata : "";
  return (
    <div className="min-h-dvh pb-24">
      <header className="border-b border-line">
        <div className="container-x flex flex-wrap items-center gap-x-5 gap-y-2 py-4">
          <h1 className="text-[20px] font-medium">{p.ad}</h1>
          <span className={`text-[14px] ${p.erisim_acik ? "text-emerald-300" : "text-muted"}`}>{p.arsiv ? "Arşivde" : p.erisim_acik ? "Müşteriye açık" : "Müşteriye kapalı"}</span>
          <span className="flex gap-5 text-[14px] sm:ml-auto"><a href={`/${p.slug}`} target="_blank" rel="noopener" className="text-muted hover:text-ink">Portalı aç</a><a href="/panel/portal" className="text-muted hover:text-ink">Bütün projeler</a></span>
        </div>
        <nav aria-label="Proje yönetimi" className="container-x flex gap-x-6 overflow-x-auto">
          {BOLUM.map(([k, a]) => <a key={k} href={`/panel/portal/${id}?b=${k}`} aria-current={k === kod ? "page" : undefined} className={`whitespace-nowrap border-b-2 py-3 text-[14.5px] ${k === kod ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"}`}>{a}</a>)}
        </nav>
      </header>
      <main className="container-x grid gap-6 pt-8">
        {mesaj && <p role="status" className="rounded-lg border border-emerald-400/50 px-4 py-3 text-[14.5px] text-emerald-300">{mesaj}</p>}
        {hata && <p role="alert" className="rounded-lg border border-red-400/50 px-4 py-3 text-[14.5px] text-red-300">{hata}</p>}
        <Bolum p={p} />
      </main>
    </div>
  );
}
