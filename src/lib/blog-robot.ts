import { revalidatePath } from "next/cache";
import { veriTazele } from "@/lib/onbellek";
import {
  blogAyari, blogTablolari, durumYaz, kayitBul, kayitEkle, konuDurumu, konular, tumKayitlar, kategoriler,
  type KonuKaydi,
} from "@/lib/blog-db";
import { yaziYolu } from "@/lib/blog";
import { ayniKelime, konuBenzerligi } from "@/lib/blog-benzerlik";
import { denetimBaglami, kayitDenetle } from "@/lib/blog-denetim";
import { denetle, yayinaUygun, type DenetimBaglami } from "@/lib/blog-kalite";
import { BOS_YAZI, istanbulGunu, type YaziVerisi } from "@/lib/blog-tur";
import {
  arastir, bulguMetni, disAdresler, duzelt, incele, maliyet, yaz,
  type Arastirma, type Inceleme, type Kullanim, type Taslak,
} from "@/lib/blog-uret";
import { sql } from "@/lib/db";
import { tumHizmetler } from "@/lib/hizmet-rehberi";
import { site } from "@/lib/site";

/**
 * GÜNLÜK BLOG OTOMASYONU
 *
 * Sunucuda çalışır (Vercel Cron). Günde bir yazı üretir ve taslağa koyar.
 * "Otomatik yayın" panelden açılmadıkça hiçbir yazı kendiliğinden yayına
 * girmez; açıkken de yalnızca denetimlerin hepsini geçen yazı girer.
 *
 * Tekrar koruması: (gün, dil) birincil anahtar. Aynı gün ikinci çalışma ya
 * hiç başlamaz ya da yarım kalan işi sürdürür.
 */
export const EN_COK_DENEME = 3;
/** Vercel fonksiyonu 300 saniyede kesilir; yeni adıma bu süreden sonra başlanmaz. */
const ADIM_SINIRI = 170_000;

type Adim = { zaman: string; adim: string; sonuc: string };
type Ara = {
  konu?: string;
  arastirma?: Arastirma;
  taslak?: Taslak;
  inceleme?: Inceleme;
  duzeltildi?: boolean;
  kullanim?: Kullanim;
};
export type Calisma = {
  gun: string; dil: string; durum: "calisiyor" | "bekliyor" | "tamam" | "hata";
  deneme: number; basladi: string; bitti: string | null; yazi_id: number | null;
  hata: string; ara: Ara; kayit: Adim[];
};

class SureDoldu extends Error {}

export async function calismalar(adet = 40): Promise<Calisma[]> {
  if (!sql) return [];
  await blogTablolari();
  return (await sql`SELECT gun::text, dil, durum, deneme, basladi::text, bitti::text, yazi_id, hata, ara, kayit
    FROM blog_calismalari ORDER BY gun DESC LIMIT ${adet}`) as Calisma[];
}

/** Günü tek bir çalışmaya ayırır. Satır dönmezse başka bir çalışma var, iş bitmiş ya da hak dolmuştur. */
async function gunuAl(gun: string): Promise<Calisma | null> {
  const [r] = await sql!`
    INSERT INTO blog_calismalari AS c (gun, dil, durum) VALUES (${gun}::date, 'tr', 'calisiyor')
    ON CONFLICT (gun, dil) DO UPDATE
      SET durum = 'calisiyor', deneme = c.deneme + 1, basladi = NOW(), bitti = NULL, hata = ''
      WHERE c.deneme < ${EN_COK_DENEME}
        AND (c.durum IN ('hata', 'bekliyor') OR (c.durum = 'calisiyor' AND c.basladi < NOW() - INTERVAL '10 minutes'))
    RETURNING gun::text, dil, durum, deneme, basladi::text, bitti::text, yazi_id, hata, ara, kayit`;
  return (r as Calisma) ?? null;
}

/** Sıradaki, daha önce yazılmış hiçbir yazıyla çakışmayan konu. Çakışanlar atlanır ve nedeni yazılır. */
async function konuSec(b: DenetimBaglami, kaydet: (a: string, s: string) => Promise<void>): Promise<KonuKaydi | null> {
  for (const k of await konular()) {
    if (k.durum !== "bekliyor") continue;
    const c = b.digerleri.find(
      (d) => d.slug === k.slug || (d.anahtar && ayniKelime(d.anahtar, k.anahtar)) || konuBenzerligi(d.baslik, k.baslik) >= 0.6
    );
    if (!c) return k;
    await konuDurumu(k.slug, "atlandi", `Bu yazıyla çakışıyor: ${c.baslik}`);
    await kaydet("Çakışma denetimi", `${k.baslik} atlandı (${c.baslik})`);
  }
  return null;
}

