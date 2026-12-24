import { sql, ensureSchema } from "./db";

export type Project = {
  id: number;
  title: string;
  url: string;
  category: string;
  description: string;
  /** Vitrin görsellerinin anahtarı: /mockup/<image_url>-d.webp ve -m.webp */
  image_url: string;
  /**
   * Özellik etiketleri, "·" ile ayrılır.
   * Örn: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu"
   * (Veritabanındaki kolon adı tarihsel sebeple "metrics".)
   */
  metrics: string;
  tags: string;
  accent: string;
  sort_order: number;
  published: boolean;
};

/**
 * Veritabanı yokken (veya boşken) gösterilecek referanslar.
 * Sıra, ana sayfadaki sıradır.
 */
export const seedProjects: Project[] = [
  {
    id: -1,
    title: "Locksan Safety",
    url: "https://www.locksansafety.com",
    category: "E-Ticaret",
    description:
      "LOTO / EKED iş güvenliği ekipmanları üreticisi için 400+ ürünlük e-ticaret altyapısı. Filtreleme, katalog indirme ve hızlı teklif akışı.",
    image_url: "locksansafety",
    metrics: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Katalog İndirme",
    tags: "E-Ticaret,Katalog,SEO",
    accent: "#E03131",
    sort_order: 1,
    published: true,
  },
  {
    id: -14,
    title: "Salonkolay",
    url: "https://www.salonkolay.com",
    category: "Platform",
    description:
      "Kuaför ve güzellik salonları için randevu platformu. Her salona kendi sayfası, müşteriye çevrimiçi randevu, salona panel; takvim, kasa ve bildirimleriyle birlikte iOS uygulaması.",
    image_url: "salonkolay",
    metrics: "SEO Uyumlu · Mobil Uyumlu · Online Randevu · Mobil Uygulama",
    tags: "Platform,Randevu,Mobil Uygulama",
    accent: "#9B4A5A",
    sort_order: 2,
    published: true,
  },
  {
    id: -18,
    title: "Maison Azelia",
    url: "https://www.maisonazelia.com",
    category: "Kurumsal",
    description:
      "Fransız moda butiği için çevrimiçi vitrin: giyim, aksesuar, ayakkabı ve takı. Krem-siyah premium arayüz, sezonluk koleksiyon ve ürün bilgisi hazır gelen e-postayla sipariş.",
    image_url: "maisonazelia",
    metrics: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Koleksiyon Vitrini",
    tags: "Katalog,Moda,Vitrin",
    accent: "#B98E5A",
    sort_order: 3,
    published: true,
  },
  {
    id: -21,
    title: "Stoicum",
    url: "https://stoicum.net",
    category: "Platform",
    description:
      "Stoacı felsefeyi günlük alışkanlığa dönüştüren iPhone uygulaması ve tanıtım sitesi. 90 günlük program, yapay zekâ mentorları, sesli dersler ve şifreli günlük; App Store'da yayında.",
    image_url: "stoicum",
    metrics: "Mobil Uygulama · App Store'da Yayında · Yapay Zekâ Mentor · Abonelik Sistemi",
    tags: "Mobil Uygulama,iOS,Yapay Zekâ",
    accent: "#C9A25A",
    sort_order: 4,
    published: true,
  },
  {
    id: -20,
    title: "Sunpide",
    url: "https://www.sunpide.com",
    category: "Kurumsal",
    description:
      "Ankara'daki Karadeniz pide restoranının vitrini. Tarihi Samsun, Trabzon ve Görele pidelerini anlatan pide rehberi ile fiyatları açık dijital menü tek sitede.",
    image_url: "sunpide",
    metrics: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Dijital Menü",
    tags: "Kurumsal,Gastronomi,Dijital Menü",
    accent: "#C2963A",
    sort_order: 5,
    published: true,
  },
  {
    id: -13,
    title: "Bey Perde",
    url: "https://www.beyperde.com",
    category: "Kurumsal",
    description:
      "Perde, tül, duvar kağıdı ve dekoratif halı koleksiyonu. Pencere, duvar ve zemin ürünlerini tek katalogda toplayan, ölçü ve montaj akışıyla teklif alan vitrin.",
    image_url: "beyperde",
    metrics: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Çok Dilli",
    tags: "Kurumsal,Katalog,Dekorasyon",
    accent: "#8A6A45",
    sort_order: 6,
    published: true,
  },
  {
    id: -2,
    title: "Lockout Turkey",
    url: "https://www.lockoutturkey.com",
    category: "E-Ticaret",
    description:
      "184 ürünlük kilitleme kataloğu. Kilitlenecek noktayı görselden seçtiren rehber, set oluşturucu ve teklif sepeti.",
    image_url: "lockoutturkey",
    metrics: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Teklif Sepeti",
    tags: "E-Ticaret,Ürün Seçici,Teklif Sepeti",
    accent: "#D62839",
    sort_order: 7,
    published: true,
  },
  {
    id: -19,
    title: "İsmail İn",
    url: "https://www.ismailin.com",
    category: "Özel Tasarım",
    description:
      "Dry bulk gemi kiralama brokeri için kişisel web sitesi: genel bakış, özgeçmiş, piyasa yazıları ve iletişim. Koyu, premium ve beş sekmeli panel görünümlü tasarım.",
    image_url: "ismailin",
    metrics: "Özel Tasarım · Mobil Uyumlu · Gelişmiş Site Hızı · Çok Bölümlü",
    tags: "Kişisel,Özel Tasarım,Portföy",
    accent: "#E8A13A",
    sort_order: 8,
    published: true,
  },
  {
    id: -3,
    title: "Oto Center Market",
    url: "https://www.otocentermarket.com",
    category: "E-Ticaret",
    description:
      "2.600+ ürün ve 54 araç markası için OEM / motor kodu ile parça bulma motoru. Araç seviyesinde uyumluluk kontrolü.",
    image_url: "otocentermarket",
    metrics:
      "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Parça Arama Motoru",
    tags: "E-Ticaret,Ürün Arama,Entegrasyon",
    accent: "#3B6EF0",
    sort_order: 9,
    published: true,
  },
  {
    id: -12,
    title: "NexTopluluk",
    url: "https://www.nextopluluk.com",
    category: "Platform",
    description:
      "Soru-cevap ve tartışma topluluğu. Sıfırdan kurulan sistem: başlık açma, yukarı-aşağı oylama, yorum akışı ve üyelik; gündem, popüler ve cevapsız için ayrı listeler.",
    image_url: "nextopluluk",
    metrics: "SEO Uyumlu · Mobil Uyumlu · Üyelik Sistemi · Oylama ve Yorum",
    tags: "Platform,Topluluk,Üyelik",
    accent: "#15803D",
    sort_order: 10,
    published: true,
  },
  {
    id: -17,
    title: "Köse İş Güvenliği",
    url: "https://www.koseisguvenligi.com/",
    category: "E-Ticaret",
    description:
      "EKED / LOTO kilitleme ve etiketleme ekipmanları için 185 ürünlük katalog. Ürün koduyla arama, enerji kaynağına göre kategoriler, adet girişiyle teklif sepeti ve WhatsApp'tan tek dokunuşla teklif akışı.",
    image_url: "koseisguvenligi",
    metrics: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Teklif Sepeti",
    tags: "E-Ticaret,İş Güvenliği,Katalog",
    accent: "#C8101C",
    sort_order: 11,
    published: true,
  },
  {
    id: -7,
    title: "Deren Gigi",
    url: "https://www.derengigi.com",
    category: "Özel Tasarım",
    description:
      "DJ ve prodüktör için deneysel kimlik sitesi. Akışkan WebGL görsel, sese tepki veren arayüz ve tam ekran tipografi.",
    image_url: "derengigi",
    metrics: "Mobil Uyumlu · Özel Tasarım · WebGL Animasyon",
    tags: "Özel Tasarım,Animasyon,WebGL",
    accent: "#B06CF5",
    sort_order: 12,
    published: true,
  },
  {
    id: -5,
    title: "Sofilx Filtre",
    url: "https://www.sofilx.com",
    category: "E-Ticaret",
    description:
      "Kompresör ve vakum pompası filtreleri. 40+ marka için orijinal ve muadil parça, çapraz referans koduyla arama ve teklif listesi.",
    image_url: "sofilx",
    metrics: "SEO Uyumlu · Mobil Uyumlu · Çapraz Referans Arama · Teklif Listesi",
    tags: "E-Ticaret,Çapraz Referans,Teklif",
    accent: "#1FB85C",
    sort_order: 13,
    published: true,
  },
  {
    id: -16,
    title: "Gazi Efendi Baklava",
    url: "https://www.gaziefendibaklava.com/",
    category: "Kurumsal",
    description:
      "Çekmeköy Alemdağ'daki baklava dükkânının vitrini. Elde açılan yufka ve Antep fıstığıyla hazırlanan beş ürünü tanıtıyor; kaydırdıkça bir dilimin kat kat kurulduğu animasyon, yol tarifi ve tek dokunuşla arama ile bitiyor.",
    image_url: "gaziefendibaklava",
    metrics: "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Yol Tarifi",
    tags: "Kurumsal,Gastronomi,Vitrin",
    accent: "#D0AD69",
    sort_order: 14,
    published: true,
  },
  {
    id: -6,
    title: "Sofilx LOTO",
    url: "https://www.sofilxloto.com",
    category: "E-Ticaret",
    description:
      "2010'dan beri kilitleme-etiketleme ekipmanları. Kampanya alanı ve WhatsApp üzerinden teklif akışı.",
    image_url: "sofilxloto",
    metrics: "SEO Uyumlu · Mobil Uyumlu · Ürün Vitrini · WhatsApp Teklif",
    tags: "E-Ticaret,LOTO,Teklif",
    accent: "#D13343",
    sort_order: 15,
    published: true,
  },
  {
    id: -4,
    title: "Next Stop Network",
    url: "https://www.nextstopbackpackers.com",
    category: "Platform",
    description:
      "Hostel ağı için çok dilli rezervasyon platformu. Destinasyon arama, tarih filtreleri ve üyelik bazlı geçiş sistemi.",
    image_url: "nextstop",
    metrics: "SEO Uyumlu · Mobil Uyumlu · Çok Dilli · Rezervasyon",
    tags: "Platform,Rezervasyon,Çok Dilli",
    accent: "#F0529B",
    sort_order: 16,
    published: true,
  },
  {
    id: -9,
    title: "KKD Markt",
    url: "https://www.kkdmarkt.com",
    category: "E-Ticaret",
    description:
      "Kişisel koruyucu donanımda geniş katalog. Marka ve kategori bazlı filtreleme, hızlı teklif.",
    image_url: "kkdmarkt",
    metrics:
      "SEO Uyumlu · Gelişmiş Site Hızı · Mobil Uyumlu · Kategori Filtreleme",
    tags: "E-Ticaret,KKD,Filtreleme",
    accent: "#F0405E",
    sort_order: 17,
    published: true,
  },
  {
    id: -8,
    title: "Eren Mobilya",
    url: "https://www.erenmobilyatasarimatasehir.com",
    category: "Kurumsal",
    description:
      "Ataşehir'de özel üretim mobilya atölyesi için oda bazlı katalog ve proje galerisi.",
    image_url: "erenmobilya",
    metrics: "SEO Uyumlu · Mobil Uyumlu · Proje Galerisi",
    tags: "Kurumsal,Katalog,Galeri",
    accent: "#C9A227",
    sort_order: 18,
    published: true,
  },
  {
    id: -15,
    title: "NexDöviz Sigorta",
    url: "https://nexdoviz.com/sigorta/",
    category: "Platform",
    description:
      "NexDöviz'in sigorta bölümü. Trafik, kasko, DASK ve sağlık sigortalarını anlatan bilgilendirme platformu; sigorta rehberi yazıları, acentelerle iş birliği ve bilgi talebi akışı bir arada.",
    image_url: "nexdoviz",
    metrics: "SEO Uyumlu · Mobil Uyumlu · İçerik Mimarisi · Bilgi Talebi Formu",
    tags: "Platform,Sigorta,İçerik",
    accent: "#2563EB",
    sort_order: 19,
    published: true,
  },

];

