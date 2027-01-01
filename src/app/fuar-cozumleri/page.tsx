import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";
import { metricList, prettyHost } from "@/lib/projects";
import { getProjects } from "@/lib/projects-db";
import { mockupSrc } from "@/lib/mockup";
import { site, waLink } from "@/lib/site";
import { hizmetSemasi, kirintiSemasi, sssSemasi } from "@/lib/seo";
import KatalogDemo from "./KatalogDemo";
import AnalizFormu from "./AnalizFormu";
import OlayLink from "./OlayLink";
import StickyCta from "./StickyCta";
import HeroKampanya from "./HeroKampanya";

export const revalidate = 3600;

const ACCENT = "#3B6EF0";

/* Gövde metni rengi — koyu zeminde WCAG AA için açık gri (#050508 üzerinde ~11:1). */
const GOVDE = "text-[#c9c7c4]";

const ACIKLAMA =
  "Fuar katılımcılarına özel kurumsal web tasarımı, dijital ürün kataloğu, QR katalog ve online teklif sistemleri. Ücretsiz ön analiz alın.";

export const metadata: Metadata = {
  title: {
    absolute: "Fuar Çözümleri & Dijital Ürün Kataloğu | Medya333",
  },
  description: ACIKLAMA,
  keywords: [
    "fuar çözümleri",
    "dijital ürün kataloğu",
    "QR katalog",
    "fuar web sitesi",
    "online teklif sistemi",
    "endüstriyel web tasarım",
    "ihracat web sitesi",
  ],
  alternates: { canonical: "/fuar-cozumleri" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: `${site.url}/fuar-cozumleri`,
    siteName: site.name,
    title: "Fuar Çözümleri & Dijital Ürün Kataloğu | Medya333",
    description: ACIKLAMA,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fuar Çözümleri & Dijital Ürün Kataloğu | Medya333",
    description: ACIKLAMA,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

/* ---- içerik ---- */

const PROBLEMLER: { t: string; d: string }[] = [
  {
    t: "Fuar öncesi dijital sunum",
    d: "Standınıza gelmeden önce firmayı araştıran müşteriye gösterilecek güncel, güvenilir bir dijital vitrin her zaman hazır olmayabilir.",
  },
  {
    t: "Güncel olmayan katalog",
    d: "Ürün bilgisi çoğu zaman tek bir PDF'te kalır; aranamaz, filtrelenemez ve her değişiklikte baştan hazırlanması gerekir.",
  },
  {
    t: "Yabancı müşteri için içerik",
    d: "İhracat hedefi olan firmalarda çok dilli içerik eksik kalabilir; yabancı ziyaretçi aradığını kendi dilinde bulamaz.",
  },
  {
    t: "Teknik dokümana erişim",
    d: "Teknik özellikler, çizimler ve sertifikalara fuar sırasında hızlı ulaşmak zor olabilir.",
  },
  {
    t: "Talepleri toplamak",
    d: "Stantta konuşulan ilgili ziyaretçilerin iletişim ve teklif talepleri çoğu zaman kartvizit ve not defterinde dağılır.",
  },
  {
    t: "Fuar sonrası iletişim",
    d: "Fuar bitince oluşan ilgi, takip edilecek bir sisteme bağlı değilse kısa sürede soğuyabilir.",
  },
];

type Hizmet = { ad: string; d: string; ikon: React.ReactNode };

const I = {
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 2.5 15.5 0 18M12 3c-2.5 2.5-2.5 15.5 0 18" />
    </>
  ),
  book: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2V5Z" />
      <path d="M20 5a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 2V5Z" />
    </>
  ),
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3M21 14v7M17 21h4M14 19v2" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 20V9" />
    </>
  ),
  quote: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
};

