import type { DilKodu } from "@/lib/diller";

/** Menü, hizmetler, projeler ve Originals bölümlerinin arayüz metinleri. */

export const yol = (dil: DilKodu, s = "") => `${dil === "tr" ? "" : `/${dil}`}${s}` || "/";
export const ucYol = (s: string): Record<DilKodu, string> => ({
  tr: yol("tr", s),
  en: yol("en", s),
  bs: yol("bs", s),
});

type Studyo = {
  slogan: [string, string, string];
  heroMetin: string;
  menu: {
    hizmetler: string;
    atolye: string;
    projeler: string;
    iletisim: string;
    ac: string;
    kapat: string;
    ad: string;
  };
  hizmet: {
    etiket: string;
    baslik: [string, string];
    metin: string;
    konus: string;
    hepsi: string;
    kapsam: string;
    ornekler: string;
    ornekVeri: string;
    oyunNot: string;
    meta: { baslik: string; aciklama: string };
  };
  projeler: {
    baslik: [string, string];
    metin: string;
    ac: string;
    /** Sitesi olmayan, tasarım olarak teslim edilen işler. */
    grafik: { baslik: string; metin: string };
    meta: { baslik: string; aciklama: string };
  };
  originals: {
    metin: string;
    aciklama: string;
    hepsi: string;
    kategori: string;
    musteri: string;
    meta: { baslik: string; aciklama: string };
  };
  gunluk: {
    baslik: string;
    son: string;
    asama: string;
    hedef: string;
    notlar: string;
  };
  konsept: string;
  footer: { hak: string; hakkimizda: string; blog: string; marka: string };
};

