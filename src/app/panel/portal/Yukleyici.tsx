"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { yuklemeBaslat, yuklemeBitir } from "./actions";

export default function Yukleyici({ proje, kategoriler, raporlar }: { proje: string; kategoriler: [string, string][]; raporlar: [string, string][] }) {
  const [durum, yaz] = useState<{ hata?: boolean; metin: string } | null>(null);
  const [mesgul, mesgulYap] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const yol = useRouter();

  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const dosyalar = fd.getAll("dosya").filter((d): d is File => d instanceof File && d.size > 0);
    if (!dosyalar.length) return yaz({ hata: true, metin: "Önce dosya seçin." });
    mesgulYap(true);
    try {
      for (const d of dosyalar) {
        const b = await yuklemeBaslat({
          proje, dosyaAdi: d.name, boyut: d.size, ad: dosyalar.length === 1 ? String(fd.get("ad")) : "",
          kategori: String(fd.get("kategori")), konsept: fd.get("konsept") === "on", rapor: String(fd.get("rapor")),
        });
        if (!b.id || !b.parca) throw new Error(b.hata ?? "Yükleme başlatılamadı.");
        const n = Math.ceil(d.size / b.parca);
        for (let i = 0; i < n; i++) {
          yaz({ metin: `${d.name} yükleniyor, %${Math.round((i / n) * 100)}` });
          const y = await fetch(`/panel/portal/yukle?dosya=${b.id}&sira=${i}`, { method: "POST", body: d.slice(i * b.parca, (i + 1) * b.parca), headers: { "content-type": "application/octet-stream" } });
          if (!y.ok) throw new Error(`${d.name} yüklenemedi: ${await y.text()}`);
        }
        const s = await yuklemeBitir(b.id);
        if (s.hata) throw new Error(`${d.name}: ${s.hata}`);
      }
      yaz({ metin: "Yüklendi. Müşteri, siz yayınlayınca görür." });
      form.current?.reset();
      yol.refresh();
    } catch (h) {
      yaz({ hata: true, metin: h instanceof Error ? h.message : "Yükleme başarısız." });
    } finally {
      mesgulYap(false);
    }
  }
  return (
    <form ref={form} onSubmit={gonder} className="grid gap-4 sm:grid-cols-2">
      <label className="block sm:col-span-2"><span className="mb-1.5 block text-[13.5px] text-ink-2">Dosya (png, jpg, webp, mp4, webm, pdf, zip, apk, glb; en fazla 60 MB)</span>
        <input type="file" name="dosya" multiple accept=".png,.jpg,.jpeg,.webp,.mp4,.webm,.pdf,.zip,.apk,.glb" className="pn-alan" /></label>
      <label className="block"><span className="mb-1.5 block text-[13.5px] text-ink-2">Görünen ad</span><input name="ad" maxLength={120} className="pn-alan" /></label>
      <label className="block"><span className="mb-1.5 block text-[13.5px] text-ink-2">Kategori</span><select name="kategori" className="pn-alan">{kategoriler.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label className="block"><span className="mb-1.5 block text-[13.5px] text-ink-2">Haftalık rapora ekle (isteğe bağlı)</span><select name="rapor" className="pn-alan"><option value="">Rapora bağlı değil</option>{raporlar.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label className="flex items-end gap-2.5 pb-2.5 text-[14.5px]"><input type="checkbox" name="konsept" className="h-5 w-5" />“Konsept Görseli” etiketi ekle</label>
      <div className="sm:col-span-2"><button className="pn-tus ana" disabled={mesgul}>{mesgul ? "Yükleniyor…" : "Yükle"}</button>
        <p aria-live="polite" className={`mt-3 text-[14.5px] ${durum?.hata ? "text-red-300" : "text-emerald-300"}`}>{durum?.metin}</p></div>
    </form>
  );
}