const HIZMETLER: Hizmet[] = [
  {
    ad: "Kurumsal Web Tasarımı",
    d: "Modern, hızlı, mobil uyumlu ve çok dilli; ihracat odaklı firmalar için kendi kodunuzla yazılmış kurumsal site.",
    ikon: I.globe,
  },
  {
    ad: "Dijital Ürün Kataloğu",
    d: "Arama, filtreleme, ürün kategorileri, teknik özellikler, PDF dokümanlar ve ürün bazlı teklif talebi.",
    ikon: I.book,
  },
  {
    ad: "QR Kodlu Fuar Kataloğu",
    d: "Standınıza gelen ziyaretçi telefonundan ürünleri inceler, kataloğu kaydeder ve teklif talebi oluşturur.",
    ikon: I.qr,
  },
  {
    ad: "Fuara Özel Landing Page",
    d: "Fuar tarihi, hol ve stand bilgisi, sergilenecek ürünler, iletişim ve görüşme talebi tek bir sayfada.",
    ikon: I.layout,
  },
  {
    ad: "Online Teklif ve Talep Sistemi",
    d: "Teknik kriterleri, ürünleri, miktarları ve proje detaylarını içeren yapılandırılmış teklif formları.",
    ikon: I.quote,
  },
  {
    ad: "Çok Dilli İçerik & Analitik",
    d: "Uluslararası ziyaretçi için dil seçenekleri ve dijital kampanyaların ölçümlenmesi.",
    ikon: I.chart,
  },
];

const SUREC: { ad: string; d: string }[] = [
  {
    ad: "Fuar öncesinde",
    d: "Web sitenizi güncelliyoruz, ürün kataloğunu hazırlıyoruz, çok dilli içeriği kuruyoruz; fuar duyurusu ve görüşme talebi sayfasını yayınlıyoruz.",
  },
  {
    ad: "Fuar sırasında",
    d: "Ziyaretçi standdaki QR kodu okutarak ürünleri inceliyor, teknik dokümanlara ulaşıyor ve talebini online bırakıyor.",
  },
  {
    ad: "Fuar sonrasında",
    d: "Dijital katalog erişilebilir kalıyor; gelen teklif talepleri ve ziyaretçi analizleri bir arada takip ediliyor.",
  },
];

const SEKTORLER = [
  "İş güvenliği ve yangın güvenliği",
  "Makine ve endüstriyel ürünler",
  "Denizcilik ve gemi ekipmanları",
  "Otomotiv ve yan sanayi",
  "Metal, boru ve bağlantı elemanları",
  "Elektrik ve otomasyon",
  "Yapı ve inşaat malzemeleri",
  "İhracat odaklı üreticiler",
];

type Paket = { ad: string; not: string; icerik: string[]; one?: boolean; etiket?: string };

const PAKETLER: Paket[] = [
  {
    ad: "Fuar Başlangıç",
    not: "Tek bir fuara odaklı, hızlı yayına alınan sayfa.",
    icerik: [
      "Fuara özel landing page",
      "Stand ve ürün tanıtımı",
      "QR yönlendirme",
      "İletişim ve görüşme formu",
    ],
  },
  {
    ad: "Fuar Profesyonel",
    not: "Fuar ve sonrası için kalıcı dijital vitrin. En çok tercih edilen.",
    one: true,
    etiket: "En çok tercih edilen",
    icerik: [
      "Kurumsal web sitesi",
      "Dijital ürün kataloğu",
      "Türkçe ve İngilizce içerik altyapısı",
      "Ürün bazlı teklif sistemi",
      "QR katalog",
    ],
  },
  {
    ad: "Fuar Enterprise",
    not: "Geniş ürün gamı ve uluslararası satış için.",
    icerik: [
      "Gelişmiş çok dilli web sitesi",
      "Teknik ürün filtreleri",
      "Proje bazlı teklif sistemi",
      "Kurumsal entegrasyonlar",
      "Analitik ve ölçüm altyapısı",
      "İhtiyaca özel geliştirmeler",
    ],
  },
];

