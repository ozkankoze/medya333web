import { ayniKelime, konuBenzerligi, metinOrtakligi, sade } from "@/lib/blog-benzerlik";
import { duzMetin, kelimeSay } from "@/lib/blog-md";
import type { BlogDil, YaziVerisi } from "@/lib/blog-tur";

/**
 * SEO VE İÇERİK KALİTE DENETİMİ
 *
 * "hata" varsa yazı yayınlanamaz ve zamanlanamaz, taslakta kalır.
 * "uyari" yayını durdurmaz; gözden geçirilsin diye gösterilir.
 *
 * ⚠️ Kurallar biçimi ve bilinen riskleri yakalar, bilginin DOĞRULUĞUNU
 *    kanıtlamaz. Son okuma insana aittir.
 */
export type Bulgu = { seviye: "hata" | "uyari"; alan: string; mesaj: string };

export type DenetimBaglami = {
  /** Aynı dildeki öteki yazılar (taslaklar dahil). */
  digerleri: { slug: string; baslik: string; anahtar: string; icerik: string }[];
  hizmetler: string[];
  /** Sitede var olan yollar; yazıdaki iç bağlantılar bunlardan biri olmalı. */
  yollar: Set<string>;
  /** ::proje:anahtar:: için geçerli anahtarlar. */
  projeler: string[];
};