async function kirikAdresler(adresler: string[]): Promise<string[]> {
  const l = await Promise.all(
    adresler.slice(0, 12).map(async (u) => {
      try {
        const r = await fetch(u, {
          headers: { "User-Agent": "Mozilla/5.0 (compatible; link-checker)" },
          signal: AbortSignal.timeout(10_000),
          cache: "no-store",
        });
        await r.body?.cancel();
        // 401, 403 ve 429 robot engelidir, sayfa var demektir.
        return r.ok || [401, 403, 429].includes(r.status) ? null : `${u} (${r.status})`;
      } catch {
        return `${u} (yanıt yok)`;
      }
    })
  );
  return l.filter((x): x is string => Boolean(x));
}

export type Sonuc = { durum: string; mesaj: string; yaziId?: number };

/** Günün taslağını üretir. `elle` panelden başlatılan denemedir; anahtar kapalıyken de çalışır. */
export async function gunlukUretim({ elle = false }: { elle?: boolean } = {}): Promise<Sonuc> {
  if (!sql) return { durum: "kapali", mesaj: "DATABASE_URL tanımlı değil." };
  const ayar = await blogAyari();
  if (!ayar.uretim && !elle) return { durum: "kapali", mesaj: "Günlük üretim kapalı." };
  if (!process.env.ANTHROPIC_API_KEY) return { durum: "kapali", mesaj: "ANTHROPIC_API_KEY tanımlı değil." };

  const basla = Date.now();
  const gun = istanbulGunu();
  const c = await gunuAl(gun);
  if (!c) return { durum: "atlandi", mesaj: "Bugünün işi tamamlanmış, sürüyor ya da deneme hakkı dolmuş." };

  const ara: Ara = c.ara ?? {};
  const kayit: Adim[] = c.kayit ?? [];
  const kullanim: Kullanim = (ara.kullanim ??= { girdi: 0, cikti: 0, arama: 0 });
  const sakla = () => sql!`UPDATE blog_calismalari
    SET ara = ${JSON.stringify(ara)}::jsonb, kayit = ${JSON.stringify(kayit)}::jsonb
    WHERE gun = ${gun}::date AND dil = 'tr'`;
  const kaydet = async (adim: string, sonuc: string) => {
    kayit.push({ zaman: new Date().toISOString(), adim, sonuc });
    await sakla();
  };
  const bitir = (durum: Calisma["durum"], hata: string, yaziId: number | null) => sql!`UPDATE blog_calismalari
    SET durum = ${durum}, hata = ${hata}, yazi_id = ${yaziId}, bitti = NOW() WHERE gun = ${gun}::date AND dil = 'tr'`;
  const sureVar = () => {
    if (Date.now() - basla > ADIM_SINIRI) throw new SureDoldu();
  };

  try {
    await kaydet("Başladı", `${c.deneme}. deneme${elle ? " (elle)" : ""}`);
    const b = await denetimBaglami("tr");

    // Önceki deneme yazıyı kaydettikten sonra kesildiyse ikinci kez üretilmez.
    if (ara.konu) {
      const eski = (await tumKayitlar()).find((k) => k.konu === ara.konu);
      if (eski) {
        await konuDurumu(ara.konu, "uretildi");
        await kaydet("Tekrar koruması", "Yazı önceki denemede kaydedilmiş.");
        await bitir("tamam", "", eski.id);
        return { durum: "tamam", mesaj: "Yazı zaten kayıtlı.", yaziId: eski.id };
      }
    }

    // 1–2: konu ve çakışma
    let konu = ara.konu ? (await konular()).find((k) => k.slug === ara.konu && k.durum === "bekliyor") : undefined;
    if (!konu) {
      konu = (await konuSec(b, kaydet)) ?? undefined;
      if (!konu) {
        await bitir("tamam", "Takvimde bekleyen konu kalmadı.", null);
        return { durum: "atlandi", mesaj: "Takvimde bekleyen konu kalmadı." };
      }
      Object.assign(ara, { konu: konu.slug, arastirma: undefined, taslak: undefined, inceleme: undefined, duzeltildi: false });
      await kaydet("Konu", konu.baslik);
    }

    // 3: arama niyeti ve kaynak
    if (!ara.arastirma) {
      ara.arastirma = await arastir(konu, kullanim);
      await kaydet("Araştırma", `${ara.arastirma.kaynaklar.length} kaynak bulundu`);
    }
    // 4–6: yazı, SEO alanları, iç bağlantılar
    if (!ara.taslak) {
      sureVar();
      ara.taslak = await yaz(konu, ara.arastirma, b, kullanim);
      await kaydet("Yazım", ara.taslak.baslik);
    }

    // 7: kapak
    const kategori = (await kategoriler()).find((k) => k.ad === konu.kategori);
    const veri = (t: Taslak): YaziVerisi => ({
      ...BOS_YAZI,
      ...t,
      etiket: konu.kategori,
      renk: kategori?.renk ?? BOS_YAZI.renk,
      anahtar: konu.anahtar,
      hizmetler: konu.hizmetler.filter((h) => tumHizmetler.some((x) => x.slug === h)),
      kapak: konu.kapak ?? "",
      kapakAlt: konu.kapakAlt ?? `${t.baslik} yazısının kapak görseli`,
      konu: konu.slug,
    });

    // 8: kalite, kaynak ve doğruluk denetimi; en çok bir düzeltme turu
    const denetim = async () => {
      const t = ara.taslak!;
      const izinli = ara.arastirma!.kaynaklar.map((k) => k.url);
      const dis = disAdresler(t);
      const bulgular = denetle({ ...veri(t), slug: konu.slug, dil: "tr" }, b);
      return [
        ...bulguMetni(bulgular),
        // Elle yazılanda uyarı olan bu kural, otomatik yazıda zorunludur.
        ...bulgular.filter((x) => x.seviye === "uyari" && x.alan === "İç bağlantı").map((x) => `${x.alan}: ${x.mesaj}`),
        ...dis.filter((u) => !izinli.includes(u)).map((u) => `Kaynak: ${u} araştırmada bulunan bir adres değil.`),
        ...(await kirikAdresler(dis.filter((u) => izinli.includes(u)))).map((u) => `Kaynak: ${u} açılmıyor.`),
      ];
    };
    if (!ara.inceleme) {
      sureVar();
      ara.inceleme = await incele(konu, ara.arastirma, ara.taslak, kullanim);
      await kaydet("Doğruluk incelemesi", ara.inceleme.uygun ? "Uygun" : `${ara.inceleme.sorunlar.length} sorun`);
    }
    let sorunlar = await denetim();
    if (!ara.inceleme.uygun) sorunlar.push(...ara.inceleme.sorunlar.map((s) => `İnceleme: ${s}`));
    if (sorunlar.length && !ara.duzeltildi) {
      sureVar();
      ara.taslak = await duzelt(konu, ara.arastirma, b, ara.taslak, sorunlar, kullanim);
      ara.duzeltildi = true;
      ara.inceleme = undefined;
      await kaydet("Düzeltme", `${sorunlar.length} sorun için yeniden yazıldı`);
      sureVar();
      ara.inceleme = await incele(konu, ara.arastirma, ara.taslak, kullanim);
      sorunlar = await denetim();
      if (!ara.inceleme.uygun) sorunlar.push(...ara.inceleme.sorunlar.map((s) => `İnceleme: ${s}`));
    }
    const temiz = sorunlar.length === 0;
    await kaydet("Kalite denetimi", temiz ? "Geçti" : sorunlar.join(" | ").slice(0, 1500));

    // 9: taslak ya da onaylı otomatik yayın
    const id = await kayitEkle({ dil: "tr", slug: konu.slug, kaynak: "otomasyon", veri: veri(ara.taslak) });
    if (!id) throw new Error(`/blog/${konu.slug} adresi dolu.`);
    await konuDurumu(konu.slug, "uretildi");
    // Ayar yeniden okunur: üretim sürerken kapatılmış olabilir.
    if (temiz && !elle && (await blogAyari()).otoyayin) {
      const saat = new Date(`${gun}T10:00:00+03:00`);
      const yayin = saat.getTime() > Date.now() ? saat : new Date();
      await durumYaz(id, "zamanli", yayin.toISOString());
      await kaydet("Yayın", `Zamanlandı: ${gun} 10:00`);
    } else await kaydet("Yayın", temiz ? "Taslakta, onay bekliyor" : "Denetimi geçemedi, taslakta kaldı");
    await kaydet("Kullanım", `${kullanim.girdi} girdi, ${kullanim.cikti} çıktı token, ${kullanim.arama} arama, yaklaşık ${maliyet(kullanim).toFixed(2)} USD`);
    await bitir("tamam", "", id);
    return { durum: "tamam", mesaj: temiz ? "Taslak hazır." : "Taslak hazır, denetim sorunları var.", yaziId: id };
  } catch (e) {
    if (e instanceof SureDoldu) {
      await kaydet("Süre", "Kalan adımlar sonraki denemeye bırakıldı").catch(() => {});
      await bitir("bekliyor", "", null);
      return { durum: "bekliyor", mesaj: "Kalan adımlar sonraki denemede sürecek." };
    }
    const m = e instanceof Error ? e.message.slice(0, 500) : "Bilinmeyen hata";
    console.error("Blog üretimi:", e);
    await kaydet("Hata", m).catch(() => {});
    await bitir("hata", m, null);
    return { durum: "hata", mesaj: m };
  }
}