const SSS: { q: string; a: string }[] = [
  {
    q: "Mevcut web sitemi tamamen değiştirmem gerekiyor mu?",
    a: "Hayır. Mevcut sitenizin durumuna göre sadece eksik parçaları (katalog, QR, teklif sistemi) ekleyebilir ya da baştan kurabiliriz. Ön analizde hangisinin daha mantıklı olduğunu birlikte değerlendiriyoruz.",
  },
  {
    q: "Sadece QR kodlu dijital katalog yaptırabilir miyim?",
    a: "Evet. Kataloğu tek başına, mevcut sitenizle bağlantılı ya da bağımsız bir sayfa olarak kurabiliriz.",
  },
  {
    q: "Fuar öncesinde ne kadar erken başlamalıyım?",
    a: "Ne kadar erken olursa içerik ve çok dilli metinler için o kadar rahat ederiz. Yaklaşan bir fuarınız varsa yine de konuşalım; kapsamı kalan süreye göre planlarız.",
  },
  {
    q: "İngilizce ve diğer dil seçenekleri eklenebilir mi?",
    a: "Evet. Türkçe ve İngilizce standart kurgulanabilir; ihtiyaç halinde ek dil seçenekleri de eklenebilir.",
  },
  {
    q: "Dijital kataloğumu fuardan sonra kullanabilir miyim?",
    a: "Evet. Katalog fuara özel bir afiş değil, kalıcı bir dijital vitrindir; fuardan sonra da erişilebilir kalır ve güncellenebilir.",
  },
  {
    q: "Ücretsiz ön analiz neleri kapsıyor?",
    a: "Mevcut web sitenizi ve ürün kataloğunuzu inceleyip, fuar hedefinize göre nereden başlanabileceğine dair somut önerileri paylaşıyoruz. Bağlayıcı değildir.",
  },
  {
    q: "Hizmet fiyatları nasıl belirleniyor?",
    a: "Sabit paket fiyatı vermiyoruz; kapsam, ürün sayısı ve dil ihtiyacına göre firmaya özel tekliflendiriyoruz.",
  },
];

/** Fuar sayfasında gösterilecek sanayi / B2B referansları (gerçek projeler). */
const REFERANS_ANAHTARLARI = [
  "locksansafety",
  "lockoutturkey",
  "koseisguvenligi",
  "sofilx",
  "sofilxloto",
  "otocentermarket",
];

/**
 * Referans kartlarında gösterilecek, her projeye özgü GERÇEK özellikler.
 * Genel "SEO uyumlu / mobil uyumlu" etiketleri yerine, o projede gerçekten
 * geliştirdiğimiz, sitelerinde doğrulanabilir işlevler.
 */
const REFERANS_OZELLIK: Record<string, string[]> = {
  locksansafety: ["E-ticaret altyapısı", "Ürün filtreleme", "Katalog indirme"],
  lockoutturkey: ["Görsel ürün seçici", "Set oluşturucu", "Teklif sepeti"],
  koseisguvenligi: ["185 ürünlük katalog", "Kod ile arama", "WhatsApp teklif"],
  sofilx: ["Çapraz referans arama", "Muadil eşleştirme", "Teklif listesi"],
  sofilxloto: ["Ürün vitrini", "Kampanya alanı", "WhatsApp teklif"],
  otocentermarket: ["OEM/motor kodu arama", "Araç uyumluluğu", "2.600+ ürün"],
};

/* Bölüm başlığı — numarasız, okunur etiket. */
function Etiket({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#7f94e8]">
      {children}
    </span>
  );
}