export const STUDYO: Record<DilKodu, Studyo> = {
  tr: {
    slogan: ["Hayal ederiz.", "Tasarlarız.", "Hayata geçiririz."],
    heroMetin:
      "İstanbul'da web tasarım, özel yazılım, mobil uygulama, oyun ve yapay zekâ ile reklam filmi üreten bir stüdyoyuz. Tasarım, kod ve film aynı masadan çıkıyor.",
    menu: {
      hizmetler: "Hizmetler",
      atolye: "Açık Atölye",
      projeler: "Projeler",
      iletisim: "İletişim",
      ac: "Menüyü aç",
      kapat: "Menüyü kapat",
      ad: "Ana menü",
    },
    hizmet: {
      etiket: "Hizmetler",
      baslik: ["Beş disiplin.", "Tek stüdyo."],
      metin:
        "Her birini anlatmak yerine gösteriyoruz. Aşağıdaki sahneler kendi projelerimizden.",
      konus: "Bu hizmeti konuşalım",
      hepsi: "Hizmetlerin tamamı",
      kapsam: "Neler yapıyoruz",
      ornekler: "Bu alandaki işlerimiz",
      ornekVeri: "SalonKolay paneli ve uygulaması. Ekrandaki randevular ve kişiler örnek veridir.",
      oyunNot: "Oyun için lisansladığımız İstiklal Caddesi çevresi. Yapım: Leartes Studios. Oyun içi ekran değildir.",
      meta: {
        baslik: "Hizmetler: Web Tasarım, Yazılım, Mobil Uygulama, Oyun ve AI Film",
        aciklama:
          "Medya 333'ün beş hizmeti: web tasarım ve e-ticaret, özel yazılım ve ERP, mobil uygulama geliştirme, oyun geliştirme ve yapay zekâ ile reklam filmi. Gerçek projelerle.",
      },
    },
    projeler: {
      baslik: ["Yayında olan", "işlerimiz."],
      metin:
        "Hepsi bugün açık ve kullanılan siteler. Adına tıklayınca gerçek site açılır.",
      ac: "Siteyi aç",
      grafik: {
        baslik: "Grafik Tasarım",
        metin: "Tasarımını ve dijital dosyalarını hazırlayıp teslim ettiğimiz işler.",
      },
      meta: {
        baslik: "Projeler: Yayındaki Web Sitesi, E-Ticaret ve Platform İşlerimiz",
        aciklama:
          "Medya 333'ün yayında olan web sitesi, e-ticaret, katalog ve platform projeleri. Her projenin açıklamasını okuyun, canlı sitesini inceleyin.",
      },
    },
    originals: {
      metin: "Kendi fikrimiz, kendi ürünümüz.",
      aciklama:
        "Müşteri işlerinden ayrı tuttuğumuz bağımsız üretim alanımız. Fikri biz buluyoruz, tasarımı ve kodu biz yapıyoruz, ürünün arkasında da biz duruyoruz.",
      hepsi: "Originals'ın tamamı",
      kategori: "Medya333 Originals",
      musteri: "Müşteri projesi",
      meta: {
        baslik: "Medya333 Originals: Kendi Oyun ve Uygulamalarımız",
        aciklama:
          "Istanbul Life, Altı Üstü Futbol, STOICUM ve SalonKolay: Medya 333'ün kendi bünyesinde geliştirdiği oyun, mobil uygulama ve yazılım ürünleri.",
      },
    },
    gunluk: {
      baslik: "Gelişim günlüğü",
      son: "Son tamamlanan",
      asama: "Güncel aşama",
      hedef: "Sıradaki hedef",
      notlar: "Tarihli notlar",
    },
    konsept: "Konsept görsel",
    footer: {
      hak: "Tüm hakları saklıdır",
      hakkimizda: "Hakkımızda",
      blog: "Blog",
      marka: "Bir Medya 333 markasıdır",
    },
  },
  en: {
    slogan: ["We imagine it.", "We design it.", "We make it real."],
    heroMetin:
      "We are a studio in Istanbul making websites, custom software, mobile apps, games and AI ad films. Design, code and film all come from the same desk.",
    menu: {
      hizmetler: "Services",
      atolye: "Open Studio",
      projeler: "Projects",
      iletisim: "Contact",
      ac: "Open menu",
      kapat: "Close menu",
      ad: "Main menu",
    },
    hizmet: {
      etiket: "Services",
      baslik: ["Five disciplines.", "One studio."],
      metin: "We would rather show than tell. The scenes below come from our own projects.",
      konus: "Talk to us about this",
      hepsi: "All services in detail",
      kapsam: "What we do",
      ornekler: "Our work in this field",
      ornekVeri: "The SalonKolay panel and app. Appointments and people on screen are sample data.",
      oyunNot: "The İstiklal Street environment we licensed for the game, made by Leartes Studios. Not in-game screens.",
      meta: {
        baslik: "Services: Web Design, Software, Mobile Apps, Games and AI Films",
        aciklama:
          "Medya 333's five services: web design and e-commerce, custom software and ERP, mobile app development, game development and AI ad films. Shown through real projects.",
      },
    },
    projeler: {
      baslik: ["Our work,", "live today."],
      metin: "All of these sites are open and in use. Click a name to visit the real site.",
      ac: "Open site",
      grafik: {
        baslik: "Graphic Design",
        metin: "Projects we designed and delivered as digital files.",
      },
      meta: {
        baslik: "Projects: Live Websites, Online Stores and Platforms",
        aciklama:
          "Websites, online stores, catalogues and platforms by Medya 333 that are live today. Read about each project and visit the real site.",
      },
    },
    originals: {
      metin: "Our own ideas, our own products.",
      aciklama:
        "Our independent line, kept apart from client work. The idea is ours, the design and code are ours, and we stand behind the product.",
      hepsi: "See all Originals",
      kategori: "Medya333 Originals",
      musteri: "Client project",
      meta: {
        baslik: "Medya333 Originals: Our Own Games and Apps",
        aciklama:
          "Istanbul Life, Altı Üstü Futbol, STOICUM and SalonKolay: games, mobile apps and software that Medya 333 develops in-house.",
      },
    },
    gunluk: {
      baslik: "Development log",
      son: "Last completed",
      asama: "Current stage",
      hedef: "Next goal",
      notlar: "Dated notes",
    },
    konsept: "Concept image",
    footer: {
      hak: "All rights reserved",
      hakkimizda: "About (Turkish)",
      blog: "Blog (Turkish)",
      marka: "A Medya 333 brand",
    },
  },
  bs: {
    slogan: ["Zamišljamo.", "Dizajniramo.", "Ostvarujemo."],
    heroMetin:
      "Studio smo iz Istanbula. Izrađujemo web stranice, softver po mjeri, mobilne aplikacije, igre i AI reklamne filmove. Dizajn, kod i film nastaju za istim stolom.",
    menu: {
      hizmetler: "Usluge",
      atolye: "Otvorena radionica",
      projeler: "Projekti",
      iletisim: "Kontakt",
      ac: "Otvori meni",
      kapat: "Zatvori meni",
      ad: "Glavni meni",
    },
    hizmet: {
      etiket: "Usluge",
      baslik: ["Pet disciplina.", "Jedan studio."],
      metin: "Radije pokazujemo nego što pričamo. Scene ispod su iz naših projekata.",
      konus: "Razgovarajmo o ovoj usluzi",
      hepsi: "Sve usluge detaljno",
      kapsam: "Šta radimo",
      ornekler: "Naši radovi u ovoj oblasti",
      ornekVeri: "Panel i aplikacija SalonKolay. Termini i osobe na ekranu su probni podaci.",
      oyunNot: "Okruženje ulice İstiklal koje smo licencirali za igru, autor Leartes Studios. Nisu ekrani iz igre.",
      meta: {
        baslik: "Usluge: web dizajn, softver, mobilne aplikacije, igre i AI filmovi",
        aciklama:
          "Pet usluga studija Medya 333: web dizajn i trgovina, softver po mjeri i ERP, razvoj mobilnih aplikacija, razvoj igara i AI reklamni filmovi. Kroz stvarne projekte.",
      },
    },
    projeler: {
      baslik: ["Naši radovi", "uživo."],
      metin: "Sve ove stranice su otvorene i u upotrebi. Klik na ime otvara pravu stranicu.",
      ac: "Otvori stranicu",
      grafik: {
        baslik: "Grafički dizajn",
        metin: "Projekti koje smo dizajnirali i isporučili kao digitalne datoteke.",
      },
      meta: {
        baslik: "Projekti: objavljene web stranice, trgovine i platforme",
        aciklama:
          "Web stranice, trgovine, katalozi i platforme studija Medya 333 koje su danas uživo. Pročitajte opis svakog projekta i posjetite pravu stranicu.",
      },
    },
    originals: {
      metin: "Naše ideje, naši proizvodi.",
      aciklama:
        "Naša nezavisna linija, odvojena od klijentskih projekata. Ideja je naša, dizajn i kod su naši, i mi stojimo iza proizvoda.",
      hepsi: "Svi Originals projekti",
      kategori: "Medya333 Originals",
      musteri: "Projekat za klijenta",
      meta: {
        baslik: "Medya333 Originals: naše igre i aplikacije",
        aciklama:
          "Istanbul Life, Altı Üstü Futbol, STOICUM i SalonKolay: igre, mobilne aplikacije i softver koje Medya 333 razvija samostalno.",
      },
    },
    gunluk: {
      baslik: "Dnevnik razvoja",
      son: "Posljednje završeno",
      asama: "Trenutna faza",
      hedef: "Sljedeći cilj",
      notlar: "Bilješke po datumu",
    },
    konsept: "Konceptna slika",
    footer: {
      hak: "Sva prava zadržana",
      hakkimizda: "O nama (turski)",
      blog: "Blog (turski)",
      marka: "Brend studija Medya 333",
    },
  },
};