/** Blogla ilgili bütün sayfaları tazeler. */
export function blogTazele() {
  veriTazele();
  for (const y of ["/blog", "/en/blog", "/sitemap.xml", "/llms.txt", "/panel/blog"]) revalidatePath(y);
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/en/blog/[slug]", "page");
  revalidatePath("/blog-kapak/[dil]/[slug]", "page");
  revalidatePath("/hizmetler/[hizmet]", "page");
}

async function bugunuNotla(adim: string, satirlar: string[]) {
  if (!satirlar.length) return;
  const satir = [{ zaman: new Date().toISOString(), adim, sonuc: satirlar.join(" | ").slice(0, 1500) }];
  await sql!`UPDATE blog_calismalari SET kayit = kayit || ${JSON.stringify(satir)}::jsonb
    WHERE gun = ${istanbulGunu()}::date AND dil = 'tr'`;
}

/** Saati gelen yazıları "yayında" yapar. Zamanlandıktan sonra bozulan yazı taslağa döner. */
export async function zamaniGelenler(): Promise<{ yayinlanan: string[]; sorunlar: string[] }> {
  if (!sql) return { yayinlanan: [], sorunlar: ["DATABASE_URL tanımlı değil."] };
  await blogTablolari();
  const zamani = (await sql`SELECT id FROM blog_yazilari WHERE durum = 'zamanli' AND yayin <= NOW()`) as { id: number }[];
  const sorunlar: string[] = [];
  const yayinlanan: string[] = [];
  for (const { id } of zamani) {
    const k = await kayitBul(id);
    if (!k) continue;
    const l = await kayitDenetle(k);
    if (!yayinaUygun(l)) {
      await durumYaz(id, "taslak", null);
      sorunlar.push(`${k.baslik}: denetimi geçemedi, taslağa alındı (${bulguMetni(l)[0]})`);
      continue;
    }
    await sql`UPDATE blog_yazilari SET durum = 'yayinda', guncellendi = NOW() WHERE id = ${id} AND durum = 'zamanli'`;
    yayinlanan.push(yaziYolu(k));
  }
  if (zamani.length) blogTazele();
  await bugunuNotla("Yayın", [...yayinlanan.map((y) => `Yayında: ${y}`), ...sorunlar]);
  return { yayinlanan, sorunlar };
}

