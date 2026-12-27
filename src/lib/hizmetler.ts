import type { DilKodu } from "@/lib/diller";
import { site } from "@/lib/site";

/**
 * BEŞ DİSİPLİN — TEK KAYNAK
 *
 * Ana sayfadaki sahneler, /hizmetler sayfası, sohbet kutusundaki seçenekler
 * ve WhatsApp hazır mesajları buradan okunur. Bir hizmetin adını ya da
 * mesajını değiştirmek için yalnızca bu dosyayı düzenleyin.
 */

type UcDil = Record<DilKodu, string>;

export const HIZMET_KODLARI = ["web", "yazilim", "mobil", "oyun", "film"] as const;
export type HizmetKodu = (typeof HIZMET_KODLARI)[number];

export type Hizmet = {
  kod: HizmetKodu;
  /** Bağımsız sayfanın adresi: /hizmetler/<slug>. Yayındayken değiştirmeyin. */
  slug: string;
  /** Bağımsız sayfanın arama sonucunda görünen başlığı ve açıklaması. */
  meta: { baslik: UcDil; aciklama: UcDil };
  /** Tam ad: menü, başlık altı ve şemada kullanılır. */
  ad: UcDil;
  /** Hero şeridindeki kısa ad. */
  kisa: UcDil;
  /** Sahnenin dev başlığı. */
  baslik: UcDil;
  metin: UcDil;
  /** /hizmetler sayfasında listelenen işler. */
  kapsam: Record<DilKodu, string[]>;
  /** WhatsApp'ta hazır gelen mesaj. */
  mesaj: UcDil;
};