/* Dönüşüm bandı — katalog ve referanslardan sonra. */
function AnalizBandi({ metin }: { metin: string }) {
  return (
    <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[14px] border border-[#3B6EF0]/35 bg-[#3B6EF0]/[0.07] p-6 sm:flex-row sm:items-center sm:p-7">
      <p className="max-w-[46ch] text-[16px] leading-[1.5] text-chalk">{metin}</p>
      <OlayLink
        href="#analiz"
        olay="fair_analysis_cta_click"
        className="inline-flex h-[50px] shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#3B6EF0] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#2f5bd0]"
      >
        Ücretsiz Ön Analiz Al
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </OlayLink>
    </div>
  );
}

export default async function FuarCozumleri() {
  const tumu = await getProjects();
  const referanslar = REFERANS_ANAHTARLARI.map((k) =>
    tumu.find((p) => p.image_url === k)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const hizmet = hizmetSemasi({
    ad: "Fuar Çözümleri — kurumsal web, dijital katalog ve teklif sistemleri",
    aciklama: ACIKLAMA,
    yol: "/fuar-cozumleri",
  });
  const kirinti = kirintiSemasi([
    { ad: "Ana sayfa", yol: "/" },
    { ad: "Fuar Çözümleri", yol: "/fuar-cozumleri" },
  ]);
  const sss = sssSemasi(SSS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hizmet) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kirinti) }}
      />
      {sss && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sss) }}
        />
      )}

      <Cursor />
      <main style={{ ["--vurgu" as string]: ACCENT }}>
        {/* ---------- başlık + hero ---------- */}
        <section className="relative overflow-hidden border-b border-[var(--line)]">
          {/* fuar atmosferi — hafif spot ışığı + ızgara zemin (sadece CSS) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(60% 55% at 72% 18%, rgba(59,110,240,0.16) 0%, rgba(59,110,240,0) 60%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46%] opacity-[0.5]"
            style={{
              background:
                "linear-gradient(transparent, rgba(59,110,240,0.05)), repeating-linear-gradient(90deg, rgba(244,242,240,0.05) 0 1px, transparent 1px 64px)",
              maskImage: "linear-gradient(transparent, #000 85%)",
              WebkitMaskImage: "linear-gradient(transparent, #000 85%)",
            }}
          />

          <div className="gutter">
            <header className="flex items-center justify-between gap-4 py-[15px]">
              <a href="/" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mockup/logo-beyaz.webp"
                  alt={site.name}
                  width={300}
                  height={133}
                  className="block h-[26px] w-auto"
                />
              </a>
              <OlayLink
                href={waLink}
                olay="fair_whatsapp_click"
                target="_blank"
                rel="noopener noreferrer"
                className="pill"
              >
                WhatsApp
              </OlayLink>
            </header>

            <div className="grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-24">
              <div className="min-w-0 lg:col-span-6">
                <HeroKampanya />
                <div className="mt-9 flex flex-wrap gap-3">
                  <OlayLink
                    href="#analiz"
                    olay="fair_analysis_cta_click"
                    className="inline-flex h-[54px] items-center justify-center rounded-[10px] bg-[#3B6EF0] px-8 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#2f5bd0]"
                  >
                    Ücretsiz Ön Analiz Alın
                  </OlayLink>
                  <a
                    href="#katalog"
                    className="inline-flex h-[54px] items-center justify-center rounded-[10px] border border-[var(--line)] px-8 text-[15.5px] font-medium text-chalk transition-colors hover:border-chalk"
                  >
                    Canlı Demoyu İnceleyin
                  </a>
                </div>
                <p className={`mt-7 text-[14px] ${GOVDE}`}>
                  İş güvenliği, makine, otomotiv ve ihracat firmalarıyla çalışıyoruz.
                </p>
              </div>

              {/* dijital vitrin kompozisyonu — gerçek müşteri projeleri + QR */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-[520px] pb-10 pr-6 sm:pr-10">
                  {/* dizüstü — kurumsal site */}
                  <div className="rounded-[16px] border border-[var(--line)] bg-[#0e0e13] p-2.5 shadow-[0_50px_110px_-50px_rgba(0,0,0,.95)]">
                    <div className="aspect-[16/10] overflow-hidden rounded-[9px] bg-[#0b0b10]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mockup/sofilx-d.webp"
                        alt="Endüstriyel ürün kataloğu — Medya333 projesi"
                        loading="eager"
                        className="block h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  {/* telefon — mobil katalog */}
                  <div className="absolute -bottom-2 right-0 w-[116px] rounded-[20px] border border-[var(--line)] bg-[#0e0e13] p-1.5 shadow-[0_30px_60px_-28px_rgba(0,0,0,.95)] sm:w-[134px]">
                    <div className="aspect-[9/19] overflow-hidden rounded-[15px] bg-[#0b0b10]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mockup/koseisguvenligi-m.webp"
                        alt="QR ile mobil katalog — Medya333 projesi"
                        loading="lazy"
                        className="block h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  {/* QR çipi */}
                  <div className="absolute -bottom-3 left-2 flex items-center gap-3 rounded-[12px] border border-[var(--line)] bg-[#0b0b10]/95 p-2.5 shadow-[0_24px_50px_-24px_rgba(0,0,0,.95)] backdrop-blur-sm">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-white p-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/fuar/qr-katalog.svg" alt="QR katalog" className="h-full w-full" />
                    </span>
                    <span className="pr-1 text-[11px] leading-[1.3] text-chalk">
                      Okut, kataloğu
                      <br />
                      telefonda aç
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- problem / fırsat ---------- */}
        <section id="neden" className="border-b border-[var(--line)]">
          <div className="gutter py-16 lg:py-24">
            <Etiket>Fırsat</Etiket>
            <h2 className="display mt-5 max-w-[20ch] text-[clamp(2rem,5.2vw,3.6rem)]">
              Fuarınız birkaç gün sürer. Dijital vitriniz 365 gün çalışır.
            </h2>
            <p className={`mt-6 max-w-[62ch] text-[16px] leading-[1.65] ${GOVDE}`}>
              Fuar hazırlığında dijital altyapınızı güçlendirerek ürünlerinizi
              daha etkili sunabilir, potansiyel müşterilerinizin size ulaşmasını
              kolaylaştırabilirsiniz. Aşağıdaki başlıklarda firmanıza en çok
              değer katacak olanlardan başlıyoruz.
            </p>
            <div className="mt-11 grid gap-x-12 gap-y-10 border-t border-[var(--line)] pt-11 sm:grid-cols-2">
              {PROBLEMLER.map((pr) => (
                <div key={pr.t} className="flex gap-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-[2px] bg-[#3B6EF0]" />
                  <div>
                    <h3 className="duz text-[clamp(1.15rem,2.4vw,1.45rem)] text-chalk">
                      {pr.t}
                    </h3>
                    <p className={`mt-2.5 max-w-[46ch] text-[15px] leading-[1.6] ${GOVDE}`}>
                      {pr.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- hizmetler ---------- */}
        <section id="cozumler" className="border-b border-[var(--line)]">
          <div className="gutter py-16 lg:py-24">
            <Etiket>Çözümler</Etiket>
            <h2 className="display mt-5 text-[clamp(2rem,5.2vw,3.6rem)]">
              Fuar başarınızı destekleyecek dijital çözümler.
            </h2>
            <div className="mt-11 grid gap-px overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
              {HIZMETLER.map((h) => (
                <div key={h.ad} className="flex flex-col bg-[#0b0b10] p-6 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#3B6EF0]/12 text-[#3B6EF0]">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {h.ikon}
                    </svg>
                  </span>
                  <h3 className="duz mt-5 text-[1.3rem] text-chalk">{h.ad}</h3>
                  <p className={`mt-3 text-[15px] leading-[1.6] ${GOVDE}`}>{h.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- katalog demosu ---------- */}
        <section id="katalog" className="border-b border-[var(--line)]">
          <div className="gutter py-16 lg:py-24">
            <Etiket>Canlı demo</Etiket>
            <h2 className="display mt-5 max-w-[22ch] text-[clamp(2rem,5.2vw,3.6rem)]">
              Müşteriniz kataloğu okumaz — deneyimler.
            </h2>
            <p className={`mt-6 max-w-[60ch] text-[16px] leading-[1.65] ${GOVDE}`}>
              Ürün arasın, kategori seçsin, teknik özellikleri incelesin ve
              teklif listesine eklesin. Aşağıdaki demo, müşteri projelerinde
              kurduğumuz sistemin birebir önizlemesidir.
            </p>
            <div className="mt-11">
              <KatalogDemo />
            </div>
          </div>
        </section>

        {/* ---------- QR mobil katalog deneyimi ---------- */}
        <section id="qr" className="border-b border-[var(--line)]">
          <div className="gutter py-16 lg:py-24">
            <div className="grid items-center gap-10 rounded-[18px] border border-[var(--line)] bg-[#0b0b10] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <Etiket>Mobil deneyim</Etiket>
                <h2 className="display mt-5 text-[clamp(1.9rem,4.6vw,3rem)]">
                  Bir fuar ziyaretçisi gibi deneyin.
                </h2>
                <p className={`mt-5 max-w-[52ch] text-[16px] leading-[1.65] ${GOVDE}`}>
                  Telefonunuzun kamerasını QR koda tutun. Ürün kataloğunu inceleyin,
                  teklif listenizi oluşturun — tıpkı standınıza gelen müşterinin
                  göreceği gibi. Bu QR çalışan bir demo kataloğu açar.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="/fuar-cozumleri/katalog"
                    className="inline-flex h-[50px] items-center justify-center gap-2 rounded-[10px] border border-[var(--line)] px-6 text-[15px] font-medium text-chalk transition-colors hover:border-[#3B6EF0]"
                  >
                    Demo kataloğu aç
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </a>
                  <span className={`text-[13.5px] ${GOVDE}`}>
                    Masaüstündeyseniz butonla açabilirsiniz.
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="mx-auto flex max-w-[280px] flex-col items-center rounded-[16px] border border-[var(--line)] bg-white p-6 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/fuar/qr-katalog.svg"
                    alt="Demo kataloğu açan QR kod"
                    width={220}
                    height={220}
                    className="h-auto w-full max-w-[220px]"
                  />
                  <span className="mt-4 text-[13px] font-medium uppercase tracking-[0.12em] text-[#0a0a0f]">
                    Kamerayla okutun
                  </span>
                </div>
              </div>
            </div>

            <AnalizBandi metin="Bu kataloğun firmanıza özel sürümünü fuarınıza hazırlayalım." />
          </div>
        </section>

        {/* ---------- süreç ---------- */}
        <section id="surec" className="border-b border-[var(--line)]">
          <div className="gutter py-16 lg:py-24">
            <Etiket>Süreç</Etiket>
            <h2 className="display mt-5 text-[clamp(2rem,5.2vw,3.6rem)]">
              Fuar öncesi, sırası ve sonrası.
            </h2>
            <div className="mt-11 grid gap-px overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3">
              {SUREC.map((a) => (
                <div key={a.ad} className="bg-[#0b0b10] p-6 sm:p-8">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3B6EF0]/40 text-[#3B6EF0]">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                  <h3 className="duz mt-5 text-[1.35rem] text-chalk">{a.ad}</h3>
                  <p className={`mt-3 text-[15px] leading-[1.6] ${GOVDE}`}>{a.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- sektörler ---------- */}
        <section id="sektorler" className="border-b border-[var(--line)]">
          <div className="gutter py-16 lg:py-24">
            <Etiket>Hedef sektörler</Etiket>
            <h2 className="display mt-5 text-[clamp(2rem,5.2vw,3.6rem)]">
              Sanayinin diline çalışıyoruz.
            </h2>
            <div className="mt-11 grid gap-px overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
              {SEKTORLER.map((sx) => (
                <div key={sx} className="flex items-center gap-3 bg-[#0b0b10] p-5">
                  <span className="h-2 w-2 shrink-0 rounded-[2px] bg-[#3B6EF0]" />
                  <span className="text-[15px] leading-[1.35] text-chalk">{sx}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- referanslar — görsel portföy ---------- */}
        {referanslar.length > 0 && (
          <section id="referanslar" className="border-b border-[var(--line)]">
            <div className="gutter py-16 lg:py-24">
              <Etiket>İşler</Etiket>
              <h2 className="display mt-5 text-[clamp(2rem,5.2vw,3.6rem)]">
                Sanayi ve ihracat tarafında yayında olan işler.
              </h2>
              <p className={`mt-6 max-w-[58ch] text-[16px] leading-[1.65] ${GOVDE}`}>
                İş güvenliği, filtre, otomotiv ve kilitleme-etiketleme alanında
                yayında olan, gerçek projeler.
              </p>
              <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {referanslar.map((p) => {
                  const { masa } = mockupSrc(p.image_url);
                  return (
                    <a
                      key={p.id ?? p.url}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col overflow-hidden rounded-[14px] border border-[var(--line)] bg-[#0b0b10] transition-colors hover:border-[#3B6EF0]/60"
                    >
                      {/* gerçek site ekran görüntüsü — tarayıcı çerçevesi */}
                      <div className="border-b border-[var(--line)] bg-[#0e0e13]">
                        <div className="flex items-center gap-1.5 px-3 py-2.5">
                          <span className="h-2 w-2 rounded-full bg-[#2a2a31]" />
                          <span className="h-2 w-2 rounded-full bg-[#2a2a31]" />
                          <span className="h-2 w-2 rounded-full bg-[#2a2a31]" />
                          <span className="mono ml-2 truncate text-mute">{prettyHost(p.url)}</span>
                        </div>
                        <div className="aspect-[16/10] overflow-hidden bg-[#0b0b10]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={masa}
                            alt={`${p.title} — gerçek proje ekran görüntüsü`}
                            loading="lazy"
                            className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                      {/* künye */}
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="duz text-[1.25rem] text-chalk">{p.title}</h3>
                          <span className="mono shrink-0 text-[#7f94e8]">{p.category}</span>
                        </div>
                        <div className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">
                          {(REFERANS_OZELLIK[p.image_url] ?? metricList(p.metrics)).slice(0, 3).map((m) => (
                            <span
                              key={m}
                              className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[12px] text-[#c9c7c4]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                        <span className="mono mt-5 inline-flex items-center gap-1.5 text-chalk">
                          <span className="border-b border-[#3B6EF0] pb-0.5">Projeyi incele ↗</span>
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>

              <AnalizBandi metin="Sıradaki iş sizinki olsun — fuara özel dijital kurgunuzu konuşalım." />
            </div>
          </section>
        )}

        {/* ---------- paketler ---------- */}
        <section id="paketler" className="border-b border-[var(--line)]">
          <div className="gutter py-16 lg:py-24">
            <Etiket>Çözüm paketleri</Etiket>
            <h2 className="display mt-5 text-[clamp(2rem,5.2vw,3.6rem)]">
              İhtiyaca göre üç başlangıç noktası.
            </h2>
            <p className={`mt-6 max-w-[56ch] text-[16px] leading-[1.65] ${GOVDE}`}>
              Sabit fiyat ve teslim süresi yazmıyoruz; her paket kapsamı
              firmanıza göre özelleştirilir ve ön analiz sonrası tekliflendirilir.
            </p>
            <div className="mt-11 grid items-start gap-5 lg:grid-cols-3">
              {PAKETLER.map((pk) => (
                <div
                  key={pk.ad}
                  className={`flex flex-col rounded-[16px] p-6 sm:p-8 ${
                    pk.one
                      ? "border-2 border-[#3B6EF0] bg-[#3B6EF0]/[0.06] shadow-[0_40px_90px_-50px_rgba(59,110,240,0.6)] lg:-mt-3"
                      : "border border-[var(--line)] bg-[#0b0b10]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="duz text-[1.5rem] text-chalk">{pk.ad}</h3>
                    {pk.etiket && (
                      <span className="rounded-full bg-[#3B6EF0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-white">
                        {pk.etiket}
                      </span>
                    )}
                  </div>
                  <p className={`mt-2 text-[14.5px] leading-[1.55] ${GOVDE}`}>{pk.not}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-[var(--line)] pt-6">
                    {pk.icerik.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-[14.5px] text-chalk">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#3B6EF0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <OlayLink
                    href="#analiz"
                    olay="fair_analysis_cta_click"
                    className={`mt-7 inline-flex h-[50px] items-center justify-center gap-2 rounded-[10px] text-[14.5px] font-semibold transition-colors ${
                      pk.one
                        ? "bg-[#3B6EF0] text-white hover:bg-[#2f5bd0]"
                        : "border border-[var(--line)] text-chalk hover:border-[#3B6EF0]"
                    }`}
                  >
                    Bu paketi konuşalım
                  </OlayLink>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- ön analiz formu ---------- */}
        <section id="analiz" className="border-b border-[var(--line)] scroll-mt-4">
          <div className="gutter grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
            <div className="lg:col-span-5">
              <Etiket>Ücretsiz ön analiz</Etiket>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.2rem)]">
                Fuar öncesi dijital hazırlığınızı birlikte değerlendirelim.
              </h2>
              <p className={`mt-6 max-w-[44ch] text-[16px] leading-[1.65] ${GOVDE}`}>
                Mevcut web sitenizi ve ürün kataloğunuzu inceleyerek firmanıza
                özel geliştirme önerileri sunalım. Bağlayıcı değildir.
              </p>
              <div className="mt-8">
                <OlayLink
                  href={waLink}
                  olay="fair_whatsapp_click"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono inline-flex items-center gap-2 text-chalk"
                >
                  <span className="border-b border-[#3B6EF0] pb-0.5">
                    WhatsApp'tan da yazabilirsiniz ↗
                  </span>
                </OlayLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              <AnalizFormu />
            </div>
          </div>
        </section>

        {/* ---------- S.S.S. ---------- */}
        <section id="sss" className="border-b border-[var(--line)]">
          <div className="gutter grid gap-8 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-4">
              <Etiket>Sorular</Etiket>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.2rem)]">
                Sık sorulanlar.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-[var(--line)]">
                {SSS.map((f) => (
                  <details
                    key={f.q}
                    className="group border-b border-[var(--line)] [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer list-none items-start gap-5 py-5">
                      <span className="duz flex-1 text-[clamp(1.05rem,2.1vw,1.3rem)] text-chalk">
                        {f.q}
                      </span>
                      <span aria-hidden className="relative mt-2 block h-3 w-3 shrink-0">
                        <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-chalk" />
                        <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-chalk transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                      </span>
                    </summary>
                    <p className={`max-w-[62ch] pb-6 text-[15.5px] leading-[1.7] ${GOVDE}`}>
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Chat />
      </main>
      <StickyCta />
      <Footer />
    </>
  );
}
