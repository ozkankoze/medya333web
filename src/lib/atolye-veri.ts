import type { AtolyeProje, Metin } from "@/lib/atolye";

const BOS_METIN: Metin = { tr: "", en: "", bs: "" };

/**
 * AÇIK ATÖLYE — PROJELER
 *
 * Tek düzenleme yeri burası (ya da panel: /panel/atolye).
 *
 *  · İlerleme güncelle  → `ilerleme`
 *  · Tamamlandıya taşı  → `durum: "tamam"`
 *  · Yayından kaldır    → `yayinda: false`
 *  · Sırayı değiştir    → `sira` (küçük olan önce)
 *  · Ana sayfaya koy    → `vitrin: true`
 *  · Günlüğe not ekle → `gunluk.notlar` (en yeni en üstte olmak zorunda değil)
 *  · Originals'a al     → `kategori: "original"`
 *  · Görsel değiştir    → dosyayı public/atolye/ içine koy, yolunu yaz
 *
 * ⚠️ DOĞRULANMAMIŞ BİLGİ YAZMA: teslim tarihi, indirme sayısı, satış sonucu
 * gibi iddialar ancak elde kanıtı varsa eklenir. Müşterinin yönetim ekranı,
 * müşteri listesi, fiyat ve şifre içeren görüntüler buraya konmaz.
 */
