/** Tarihler YYYY-MM-DD metni olarak taşınır; "bugün" her zaman İstanbul günüdür. */
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

export const GUN_DESENI = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
export function gunGecerli(g: string) {
  if (!GUN_DESENI.test(g)) return false;
  const t = new Date(`${g}T00:00:00Z`);
  return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === g;
}
export const bugun = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Istanbul" }).format(new Date());
export const gunFarki = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

export function gunYaz(g: string, yil = true) {
  const [y, a, d] = g.split("-").map(Number);
  return `${d} ${AY[a - 1]}${yil ? ` ${y}` : ""}`;
}
export function aralikYaz(a: string, b: string) {
  return a.slice(0, 7) === b.slice(0, 7) ? `${Number(a.slice(8))}–${gunYaz(b, false)}` : `${gunYaz(a, false)} – ${gunYaz(b, false)}`;
}
export function zamanYaz(t: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    timeZone: "Europe/Istanbul", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(new Date(t));
}
export function kalanYaz(baslangic: string, teslim: string, g = bugun()) {
  if (g < baslangic) return { sayi: gunFarki(g, baslangic), metin: "gün sonra başlıyor" };
  const k = gunFarki(g, teslim);
  return k > 0 ? { sayi: k, metin: "gün kaldı" } : k === 0 ? { sayi: 0, metin: "gün, teslim bugün" } : { sayi: -k, metin: "gün geçti" };
}
export const boyutYaz = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);
