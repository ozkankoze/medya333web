/* eslint-disable @next/next/no-html-link-for-pages -- tam sayfa geçişi: panelin geri kalanıyla güvenlik başlıkları farklı */
import { isLoggedIn } from "@/lib/auth";
import { sql } from "@/lib/db";
import { portalTablolari } from "@/lib/portal/sema";
import { DURUM_ADI, type GorevDurumu } from "@/lib/portal/tur";
import LoginForm from "../LoginForm";
import { Alan, Not, ProjeAlanlari } from "./Parcalar";
import YeniProje from "./YeniProje";

export default async function Portallar() {
  if (!(await isLoggedIn())) return <LoginForm />;
  if (!sql) return <div className="container-x py-20"><Not>Veritabanı bağlı değil. DATABASE_URL tanımlanınca bu bölüm çalışır.</Not></div>;
  await portalTablolari();
  const l = await sql`SELECT p.id, p.ad, p.slug, p.durum, p.erisim_acik, p.arsiv IS NOT NULL AS arsiv,
      (SELECT COUNT(*)::int FROM portal_gorevleri WHERE proje_id = p.id) AS toplam,
      (SELECT COUNT(*)::int FROM portal_gorevleri WHERE proje_id = p.id AND durum = 'tamamlandi') AS biten,
      (SELECT COUNT(*)::int FROM portal_onaylari WHERE proje_id = p.id AND durum = 'revize') AS revize
    FROM portal_projeleri p ORDER BY p.arsiv IS NOT NULL, p.olustu DESC`;
  return (
    <div className="min-h-dvh pb-24">
      <header className="border-b border-line"><div className="container-x flex min-h-[68px] items-center justify-between gap-4"><h1 className="text-[18px] font-medium">Müşteri portalları</h1><a href="/panel" className="text-[14px] text-muted hover:text-ink">Panele dön</a></div></header>
      <main className="container-x grid gap-10 pt-9">
        {l.length ? (
          <ul className="border-t border-line">{l.map((p) => (
            <li key={p.id} className="border-b border-line"><a href={`/panel/portal/${p.id}`} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-5 hover:bg-paper-2">
              <span className="text-[18px] font-medium">{p.ad}</span><span className="text-[14px] text-muted">/{p.slug}</span>
              <span className="text-[14px] text-muted sm:ml-auto">{p.biten} / {p.toplam} görev, {DURUM_ADI[p.durum as GorevDurumu]}</span>
              {p.revize > 0 && <span className="text-[14px] text-amber-300">{p.revize} revize isteği</span>}
              <span className={`text-[14px] ${p.erisim_acik ? "text-emerald-300" : "text-muted"}`}>{p.arsiv ? "Arşivde" : p.erisim_acik ? "Müşteriye açık" : "Müşteriye kapalı"}</span>
            </a></li>
          ))}</ul>
        ) : <Not>Henüz proje yok. Aşağıdan ilk projeyi oluşturun.</Not>}
        <details className="card rounded-2xl p-5 sm:p-6" open={!l.length}>
          <summary className="text-[18px] font-medium">Yeni proje oluştur</summary>
          <div className="pt-5"><YeniProje><ProjeAlanlari />
            <Alan ad="plan" et="Hazır plan (isteğe bağlı, JSON)" satir={5} max={60000} ipucu="Haftaları, görev adlarını ve rapor tarihlerini tek seferde ekler. Bütün görevler “Planlandı” olarak başlar." />
          </YeniProje></div>
        </details>
      </main>
    </div>
  );
}
