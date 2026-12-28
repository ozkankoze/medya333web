"use client";

import { useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Bulgu } from "@/lib/blog-kalite";
import type { BlogDil, YaziDurumu, YaziVerisi } from "@/lib/blog-tur";
import { yaziKaydet, type FormSonucu } from "./actions";

const alan =
  "w-full rounded-lg border border-line bg-paper-2/60 px-3 py-2.5 text-[14px] outline-none focus:border-ink";
const etiket = "mb-1.5 flex justify-between gap-3 text-[12px] text-muted";
const dugme =
  "rounded-lg border border-line px-4 py-2.5 text-[14px] text-muted hover:border-accent/60 hover:text-ink disabled:opacity-50";

function Alan({
  ad, baslik, ilk, aralik, satir, ipucu, kilitli,
}: {
  ad: string; baslik: string; ilk: string; aralik?: [number, number]; satir?: number; ipucu?: ReactNode; kilitli?: boolean;
}) {
  const [n, setN] = useState(ilk.length);
  const ortak = {
    name: ad, defaultValue: ilk, readOnly: kilitli, className: `${alan} ${kilitli ? "opacity-60" : ""}`,
    onChange: (e: { target: { value: string } }) => setN(e.target.value.length),
  };
  const dis = aralik && (n < aralik[0] || n > aralik[1]);
  return (
    <label className="block">
      <span className={etiket}>
        {baslik}
        {aralik && (
          <span className={dis ? "text-amber-300" : "text-emerald-300"}>
            {n} / {aralik[0]}–{aralik[1]}
          </span>
        )}
      </span>
      {satir ? <textarea rows={satir} {...ortak} className={`${ortak.className} resize-y`} /> : <input {...ortak} />}
      {ipucu && <span className="mt-1.5 block text-[12px] leading-[1.5] text-muted-2">{ipucu}</span>}
    </label>
  );
}

export function Bulgular({ l }: { l: Bulgu[] }) {
  if (!l.length) return <p className="text-[14px] text-emerald-300">Bütün denetimler geçti.</p>;
  return (
    <ul className="space-y-2 text-[13.5px] leading-[1.5]">
      {[...l].sort((a, b) => a.seviye.localeCompare(b.seviye)).map((b) => (
        <li key={b.alan + b.mesaj} className={b.seviye === "hata" ? "text-red-300" : "text-amber-300"}>
          <b className="font-semibold">{b.seviye === "hata" ? "Hata" : "Uyarı"}, {b.alan}:</b> {b.mesaj}
        </li>
      ))}
    </ul>
  );
}