/** Adresleri karşılaştırmak için sadeleştirir: protokol, www ve son / atılır. */
function anahtarla(url: string): string {
  return (url || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");
}

/**
 * Sitede artık gösterilmeyen referanslar (adrese göre).
 * Veritabanında kaydı dursa bile hiçbir sayfada görünmez.
 */
const GIZLI = new Set(["ekedurunleri.com"]);

export async function getProjects(
  includeUnpublished = false
): Promise<Project[]> {
  if (!sql)
    return includeUnpublished
      ? seedProjects
      : seedProjects.filter((p) => p.published);
  try {
    await ensureSchema();
    const rows = includeUnpublished
      ? await sql`SELECT * FROM projects ORDER BY sort_order ASC, id ASC`
      : await sql`SELECT * FROM projects WHERE published = TRUE ORDER BY sort_order ASC, id ASC`;
    if (!rows.length) {
      return includeUnpublished
        ? seedProjects
        : seedProjects.filter((p) => p.published);
    }

    // Veritabanı asıl kaynak. Ama koda yeni bir referans eklendiğinde
    // panele girilmeden de görünsün diye, veritabanında karşılığı
    // olmayan seed kayıtlarını listeye ekliyoruz (adrese göre eşleştirme).
    // Not: buradan gelen bir referansı panelden silersen koddan da
    // silmen gerekir, yoksa tekrar görünür.
    const dbRows = (rows as Project[]).filter(
      (r) => includeUnpublished || !GIZLI.has(anahtarla(r.url))
    );
    const mevcut = new Set(dbRows.map((r) => anahtarla(r.url)));
    const eksik = seedProjects.filter(
      (p) => !mevcut.has(anahtarla(p.url)) && (includeUnpublished || p.published)
    );

    return [...dbRows, ...eksik].sort(
      (a, b) => a.sort_order - b.sort_order || a.id - b.id
    );
  } catch (e) {
    console.error("getProjects başarısız, seed verisine düşüldü:", e);
    return seedProjects;
  }
}

/**
 * Veritabanı boşsa koddaki referansları aktarır.
 * Böylece DATABASE_URL ilk bağlandığında liste bir anda boşalmaz.
 * Döndürdüğü sayı: kaç referans yazıldı (zaten doluysa 0).
 */
export async function tohumlaEgerBosse(): Promise<number> {
  if (!sql) return 0;
  await ensureSchema();
  const rows = await sql`SELECT COUNT(*)::int AS c FROM projects`;
  if ((rows[0]?.c ?? 0) > 0) return 0;
  for (const p of seedProjects) {
    await sql`
      INSERT INTO projects (title,url,category,description,image_url,tags,metrics,accent,sort_order,published)
      VALUES (${p.title},${p.url},${p.category},${p.description},
              ${p.image_url},${p.tags},${p.metrics},${p.accent},${p.sort_order},${p.published})
    `;
  }
  return seedProjects.length;
}

/** "E-Ticaret,SEO" -> ["E-Ticaret", "SEO"] */
export function tagList(tags: string): string[] {
  return tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

/** "SEO Uyumlu · Mobil Uyumlu" -> ["SEO Uyumlu", "Mobil Uyumlu"] */
export function metricList(metrics: string): string[] {
  return (metrics || "")
    .split("·")
    .map((m) => m.trim())
    .filter(Boolean);
}

/** "https://www.locksansafety.com" -> "locksansafety.com" */
export function prettyHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  }
}