export const atolyeProjeleri: AtolyeProje[] = [
  /* ================= DEVAM EDENLER ================= */
  {
    slug: "inc-loto",
    hizmetler: ["e-ticaret-sitesi"],
    ad: "INC Loto",
    tur: "web",
    kategori: "musteri",
    durum: "devam",
    ilerleme: 80,
    hizmet: {
      tr: "Web sitesi geliştirme",
      en: "Website development",
      bs: "Izrada web stranice",
    },
    ozet: {
      tr: "Endüstriyel kilitleme ve etiketleme ekipmanları için ürün gruplarına ayrılmış, teklif odaklı yeni web sitesi.",
      en: "A new quote-driven website for industrial lockout and tagout equipment, organised by product group.",
      bs: "Nova web stranica za industrijsku opremu za zaključavanje i označavanje, podijeljena po grupama proizvoda i usmjerena na upite.",
    },
    metin: {
      tr: "INC Loto, bakım sırasında makinelerin yanlışlıkla çalışmasını önleyen kilitleme ve etiketleme ekipmanları satıyor. Yeni sitede kilitler sarı bir lockout istasyonunun kancalarında asılı duruyor. Ziyaretçi, canlandırılmış bir elektrik panosunda şalteri indirip kilitlemeyi ve etiketlemeyi kendisi deneyebiliyor.\n\nÜrünler gruplara ayrılıyor; her grubun kendi sayfası ve kendi içinde araması var. Ziyaretçi aradığı ekipmanı bulduğu sayfadan teklif isteyebiliyor ya da doğrudan WhatsApp'tan yazabiliyor.",
      en: "INC Loto sells lockout and tagout equipment that stops machines from starting by accident during maintenance. On the new site the padlocks hang from the hooks of a yellow lockout station. Visitors can try the procedure themselves on an animated electrical panel: switch off, lock, tag.\n\nProducts are sorted into groups, and each group has its own page and its own search. Visitors can request a quote from the page where they found the product, or write directly on WhatsApp.",
      bs: "INC Loto prodaje opremu za zaključavanje i označavanje koja sprječava slučajno pokretanje mašina tokom održavanja. Na novoj stranici lokoti vise na kukama žute lockout stanice. Posjetilac na animiranom električnom ormaru može sam isprobati postupak: isključi, zaključaj, označi.\n\nProizvodi su podijeljeni u grupe, a svaka grupa ima svoju stranicu i pretragu. Posjetilac može zatražiti ponudu sa stranice proizvoda ili odmah pisati na WhatsApp.",
    },
    kapak: "/atolye/inc-loto.webp",
    taslak: "/atolye/inc-loto-taslak.webp",
    sahne: "",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: false,
    gunluk: {
      son: {
        tr: "Lockout istasyonu ve şalter canlandırması",
        en: "The lockout station and the switch-off animation",
        bs: "Lockout stanica i animacija isključivanja",
      },
      asama: {
        tr: "Site geliştirme sürümünde. Ürün grupları, eğitim sayfası ve etkileşimli kilitleme anlatımı hazır.",
        en: "The site is in its development build. Product groups, the training page and the interactive lockout demo are ready.",
        bs: "Stranica je u razvojnoj verziji. Grupe proizvoda, stranica za obuku i interaktivni prikaz zaključavanja su spremni.",
      },
      hedef: BOS_METIN,
      notlar: [
        {
          tarih: "2026-12-24",
          metin: {
            tr: "Lockout istasyonu ve ziyaretçinin deneyebildiği şalter canlandırması yeni sitede çalışıyor.",
            en: "The lockout station and the switch-off animation visitors can try are working on the new site.",
            bs: "Lockout stanica i animacija isključivanja koju posjetioci mogu isprobati rade na novoj stranici.",
          },
          gorsel: "/atolye/inc-loto-salter.webp",
          gorselAciklama: {
            tr: "Geliştirme sürümü",
            en: "Development build",
            bs: "Razvojna verzija",
          },
        },
        {
          tarih: "2026-12-16",
          metin: {
            tr: "Ürün grupları sayfası ve grup sayfaları tamamlandı.",
            en: "The product groups page and the individual group pages were completed.",
            bs: "Završene su stranica s grupama proizvoda i pojedinačne stranice grupa.",
          },
          gorsel: "/atolye/inc-loto-gruplar.webp",
          gorselAciklama: {
            tr: "Geliştirme sürümü",
            en: "Development build",
            bs: "Razvojna verzija",
          },
        },
      ],
    },
    odak: "50% 50%",
    renk: "#D33A2F",
    boy: "yatay",
    medya: [
      {
        tur: "ekran",
        src: "/atolye/inc-loto-istasyon.webp",
        aciklama: {
          tr: "Lockout istasyonu: kilitler kancada, modeller altında",
          en: "The lockout station: padlocks on hooks, models listed below",
          bs: "Lockout stanica: lokoti na kukama, modeli ispod",
        },
      },
      {
        tur: "ekran",
        src: "/atolye/inc-loto-salter.webp",
        aciklama: {
          tr: "Ziyaretçinin denediği canlandırma: şalteri indir, kilitle, etiketle",
          en: "An animation visitors can try: switch off, lock, tag",
          bs: "Animacija koju posjetilac može isprobati: isključi, zaključaj, označi",
        },
      },
      {
        tur: "ekran",
        src: "/atolye/inc-loto-adim.webp",
        aciklama: {
          tr: "Eğitim ve danışmanlık sayfası",
          en: "Training and consulting page",
          bs: "Stranica za obuku i savjetovanje",
        },
      },
      {
        tur: "ekran",
        src: "/atolye/inc-loto-gruplar.webp",
        aciklama: {
          tr: "Ürün grupları sayfası",
          en: "Product groups page",
          bs: "Stranica s grupama proizvoda",
        },
      },
    ],
    baglantilar: [],
    sira: 1,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "alti-ustu-futbol",
    hizmetler: ["oyun-gelistirme"],
    ad: "Altı Üstü Futbol",
    tur: "oyun",
    kategori: "original",
    durum: "devam",
    ilerleme: 65,
    hizmet: {
      tr: "iOS ve Android mobil oyun",
      en: "Mobile game for iOS and Android",
      bs: "Mobilna igra za iOS i Android",
    },
    ozet: {
      tr: "iOS ve Android için geliştirdiğimiz mobil futbol oyunu.",
      en: "A mobile football game we are developing for iOS and Android.",
      bs: "Mobilna fudbalska igra koju razvijamo za iOS i Android.",
    },
    metin: {
      tr: "Altı Üstü Futbol, telefonda oynanmak üzere geliştirdiğimiz bir futbol oyunu. iPhone ve Android için hazırlanıyor.\n\nOyun içi görüntüleri paylaşıma açtığımızda bu sayfaya ekleyeceğiz.",
      en: "Altı Üstü Futbol is a football game we are building for phones, on both iPhone and Android.\n\nWe will add in-game footage to this page once we are ready to share it.",
      bs: "Altı Üstü Futbol je fudbalska igra koju razvijamo za telefone, za iPhone i Android.\n\nSnimke iz igre dodat ćemo na ovu stranicu kada ih budemo spremni podijeliti.",
    },
    kapak: "/atolye/futbol-dikey.webp",
    taslak: "/atolye/futbol-dikey-taslak.webp",
    sahne: "/atolye/futbol.webp",
    sahneTaslak: "/atolye/futbol-taslak.webp",
    onizleme: "",
    kapakSahne: true,
    odak: "62% 60%",
    renk: "#8C86F5",
    boy: "dikey",
    medya: [],
    baglantilar: [],
    sira: 2,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "istanbul-life",
    hizmetler: ["oyun-gelistirme"],
    ad: "Istanbul Life",
    tur: "oyun",
    kategori: "original",
    durum: "devam",
    ilerleme: 15,
    hizmet: { tr: "Steam oyunu", en: "Steam game", bs: "Igra za Steam" },
    ozet: {
      tr: "Galata'da geçen, Unreal Engine 5 ile geliştirdiğimiz üçüncü şahıs yaşam oyunu.",
      en: "A third-person life game set in Galata, built with Unreal Engine 5.",
      bs: "Igra o životu iz trećeg lica, smještena u Galatu i razvijena u Unreal Engine 5.",
    },
    metin: {
      tr: "Istanbul Life, PC ve Steam için geliştirdiğimiz açık dünya yaşam simülasyonu. Oyun Galata'da başlıyor. Kulenin çevresindeki sokaklar, yokuşlar ve yapılar OpenStreetMap verisinden yola çıkılarak üç boyutlu kuruluyor.\n\nŞu anki geliştirme sürümünde karakterimiz sokakta yürüyebiliyor, mahalle sakinleriyle konuşabiliyor ve kuleye çıkabiliyor. Gece gündüz döngüsü, mini harita ve günlük ihtiyaçlar çalışıyor. Sırada İstiklal Caddesi var: nostaljik tramvayı, cepheleri ve simit arabalarıyla oyunun haritasına ekleniyor.",
      en: "Istanbul Life is an open-world life simulation we are developing for PC and Steam. It begins in Galata. The streets, slopes and buildings around the tower are modelled in 3D, starting from OpenStreetMap data.\n\nIn the current development build our character can walk the streets, talk to people in the neighbourhood and climb the tower. The day and night cycle, the minimap and daily needs are working. İstiklal Street comes next: the nostalgic tram, the facades and the simit carts are being added to the map.",
      bs: "Istanbul Life je simulacija života u otvorenom svijetu koju razvijamo za PC i Steam. Igra počinje u Galati. Ulice, usponi i zgrade oko kule modelirani su u 3D prostoru na osnovu podataka OpenStreetMap.\n\nU trenutnoj razvojnoj verziji naš lik može hodati ulicama, razgovarati s ljudima iz komšiluka i popeti se na kulu. Rade izmjena dana i noći, mini-mapa i svakodnevne potrebe. Sljedeća je ulica İstiklal: nostalgični tramvaj, fasade i kolica sa simitom dodaju se na mapu igre.",
    },
    kapak: "/atolye/istanbul-life.webp",
    taslak: "/atolye/istanbul-life-taslak.webp",
    sahne: "",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: false,
    gorselNotu: {
      tr: "Görseller: oyun için lisansladığımız İstiklal Caddesi çevresi. Yapım: Leartes Studios. Oyun içi ekran değildir.",
      en: "Images: the İstiklal Street environment we licensed for the game, made by Leartes Studios. Not in-game screens.",
      bs: "Slike: okruženje ulice İstiklal koje smo licencirali za igru, autor Leartes Studios. Nisu ekrani iz igre.",
    },
    gunluk: {
      son: {
        tr: "İnsan karakterler: oyuncu karakteri ve 15 farklı mahalle sakini",
        en: "Human characters: the player character and 15 different neighbours",
        bs: "Ljudski likovi: lik igrača i 15 različitih komšija",
      },
      asama: {
        tr: "Karakter hareketleri. Koşu ve merdiven animasyonları iyileştiriliyor.",
        en: "Character movement. Running and stair animations are being improved.",
        bs: "Kretanje likova. Poboljšavaju se animacije trčanja i stepenica.",
      },
      hedef: {
        tr: "İstiklal Caddesi'ni haritaya eklemek, ardından araç ve trafik sistemi",
        en: "Adding İstiklal Street to the map, then vehicles and traffic",
        bs: "Dodavanje ulice İstiklal na mapu, zatim vozila i saobraćaj",
      },
      notlar: [
        {
          tarih: "2026-12-22",
          metin: {
            tr: "İstiklal Caddesi çevre paketi oyun için lisanslandı (Leartes Studios).",
            en: "The İstiklal Street environment pack was licensed for the game (Leartes Studios).",
            bs: "Paket okruženja ulice İstiklal licenciran je za igru (Leartes Studios).",
          },
        },
        {
          tarih: "2026-12-21",
          metin: {
            tr: "Oyuna insan karakterler girdi: oyuncu karakteri ve 15 farklı görünümde mahalle sakini.",
            en: "Human characters entered the game: the player character and neighbours in 15 different looks.",
            bs: "U igru su ušli ljudski likovi: lik igrača i komšije u 15 različitih izgleda.",
          },
        },
        {
          tarih: "2026-12-20",
          metin: {
            tr: "Market, kafe, ev ve Galata Kulesi'nin içine girilebiliyor. Gece gündüz döngüsü çalışıyor.",
            en: "The market, café, home and Galata Tower can be entered. The day and night cycle works.",
            bs: "Može se ući u prodavnicu, kafić, stan i Galata kulu. Radi izmjena dana i noći.",
          },
        },
        {
          tarih: "2026-12-19",
          metin: {
            tr: "İlk demo sahnesi kuruldu: 71 bina cephesi, Galata Kulesi ve 280 sokak eşyası.",
            en: "The first demo scene was built: 71 building facades, Galata Tower and 280 street props.",
            bs: "Izgrađena je prva demo scena: 71 fasada, Galata kula i 280 uličnih predmeta.",
          },
        },
        {
          tarih: "2026-12-18",
          metin: {
            tr: "Galata'nın arazisi ve sokakları üç boyutlu modellenmeye başlandı.",
            en: "3D modelling of Galata's terrain and streets began.",
            bs: "Počelo je 3D modeliranje terena i ulica Galate.",
          },
        },
      ],
    },
    kapakEtiketi: {
      tr: "Lisanslı çevre görseli, Leartes Studios",
      en: "Licensed environment image, Leartes Studios",
      bs: "Licencirana slika okruženja, Leartes Studios",
    },
    odak: "58% 50%",
    renk: "#E0A25C",
    boy: "tam",
    medya: [
      {
        tur: "genis",
        src: "/atolye/istanbul-life.webp",
        aciklama: {
          tr: "Nostaljik tramvay, çevre görseli: Leartes Studios",
          en: "The nostalgic tram, environment image: Leartes Studios",
          bs: "Nostalgični tramvaj, slika okruženja: Leartes Studios",
        },
      },
      {
        tur: "genis",
        src: "/atolye/istanbul-life-istiklal.webp",
        aciklama: {
          tr: "İstiklal Caddesi, çevre görseli: Leartes Studios",
          en: "İstiklal Street, environment image: Leartes Studios",
          bs: "Ulica İstiklal, slika okruženja: Leartes Studios",
        },
      },
      {
        tur: "genis",
        src: "/atolye/istanbul-life-tramvay.webp",
        aciklama: {
          tr: "İstiklal'de sabah, çevre görseli: Leartes Studios",
          en: "Morning on İstiklal, environment image: Leartes Studios",
          bs: "Jutro na ulici İstiklal, slika okruženja: Leartes Studios",
        },
      },
    ],
    baglantilar: [],
    sira: 3,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "for5x",
    hizmetler: ["web-tasarim-e-ticaret"],
    ad: "For5x",
    tur: "web",
    kategori: "musteri",
    durum: "devam",
    ilerleme: 25,
    hizmet: {
      tr: "Ürün web sitesi",
      en: "Product website",
      bs: "Web stranica proizvoda",
    },
    ozet: {
      tr: "For5x için hazırladığımız, tek bir ürünü anlatan web sitesi.",
      en: "The product website we are making for For5x.",
      bs: "Web stranica proizvoda koju izrađujemo za For5x.",
    },
    metin: {
      tr: "For5x'in ürün web sitesi üzerinde çalışıyoruz. Ürünü burada henüz göstermiyoruz; kapaktaki örtünün sebebi bu.",
      en: "We are working on the product website for For5x. We are not showing the product here yet, which is why it is under a cloth on the cover.",
      bs: "Radimo na web stranici proizvoda za For5x. Proizvod ovdje još ne pokazujemo, zato je na naslovnoj slici prekriven platnom.",
    },
    kapak: "/atolye/for5x.webp",
    taslak: "/atolye/for5x-taslak.webp",
    sahne: "",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: true,
    odak: "50% 50%",
    renk: "#7A68FF",
    boy: "dikey",
    medya: [],
    baglantilar: [],
    sira: 4,
    vitrin: false,
    yayinda: true,
  },
  {
    slug: "alina-otomotiv",
    hizmetler: ["ozel-yazilim-erp"],
    ad: "Alina Otomotiv",
    tur: "yazilim",
    kategori: "musteri",
    durum: "devam",
    ilerleme: 10,
    hizmet: {
      tr: "ERP yazılımı ve e-ticaret sitesi",
      en: "ERP software and online store",
      bs: "ERP softver i web trgovina",
    },
    ozet: {
      tr: "Oto yedek parça firması için stok, satış ve kasayı bir araya getiren ERP yazılımı ve e-ticaret sitesi.",
      en: "ERP software that brings stock, sales and cash together for an auto parts company, plus an online store.",
      bs: "ERP softver koji spaja zalihe, prodaju i blagajnu za firmu za auto-dijelove, uz web trgovinu.",
    },
    metin: {
      tr: "Alina Otomotiv çıkma ve sıfır oto yedek parça satıyor. ERP tarafında stok, barkod, raf, irsaliye, cari hesap ve kasa işlemleri tek ekranda toplanıyor.\n\nProje başlangıç aşamasında. Yönetim ekranları firmaya özel olduğu için burada yayınlamıyoruz.",
      en: "Alina Otomotiv sells used and new auto parts. The ERP brings stock, barcodes, shelves, delivery notes, customer accounts and cash into one screen.\n\nThe project is at an early stage. The management screens are private to the company, so we do not publish them here.",
      bs: "Alina Otomotiv prodaje polovne i nove auto-dijelove. ERP na jednom ekranu objedinjuje zalihe, barkodove, police, otpremnice, račune kupaca i blagajnu.\n\nProjekat je u početnoj fazi. Upravljački ekrani su privatni, zato ih ovdje ne objavljujemo.",
    },
    kapak: "/atolye/alina.webp",
    taslak: "/atolye/alina-taslak.webp",
    sahne: "",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: true,
    gunluk: {
      son: BOS_METIN,
      asama: {
        tr: "Başlangıç aşaması",
        en: "Early stage",
        bs: "Početna faza",
      },
      hedef: BOS_METIN,
      notlar: [],
    },
    odak: "58% 50%",
    renk: "#6F7BFF",
    boy: "yatay",
    medya: [],
    baglantilar: [],
    sira: 5,
    vitrin: false,
    yayinda: true,
  },

  /* ================= YENİ TAMAMLANANLAR ================= */
  {
    slug: "sunpide",
    hizmetler: ["kurumsal-web-tasarim", "video-montaj-kurgu"],
    ad: "Sunpide",
    tur: "web",
    kategori: "musteri",
    durum: "tamam",
    ilerleme: 100,
    hizmet: {
      tr: "Animasyonlu web sitesi",
      en: "Animated website",
      bs: "Animirana web stranica",
    },
    ozet: {
      tr: "Açılışında hamurdan fırına pidenin yapılışını anlatan animasyonlu restoran sitesi.",
      en: "An animated restaurant website that opens with the making of a pide, from dough to oven.",
      bs: "Animirana web stranica restorana koja na početku prikazuje nastanak pide, od tijesta do peći.",
    },
    metin: {
      tr: "Sunpide, Ankara'da Karadeniz pidesi yapan bir restoran. Site bir hamur topuyla açılıyor: hamur uzuyor, malzemeler üstüne düşüyor, pide fırında altın rengini alıyor.\n\nDevamında Samsun, Trabzon ve Görele pidelerini anlatan bir pide rehberi ve fiyatları açık dijital menü var. Menü telefonda kategoriye göre geziliyor ve içinde arama yapılabiliyor.",
      en: "Sunpide is a restaurant in Ankara that makes Black Sea pide. The site opens with a ball of dough: it stretches, the toppings fall in, and the pide turns golden in the oven.\n\nAfter that comes a guide to the pides of Samsun, Trabzon and Görele, and a digital menu with open prices. On a phone the menu can be browsed by category and searched.",
      bs: "Sunpide je restoran u Ankari koji pravi crnomorsku pidu. Stranica počinje lopticom tijesta: tijesto se rasteže, sastojci padaju na njega, a pida u peći dobija zlatnu boju.\n\nSlijede vodič kroz pide iz Samsuna, Trabzona i Görelea i digitalni meni s istaknutim cijenama. Na telefonu se meni može pregledati po kategorijama i pretraživati.",
    },
    kapak: "/atolye/sunpide.webp",
    taslak: "",
    sahne: "",
    sahneTaslak: "",
    onizleme: "/atolye/sunpide-acilis.mp4",
    kapakSahne: false,
    gunluk: {
      son: {
        tr: "Medya 333 tanıtım filmi",
        en: "The Medya 333 promo film",
        bs: "Promotivni film Medya 333",
      },
      asama: {
        tr: "Site yayında",
        en: "The site is live",
        bs: "Stranica je objavljena",
      },
      hedef: BOS_METIN,
      notlar: [
        {
          tarih: "2026-12-23",
          metin: {
            tr: "Sitenin kendi animasyonlarından 30 saniyelik tanıtım filmi hazırlandı.",
            en: "A 30-second promo film was made from the site's own animations.",
            bs: "Od animacija same stranice napravljen je promotivni film od 30 sekundi.",
          },
          gorsel: "/atolye/sunpide-film.webp",
          gorselAciklama: {
            tr: "Tanıtım filminden",
            en: "From the promo film",
            bs: "Iz promotivnog filma",
          },
        },
        {
          tarih: "2026-12-22",
          metin: {
            tr: "Dijital menüdeki fiyatlar güncellendi.",
            en: "Prices in the digital menu were updated.",
            bs: "Ažurirane su cijene u digitalnom meniju.",
          },
        },
      ],
    },
    odak: "50% 50%",
    renk: "#D79A3C",
    boy: "tam",
    medya: [
      {
        tur: "dongu",
        src: "/atolye/sunpide-kaydir.mp4",
        poster: "/atolye/sunpide-kaydir.webp",
        aciklama: {
          tr: "Ana sayfadan pide rehberine, siteden gerçek kayıt",
          en: "From the home page to the pide guide, recorded on the live site",
          bs: "Od početne do vodiča kroz pide, snimak sa stvarne stranice",
        },
      },
      {
        tur: "telefon",
        src: "/atolye/sunpide-tel-1.webp",
        aciklama: { tr: "Mobil açılış", en: "Mobile opening", bs: "Početak na mobitelu" },
      },
      {
        tur: "telefon",
        src: "/atolye/sunpide-tel-2.webp",
        aciklama: { tr: "Öne çıkan pideler", en: "Featured pides", bs: "Izdvojene pide" },
      },
      {
        tur: "telefon",
        src: "/atolye/sunpide-tel-3.webp",
        aciklama: { tr: "Dijital menü", en: "Digital menu", bs: "Digitalni meni" },
      },
      {
        tur: "film",
        src: "/atolye/sunpide-film.mp4",
        poster: "/atolye/sunpide-film.webp",
        aciklama: {
          tr: "Medya 333 tanıtım filmi, 30 saniye",
          en: "Medya 333 promo film, 30 seconds",
          bs: "Promotivni film Medya 333, 30 sekundi",
        },
      },
    ],
    baglantilar: [{ ad: "sunpide.com", url: "https://www.sunpide.com" }],
    sira: 1,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "stoicum",
    hizmetler: ["mobil-uygulama-gelistirme", "urun-tanitim-videosu"],
    ad: "STOICUM",
    tur: "mobil",
    kategori: "original",
    durum: "tamam",
    ilerleme: 100,
    hizmet: { tr: "Mobil uygulama", en: "Mobile app", bs: "Mobilna aplikacija" },
    ozet: {
      tr: "Stoacı felsefeyi günlük alışkanlığa dönüştüren iPhone uygulaması.",
      en: "An iPhone app that turns Stoic philosophy into a daily habit.",
      bs: "Aplikacija za iPhone koja stoičku filozofiju pretvara u dnevnu naviku.",
    },
    metin: {
      tr: "Stoicum, dokuz bölüme ayrılmış 90 günlük bir programla ilerliyor. Her gün okunan ya da dinlenen kısa bir ders, bir düşünce ve kişisel bir günlük var.\n\nAkademi bölümünde Marcus Aurelius, Seneca ve Epiktetos'tan esinlenen yapay zekâ mentorlarıyla yazışılabiliyor. Uygulama İngilizce ve App Store'da yayında; tanıtım sitesi stoicum.net'i de biz hazırladık.",
      en: "Stoicum follows a 90-day programme in nine chapters. Each day brings a short lesson to read or hear, a thought and a private journal.\n\nIn the Academy, users can write to AI mentors inspired by Marcus Aurelius, Seneca and Epictetus. The app is in English and live on the App Store. We also made its website, stoicum.net.",
      bs: "Stoicum vodi kroz program od 90 dana u devet poglavlja. Svaki dan donosi kratku lekciju za čitanje ili slušanje, jednu misao i lični dnevnik.\n\nU Akademiji se može dopisivati s AI mentorima inspirisanim Markom Aurelijem, Senekom i Epiktetom. Aplikacija je na engleskom i dostupna na App Storeu. Izradili smo i njenu web stranicu, stoicum.net.",
    },
    kapak: "/atolye/stoicum.webp",
    taslak: "",
    sahne: "/atolye/stoicum-sahne.webp",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: false,
    gunluk: {
      son: {
        tr: "App Store yayını",
        en: "App Store release",
        bs: "Objava na App Storeu",
      },
      asama: {
        tr: "App Store'da yayında, iPhone için",
        en: "Live on the App Store for iPhone",
        bs: "Dostupno na App Storeu za iPhone",
      },
      hedef: BOS_METIN,
      notlar: [
        {
          tarih: "2026-12-11",
          metin: {
            tr: "1.0.0 sürümü App Store incelemesinden geçti.",
            en: "Version 1.0.0 passed App Store review.",
            bs: "Verzija 1.0.0 prošla je pregled App Storea.",
          },
        },
        {
          tarih: "2026-12-10",
          metin: {
            tr: "1.0.0 sürümü App Store incelemesine gönderildi.",
            en: "Version 1.0.0 was submitted for App Store review.",
            bs: "Verzija 1.0.0 poslana je na pregled App Storeu.",
          },
        },
      ],
    },
    odak: "80% 40%",
    renk: "#C9A25A",
    boy: "dikey",
    medya: [
      {
        tur: "telefon",
        src: "/atolye/stoicum-1.webp",
        aciklama: { tr: "Bugün", en: "Today", bs: "Danas" },
      },
      {
        tur: "telefon",
        src: "/atolye/stoicum-2.webp",
        aciklama: { tr: "90 günlük yol", en: "The 90-day path", bs: "Put od 90 dana" },
      },
      {
        tur: "telefon",
        src: "/atolye/stoicum-3.webp",
        aciklama: { tr: "Mentor seçimi", en: "Choosing a mentor", bs: "Izbor mentora" },
      },
      {
        tur: "telefon",
        src: "/atolye/stoicum-4.webp",
        aciklama: { tr: "Günlük", en: "Journal", bs: "Dnevnik" },
      },
      {
        tur: "ekran",
        src: "/atolye/stoicum-site.webp",
        aciklama: {
          tr: "Uygulamanın tanıtım sitesi, stoicum.net",
          en: "The app's website, stoicum.net",
          bs: "Web stranica aplikacije, stoicum.net",
        },
      },
      {
        tur: "film",
        src: "/atolye/stoicum-film.mp4",
        poster: "/atolye/stoicum-film.webp",
        aciklama: {
          tr: "Stoicum tanıtım filmi, 32 saniye, İngilizce",
          en: "Stoicum promo film, 32 seconds",
          bs: "Promotivni film Stoicum, 32 sekunde, na engleskom",
        },
      },
    ],
    baglantilar: [
      { ad: "App Store", url: "https://apps.apple.com/app/id6844432538" },
      { ad: "stoicum.net", url: "https://stoicum.net" },
    ],
    sira: 2,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "maison-azelia",
    hizmetler: ["kurumsal-web-tasarim", "web-tasarim-e-ticaret"],
    ad: "Maison Azelia",
    tur: "web",
    kategori: "musteri",
    durum: "tamam",
    ilerleme: 100,
    hizmet: {
      tr: "Fransızca web sitesi",
      en: "French-language website",
      bs: "Web stranica na francuskom",
    },
    ozet: {
      tr: "Fransız moda butiği için, kapısı bir gardırop gibi açılan çevrimiçi vitrin.",
      en: "An online showcase for a French fashion boutique that opens like a wardrobe.",
      bs: "Online izlog za francuski modni butik koji se otvara poput ormara.",
    },
    metin: {
      tr: "Maison Azelia; giyim, aksesuar, ayakkabı ve takı satan bir Fransız butiği. Site tamamen Fransızca ve ziyaretçiyi askıdaki parçalarla karşılıyor: \"Entrez, la penderie est ouverte.\" Yani, \"Girin, gardırop açık.\"\n\nParçalar dört ayrı bölümde duruyor. Beğenilen ürün için sipariş, bilgileri hazır gelen bir e-postayla veriliyor.",
      en: "Maison Azelia is a French boutique selling clothes, accessories, shoes and jewellery. The site is entirely in French and greets visitors with pieces on a rail: \"Entrez, la penderie est ouverte.\" Come in, the wardrobe is open.\n\nThe pieces are arranged in four sections. Orders are placed through an email that arrives with the product details already filled in.",
      bs: "Maison Azelia je francuski butik koji prodaje odjeću, dodatke, obuću i nakit. Stranica je u potpunosti na francuskom i posjetioca dočekuje komadima na vješalicama: \"Entrez, la penderie est ouverte.\" Uđite, ormar je otvoren.\n\nKomadi su raspoređeni u četiri cjeline. Narudžba se šalje e-mailom u kojem su podaci o proizvodu već upisani.",
    },
    kapak: "/atolye/maison-azelia.webp",
    taslak: "",
    sahne: "",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: false,
    odak: "50% 50%",
    renk: "#C6A77A",
    boy: "yatay",
    medya: [
      {
        tur: "ekran",
        src: "/atolye/maison-azelia-ekran.webp",
        aciklama: {
          tr: "Ana sayfa, masaüstü",
          en: "Home page, desktop",
          bs: "Početna stranica, desktop",
        },
      },
      {
        tur: "telefon",
        src: "/atolye/maison-azelia-tel-1.webp",
        aciklama: { tr: "Mobil açılış", en: "Mobile opening", bs: "Početak na mobitelu" },
      },
      {
        tur: "telefon",
        src: "/atolye/maison-azelia-tel-2.webp",
        aciklama: { tr: "Haftanın seçkisi", en: "Pick of the week", bs: "Izbor sedmice" },
      },
      {
        tur: "telefon",
        src: "/atolye/maison-azelia-tel-3.webp",
        aciklama: { tr: "Gardırop", en: "The wardrobe", bs: "Ormar" },
      },
    ],
    baglantilar: [{ ad: "maisonazelia.com", url: "https://www.maisonazelia.com" }],
    sira: 3,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "ocean-gym",
    ad: "Ocean Gym",
    tur: "grafik",
    kategori: "musteri",
    durum: "tamam",
    ilerleme: 100,
    hizmet: { tr: "Cam giydirme ve cephe grafik tasarımı", en: "Window graphics and facade design", bs: "Dizajn grafike za stakla i fasadu" },
    ozet: { tr: "Ocean Gym için markanın güçlü ve dinamik kimliğini yansıtan, dört farklı alana özel cam giydirme tasarımları hazırladık.", en: "Window graphics tailored to four areas of Ocean Gym, reflecting the brand's bold and dynamic identity.", bs: "Grafika za staklene površine u četiri zone teretane Ocean Gym, u skladu sa snažnim i dinamičnim identitetom brenda." },
    metin: { tr: "Poseidon illüstrasyonu, okyanus dalgaları, halter görselleri ve motivasyon mesajlarıyla spor salonuna bütüncül bir görsel kimlik kazandırmayı hedefledik. Pilates bölümü için ise pastel tonların ve minimalist figürlerin kullanıldığı daha sakin bir tasarım dili oluşturduk.\n\nProje kapsamında ölçülere uygun grafik tasarımlar, vektörel çizimler, dijital uygulama önizlemeleri ve baskıya yönelik dosyalar teslim edildi.", en: "With a Poseidon illustration, ocean waves, barbell imagery and motivational messages, we set out to give the gym one cohesive visual identity. For the Pilates area we created a calmer design language with pastel tones and minimalist figures.\n\nWe delivered dimension-specific artwork, vector drawings, digital application previews and digital files prepared for print production.", bs: "Ilustracijom Posejdona, okeanskim valovima, motivima utega i motivacijskim porukama željeli smo teretani dati cjelovit vizuelni identitet. Za pilates smo osmislili smireniji izraz, s pastelnim tonovima i minimalističkim figurama.\n\nIsporučili smo grafiku prilagođenu dimenzijama, vektorske crteže, digitalne prikaze primjene i digitalne datoteke pripremljene za štampu." },
    kapak: "/atolye/ocean-gym-on-cephe-ust-kat.webp",
    taslak: "",
    sahne: "",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: false,
    gorselNotu: { tr: "Görseller dijital uygulama önizlemeleridir.", en: "Images are digital application previews.", bs: "Slike su digitalni prikazi primjene." },
    kapakEtiketi: { tr: "Dijital önizleme", en: "Digital preview", bs: "Digitalni prikaz" },
    durumMetni: { tr: "Tasarım teslim edildi", en: "Design delivered", bs: "Dizajn isporučen" },
    kunye: [
      { ad: { tr: "Kategori", en: "Category", bs: "Kategorija" }, deger: { tr: "Grafik Tasarım", en: "Graphic Design", bs: "Grafički dizajn" } },
      { ad: { tr: "Sektör", en: "Sector", bs: "Sektor" }, deger: { tr: "Spor & Fitness", en: "Sports & Fitness", bs: "Sport i fitnes" } },
      { ad: { tr: "Yıl", en: "Year", bs: "Godina" }, deger: { tr: "2026", en: "2026", bs: "2026" } },
      { ad: { tr: "Toplam tasarım alanı", en: "Total designed area", bs: "Ukupna površina dizajna" }, deger: { tr: "92,455 m²", en: "92.455 m²", bs: "92,455 m²" } },
    ],
    ihtiyac: {
      tr: "Birbirinden farklı ölçülerdeki dört alanın aynı markaya ait görünmesi, pilates bölümünün ise salonun geri kalanından daha sakin durması.",
      en: "Four areas of different sizes had to read as one brand, while the Pilates area needed a calmer mood than the rest of the gym.",
      bs: "Četiri zone različitih dimenzija trebale su djelovati kao jedan brend, a zona za pilates smirenije od ostatka teretane.",
    },
    cozum: {
      tr: "Cephede Poseidon, dalga ve halter görselleriyle güçlü bir anlatım kurduk; pilates bölümünde pastel tonlara ve sade figürlere geçtik. Her tasarımı kendi alanının ölçüsüne göre hazırladık.",
      en: "We built a bold story on the facade with Poseidon, waves and barbells, then moved to pastel tones and simple figures for Pilates. Each design was prepared to the dimensions of its own area.",
      bs: "Na fasadi smo koristili snažne motive Posejdona, valova i utega, a za pilates pastelne tonove i jednostavne figure. Svaki dizajn je pripremljen prema dimenzijama svoje zone.",
    },
    teslim: {
      tr: "Ölçülere uygun grafik tasarımlar\nVektörel çizimler\nDijital uygulama önizlemeleri\nBaskıya yönelik dosyalar",
      en: "Artwork prepared to size\nVector drawings\nDigital application previews\nFiles prepared for print",
      bs: "Grafika prilagođena dimenzijama\nVektorski crteži\nDigitalni prikazi primjene\nDatoteke pripremljene za štampu",
    },
    hizmetler: ["cam-giydirme-cephe-grafik-tasarimi", "vektorel-cizim", "grafik-tasarim"],
    kapsam: [
      { ad: { tr: "Ön cephe üst kat", en: "Upper front facade", bs: "Prednja fasada, gornji sprat" }, deger: { tr: "1045 × 320 cm", en: "1045 × 320 cm", bs: "1045 × 320 cm" } },
      { ad: { tr: "Ön cephe alt kat", en: "Lower front facade", bs: "Prednja fasada, donji sprat" }, deger: { tr: "1020 × 235 cm", en: "1020 × 235 cm", bs: "1020 × 235 cm" } },
      { ad: { tr: "Sol yan cephe", en: "Left facade", bs: "Lijeva bočna fasada" }, deger: { tr: "800 × 223 cm", en: "800 × 223 cm", bs: "800 × 223 cm" } },
      { ad: { tr: "Pilates bölümü", en: "Pilates area", bs: "Prostor za pilates" }, deger: { tr: "775 × 222 cm, 5 cam paneli", en: "775 × 222 cm, 5 glass panels", bs: "775 × 222 cm, 5 staklenih panela" } },
    ],
    seo: {
      baslik: { tr: "Ocean Gym – Cam Giydirme ve Cephe Grafik Tasarımı", en: "Ocean Gym – Window Graphics & Facade Design", bs: "Ocean Gym – grafika za stakla i fasadu" },
      aciklama: { tr: "Ocean Gym için dört alana özel, toplam 92,455 m² cam giydirme ve cephe grafik tasarımı: Poseidon illüstrasyonu, dalga ve halter görselleri, pilates konsepti.", en: "Window graphics and facade design for four areas of Ocean Gym, 92.455 m² in total: a Poseidon illustration, wave and barbell imagery and a Pilates concept.", bs: "Dizajn grafike za stakla i fasadu u četiri zone teretane Ocean Gym, ukupno 92,455 m²: ilustracija Posejdona, valovi, utezi i koncept za pilates." },
      gorsel: "/atolye/ocean-gym-og.jpg",
    },
    odak: "25% 35%",
    renk: "#2F6FB5",
    boy: "butun",
    medya: [
      {
        tur: "galeri",
        src: "/atolye/ocean-gym-on-cephe-ust-kat.webp",
        aciklama: { tr: "Ön cephe üst kat, Poseidon illüstrasyonu", en: "Upper front facade, Poseidon illustration", bs: "Prednja fasada, gornji sprat, ilustracija Posejdona" },
        alt: { tr: "Ocean Gym üst kat cephesi – Poseidon temalı cam giydirme önizlemesi", en: "Ocean Gym upper front facade – Poseidon-themed window graphics preview", bs: "Ocean Gym, gornji sprat prednje fasade – prikaz grafike za stakla s motivom Posejdona" },
      },
      {
        tur: "galeri",
        src: "/atolye/ocean-gym-on-cephe-alt-kat.webp",
        aciklama: { tr: "Ön cephe alt kat, halter ve dalgalar", en: "Lower front facade, barbell and waves", bs: "Prednja fasada, donji sprat, uteg i valovi" },
        alt: { tr: "Ocean Gym alt kat ön cephesi – halter ve dalga temalı cam giydirme konsepti", en: "Ocean Gym lower front facade – barbell and wave window graphics concept", bs: "Ocean Gym, donji sprat prednje fasade – koncept grafike s utegom i valovima" },
      },
      {
        tur: "galeri",
        src: "/atolye/ocean-gym-pilates-bolumu.webp",
        aciklama: { tr: "Pilates bölümü, beş cam paneli", en: "Pilates area, five glass panels", bs: "Prostor za pilates, pet staklenih panela" },
        alt: { tr: "Ocean Gym pilates bölümü – pastel tonlarda beş panelli cam giydirme konsepti", en: "Ocean Gym Pilates area – five-panel window graphics concept in pastel tones", bs: "Ocean Gym, prostor za pilates – koncept grafike na pet panela u pastelnim tonovima" },
      },
      {
        tur: "galeri",
        src: "/atolye/ocean-gym-sol-yan-cephe.webp",
        aciklama: { tr: "Sol yan cephe, logo ve dalgalar", en: "Left facade, logo and waves", bs: "Lijeva bočna fasada, logo i valovi" },
        alt: { tr: "Ocean Gym sol yan cephesi – marka logosu ve dalga grafikleriyle giriş konsepti", en: "Ocean Gym left facade – entry concept with brand logo and wave graphics", bs: "Ocean Gym, lijeva bočna fasada – koncept ulaza s logom i valovima" },
      },
    ],
    baglantilar: [],
    // R&G ile aynı sıra: eşitlikte ada göre dizilir, Ocean Gym önce gelir.
    sira: 4,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "rg-reklam-filmleri",
    hizmetler: ["ai-reklam-filmleri", "reels-shorts-duzenleme"],
    ad: "R&G",
    tur: "film",
    kategori: "musteri",
    durum: "tamam",
    ilerleme: 100,
    hizmet: {
      tr: "AI reklam videoları",
      en: "AI ad films",
      bs: "AI reklamni filmovi",
    },
    ozet: {
      tr: "R&G kışlık botları için yapay zekâ ile ürettiğimiz reklam filmleri.",
      en: "Ad films we produced with AI for R&G winter boots.",
      bs: "Reklamni filmovi koje smo pomoću AI napravili za zimske čizme R&G.",
    },
    metin: {
      tr: "R&G'nin kışlık botları için 15 saniyelik, dikey reklam filmleri hazırladık. Karlı dağlar, orman ve stüdyo sahneleri yapay zekâ ile üretildi; kurgu, yazılar ve müzik üstüne eklendi.\n\nFilmler Rusça konuşan alıcılara hazırlandı, bu yüzden üzerlerindeki yazılar Rusça.",
      en: "We made 15-second vertical ad films for R&G winter boots. The snowy mountains, forest and studio scenes were generated with AI, then edited with titles and music.\n\nThe films address Russian-speaking buyers, so the on-screen text is in Russian.",
      bs: "Za zimske čizme R&G napravili smo vertikalne reklamne filmove od 15 sekundi. Snježne planine, šuma i studijske scene nastale su pomoću AI, a zatim su dodani montaža, natpisi i muzika.\n\nFilmovi su namijenjeni kupcima koji govore ruski, pa su i natpisi na ruskom.",
    },
    kapak: "/atolye/rg.webp",
    taslak: "",
    sahne: "",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: false,
    gunluk: {
      son: {
        tr: "Kürklü bot filmi",
        en: "The fur-lined boots film",
        bs: "Film o čizmama s krznom",
      },
      asama: {
        tr: "İki film tamamlandı",
        en: "Two films completed",
        bs: "Završena dva filma",
      },
      hedef: BOS_METIN,
      notlar: [
        {
          tarih: "2026-12-23",
          metin: {
            tr: "Kürklü bot filmi tamamlandı.",
            en: "The fur-lined boots film was completed.",
            bs: "Završen je film o čizmama s krznom.",
          },
          gorsel: "/atolye/rg-film-2.webp",
          gorselAciklama: {
            tr: "Filmden bir kare",
            en: "A frame from the film",
            bs: "Kadar iz filma",
          },
        },
        {
          tarih: "2026-12-22",
          metin: {
            tr: "Erkek kışlık bot filmi tamamlandı.",
            en: "The men's winter boots film was completed.",
            bs: "Završen je film o muškim zimskim čizmama.",
          },
          gorsel: "/atolye/rg-film-1.webp",
          gorselAciklama: {
            tr: "Filmden bir kare",
            en: "A frame from the film",
            bs: "Kadar iz filma",
          },
        },
      ],
    },
    odak: "50% 60%",
    renk: "#E8B45A",
    boy: "film",
    medya: [
      {
        tur: "dongu",
        src: "/atolye/rg-1.mp4",
        poster: "/atolye/rg-1.webp",
        aciklama: { tr: "Stüdyo sahnesi", en: "Studio scene", bs: "Studijska scena" },
      },
      {
        tur: "dongu",
        src: "/atolye/rg-2.mp4",
        poster: "/atolye/rg-2.webp",
        aciklama: { tr: "Dağ sahnesi", en: "Mountain scene", bs: "Planinska scena" },
      },
      {
        tur: "dongu",
        src: "/atolye/rg-3.mp4",
        poster: "/atolye/rg-3.webp",
        aciklama: { tr: "Orman sahnesi", en: "Forest scene", bs: "Šumska scena" },
      },
      {
        tur: "film",
        src: "/atolye/rg-film-1.mp4",
        poster: "/atolye/rg-film-1.webp",
        aciklama: {
          tr: "Erkek kışlık bot, 15 saniye",
          en: "Men's winter boots, 15 seconds",
          bs: "Muške zimske čizme, 15 sekundi",
        },
      },
      {
        tur: "film",
        src: "/atolye/rg-film-2.mp4",
        poster: "/atolye/rg-film-2.webp",
        aciklama: {
          tr: "Kürklü bot, 15 saniye",
          en: "Fur-lined boots, 15 seconds",
          bs: "Čizme s krznom, 15 sekundi",
        },
      },
    ],
    baglantilar: [],
    sira: 4,
    vitrin: true,
    yayinda: true,
  },
  {
    slug: "salonkolay",
    hizmetler: ["ozel-yazilim-erp", "urun-tanitim-videosu"],
    ad: "SalonKolay",
    tur: "yazilim",
    kategori: "original",
    durum: "tamam",
    ilerleme: 100,
    hizmet: {
      tr: "Randevu platformu ve mobil uygulama",
      en: "Booking platform and mobile app",
      bs: "Platforma za termine i mobilna aplikacija",
    },
    ozet: {
      tr: "Kuaför ve güzellik salonları için randevu sitesi, yönetim paneli ve mobil uygulama.",
      en: "A booking site, management panel and mobile app for hair and beauty salons.",
      bs: "Stranica za termine, upravljački panel i mobilna aplikacija za frizerske i kozmetičke salone.",
    },
    metin: {
      tr: "SalonKolay'da her salonun kendi sayfası var. Müşteri hizmeti, kişiyi ve saati seçip randevusunu alıyor; salon da günü, takvimi ve kasayı tek panelden yönetiyor.\n\nMobil uygulamada randevu konuşarak eklenebiliyor: \"Yarın ikide Ayşe hanıma saç kesimi\" deyince form kendiliğinden doluyor. Hatırlatma mesajı WhatsApp'ta hazır açılıyor.",
      en: "In SalonKolay every salon has its own page. Customers choose a service, a person and a time to book, while the salon manages its day, calendar and cash from one panel.\n\nIn the mobile app an appointment can be added by voice: say \"a haircut for Ayşe tomorrow at two\" in Turkish and the form fills itself in. Reminder messages open ready to send in WhatsApp.",
      bs: "U platformi SalonKolay svaki salon ima svoju stranicu. Klijent bira uslugu, osobu i vrijeme, a salon dan, kalendar i blagajnu vodi iz jednog panela.\n\nU mobilnoj aplikaciji termin se može dodati govorom: kažete na turskom \"sutra u dva šišanje za Ayşe\" i obrazac se sam popuni. Poruka s podsjetnikom otvara se spremna u WhatsAppu.",
    },
    kapak: "/atolye/salonkolay.webp",
    taslak: "",
    sahne: "/atolye/salonkolay-panel-hafta.webp",
    sahneTaslak: "",
    onizleme: "",
    kapakSahne: false,
    kapakEtiketi: {
      tr: "Ekranlarda örnek veri var",
      en: "Screens show sample data",
      bs: "Ekrani prikazuju probne podatke",
    },
    gorselNotu: {
      tr: "Ekranlardaki randevular, kişiler ve telefonlar örnek veridir.",
      en: "Appointments, people and phone numbers on the screens are sample data.",
      bs: "Termini, osobe i telefoni na ekranima su probni podaci.",
    },
    gunluk: {
      son: {
        tr: "1.0.1 sürümü: WhatsApp ile hatırlatma",
        en: "Version 1.0.1: reminders through WhatsApp",
        bs: "Verzija 1.0.1: podsjetnici putem WhatsAppa",
      },
      asama: {
        tr: "Site ve panel yayında",
        en: "The site and the panel are live",
        bs: "Stranica i panel su objavljeni",
      },
      hedef: BOS_METIN,
      notlar: [
        {
          tarih: "2026-11-25",
          metin: {
            tr: "Mobil uygulama 1.0.1: WhatsApp ile hatırlatma eklendi.",
            en: "Mobile app 1.0.1: reminders through WhatsApp were added.",
            bs: "Mobilna aplikacija 1.0.1: dodani su podsjetnici putem WhatsAppa.",
          },
        },
        {
          tarih: "2026-11-10",
          metin: {
            tr: "Uygulamaya konuşarak ve elle randevu ekleme geldi.",
            en: "Adding appointments by voice and by hand came to the app.",
            bs: "U aplikaciju je došlo dodavanje termina govorom i ručno.",
          },
          gorsel: "/atolye/salonkolay-ses.webp",
          gorselAciklama: {
            tr: "Konuşarak randevu ekleme ekranı, örnek veri",
            en: "Voice appointment screen, sample data",
            bs: "Ekran za dodavanje termina govorom, probni podaci",
          },
        },
        {
          tarih: "2026-11-03",
          metin: {
            tr: "Salon paneli uygulamasının ilk sürümü: bugün, takvim, kasa ve ayarlar.",
            en: "First version of the salon panel app: today, calendar, cash and settings.",
            bs: "Prva verzija aplikacije: danas, kalendar, blagajna i postavke.",
          },
        },
        {
          tarih: "2026-10-30",
          metin: {
            tr: "İngilizce dil, e-posta bildirimi, haftalık ve aylık takvim eklendi.",
            en: "English, email notifications and weekly and monthly calendars were added.",
            bs: "Dodani su engleski jezik, obavještenja e-mailom te sedmični i mjesečni kalendar.",
          },
        },
        {
          tarih: "2026-10-29",
          metin: {
            tr: "İlk sürüm: salon sayfası, randevu akışı ve salon paneli.",
            en: "First version: salon page, booking flow and salon panel.",
            bs: "Prva verzija: stranica salona, tok rezervacije i panel.",
          },
        },
      ],
    },
    odak: "50% 30%",
    renk: "#B5566E",
    boy: "dikey",
    medya: [
      {
        tur: "dongu",
        src: "/atolye/salonkolay-panel-gun.mp4",
        poster: "/atolye/salonkolay-panel-gun.webp",
        aciklama: {
          tr: "Salon panelinde bir gün, örnek veri",
          en: "A day in the salon panel, sample data",
          bs: "Jedan dan u panelu salona, probni podaci",
        },
      },
      {
        tur: "telefon",
        src: "/atolye/salonkolay-uyg.webp",
        aciklama: { tr: "Bugün ekranı", en: "Today screen", bs: "Ekran Danas" },
      },
      {
        tur: "telefon",
        src: "/atolye/salonkolay-ses.webp",
        aciklama: { tr: "Konuşarak randevu", en: "Booking by voice", bs: "Termin govorom" },
      },
      {
        tur: "telefon",
        src: "/atolye/salonkolay-takvim.webp",
        aciklama: { tr: "Takvim", en: "Calendar", bs: "Kalendar" },
      },
      {
        tur: "telefon",
        src: "/atolye/salonkolay-randevu.webp",
        aciklama: {
          tr: "Müşterinin gördüğü randevu sayfası",
          en: "The booking page customers see",
          bs: "Stranica za rezervaciju koju vidi klijent",
        },
      },
      {
        tur: "film",
        src: "/atolye/film-salonkolay.mp4",
        poster: "/atolye/film-salonkolay.webp",
        aciklama: {
          tr: "SalonKolay tanıtım filmi, 30 saniye",
          en: "SalonKolay promo film, 30 seconds, in Turkish",
          bs: "Promotivni film SalonKolay, 30 sekundi, na turskom",
        },
      },
    ],
    baglantilar: [{ ad: "salonkolay.com", url: "https://www.salonkolay.com" }],
    sira: 5,
    vitrin: false,
    yayinda: true,
  },
];
