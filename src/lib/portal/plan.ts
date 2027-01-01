import { gunGecerli } from "./tarih";

export type Plan = {
  asamalar: { ad: string; tur: "hafta" | "teslim"; baslangic: string; bitis: string; gorevler: string[] }[];
  raporlar: { tarih: string; baslik: string }[];
};

/**
 * Yeni proje için hazır plan (JSON). Yalnızca ad ve tarih taşır: durum, tik,
 * yorum ya da rapor metni alanları okunmaz, yani plan sahte ilerleme getiremez.
 * Biçim docs/musteri-portali.md içinde.
 */
export function planOku(ham: string): Plan | string {
  let v: unknown;
  try { v = JSON.parse(ham); } catch { return "Plan metni geçerli bir JSON değil."; }
  const m = (x: unknown, n: number) => (typeof x === "string" ? x.trim().slice(0, n) : "");
  const o = v as { asamalar?: unknown; raporlar?: unknown };
  if (!o || !Array.isArray(o.asamalar) || o.asamalar.length > 104) return "Planda “asamalar” listesi bulunamadı.";
  const asamalar: Plan["asamalar"] = [];
  for (const a of o.asamalar as Record<string, unknown>[]) {
    const k = { ad: m(a?.ad, 80), tur: a?.tur === "teslim" ? ("teslim" as const) : ("hafta" as const), baslangic: m(a?.baslangic, 10), bitis: m(a?.bitis, 10), gorevler: Array.isArray(a?.gorevler) ? a.gorevler.map((g) => m(g, 160)).filter(Boolean).slice(0, 60) : [] };
    if (!k.ad || !gunGecerli(k.baslangic) || !gunGecerli(k.bitis) || k.bitis < k.baslangic) return `Plandaki “${k.ad || "adsız"}” haftasının adı ya da tarihleri hatalı.`;
    asamalar.push(k);
  }
  const raporlar: Plan["raporlar"] = [];
  for (const r of (Array.isArray(o.raporlar) ? o.raporlar : []).slice(0, 104) as Record<string, unknown>[]) {
    const k = { tarih: m(r?.tarih, 10), baslik: m(r?.baslik, 120) };
    if (!k.baslik || !gunGecerli(k.tarih) || raporlar.some((x) => x.tarih === k.tarih)) return "Plandaki rapor tarihlerinden biri hatalı ya da iki kez yazılmış.";
    raporlar.push(k);
  }
  return { asamalar, raporlar };
}
