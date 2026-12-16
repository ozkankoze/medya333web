import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";
import { getProjects, metricList, prettyHost } from "@/lib/projects";
import { site, waLink } from "@/lib/site";
import { hizmetSemasi, kirintiSemasi, sssSemasi } from "@/lib/seo";
import KatalogDemo from "./KatalogDemo";
import AnalizFormu from "./AnalizFormu";
import OlayLink from "./OlayLink";

export const revalidate = 60;

const ACCENT = "#3B6EF0";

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

const PAKETLER: { ad: string; not: string; icerik: string[] }[] = [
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
    not: "Fuar ve sonrası için kalıcı dijital vitrin.",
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

/** Fuar sayfasında gösterilecek sanayi / B2B referansları. */
const REFERANS_ANAHTARLARI = [
  "locksansafety",
  "lockoutturkey",
  "koseisguvenligi",
  "sofilx",
  "sofilxloto",
  "otocentermarket",
  "ekedurunleri",
];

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

  const sayi = (n: number) => String(n).padStart(2, "0");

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
        <section className="border-b border-[var(--line)]">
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

            <div className="grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
              <div className="min-w-0 lg:col-span-7">
                <span className="mono text-faint">Medya333 / Fuar Çözümleri</span>
                <h1 className="display mt-6 text-[clamp(2.4rem,6.2vw,4.6rem)]">
                  Fuar yatırımınızı dijital satış fırsatına dönüştürün.
                </h1>
                <p className="mt-7 max-w-[52ch] text-[16px] leading-[1.65] text-mute lg:text-[17px]">
                  Fuar öncesinde, sırasında ve sonrasında müşterilerinize
                  ulaşmanızı kolaylaştıran kurumsal web siteleri, dijital ürün
                  katalogları ve online teklif sistemleri geliştiriyoruz.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <OlayLink
                    href="#analiz"
                    olay="fair_analysis_cta_click"
                    className="inline-flex h-[50px] items-center justify-center bg-[#3B6EF0] px-7 text-[15px] font-medium text-white transition-colors hover:bg-[#2f5bd0]"
                  >
                    Ücretsiz Ön Analiz Alın
                  </OlayLink>
                  <a
                    href="#cozumler"
                    className="inline-flex h-[50px] items-center justify-center border border-[var(--line)] px-7 text-[15px] font-medium text-chalk transition-colors hover:border-chalk"
                  >
                    Çözümleri İnceleyin
                  </a>
                </div>
              </div>

              {/* dijital vitrin görseli — gerçek müşteri siteleri */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[460px]">
                  {/* dizüstü */}
                  <div className="rounded-[14px] border border-[var(--line)] bg-[#0e0e13] p-2.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,.9)]">
                    <div className="aspect-[16/10] overflow-hidden rounded-[7px] bg-[#0b0b10]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mockup/sofilx-d.webp"
                        alt="Endüstriyel ürün kataloğu — Medya333 projesi"
                        loading="lazy"
                        className="block w-full object-cover object-top"
                        style={{ height: "100%" }}
                      />
                    </div>
                  </div>
                  {/* telefon */}
                  <div className="absolute -bottom-6 -right-2 w-[112px] rounded-[18px] border border-[var(--line)] bg-[#0e0e13] p-1.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,.9)] sm:w-[128px]">
                    <div className="aspect-[9/19] overflow-hidden rounded-[13px] bg-[#0b0b10]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mockup/koseisguvenligi-m.webp"
                        alt="QR ile mobil katalog — Medya333 projesi"
                        loading="lazy"
                        className="block w-full object-cover object-top"
                        style={{ height: "100%" }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mono mt-10 text-center text-faint lg:text-right">
                  Görseller Medya333 projelerinden
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- problem / fırsat ---------- */}
        <section id="neden" className="border-b border-[var(--line)]">
          <div className="gutter py-14 lg:py-20">
            <span className="mono text-faint">{sayi(1)} — Fırsat</span>
            <h2 className="display mt-7 max-w-[20ch] text-[clamp(2rem,5.2vw,3.6rem)]">
              Fuarınız birkaç gün sürer. Dijital vitriniz 365 gün çalışır.
            </h2>
            <p className="mt-6 max-w-[60ch] text-[15.5px] leading-[1.65] text-mute">
              Aşağıdakiler her firmada mutlaka vardır demiyoruz; fuara hazırlanan
              firmaların sık karşılaştığı olası ihtiyaçlar. Hangisi sizin için
              anlamlıysa onun üzerine kuruyoruz.
            </p>
            <div className="mt-10 grid gap-x-12 gap-y-9 border-t border-[var(--line)] pt-10 sm:grid-cols-2">
              {PROBLEMLER.map((pr, i) => (
                <div key={pr.t}>
                  <span className="mono text-faint">{sayi(i + 1)}</span>
                  <h3 className="duz mt-3 text-[clamp(1.15rem,2.4vw,1.45rem)] text-chalk">
                    {pr.t}
                  </h3>
                  <p className="mt-2.5 max-w-[46ch] text-[14.5px] leading-[1.6] text-mute">
                    {pr.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- hizmetler ---------- */}
        <section id="cozumler" className="border-b border-[var(--line)]">
          <div className="gutter py-14 lg:py-20">
            <span className="mono text-faint">{sayi(2)} — Çözümler</span>
            <h2 className="display mt-7 text-[clamp(2rem,5.2vw,3.6rem)]">
              Fuar başarınızı destekleyecek dijital çözümler.
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
              {HIZMETLER.map((h) => (
                <div key={h.ad} className="flex flex-col bg-[#0b0b10] p-6 sm:p-7">
                  <span className="text-[#3B6EF0]">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {h.ikon}
                    </svg>
                  </span>
                  <h3 className="duz mt-5 text-[1.25rem] text-chalk">{h.ad}</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-mute">{h.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- katalog demosu ---------- */}
        <section id="katalog" className="border-b border-[var(--line)]">
          <div className="gutter py-14 lg:py-20">
            <span className="mono text-faint">{sayi(3)} — Canlı demo</span>
            <h2 className="display mt-7 max-w-[22ch] text-[clamp(2rem,5.2vw,3.6rem)]">
              Müşteriniz kataloğu okumaz — deneyimler.
            </h2>
            <p className="mt-6 max-w-[58ch] text-[15.5px] leading-[1.65] text-mute">
              Ürün arasın, kategori seçsin, teknik özellikleri incelesin ve
              teklif listesine eklesin. Aşağıdaki demo, müşteri projelerinde
              kurduğumuz sistemin birebir önizlemesidir.
            </p>
            <div className="mt-10">
              <KatalogDemo />
            </div>
          </div>
        </section>

        {/* ---------- süreç ---------- */}
        <section id="surec" className="border-b border-[var(--line)]">
          <div className="gutter py-14 lg:py-20">
            <span className="mono text-faint">{sayi(4)} — Süreç</span>
            <h2 className="display mt-7 text-[clamp(2rem,5.2vw,3.6rem)]">
              Fuar öncesi, sırası ve sonrası.
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3">
              {SUREC.map((a, i) => (
                <div key={a.ad} className="bg-[#0b0b10] p-6 sm:p-8">
                  <span className="mono text-[#3B6EF0]">{sayi(i + 1)}</span>
                  <h3 className="duz mt-4 text-[1.3rem] text-chalk">{a.ad}</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-mute">{a.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-[62ch] text-[15.5px] leading-[1.65] text-mute">
              Bu süreç müşterinizin zihninde sadece bir web sitesi değil, fuar
              yatırımını destekleyen bir satış sistemi oluşturur.
            </p>
          </div>
        </section>

        {/* ---------- sektörler ---------- */}
        <section id="sektorler" className="border-b border-[var(--line)]">
          <div className="gutter py-14 lg:py-20">
            <span className="mono text-faint">{sayi(5)} — Hedef sektörler</span>
            <h2 className="display mt-7 text-[clamp(2rem,5.2vw,3.6rem)]">
              Sanayinin diline çalışıyoruz.
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
              {SEKTORLER.map((sx) => (
                <div
                  key={sx}
                  className="flex items-center gap-3 bg-[#0b0b10] p-5"
                >
                  <span className="h-2 w-2 shrink-0 rounded-[2px] bg-[#3B6EF0]" />
                  <span className="text-[14.5px] leading-[1.35] text-chalk">{sx}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- referanslar ---------- */}
        {referanslar.length > 0 && (
          <section id="referanslar" className="border-b border-[var(--line)]">
            <div className="gutter py-14 lg:py-20">
              <span className="mono text-faint">{sayi(6)} — İşler</span>
              <h2 className="display mt-7 text-[clamp(2rem,5.2vw,3.6rem)]">
                Sanayi ve ihracat tarafında yayında olan işler.
              </h2>
              <div className="mt-10 border-t border-[var(--line)]">
                {referanslar.map((p) => (
                  <a
                    key={p.id ?? p.url}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1 border-b border-[var(--line)] py-5 transition-[padding] duration-300 hover:pl-2.5 sm:grid-cols-[minmax(0,1fr)_14rem_auto]"
                  >
                    <span className="display text-[clamp(1.4rem,3.4vw,2rem)]">
                      {p.title}{" "}
                      <span className="mono text-faint">{prettyHost(p.url)}</span>
                    </span>
                    <span className="mono text-mute">
                      {metricList(p.metrics).slice(0, 2).join(" · ")}
                    </span>
                    <span className="mono text-faint">Siteyi aç ↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ---------- paketler ---------- */}
        <section id="paketler" className="border-b border-[var(--line)]">
          <div className="gutter py-14 lg:py-20">
            <span className="mono text-faint">{sayi(7)} — Çözüm paketleri</span>
            <h2 className="display mt-7 text-[clamp(2rem,5.2vw,3.6rem)]">
              İhtiyaca göre üç başlangıç noktası.
            </h2>
            <p className="mt-6 max-w-[56ch] text-[15.5px] leading-[1.65] text-mute">
              Sabit fiyat ve teslim süresi yazmıyoruz; her paket kapsamı
              firmanıza göre özelleştirilir ve ön analiz sonrası tekliflendirilir.
            </p>
            <div className="mt-10 grid gap-px overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3">
              {PAKETLER.map((pk) => (
                <div key={pk.ad} className="flex flex-col bg-[#0b0b10] p-6 sm:p-8">
                  <h3 className="duz text-[1.4rem] text-chalk">{pk.ad}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-mute">{pk.not}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-[var(--line)] pt-6">
                    {pk.icerik.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-[14px] text-chalk">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B6EF0]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <OlayLink
                    href="#analiz"
                    olay="fair_analysis_cta_click"
                    className="mono mt-7 inline-flex items-center gap-1.5 text-chalk"
                  >
                    <span className="border-b border-[#3B6EF0] pb-0.5">
                      Bu paketi konuşalım ↗
                    </span>
                  </OlayLink>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- ön analiz formu ---------- */}
        <section id="analiz" className="border-b border-[var(--line)] scroll-mt-10">
          <div className="gutter grid gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="lg:col-span-5">
              <span className="mono text-faint">{sayi(8)} — Ücretsiz ön analiz</span>
              <h2 className="display mt-7 text-[clamp(2rem,5vw,3.2rem)]">
                Fuar öncesi dijital hazırlığınızı birlikte değerlendirelim.
              </h2>
              <p className="mt-6 max-w-[44ch] text-[15.5px] leading-[1.65] text-mute">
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
          <div className="gutter grid gap-8 py-14 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-4">
              <span className="mono text-faint">{sayi(9)} — Sorular</span>
              <h2 className="display mt-7 text-[clamp(2rem,5vw,3.2rem)]">
                Sık sorulanlar.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-[var(--line)]">
                {SSS.map((f, i) => (
                  <details
                    key={f.q}
                    className="group border-b border-[var(--line)] [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer list-none items-start gap-5 py-5">
                      <span className="mono mt-1.5 shrink-0 text-faint">{sayi(i + 1)}</span>
                      <span className="duz flex-1 text-[clamp(1.05rem,2.1vw,1.3rem)] text-chalk">
                        {f.q}
                      </span>
                      <span aria-hidden className="relative mt-2 block h-3 w-3 shrink-0">
                        <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-chalk" />
                        <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-chalk transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                      </span>
                    </summary>
                    <p className="max-w-[62ch] pb-6 pl-10 text-[15px] leading-[1.7] text-mute">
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
      <Footer />
    </>
  );
}
