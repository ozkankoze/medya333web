import type { DilKodu } from "@/lib/diller";
import type { Metin } from "@/lib/atolye";

/** Çevirisi boş bırakılan alan Türkçesiyle görünür, sayfa boş kalmaz. */
export const cevir = (m: Metin, dil: DilKodu) => m[dil] || m.tr;

export const atolyeYolu = (dil: DilKodu, slug = "") =>
  `${dil === "tr" ? "" : `/${dil}`}/atolye${slug ? `/${slug}` : ""}`;

/** Dil seçicinin aynı sayfanın diğer dillerine gitmesi için. */
export const atolyeDilleri = (slug = ""): Record<DilKodu, string> => ({
  tr: atolyeYolu("tr", slug),
  en: atolyeYolu("en", slug),
  bs: atolyeYolu("bs", slug),
});

/** Türkçede yüzde işareti sayıdan önce gelir. */
export const yuzde = (n: number, dil: DilKodu) =>
  dil === "tr" ? `%${n}` : `${n}%`;

export const LOCALE: Record<DilKodu, string> = {
  tr: "tr_TR",
  en: "en_GB",
  bs: "bs_BA",
};

export type GaleriMetni = {
  ac: string;
  kapat: string;
  onceki: string;
  sonraki: string;
  yakinlas: string;
};

type AtolyeSozluk = {
  atolye: string;
  devamBaslik: [string, string];
  devamEtiket: string;
  devamMetin: string;
  tamamBaslik: [string, string];
  tamamEtiket: string;
  tamamMetin: string;
  incele: string;
  tumu: string;
  ilerleme: string;
  hizmet: string;
  durum: string;
  uretiliyor: string;
  tamamlandi: string;
  baglanti: string;
  kapakNotu: string;
  bosBaslik: string;
  bosMetin: string;
  siradaki: string;
  konusBaslik: string;
  konusMetin: string;
  konus: string;
  anaSayfa: string;
  oynat: string;
  durdur: string;
  filmiAc: string;
  kapsam: string;
  ihtiyac: string;
  cozum: string;
  teslim: string;
  galeri: GaleriMetni;
  /** Grafik tasarım işlerinin sonundaki teklif çağrısı. */
  grafikKonus: { baslik: string; metin: string; dugme: string };
  meta: { baslik: string; aciklama: string };
};