const YASAK: [RegExp, string][] = [
  [/(baskı|folyo|tabela|montaj|kesim|çekim)\S*\s+(da\s+|de\s+)?(biz\s+)?(yapıyoruz|üretiyoruz|gerçekleştiriyoruz|sağlıyoruz)/i,
    "Baskı, tabela üretimi, montaj, kesim ya da çekim yaptığımızı söylüyor."],
  [/(ilk sıra|birinci sıra|1\. sıra|ilk sayfa)\S*\s+(\S+\s+){0,3}(garanti|kesin)/i, "Sıralama garantisi veriyor."],
  [/(garanti\s+(ediyoruz|veriyoruz)|%\s?100\s+(garanti|başarı|memnuniyet))/i, "Garanti ifadesi içeriyor."],
  [/(türkiye'?nin|sektörün)\s+(en iyi|lider|1 numaralı|bir numaralı)/i, "Doğrulanamayan üstünlük iddiası içeriyor."],
  [/(yüzlerce|binlerce)\s+(mutlu\s+)?müşteri/i, "Doğrulanmamış müşteri sayısı içeriyor."],
  [/we\s+(print|install|manufacture|shoot|film)\b/i, "Baskı, montaj ya da çekim yaptığımızı söylüyor."],
  [/guarantee[ds]?\s+(\S+\s+){0,3}(ranking|first page|results)/i, "Sıralama garantisi veriyor."],
];

const KALIP = [
  "günümüz dijital dünyasında", "günümüzün rekabetçi", "dijital çağda", "hiç şüphesiz", "bu yazımızda sizlere",
  "unutmayın ki", "vazgeçilmez bir", "in today's digital", "it is important to note", "in conclusion",
];

/** Kaynak isteyen cümle: oran ya da araştırma atfı. */
const IDDIA = /(%\s?\d|\byüzde\s+(\d|on|yirmi|otuz|kırk|elli|altmış|yetmiş|seksen|doksan)|araştırma(ya|lara|lar)?\s+(göre|gösteriyor)|istatistik(lere|ler)?\s+(göre|gösteriyor)|\d\s?percent|studies show|according to (a )?(study|research))/i;

export function denetle(y: YaziVerisi & { slug: string; dil: BlogDil }, b: DenetimBaglami): Bulgu[] {
  const l: Bulgu[] = [];
  const hata = (alan: string, mesaj: string) => l.push({ seviye: "hata", alan, mesaj });
  const uyari = (alan: string, mesaj: string) => l.push({ seviye: "uyari", alan, mesaj });
  const aralik = (alan: string, m: string, az: number, cok: number) => {
    if (!m.trim()) hata(alan, "Boş.");
    else if (m.length < az || m.length > cok)
      hata(alan, `${m.length} karakter; ${az}–${cok} arasında olmalı.`);
  };

  aralik("Başlık", y.baslik, 20, 90);
  aralik("Meta başlık", y.seoBaslik, 25, 60);
  aralik("Meta açıklama", y.seoAciklama, 110, 160);
  aralik("Özet", y.ozet, 60, 260);
  aralik("Kısa cevap", y.kisaCevap, 80, 600);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(y.slug) || y.slug.length > 70)
    hata("Adres", "Yalnızca küçük harf, rakam ve tire; en çok 70 karakter.");

  const govde = y.icerik;
  const duz = duzMetin(govde);
  const say = kelimeSay(govde);
  if (say < 400) hata("İçerik", `${say} kelime. En az 400 kelime gerekli.`);
  else if (say < 600) uyari("İçerik", `${say} kelime. Konu tam cevaplandı mı, kontrol edin.`);
  if (say > 2500) uyari("İçerik", `${say} kelime. Bölünebilir ya da kısaltılabilir.`);

  // Başlık düzeni
  const basliklar = [...govde.matchAll(/^(#{1,6})\s+(.+)$/gm)].map((m) => ({ d: m[1].length, ad: m[2] }));
  if (basliklar.some((h) => h.d === 1)) hata("Başlık düzeni", "İçerikte # ile başlayan H1 var; ## kullanın.");
  if (basliklar.filter((h) => h.d === 2).length < 3) hata("Başlık düzeni", "En az üç ## bölüm başlığı gerekli.");
  let onceki = 1;
  for (const h of basliklar) {
    if (h.d > onceki + 1) {
      hata("Başlık düzeni", `"${h.ad}" başlığı bir düzey atlıyor.`);
      break;
    }
    onceki = h.d;
  }
  const giris = govde.split(/^##\s/m)[0];
  if (kelimeSay(giris) > 130) uyari("Giriş", "İlk bölüm başlığına kadar 130 kelimeden uzun.");
  if (/^\|/m.test(govde) && Math.max(...[...govde.matchAll(/^\|.*$/gm)].map((m) => m[0].split("|").length - 2)) > 4)
    uyari("Mobil", "Dört sütundan geniş tablo telefonda zor okunur.");
  if (govde.split(/\n\s*\n/).some((p) => !/^(#|\||[-*\d])/.test(p.trim()) && kelimeSay(p) > 130))
    uyari("Mobil", "130 kelimeden uzun paragraf var, bölün.");

  // Anahtar kelime
  const anahtar = sade(y.anahtar);
  if (!anahtar) hata("Anahtar kelime", "Boş.");
  else {
    const tam = ` ${sade(duz)} `.split(` ${anahtar} `).length - 1;
    const pay = (tam * anahtar.split(" ").length) / Math.max(say, 1);
    if (tam >= 6 && pay > 0.03) hata("Anahtar kelime", `Aynı ifade ${tam} kez geçiyor, doldurma gibi okunur.`);
    if (konuBenzerligi(y.anahtar, y.seoBaslik) === 0) hata("Anahtar kelime", "Meta başlıkla ilgisiz.");
  }

  // Bağlantılar
  const baglar = [...govde.matchAll(/\[[^\]]*\]\(([^)\s]+)[^)]*\)/g)].map((m) => m[1]);
  const ic = baglar
    .map((h) => h.replace(/^https:\/\/www\.medya333\.com(?=\/|$)/, "") || "/")
    .filter((h) => h.startsWith("/"));
  for (const h of new Set(ic)) {
    const yol = h.split(/[#?]/)[0].replace(/(.)\/$/, "$1");
    if (/\.(webp|jpe?g|png|avif|svg)$/i.test(yol)) continue;
    if (!b.yollar.has(yol)) hata("İç bağlantı", `${h} sitede yok.`);
  }
  if (!ic.some((h) => h.includes("/hizmetler/"))) uyari("İç bağlantı", "Metinde hizmet sayfasına bağlantı yok.");
  if (ic.filter((h) => h.includes("/hizmetler/")).length > 6) uyari("İç bağlantı", "Çok sayıda hizmet bağlantısı var.");
  if (baglar.some((h) => !/^(\/(?!\/)|https:\/\/|#|mailto:|tel:)/.test(h))) hata("Bağlantı", "Yalnızca site içi yol ya da https adresi kullanılabilir.");
  if (!y.hizmetler.length) hata("İlgili hizmetler", "En az bir hizmet seçin.");
  for (const h of y.hizmetler) if (!b.hizmetler.includes(h)) hata("İlgili hizmetler", `${h} diye bir hizmet yok.`);
  for (const m of govde.matchAll(/^::proje:([a-z0-9-]+)::$/gim))
    if (!b.projeler.includes(m[1])) hata("Referans", `${m[1]} diye bir referans yok.`);

  // Kapak
  if (y.kapak && !/^(\/(?!\/)|https:\/\/)/.test(y.kapak)) hata("Kapak", "Site içi yol ya da https adresi olmalı.");
  if (y.kapakAlt.trim().length < 10) hata("Kapak", "Görselde ne olduğunu anlatan alt metin gerekli.");
  if (/!\[\s*\]\(/.test(govde)) hata("Görsel", "Metindeki bir görselin alt metni boş.");

  // Doğruluk ve üslup
  const tumMetin = [y.baslik, y.ozet, y.kisaCevap, y.seoBaslik, y.seoAciklama, duz].join(" \n ");
  for (const [desen, mesaj] of YASAK) if (desen.test(tumMetin)) hata("İddia", mesaj);
  for (const p of govde.split(/\n\s*\n/)) {
    const m = duzMetin(p).match(IDDIA);
    if (m && !/\]\(https:\/\//.test(p)) {
      hata("Kaynak", `"${duzMetin(p).slice(0, 80)}…" oran ya da araştırma içeriyor ama kaynak bağlantısı yok.`);
      break;
    }
  }
  const kucuk = tumMetin.toLocaleLowerCase("tr");
  for (const k of KALIP) if (kucuk.includes(k)) uyari("Üslup", `Kalıp ifade: "${k}".`);

  // Tekrar
  const paragraflar = govde.split(/\n\s*\n/).map(duzMetin).filter((p) => p.length > 60);
  if (new Set(paragraflar.map(sade)).size < paragraflar.length) hata("Tekrar", "Aynı paragraf iki kez geçiyor.");
  for (const d of b.digerleri) {
    if (d.slug === y.slug) {
      hata("Tekrar", `Bu adreste başka bir yazı var: ${d.baslik}`);
      continue;
    }
    if (d.anahtar && y.anahtar && ayniKelime(d.anahtar, y.anahtar))
      hata("Tekrar", `Aynı anahtar kelimeyi hedefleyen yazı var: ${d.baslik}`);
    const baslik = konuBenzerligi(y.baslik, d.baslik);
    if (baslik >= 0.6) hata("Tekrar", `Başlık çok benziyor: ${d.baslik}`);
    else if (baslik >= 0.45) uyari("Tekrar", `Konu yakın olabilir: ${d.baslik}`);
    const ortak = metinOrtakligi(govde, d.icerik);
    if (ortak >= 0.12) hata("Tekrar", `Metnin %${Math.round(ortak * 100)} kadarı şu yazıyla aynı: ${d.baslik}`);
  }
  return l;
}

export const yayinaUygun = (l: Bulgu[]) => !l.some((x) => x.seviye === "hata");