/**
 * Son bir günde yayına giren yazıların canlı sitede ve site haritasında
 * göründüğünü doğrular. Yayından ayrı bir istektir: Next.js tazelemeyi istek
 * bittikten sonra uygular, aynı istekte bakılsa harita hep eski görünürdü.
 */
export async function yayinDogrula(): Promise<{ bakilan: string[]; sorunlar: string[] }> {
  if (!sql) return { bakilan: [], sorunlar: ["DATABASE_URL tanımlı değil."] };
  const son = Date.now() - 26 * 3600_000;
  const adresler = (await tumKayitlar())
    .filter((k) => k.durum === "yayinda" && k.yayin && Date.parse(k.yayin) >= son)
    .map((k) => `${site.url}${yaziYolu(k)}`);
  if (!adresler.length) return { bakilan: [], sorunlar: [] };
  const al = async (u: string) => {
    try {
      const r = await fetch(u, { cache: "no-store", signal: AbortSignal.timeout(20_000) });
      return { kod: r.status, metin: await r.text() };
    } catch {
      return { kod: 0, metin: "" };
    }
  };
  const [harita, ...sayfalar] = await Promise.all([`${site.url}/sitemap.xml`, ...adresler].map(al));
  const sorunlar = adresler.flatMap((u, i) => [
    ...(sayfalar[i].kod === 200 ? [] : [`${u}: ${sayfalar[i].kod || "yanıt yok"}`]),
    ...(harita.metin.includes(`<loc>${u}</loc>`) ? [] : [`${u}: site haritasında yok`]),
  ]);
  if (sorunlar.length) console.error("Blog doğrulama:", sorunlar);
  await bugunuNotla("Canlı doğrulama", sorunlar.length ? sorunlar : [`${adresler.length} yazı ve site haritası doğru`]);
  return { bakilan: adresler, sorunlar };
}