export const hizmetler: Hizmet[] = [
  {
    kod: "web",
    slug: "web-tasarim-e-ticaret",
    meta: {
      baslik: {
        tr: "Web Tasarım ve E-Ticaret Sitesi",
        en: "Web Design & E-Commerce",
        bs: "Web dizajn i web trgovina",
      },
      aciklama: {
        tr: "Kurumsal web sitesi, e-ticaret, ürün kataloğu ve landing page. Hazır tema yok, her site sıfırdan yazılıyor. Yayındaki işlerimizi görün, WhatsApp'tan yazın.",
        en: "Company websites, online stores, product catalogues and landing pages, coded from scratch without themes. See the sites we have live and write to us.",
        bs: "Poslovne stranice, web trgovine, katalozi i landing stranice, pisane od nule, bez gotovih tema. Pogledajte objavljene radove i pišite nam.",
      },
    },
    ad: {
      tr: "Web Tasarım & E-Ticaret",
      en: "Web Design & E-Commerce",
      bs: "Web dizajn i web trgovina",
    },
    kisa: { tr: "Web & E-Ticaret", en: "Web & E-Commerce", bs: "Web i trgovina" },
    baslik: {
      tr: "Her marka kendi sitesini hak eder.",
      en: "Every brand deserves its own site.",
      bs: "Svaki brend zaslužuje svoju stranicu.",
    },
    metin: {
      tr: "Hazır tema kullanmıyoruz. Kurumsal siteden binlerce ürünlü mağazaya kadar her site o firma için sıfırdan tasarlanıyor ve yazılıyor. Burada akanların hepsi yayında olan işlerimiz.",
      en: "We do not use ready-made themes. From a company site to a store with thousands of products, each one is designed and coded from scratch. Everything scrolling here is live work.",
      bs: "Ne koristimo gotove teme. Od poslovne stranice do trgovine s hiljadama proizvoda, svaku dizajniramo i pišemo od nule. Sve što ovdje vidite su objavljeni radovi.",
    },
    kapsam: {
      tr: [
        "Kurumsal web sitesi ve landing page",
        "E-ticaret, ürün kataloğu ve teklif sepeti",
        "Animasyonlu ve deneysel siteler",
        "SEO, hız ve çok dilli yayın",
        "Eski sitenin yenilenmesi ve taşınması",
      ],
      en: [
        "Company websites and landing pages",
        "Online stores, product catalogues and quote baskets",
        "Animated and experimental websites",
        "SEO, speed and multilingual publishing",
        "Redesign and migration of existing sites",
      ],
      bs: [
        "Poslovne stranice i landing stranice",
        "Web trgovine, katalozi i korpa za upite",
        "Animirane i eksperimentalne stranice",
        "SEO, brzina i višejezično objavljivanje",
        "Redizajn i preseljenje postojećih stranica",
      ],
    },
    mesaj: {
      tr: "Merhaba Medya 333, web sitesi / e-ticaret projesi için yazıyorum.",
      en: "Hello Medya 333, I am writing about a website or online store.",
      bs: "Zdravo Medya 333, pišem vam u vezi web stranice ili web trgovine.",
    },
  },
  {
    kod: "yazilim",
    slug: "ozel-yazilim-erp",
    meta: {
      baslik: {
        tr: "Özel Yazılım ve ERP Geliştirme",
        en: "Custom Software & ERP",
        bs: "Softver po mjeri i ERP",
      },
      aciklama: {
        tr: "Randevu, stok, kasa, cari ve irsaliye takibi için işinize göre yazılan panel ve ERP yazılımı. SalonKolay ve diğer projelerimizi inceleyin.",
        en: "Panels and ERP software written around your work: appointments, stock, cash, accounts and delivery notes. See SalonKolay and our other projects.",
        bs: "Paneli i ERP softver pisani prema vašem poslu: termini, zalihe, blagajna, računi i otpremnice. Pogledajte SalonKolay i druge projekte.",
      },
    },
    ad: {
      tr: "Özel Yazılım & ERP",
      en: "Custom Software & ERP",
      bs: "Softver po mjeri i ERP",
    },
    kisa: { tr: "Yazılım & ERP", en: "Software & ERP", bs: "Softver i ERP" },
    baslik: {
      tr: "İşiniz nasıl yürüyorsa öyle çalışır.",
      en: "It works the way your business works.",
      bs: "Radi onako kako radi vaš posao.",
    },
    metin: {
      tr: "Randevu, stok, kasa, cari, irsaliye: günlük işi tek panelde topluyoruz. Ekrandaki panel, kendi ürünümüz SalonKolay. Randevu deftere değil ekrana yazılıyor, kasa gün sonunda kendiliğinden hazır.",
      en: "Bookings, stock, cash, accounts, delivery notes: we bring daily work into one panel. The one on screen is our own product, SalonKolay. Appointments go on the screen instead of in a notebook, and the day's takings are ready by closing time.",
      bs: "Termini, zalihe, blagajna, računi, otpremnice: svakodnevni posao spajamo u jedan panel. Na ekranu je naš proizvod SalonKolay. Termini se upisuju na ekran umjesto u svesku, a blagajna je spremna na kraju dana.",
    },
    kapsam: {
      tr: [
        "ERP: stok, barkod, raf, irsaliye, cari ve kasa",
        "Randevu ve rezervasyon sistemleri",
        "Yönetim panelleri ve raporlama",
        "Müşteri yönetimi ve teklif akışı",
        "Var olan sistemlerle entegrasyon",
      ],
      en: [
        "ERP: stock, barcodes, shelves, delivery notes, accounts and cash",
        "Appointment and booking systems",
        "Management panels and reporting",
        "Customer management and quote flows",
        "Integration with existing systems",
      ],
      bs: [
        "ERP: zalihe, barkodovi, police, otpremnice, računi i blagajna",
        "Sistemi za termine i rezervacije",
        "Upravljački paneli i izvještaji",
        "Upravljanje klijentima i ponudama",
        "Integracija s postojećim sistemima",
      ],
    },
    mesaj: {
      tr: "Merhaba Medya 333, özel yazılım / ERP projesi için yazıyorum.",
      en: "Hello Medya 333, I am writing about custom software or an ERP project.",
      bs: "Zdravo Medya 333, pišem vam u vezi softvera po mjeri ili ERP projekta.",
    },
  },
  {
    kod: "mobil",
    slug: "mobil-uygulama-gelistirme",
    meta: {
      baslik: {
        tr: "Mobil Uygulama Geliştirme: iOS ve Android",
        en: "Mobile App Development: iOS & Android",
        bs: "Razvoj mobilnih aplikacija: iOS i Android",
      },
      aciklama: {
        tr: "iPhone ve Android uygulaması: tasarım, kod, abonelik ve mağaza süreci tek stüdyoda. App Store'daki STOICUM'u ve SalonKolay uygulamasını görün.",
        en: "iPhone and Android apps: design, code, subscriptions and store release in one studio. See STOICUM on the App Store and the SalonKolay app.",
        bs: "Aplikacije za iPhone i Android: dizajn, kod, pretplate i objava u jednom studiju. Pogledajte STOICUM u App Storeu i aplikaciju SalonKolay.",
      },
    },
    ad: {
      tr: "Mobil Uygulama Geliştirme",
      en: "Mobile App Development",
      bs: "Razvoj mobilnih aplikacija",
    },
    kisa: { tr: "Mobil Uygulama", en: "Mobile Apps", bs: "Mobilne aplikacije" },
    baslik: {
      tr: "Cebe sığan ürünler.",
      en: "Products that fit in a pocket.",
      bs: "Proizvodi koji stanu u džep.",
    },
    metin: {
      tr: "Uygulamayı baştan sona biz geliştiriyoruz: tasarım, kod, abonelik ve mağaza süreci. STOICUM App Store'da yayında. SalonKolay'da randevuyu telefona konuşarak ekleyebiliyorsunuz.",
      en: "We build the whole app: design, code, subscriptions and store submission. STOICUM is live on the App Store. In SalonKolay you can add an appointment just by speaking to your phone.",
      bs: "Aplikaciju razvijamo od početka do kraja: dizajn, kod, pretplate i objava u trgovini. STOICUM je dostupan na App Storeu. U aplikaciji SalonKolay termin možete dodati govorom.",
    },
    kapsam: {
      tr: [
        "iPhone ve Android uygulamaları",
        "Abonelik ve uygulama içi satın alma",
        "Yapay zekâ destekli özellikler",
        "Bildirim, takvim ve sesli giriş",
        "App Store ve Google Play başvurusu",
      ],
      en: [
        "iPhone and Android apps",
        "Subscriptions and in-app purchases",
        "AI-powered features",
        "Notifications, calendar and voice input",
        "App Store and Google Play submission",
      ],
      bs: [
        "Aplikacije za iPhone i Android",
        "Pretplate i kupovina unutar aplikacije",
        "Funkcije uz pomoć vještačke inteligencije",
        "Obavještenja, kalendar i glasovni unos",
        "Prijava na App Store i Google Play",
      ],
    },
    mesaj: {
      tr: "Merhaba Medya 333, mobil uygulama projesi için yazıyorum.",
      en: "Hello Medya 333, I am writing about a mobile app.",
      bs: "Zdravo Medya 333, pišem vam u vezi mobilne aplikacije.",
    },
  },
  {
    kod: "oyun",
    slug: "oyun-gelistirme",
    meta: {
      baslik: {
        tr: "Oyun Geliştirme: Unreal Engine, PC ve Mobil",
        en: "Game Development: Unreal Engine, PC & Mobile",
        bs: "Razvoj igara: Unreal Engine, PC i mobilne igre",
      },
      aciklama: {
        tr: "Unreal Engine 5 ile PC ve Steam oyunu, iOS ve Android için mobil oyun geliştirme. Istanbul Life ve Altı Üstü Futbol'un gelişimini izleyin.",
        en: "PC and Steam games with Unreal Engine 5, and mobile games for iOS and Android. Follow the development of Istanbul Life and Altı Üstü Futbol.",
        bs: "Igre za PC i Steam u Unreal Engine 5 te mobilne igre za iOS i Android. Pratite razvoj igara Istanbul Life i Altı Üstü Futbol.",
      },
    },
    ad: { tr: "Oyun Geliştirme", en: "Game Development", bs: "Razvoj igara" },
    kisa: { tr: "Oyun", en: "Games", bs: "Igre" },
    baslik: {
      tr: "Oynanabilir bir İstanbul.",
      en: "An Istanbul you can play.",
      bs: "Istanbul u kojem se igra.",
    },
    metin: {
      tr: "Istanbul Life'ı Unreal Engine 5 ile Steam için geliştiriyoruz. Haritaya sıradaki eklenecek yer İstiklal Caddesi. iOS ve Android için de oyun yapıyoruz; karakter, görev, arayüz ve kod aynı stüdyodan çıkıyor.",
      en: "We are developing Istanbul Life for Steam with Unreal Engine 5. İstiklal Street is the next place joining the map. We also make games for iOS and Android; characters, quests, interface and code come from the same studio.",
      bs: "Istanbul Life razvijamo za Steam u Unreal Engine 5. Sljedeća na mapu dolazi ulica İstiklal. Pravimo i igre za iOS i Android; likovi, zadaci, sučelje i kod nastaju u istom studiju.",
    },
    kapsam: {
      tr: [
        "Unreal Engine 5 ile PC ve Steam oyunları",
        "iOS ve Android mobil oyunlar",
        "Üç boyutlu dünya ve çevre tasarımı",
        "Karakter, görev ve ekonomi sistemleri",
        "Oyun arayüzü ve yerelleştirme",
      ],
      en: [
        "PC and Steam games with Unreal Engine 5",
        "Mobile games for iOS and Android",
        "3D worlds and environments",
        "Character, quest and economy systems",
        "Game interface and localisation",
      ],
      bs: [
        "Igre za PC i Steam u Unreal Engine 5",
        "Mobilne igre za iOS i Android",
        "3D svjetovi i okruženja",
        "Sistemi likova, zadataka i ekonomije",
        "Sučelje igre i lokalizacija",
      ],
    },
    mesaj: {
      tr: "Merhaba Medya 333, oyun projesi için yazıyorum.",
      en: "Hello Medya 333, I am writing about a game project.",
      bs: "Zdravo Medya 333, pišem vam u vezi projekta igre.",
    },
  },
  {
    kod: "film",
    slug: "ai-reklam-filmleri",
    meta: {
      baslik: {
        tr: "AI Reklam Filmi: Yapay Zekâ ile Ürün Tanıtımı",
        en: "AI Ad Films: Product Videos Made with AI",
        bs: "AI reklamni filmovi za proizvode i brendove",
      },
      aciklama: {
        tr: "Ürün fotoğrafınızdan yapay zekâ ile sinema dilinde reklam filmi: senaryo, sahne, seslendirme ve kurgu. Örnek filmlerimizi sesli izleyin.",
        en: "Cinematic ad films made with AI from your product photo: script, scenes, voice-over and editing. Watch our sample films with sound.",
        bs: "Filmske reklame napravljene pomoću AI od fotografije proizvoda: scenarij, scene, glas i montaža. Pogledajte naše filmove sa zvukom.",
      },
    },
    ad: { tr: "AI Reklam Filmleri", en: "AI Ad Films", bs: "AI reklamni filmovi" },
    kisa: { tr: "AI Reklam Filmi", en: "AI Films", bs: "AI filmovi" },
    baslik: {
      tr: "Bir ürün fotoğrafı, bir film.",
      en: "From one product photo to a film.",
      bs: "Od jedne fotografije do filma.",
    },
    metin: {
      tr: "Set kurmadan, elinizdeki ürün fotoğrafından sinema dilinde reklam filmi üretiyoruz. Senaryo, sahne, seslendirme ve kurgu bizden; Reels, mağaza ve reklam ölçülerinde teslim ediyoruz.",
      en: "Without building a set, we turn the product photo you already have into a cinematic ad. Script, scenes, voice-over and editing are ours, delivered in the right sizes for Reels, marketplaces and ads.",
      bs: "Bez snimanja na setu, od fotografije proizvoda koju već imate pravimo filmsku reklamu. Scenarij, scene, glas i montaža su naši, a isporučujemo u formatima za Reels, trgovine i oglase.",
    },
    kapsam: {
      tr: [
        "Ürün ve marka reklam filmleri",
        "Web sitesi ve uygulama tanıtım filmleri",
        "Seslendirme, müzik ve alt yazı",
        "Reels, TikTok ve pazaryeri ölçüleri",
        "Farklı dillerde yazı ve ses",
      ],
      en: [
        "Product and brand ad films",
        "Promo films for websites and apps",
        "Voice-over, music and subtitles",
        "Reels, TikTok and marketplace sizes",
        "Titles and voice in different languages",
      ],
      bs: [
        "Reklamni filmovi za proizvode i brendove",
        "Promotivni filmovi za stranice i aplikacije",
        "Glas, muzika i titlovi",
        "Formati za Reels, TikTok i trgovine",
        "Tekst i glas na različitim jezicima",
      ],
    },
    mesaj: {
      tr: "Merhaba Medya 333, AI reklam filmi için yazıyorum.",
      en: "Hello Medya 333, I am writing about an AI ad film.",
      bs: "Zdravo Medya 333, pišem vam u vezi AI reklamnog filma.",
    },
  },
];

