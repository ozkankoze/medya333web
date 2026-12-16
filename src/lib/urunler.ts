/**
 * FUAR DEMO KATALOĞU — ürün verisi.
 *
 * Hem sayfa içindeki interaktif demo (KatalogDemo) hem de QR ile açılan
 * bağımsız mobil katalog sayfası (/fuar-cozumleri/katalog) bu veriyi kullanır.
 *
 * ⚠️ TAMAMEN TEMSİLİDİR. Ürünler örnektir, hiçbir gerçek firmaya ait değildir;
 *    "teklif oluştur" hiçbir e-posta göndermez, gerçek bir talep oluşturmaz.
 *    Bu, müşteri projelerinde kurulan sistemin bir önizlemesidir.
 *
 * Görseller: public/fuar/urunler/<kod>.webp  (küçük harf). Dosya yoksa kart
 * markalı bir yedek görsele düşer — kırık görsel çıkmaz.
 */

export type Urun = {
  kod: string;
  ad: string;
  kategori: Kategori;
  ozet: string;
  ozellikler: [string, string][];
  /** public/fuar/urunler/ içindeki görsel (yoksa yedek karo gösterilir). */
  img: string;
};

export const KATEGORILER = [
  "Endüstriyel ekipman",
  "Yangın güvenlik sistemleri",
  "Pompa ve vana sistemleri",
  "Makine yedek parçaları",
] as const;

export type Kategori = (typeof KATEGORILER)[number];

const g = (kod: string) => `/fuar/urunler/${kod.toLowerCase()}.webp`;

export const URUNLER: Urun[] = [
  {
    kod: "END-1200",
    ad: "Redüktörlü Motor",
    kategori: "Endüstriyel ekipman",
    ozet: "Konveyör ve karıştırıcı hatları için flanşlı redüktörlü motor.",
    ozellikler: [
      ["Güç", "7,5 kW"],
      ["Devir", "1450 rpm"],
      ["Koruma", "IP55"],
      ["Gövde", "Döküm"],
    ],
    img: g("END-1200"),
  },
  {
    kod: "PV-90",
    ad: "Santrifüj Pompa",
    kategori: "Pompa ve vana sistemleri",
    ozet: "Temiz su ve proses sıvıları için uçtan emişli santrifüj pompa.",
    ozellikler: [
      ["Debi", "50 m³/h"],
      ["Basma", "32 m"],
      ["Güç", "5,5 kW"],
      ["Bağlantı", "DN65"],
    ],
    img: g("PV-90"),
  },
  {
    kod: "YG-480",
    ad: "Yangın Dolabı",
    kategori: "Yangın güvenlik sistemleri",
    ozet: "Bina içi yangın müdahalesi için hortumlu yangın dolabı.",
    ozellikler: [
      ["Hortum", "30 m"],
      ["Çap", "2″"],
      ["Malzeme", "Paslanmaz"],
      ["Standart", "TS EN 671-1"],
    ],
    img: g("YG-480"),
  },
  {
    kod: "PV-150",
    ad: "Kelebek Vana",
    kategori: "Pompa ve vana sistemleri",
    ozet: "Akış kontrolü için merkezi geçişli, volanlı kelebek vana.",
    ozellikler: [
      ["Çap", "DN150"],
      ["Basınç", "PN16"],
      ["Gövde", "Döküm"],
      ["Sızdırmazlık", "EPDM"],
    ],
    img: g("PV-150"),
  },
  {
    kod: "END-860",
    ad: "Frekans İnvertörü",
    kategori: "Endüstriyel ekipman",
    ozet: "Değişken hız kontrolü için vektör kontrollü frekans sürücüsü.",
    ozellikler: [
      ["Güç", "11 kW"],
      ["Giriş", "3x380 V"],
      ["Kontrol", "Vektör"],
      ["Soğutma", "Fanlı"],
    ],
    img: g("END-860"),
  },
  {
    kod: "YG-220",
    ad: "Optik Duman Dedektörü",
    kategori: "Yangın güvenlik sistemleri",
    ozet: "Erken uyarı için adreslenebilir optik duman dedektörü.",
    ozellikler: [
      ["Tip", "Optik"],
      ["Besleme", "24 V DC"],
      ["Alan", "60 m²"],
      ["Sertifika", "CE"],
    ],
    img: g("YG-220"),
  },
  {
    kod: "END-540",
    ad: "Modüler Konveyör Bandı",
    kategori: "Endüstriyel ekipman",
    ozet: "Üretim hatları için modüler taşıma konveyör bandı.",
    ozellikler: [
      ["Genişlik", "800 mm"],
      ["Hız", "0,5 m/s"],
      ["Taşıma", "120 kg/m"],
    ],
    img: g("END-540"),
  },
  {
    kod: "PV-45",
    ad: "Dişli Pompa",
    kategori: "Pompa ve vana sistemleri",
    ozet: "Yüksek viskoziteli akışkanlar için dişli pompa.",
    ozellikler: [
      ["Debi", "12 m³/h"],
      ["Viskozite", "1000 cSt"],
      ["Sızdırmazlık", "Mekanik"],
    ],
    img: g("PV-45"),
  },
  {
    kod: "YG-700",
    ad: "Temiz Gazlı Söndürme Tüpü",
    kategori: "Yangın güvenlik sistemleri",
    ozet: "Sunucu ve pano odaları için otomatik temiz gazlı söndürme tüpü.",
    ozellikler: [
      ["Hacim", "40 L"],
      ["Gaz", "Temiz gaz"],
      ["Tetik", "Elektriksel"],
    ],
    img: g("YG-700"),
  },
  {
    kod: "MYP-55",
    ad: "Bilyalı Rulman",
    kategori: "Makine yedek parçaları",
    ozet: "Çift taraflı sızdırmaz, sabit bilyalı rulman.",
    ozellikler: [
      ["Tip", "6205-2RS"],
      ["İç çap", "25 mm"],
      ["Dış çap", "52 mm"],
    ],
    img: g("MYP-55"),
  },
  {
    kod: "MYP-120",
    ad: "Hidrolik Keçe",
    kategori: "Makine yedek parçaları",
    ozet: "Hidrolik silindirler için mil keçesi.",
    ozellikler: [
      ["Ölçü", "50×65×8"],
      ["Malzeme", "NBR"],
      ["Sıcaklık", "-30/+100 °C"],
    ],
    img: g("MYP-120"),
  },
  {
    kod: "MYP-310",
    ad: "V Kayış",
    kategori: "Makine yedek parçaları",
    ozet: "Güç aktarımı için dar profilli V kayış.",
    ozellikler: [
      ["Profil", "SPB"],
      ["Boy", "2000 mm"],
      ["Malzeme", "Kauçuk"],
    ],
    img: g("MYP-310"),
  },
];

/** İlk görünümde gösterilecek ürün sayısı (gerisi "daha fazla" ile açılır). */
export const ILK_GORUNUM = 6;