export default function YaziForm({
  id, dil, slug, durum, yayin, veri, bulgular, hizmetler, kategoriler, gitte, ilk = null,
}: {
  id?: number;
  dil: BlogDil;
  slug: string;
  durum: YaziDurumu;
  /** datetime-local biçiminde İstanbul saati */
  yayin: string;
  veri: YaziVerisi;
  bulgular: Bulgu[] | null;
  hizmetler: { slug: string; ad: string; grup: string }[];
  kategoriler: { ad: string; renk: string }[];
  /** Aynı adresli yazı git'te de var mı? */
  gitte: boolean;
  /** Yeni yazı ilk kaydedildiğinde gösterilen sonuç */
  ilk?: FormSonucu | null;
}) {
  const router = useRouter();
  const [bekle, gecis] = useTransition();
  const [sonuc, setSonuc] = useState<FormSonucu | null>(ilk);
  const [renk, setRenk] = useState(veri.renk);

  function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // React'in form eylemi alanları sıfırlar; hata dönünce yazılanlar kaybolmasın.
    const d = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const fd = new FormData(e.currentTarget);
    fd.set("niyet", d?.value || "kaydet");
    gecis(async () => {
      try {
        const s = await yaziKaydet(fd);
        setSonuc(s);
        if (!id && s.id) router.replace(`/panel/blog/${s.id}?ilk=${s.mesaj.startsWith("Taslak") ? "eksik" : (d?.value || "kaydet")}`);
        else router.refresh();
      } catch {
        setSonuc({ tur: "hata", mesaj: "Kaydedilemedi. Oturum kapanmış olabilir; metninizi kopyalayıp yeniden giriş yapın.", bulgular: [] });
      }
    });
  }

  const kilitli = durum !== "taslak" || Boolean(yayin);
  const liste = sonuc?.bulgular ?? bulgular;

  return (
    <form onSubmit={gonder} className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      {id && <input type="hidden" name="id" value={id} />}
      <div className="grid content-start gap-5">
        <Alan ad="baslik" baslik="Başlık (H1) *" ilk={veri.baslik} aralik={[20, 90]} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Alan ad="anahtar" baslik="Hedef anahtar kelime" ilk={veri.anahtar} ipucu="Her yazının ayrı kelimesi olur." />
          <Alan ad="slug" baslik="Adres (slug)" ilk={slug} kilitli={kilitli}
            ipucu={kilitli ? "Yayına giren yazının adresi değişmez." : "Boşsa başlıktan üretilir."} />
        </div>
        <Alan ad="seoBaslik" baslik="Meta başlık" ilk={veri.seoBaslik} aralik={[25, 60]} ipucu={'Sonuna " | Medya 333" eklenir.'} />
        <Alan ad="seoAciklama" baslik="Meta açıklama" ilk={veri.seoAciklama} aralik={[110, 160]} satir={2} />
        <Alan ad="ozet" baslik="Özet (listede ve başlığın altında)" ilk={veri.ozet} aralik={[60, 260]} satir={2} />
        <Alan ad="kisaCevap" baslik="Kısa cevap" ilk={veri.kisaCevap} aralik={[80, 600]} satir={3} />
        <Alan ad="icerik" baslik="İçerik (Markdown)" ilk={veri.icerik} satir={26}
          ipucu={<>Bölümler <code>## </code> ile başlar. Bağlantı: <code>[yazı](/hizmetler/logo-tasarimi)</code>. Referans kartı: tek satırda <code>::proje:locksansafety::</code></>} />
        <Alan ad="kaynaklar" baslik="Kaynaklar (satır satır: ad | https://…)" satir={3}
          ilk={veri.kaynaklar.map((k) => `${k.ad} | ${k.url}`).join("\n")} />
      </div>

      <aside className="grid content-start gap-5">
        <div className="card p-5">
          <p className="text-[13px] text-muted">
            Durum: <b className="text-ink">{{ taslak: "Taslak", zamanli: "Zamanlandı", yayinda: "Yayında" }[durum]}</b>
          </p>
          {sonuc && (
            <p role="status" className={`mt-3 text-[14px] ${sonuc.tur === "tamam" ? "text-emerald-300" : "text-red-300"}`}>
              {sonuc.mesaj}
            </p>
          )}
          <div className="mt-4 grid gap-2.5">
            <button value="kaydet" disabled={bekle} className="rounded-lg bg-ink px-4 py-2.5 text-[14px] font-semibold text-paper disabled:opacity-50">
              {bekle ? "Bekleyin…" : durum === "taslak" ? "Taslağı kaydet" : "Değişikliği kaydet"}
            </button>
            {durum !== "yayinda" && <button value="yayinla" disabled={bekle} className={dugme}>Şimdi yayınla</button>}
            {durum !== "yayinda" && (
              <div className="grid gap-2 border-t border-line pt-3">
                <label>
                  <span className={etiket}>Yayın tarihi (İstanbul saati)</span>
                  <input type="datetime-local" name="yayin" defaultValue={yayin} className={alan} />
                </label>
                <button value="zamanla" disabled={bekle} className={dugme}>Zamanla</button>
              </div>
            )}
            {durum !== "taslak" && (
              <button value="taslak" disabled={bekle} className={dugme}
                onClick={(e) => {
                  const m = gitte
                    ? "Panel sürümü kaldırılacak ve yazının koddaki ilk hâli görünecek. Devam edilsin mi?"
                    : "Yazı siteden kalkacak ve adresi 404 verecek. Devam edilsin mi?";
                  if (!window.confirm(m)) e.preventDefault();
                }}>
                Taslağa al
              </button>
            )}
            {id && (
              <a href={`/panel/blog/onizleme/${id}`} target="_blank" rel="noopener" className={`${dugme} text-center`}>
                Kayıtlı hâlini önizle
              </a>
            )}
          </div>
        </div>

        {liste && (
          <div className="card p-5">
            <h2 className="mb-3 text-[15px] font-semibold">SEO ve kalite denetimi</h2>
            <Bulgular l={liste} />
          </div>
        )}

        <div className="card grid gap-4 p-5">
          <div className="grid grid-cols-[1fr_64px] gap-3">
            <label>
              <span className={etiket}>Kategori</span>
              <select name="etiket" defaultValue={veri.etiket} className={alan}
                onChange={(e) => setRenk(kategoriler.find((k) => k.ad === e.target.value)?.renk ?? renk)}>
                {[...new Set([veri.etiket, ...kategoriler.map((k) => k.ad)])].map((k) => <option key={k}>{k}</option>)}
              </select>
            </label>
            <label>
              <span className={etiket}>Renk</span>
              <input type="color" name="renk" value={renk} onChange={(e) => setRenk(e.target.value)}
                className="h-[42px] w-full rounded-lg border border-line bg-paper-2" />
            </label>
          </div>
          <label>
            <span className={etiket}>Dil</span>
            <select name="dil" defaultValue={dil} disabled={Boolean(id)} className={alan}>
              <option value="tr">Türkçe</option>
              <option value="en">İngilizce</option>
            </select>
          </label>
          <Alan ad="karsilik" baslik="Öteki dildeki yazının adresi" ilk={veri.karsilik} ipucu="İki yazı da yayındaysa hreflang bağlanır." />
          <Alan ad="kapak" baslik="Kapak görseli" ilk={veri.kapak} ipucu="/atolye/ornek.webp ya da https adresi. Boşsa başlıktan üretilir." />
          <Alan ad="kapakAlt" baslik="Kapak alt metni" ilk={veri.kapakAlt} />
          <label>
            <span className={etiket}>Güncelleme tarihi</span>
            <input type="date" name="guncelleme" defaultValue={veri.guncelleme} className={alan} />
          </label>
        </div>

        <fieldset className="card p-5">
          <legend className="sr-only">İlgili hizmet sayfaları</legend>
          <p className="mb-3 text-[15px] font-semibold">İlgili hizmet sayfaları</p>
          <div className="grid gap-2 text-[13.5px] text-muted">
            {hizmetler.map((h) => (
              <label key={h.slug} className="flex items-center gap-2">
                <input type="checkbox" name="hizmetler" value={h.slug} defaultChecked={veri.hizmetler.includes(h.slug)} className="h-4 w-4 accent-[#6b5cf0]" />
                {h.ad}
              </label>
            ))}
          </div>
        </fieldset>
      </aside>
    </form>
  );
}