/** Hangi hizmet olduğu belli olmayan yerlerdeki genel mesaj. */
export const GENEL_MESAJ: UcDil = {
  tr: site.whatsappMessage,
  en: "Hello Medya 333, I have a project in mind (website, software, mobile app, game or ad film). Can we talk?",
  bs: "Zdravo Medya 333, imam ideju za projekat (web stranica, softver, mobilna aplikacija, igra ili reklamni film). Možemo li razgovarati?",
};

/**
 * Grafik tasarım işlerinin mesajı. Ayrı bir hizmet sayfası olmadığı için
 * `hizmetler` listesinde değil, burada durur.
 */
const GRAFIK_MESAJ: UcDil = {
  tr: "Merhaba Medya 333, cam giydirme / cephe grafik tasarımı için teklif almak istiyorum.",
  en: "Hello Medya 333, I would like a quote for window graphics / facade design.",
  bs: "Zdravo Medya 333, želim ponudu za dizajn grafike za stakla / fasadu.",
};

/** WhatsApp bağlantısı. `kod` verilirse o hizmetin mesajıyla açılır. */
export function wa(dil: DilKodu, kod?: HizmetKodu | "grafik") {
  const m =
    kod === "grafik"
      ? GRAFIK_MESAJ[dil]
      : kod
        ? hizmetler.find((h) => h.kod === kod)!.mesaj[dil]
        : GENEL_MESAJ[dil];
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(m)}`;
}

/** Hizmetin bağımsız sayfası; ana sayfadaki sekme de aynı adresi kullanır. */
export const hizmetYolu = (dil: DilKodu, kod: HizmetKodu) =>
  `${dil === "tr" ? "" : `/${dil}`}/hizmetler/${hizmetler.find((h) => h.kod === kod)!.slug}`;
export const hizmetBul = (slug: string) => hizmetler.find((h) => h.slug === slug);