export const ATOLYE_SOZLUK: Record<DilKodu, AtolyeSozluk> = {
  tr: {
    atolye: "Açık Atölye",
    devamBaslik: ["Şu anda", "üretiyoruz."],
    devamEtiket: "Devam eden işlerimiz",
    devamMetin:
      "Web sitesi, özel yazılım, mobil uygulama, oyun ve yapay zekâ ile reklam filmi üretiyoruz. Atölyenin kapısı açık: işler bitmeden de görebilirsiniz.",
    tamamBaslik: ["Fikirden", "gerçeğe."],
    tamamEtiket: "Yeni tamamlanan işlerimiz",
    tamamMetin: "Tezgâhtan yeni çıkan, bugün kullanılan ve izlenen işler.",
    incele: "Projeyi incele",
    tumu: "Atölyedeki bütün işler",
    ilerleme: "İlerleme",
    hizmet: "Hizmet",
    durum: "Durum",
    uretiliyor: "Üretiliyor",
    tamamlandi: "Tamamlandı",
    baglanti: "Bağlantı",
    kapakNotu:
      "Kapak, bu proje için hazırladığımız bir sahnedir; ürün ekranı değildir.",
    bosBaslik: "Ekranlar henüz kapalı.",
    bosMetin:
      "Proje görüntüleri paylaşıma açıldığında bu sayfada yayınlanacak.",
    siradaki: "Sıradaki proje",
    konusBaslik: "Sıradaki iş sizinki olsun.",
    konusMetin: "Aklınızdaki projeyi yazın, nasıl yapılacağını birlikte konuşalım.",
    konus: "WhatsApp'tan yazın",
    anaSayfa: "Ana sayfa",
    oynat: "Videoyu oynat",
    durdur: "Videoyu durdur",
    filmiAc: "Filmi sesli izle",
    kapsam: "Proje kapsamı",
    ihtiyac: "Müşterinin ihtiyacı",
    cozum: "Uyguladığımız çözüm",
    teslim: "Teslim edilenler",
    galeri: { ac: "Büyüt", kapat: "Kapat", onceki: "Önceki görsel", sonraki: "Sonraki görsel", yakinlas: "Yakınlaştır ya da uzaklaştır" },
    grafikKonus: {
      baslik: "İşletmeniz için benzer bir tasarım mı düşünüyorsunuz?",
      metin: "Cephenizin fotoğrafını ve yaklaşık ölçülerini yazın. Grafik tasarımı ve baskıya yönelik dijital dosyaları hazırlayalım.",
      dugme: "Teklif Al",
    },
    meta: {
      baslik: "Açık Atölye: Devam Eden ve Yeni Tamamlanan Projeler",
      aciklama:
        "Medya 333'ün şu anda ürettiği web sitesi, yazılım, mobil uygulama ve oyun projeleri ile yeni tamamladığı işler. İlerleme oranlarını ve gerçek ekranları inceleyin.",
    },
  },
  en: {
    atolye: "Open Studio",
    devamBaslik: ["In the making,", "right now."],
    devamEtiket: "Work in progress",
    devamMetin:
      "We make websites, custom software, mobile apps, games and AI ad films. The studio door is open, so you can see the work before it is finished.",
    tamamBaslik: ["From idea", "to reality."],
    tamamEtiket: "Recently completed",
    tamamMetin: "Fresh off the bench, and already being used and watched.",
    incele: "View project",
    tumu: "All work in the studio",
    ilerleme: "Progress",
    hizmet: "Service",
    durum: "Status",
    uretiliyor: "In production",
    tamamlandi: "Completed",
    baglanti: "Link",
    kapakNotu:
      "The cover is a scene we made for this project. It is not a product screen.",
    bosBaslik: "Screens are still under wraps.",
    bosMetin: "Project images will be published here once they can be shared.",
    siradaki: "Next project",
    konusBaslik: "Let the next one be yours.",
    konusMetin: "Tell us what you have in mind and we will work out how to build it.",
    konus: "Message us on WhatsApp",
    anaSayfa: "Home",
    oynat: "Play video",
    durdur: "Pause video",
    filmiAc: "Watch the film with sound",
    kapsam: "Project scope",
    ihtiyac: "What the client needed",
    cozum: "What we did",
    teslim: "What we delivered",
    galeri: { ac: "Enlarge", kapat: "Close", onceki: "Previous image", sonraki: "Next image", yakinlas: "Zoom in or out" },
    grafikKonus: {
      baslik: "Need a similar design for your business?",
      metin: "Send us a photo of your facade and its approximate dimensions. We will prepare the graphic design and the digital files for print production.",
      dugme: "Request a Quote",
    },
    meta: {
      baslik: "Open Studio: Projects in Progress and Recently Completed",
      aciklama:
        "Websites, software, mobile apps and games Medya 333 is building right now, plus recently completed work. See real progress and real screens.",
    },
  },
  bs: {
    atolye: "Otvorena radionica",
    devamBaslik: ["Upravo sada", "stvaramo."],
    devamEtiket: "Projekti u izradi",
    devamMetin:
      "Izrađujemo web stranice, softver po mjeri, mobilne aplikacije, igre i AI reklamne filmove. Vrata radionice su otvorena: radove možete vidjeti i prije nego što budu gotovi.",
    tamamBaslik: ["Od ideje", "do stvarnosti."],
    tamamEtiket: "Nedavno završeni radovi",
    tamamMetin: "Radovi koji su tek izašli iz radionice i već su u upotrebi.",
    incele: "Pogledajte projekat",
    tumu: "Svi radovi u radionici",
    ilerleme: "Napredak",
    hizmet: "Usluga",
    durum: "Status",
    uretiliyor: "U izradi",
    tamamlandi: "Završeno",
    baglanti: "Link",
    kapakNotu:
      "Naslovna slika je scena koju smo napravili za ovaj projekat, a ne prikaz proizvoda.",
    bosBaslik: "Ekrani su još uvijek zatvoreni.",
    bosMetin:
      "Slike projekta bit će objavljene ovdje kada ih budemo mogli podijeliti.",
    siradaki: "Sljedeći projekat",
    konusBaslik: "Neka sljedeći bude vaš.",
    konusMetin: "Napišite nam šta imate na umu, pa ćemo zajedno dogovoriti izradu.",
    konus: "Pišite nam na WhatsApp",
    anaSayfa: "Početna",
    oynat: "Pokreni video",
    durdur: "Zaustavi video",
    filmiAc: "Pogledajte film sa zvukom",
    kapsam: "Obim projekta",
    ihtiyac: "Šta je klijentu trebalo",
    cozum: "Naše rješenje",
    teslim: "Šta smo isporučili",
    galeri: { ac: "Uvećaj", kapat: "Zatvori", onceki: "Prethodna slika", sonraki: "Sljedeća slika", yakinlas: "Uvećaj ili umanji" },
    grafikKonus: {
      baslik: "Trebate sličan dizajn za svoj biznis?",
      metin: "Pošaljite nam fotografiju fasade i približne dimenzije. Pripremit ćemo grafički dizajn i digitalne datoteke za štampu.",
      dugme: "Zatražite ponudu",
    },
    meta: {
      baslik: "Otvorena radionica: projekti u izradi i završeni radovi",
      aciklama:
        "Web stranice, softver, mobilne aplikacije i igre koje Medya 333 upravo izrađuje, uz nedavno završene radove. Pogledajte stvarni napredak i ekrane.",
    },
  },
};
