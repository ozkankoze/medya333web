import type { HizmetKodu } from "@/lib/hizmetler";

/**
 * HİZMET SAYFALARININ AYRINTILI İÇERİĞİ (TÜRKÇE)
 *
 * `hizmetler.ts` içindeki beş ana hizmet ana sayfanın sekmeleridir. Buradaki
 * sayfalar ise tek bir ihtiyacı arayan kişiye cevap veren bağımsız
 * sayfalardır: /hizmetler/<slug>.
 *
 * ⚠️ BASKI, TABELA ÜRETİMİ, MONTAJ VE KAMERA ÇEKİMİ YAPMIYORUZ. Grafik ve
 *    video işleri dijital dosya olarak teslim edilir; metinler buna göre yazılır.
 * ⚠️ Yayımlanabilir referansı olmayan hizmette `referansNotu` bunu açıkça söyler.
 * ⚠️ Fiyat, süre ve revizyon sayısı yalnızca sitede zaten yayımlananlarla
 *    aynı olmalı (web siteleri için). Grafik ve videoda teklifte yazılır.
 */

export type SoruCevap = { q: string; a: string };
export type Adim = { ad: string; metin: string };
export type Bolum = { baslik: string; metin: string[] };

export type EkIcerik = {
  /** Arama niyetine cevap veren, sayfaya özel bölümler. */
  bolumler: Bolum[];
  surec: Adim[];
  teslim: string[];
  sss: SoruCevap[];
  /** İlgili blog yazılarının adresleri. Yayında olmayan yazı listelenmez. */
  yazilar: string[];
  /** İlgili öteki hizmetler (slug). */
  ilgili: string[];
};

export type HizmetSayfasi = EkIcerik & {
  slug: string;
  grup: "web" | "grafik" | "video";
  ad: string;
  /** /hizmetler listesinde görünen tek cümle. */
  kisa: string;
  seoBaslik: string;
  seoAciklama: string;
  h1: string;
  giris: string;
  kapsam: string[];
  /** Kapsamda olmayan işler; müşteri baştan bilsin. */
  haric?: string;
  /** Yayındaki siteler (`projects.ts` başlığı) ve atölye projeleri (slug). */
  referanslar: { siteler?: string[]; atolye?: string[] };
  referansNotu?: string;
  /** WhatsApp'ta hazır gelen mesaj. */
  mesaj: string;
};

export const GRUPLAR = {
  web: "Web sitesi ve görünürlük",
  grafik: "Grafik tasarım",
  video: "Video ve kurgu",
} as const;

const DIJITAL =
  "Baskı, üretim ve montaj yapmıyoruz. Dosyayı, işi yapacak firmanın istediği biçimde hazırlayıp teslim ediyoruz.";
const CEKIMSIZ =
  "Kamera çekimi yapmıyoruz. Elinizdeki görüntülerle, ürün fotoğraflarıyla ya da yapay zekâ ile üretilen sahnelerle çalışıyoruz.";

export const hizmetSayfalari: HizmetSayfasi[] = [
  /* ------------------------------ WEB ------------------------------ */
  {
    slug: "kurumsal-web-tasarim",
    grup: "web",
    ad: "Kurumsal Web Tasarım",
    kisa: "Firmanızı tanımayan birine ne yaptığınızı anlatan, sıfırdan yazılan site.",
    seoBaslik: "Kurumsal Web Tasarım: Kapsam, Süre ve Fiyat",
    seoAciklama:
      "Kurumsal web sitesi yaptırırken neler dahil, ne kadar sürer, fiyatı ne belirler? Hazır tema kullanmadan yazdığımız sitelerden gerçek örneklerle.",
    h1: "Kurumsal web tasarım",
    giris:
      "Kurumsal sitenin tek bir işi var: sizi ilk kez duyan birinin birkaç dakika içinde ne yaptığınızı anlaması ve size ulaşması. Siteyi bu yolculuğa göre kuruyor, tasarımını ve kodunu firmanız için sıfırdan yazıyoruz.",
    bolumler: [
      {
        baslik: "Hangi firma için doğru seçim?",
        metin: [
          "Satışı telefonla, toplantıyla ya da teklifle kapanan firmalar için: üretici, hizmet firması, restoran, danışmanlık, mağaza zinciri. Müşteri sitede ödeme yapmıyor, ama sizi seçmeden önce siteye bakıyor.",
          "Ürünü sepete ekletip ödeme almak istiyorsanız kurumsal site yetmez, e-ticaret kurulumuna bakmanız gerekir. Yüzlerce ürününüz var ama fiyatı teklifle veriyorsanız ikisinin arası olan ürün kataloğu ve teklif sepeti daha uygundur.",
        ],
      },
      {
        baslik: "Kurumsal web tasarım fiyatını ne belirler?",
        metin: [
          "Dört kalem: sayfa türü sayısı, dil sayısı, içeriğin hazır olup olmaması ve özel işlevler. On sayfalık bir sitede sayfaların hepsi aynı düzendeyse iş küçüktür; beş sayfanın beşi de ayrı tasarım istiyorsa büyüktür.",
          "Bu yüzden sayfada tek bir rakam yazmıyoruz. Kısa bir görüşmeden sonra kapsamı yazılı çıkarıyor, fiyatı o kapsama veriyoruz. Alan adı ve hosting ilk yıl fiyatın içindedir, ikinci yıldan itibaren yılda 100 USD'dir.",
        ],
      },
    ],
    kapsam: [
      "Sayfa planı ve menü yapısı",
      "Firmaya özel tasarım, hazır tema yok",
      "Mobil, tablet ve masaüstü uyumu",
      "Temel SEO: başlıklar, açıklamalar, site haritası, yapılandırılmış veri",
      "WhatsApp, telefon, e-posta ve form bağlantıları",
      "İlk yıl alan adı ve hosting",
    ],
    surec: [
      { ad: "Görüşme", metin: "Ne sattığınızı, müşterinizin sizi nasıl bulduğunu ve sitede ne yapmasını istediğinizi konuşuyoruz." },
      { ad: "Plan", metin: "Hangi sayfaların olacağını ve her sayfanın hangi soruya cevap vereceğini yazılı çıkarıyoruz." },
      { ad: "Tasarım ve kod", metin: "Siteyi canlı bir önizleme adresinde kuruyoruz. Düzeltmeleri gerçek ekranda görerek istiyorsunuz." },
      { ad: "Yayın", metin: "Onayınızdan sonra alan adınıza bağlıyor, site haritasını Google Search Console'a bildiriyoruz." },
    ],
    teslim: [
      "Kendi alan adınızda yayında olan site",
      "Bütün sayfaların mobil ve masaüstü sürümü",
      "Arama motorları için başlık, açıklama ve site haritası",
      "Kullanım anlatımı",
    ],
    referanslar: {
      siteler: ["Bey Perde", "Sunpide", "Gazi Efendi Baklava", "Eren Mobilya"],
      atolye: ["sunpide", "maison-azelia"],
    },
    sss: [
      { q: "Kurumsal site ne kadar sürede biter?", a: "Metinler ve görseller hazırsa 2 ile 7 gün. Süreyi en çok uzatan şey kod değil, içeriğin beklenmesidir." },
      { q: "Metinleri kim yazıyor?", a: "Elinizde varsa düzenliyoruz. Yoksa görüşmede anlattıklarınızdan taslak çıkarıyoruz, siz doğruluğunu onaylıyorsunuz. Bilmediğimiz bir belgeyi ya da rakamı metne eklemiyoruz." },
      { q: "Kaç revizyon hakkım var?", a: "Web sitelerinde sınır koymuyoruz, siz onaylayana kadar düzeltiyoruz. Baştaki kapsamın dışında yeni bir bölüm istenirse ayrıca konuşuyoruz." },
      { q: "Mevcut sitemi yenilersem Google sıralamam gider mi?", a: "Eski adresler yenilerine 301 ile yönlendirilirse risk küçülür. Yenilemeden önce mevcut adresleri ve arama alan sayfaları listeliyoruz." },
    ],
    yazilar: ["web-sitesi-yaptirmak-rehber", "site-yenileme-seo", "web-sitesi-hizi-3-saniye"],
    ilgili: ["e-ticaret-sitesi", "cok-dilli-ihracat-web-sitesi", "seo-hizmetleri"],
    mesaj: "Merhaba Medya 333, kurumsal web sitesi için yazıyorum.",
  },
  {
    slug: "e-ticaret-sitesi",
    grup: "web",
    ad: "E-Ticaret Sitesi Geliştirme",
    kisa: "Ürünün aranıp bulunduğu, sepetin ya da teklif listesinin çalıştığı mağaza.",
    seoBaslik: "E-Ticaret Sitesi Yaptırmak: Mağaza ve Katalog",
    seoAciklama:
      "Ürün arama, filtre, sepet, ödeme veya teklif listesi olan e-ticaret siteleri. Yayındaki mağaza ve ürün kataloğu projelerimizi inceleyin.",
    h1: "E-ticaret sitesi geliştirme",
    giris:
      "Mağazada para kazandıran şey ana sayfa değil, ürünün bulunmasıdır. Önce ürün verinizi düzenliyor, sonra aramayı, filtreyi ve satın alma yolunu o veriye göre kuruyoruz.",
    bolumler: [
      {
        baslik: "Sepet mi, teklif listesi mi?",
        metin: [
          "Fiyatı belli olan ve tek tek satılan üründe sepet ve ödeme gerekir. Kurumsal alıcıya toplu satış yapıyorsanız alıcı çoğu zaman kartla ödemez; listesini hazırlar, teklif ister. Bu durumda teklif sepeti daha doğru çalışır.",
          "İş güvenliği ve filtre sektöründe kurduğumuz sitelerde ikinci yolu seçtik: alıcı ürünleri listeye ekliyor, liste WhatsApp ya da form üzerinden satış ekibine gidiyor.",
        ],
      },
      {
        baslik: "Ürün aramasını neden baştan planlıyoruz?",
        metin: [
          "Teknik ürün alan kişi ürün adını değil kodunu yazar. Kod, muadil kod ve ölçü bilgisi ürün kaydında ayrı alanlarda durmuyorsa arama kutusu işe yaramaz. Ürün listenizi ilk hafta bu gözle inceliyoruz.",
        ],
      },
    ],
    kapsam: [
      "Ürün, kategori ve özellik yapısı",
      "Kod, ad ve özellikle arama; filtreleme",
      "Sepet ve ödeme ya da teklif listesi",
      "Excel veya CSV'den toplu ürün aktarımı",
      "Ürün başına ayrı adres, başlık ve ürün şeması",
      "Yönetim paneli",
    ],
    haric:
      "Sanal POS başvurusunu firmanız adına siz yaparsınız; bankanın ya da ödeme kuruluşunun verdiği bilgilerle entegrasyonu biz kurarız.",
    surec: [
      { ad: "Ürün verisi", metin: "Listenizi alıyor, eksik ve tekrar eden kayıtları, kategori yapısını birlikte netleştiriyoruz." },
      { ad: "Satın alma yolu", metin: "Ürünü bulmaktan siparişe ya da teklife kadar her ekranı planlıyoruz." },
      { ad: "Kurulum", metin: "Tasarımı, paneli ve arama yapısını kuruyor, ürünleri toplu aktarıyoruz." },
      { ad: "Deneme siparişi", metin: "Yayından önce gerçek ürünlerle baştan sona sipariş ve teklif deniyoruz." },
    ],
    teslim: [
      "Yayında mağaza ya da ürün kataloğu",
      "Ürün ekleyip fiyat değiştirebildiğiniz panel",
      "Aktarılmış ürün listesi",
      "Sipariş veya teklif bildirimi",
      "Kullanım anlatımı",
    ],
    referanslar: {
      siteler: ["Lockout Turkey", "Oto Center Market", "Sofilx Filtre", "KKD Markt", "Köse İş Güvenliği"],
    },
    sss: [
      { q: "Kaç ürüne kadar çalışır?", a: "Üst sınırı ürün sayısı değil verinin düzeni belirler. Ürün sayısı arttıkça arama ve filtrenin önemi artar, bunu baştan planlıyoruz." },
      { q: "Pazaryerinde satıyorum, kendi siteme gerek var mı?", a: "Pazaryeri hazır trafik verir ama müşteri bilgisi sizde kalmaz. İkisi birlikte yürüyebilir. Artıları ve eksileri e-ticaret yazımızda anlattık." },
      { q: "Fiyatları gizleyebilir miyim?", a: "Evet. Fiyat yerine teklif düğmesi koyabilir ya da fiyatı yalnızca giriş yapan bayilere gösterebiliriz." },
      { q: "Ürün fotoğrafım yok, ne yapmalıyım?", a: "Fotoğraf çekimi yapmıyoruz. Üreticinizin görsellerini kullanma izni varsa onları düzenleyip aynı ölçüye getiriyoruz." },
    ],
    yazilar: ["e-ticaret-sitesi-kurmak", "yedek-parca-e-ticaret-sitesi", "kose-is-guvenligi-eked-loto-katalog"],
    ilgili: ["kurumsal-web-tasarim", "ozel-yazilim-erp", "seo-hizmetleri"],
    mesaj: "Merhaba Medya 333, e-ticaret sitesi için yazıyorum.",
  },
  {
    slug: "cok-dilli-ihracat-web-sitesi",
    grup: "web",
    ad: "Çok Dilli İhracat Web Sitesi",
    kisa: "Yabancı alıcının kendi dilinde aradığında bulduğu, teklif isteyebildiği site.",
    seoBaslik: "Çok Dilli Web Sitesi: İhracat Yapan Firmalar",
    seoAciklama:
      "Çeviri eklentisi değil, her dil için ayrı adres ve ayrı arama başlığı. İhracat yapan firmalar için çok dilli web sitesi kurulumu ve örnekler.",
    h1: "Çok dilli ihracat web sitesi",
    giris:
      "Yabancı alıcı firmanızın adını bilmez, ürünün kendi dilindeki adını arar. Bu yüzden her dili ayrı adreste, o ülkede kullanılan ürün adıyla kuruyoruz.",
    bolumler: [
      {
        baslik: "Çeviri eklentisi neden yetmiyor?",
        metin: [
          "Tarayıcıda anlık çeviren eklentilerin ürettiği metin çoğu zaman ayrı bir adreste durmaz. Arama motoru yalnızca Türkçe sayfayı görür, yabancı alıcı da sizi bulamaz.",
          "Biz her dil için ayrı adres açıyor, sayfaları hreflang etiketiyle birbirine bağlıyoruz. Böylece Google hangi ülkedeki kişiye hangi dili göstereceğini biliyor.",
        ],
      },
      {
        baslik: "İhracat alıcısı sitede ne arar?",
        metin: [
          "Üretici mi aracı mı olduğunuzu, minimum sipariş miktarını, teslim şeklini, belgelerinizi ve kiminle yazışacağını. Bu bilgiler sizde varsa ilk ekrana yaklaştırıyoruz; yoksa sayfaya yazmıyoruz.",
          "Saat farkı da hesaba girer. Alıcı gece yazdığında cevap bekleyen bir form ve WhatsApp bağlantısı, telefondan daha çok iş görür.",
        ],
      },
    ],
    kapsam: [
      "Dil başına ayrı adres ve menü",
      "hreflang ve dil başına canonical ayarı",
      "Ürün adlarının hedef pazardaki karşılıkları",
      "Teklif formu ve WhatsApp yönlendirmesi",
      "Teknik föy ve katalog indirme alanı",
      "Dil değiştirici",
    ],
    haric:
      "Yeminli ya da hukuki çeviri yapmıyoruz. Teknik metinlerin son okumasını, dili bilen bir çalışanınızın ya da çevirmeninizin yapmasını istiyoruz.",
    surec: [
      { ad: "Pazar", metin: "Hangi ülkeye, hangi ürünü, kime sattığınızı netleştiriyoruz." },
      { ad: "Terim listesi", metin: "Ürün adlarının her dildeki karşılığını çıkarıyor, size onaylatıyoruz." },
      { ad: "Kurulum", metin: "Siteyi tek panelden yönetilen çok dilli yapıda kuruyoruz." },
      { ad: "Kontrol", metin: "Dil bağlantılarını ve her dilde teklif formunu tek tek deniyoruz." },
    ],
    teslim: [
      "Her dil için yayında sayfalar",
      "Onayladığınız terim listesi",
      "Dillere göre site haritası",
      "Dil bilgisini de taşıyan teklif formu",
    ],
    referanslar: { siteler: ["Bey Perde", "Next Stop Network"] },
    referansNotu:
      "Şu an baktığınız sitenin de Türkçe, İngilizce ve Boşnakça sürümleri var; dil değiştiriciyle deneyebilirsiniz.",
    sss: [
      { q: "Kaç dille başlamalıyım?", a: "Genelde Türkçe ve İngilizce yeterli bir başlangıçtır. Üçüncü dili, o pazardan gerçekten talep geldiğinde eklemek daha doğru." },
      { q: "Sağdan sola yazılan dilleri destekliyor musunuz?", a: "Arapça gibi dillerde yalnızca metin değil bütün düzen aynalanır. Teknik olarak yapılabilir, kapsama ayrı kalem olarak yazılır." },
      { q: "Mevcut Türkçe siteme dil ekleyebilir misiniz?", a: "Sitenin altyapısına bağlı. Bakıp söylüyoruz: bazen eklemek mümkün, bazen yeniden kurmak daha ucuza geliyor." },
      { q: "Çeviriyi yapay zekâ ile mi yapıyorsunuz?", a: "Taslakta kullanabiliyoruz, ama kontrol edilmemiş makine çevirisini yayına almıyoruz." },
    ],
    yazilar: ["ihracat-cok-dilli-web-sitesi", "yapay-zeka-aramasinda-gorunmek"],
    ilgili: ["kurumsal-web-tasarim", "e-ticaret-sitesi", "katalog-brosur-tasarimi"],
    mesaj: "Merhaba Medya 333, çok dilli ihracat sitesi için yazıyorum.",
  },
  {
    slug: "seo-hizmetleri",
    grup: "web",
    ad: "SEO Hizmetleri",
    kisa: "Önce ölçüm, sonra teknik düzeltme ve içerik. Sıra garantisi yok.",
    seoBaslik: "SEO Hizmeti: Teknik Analiz, İçerik ve Ölçüm",
    seoAciklama:
      "Search Console verinize bakarak başlayan SEO çalışması: teknik düzeltme, sayfa planı, içerik ve ölçüm. Sıralama garantisi vermiyoruz, nedenini anlatıyoruz.",
    h1: "SEO hizmetleri",
    giris:
      "SEO'ya kelime listesiyle değil, sitenizin bugünkü verisiyle başlıyoruz. Google sizi hangi aramada gösteriyor, hangi sayfa dizine girmemiş, ziyaretçi nerede vazgeçiyor: önce bunları görüyoruz.",
    bolumler: [
      {
        baslik: "Neden sıralama garantisi vermiyoruz?",
        metin: [
          "Sıralamaya Google karar verir ve kimseye önceden yer satmaz. Garanti veren teklif çoğu zaman kimsenin aramadığı bir kelimeyi garanti eder.",
          "Biz yapılan işi ve ölçümü taahhüt ediyoruz: hangi sayfada neyin değiştiği, değişiklikten önceki ve sonraki gösterim, tıklama ve ortalama konum.",
        ],
      },
      {
        baslik: "İşin üç parçası",
        metin: [
          "Teknik taraf, sayfalarınızın taranıp dizine girebilmesidir. İçerik tarafı, müşterinizin sorduğu soruya cevap veren bir sayfanın gerçekten var olmasıdır. Güven tarafı ise başka sitelerin ve müşterilerinizin sizden söz etmesidir; bunu satın almanızı önermiyoruz.",
          "Yeni sitelerde ilk ikisi hızlı düzelir, üçüncüsü zaman ister. İlk aylarda sonuç görülmeyebileceğini baştan söylüyoruz.",
        ],
      },
    ],
    kapsam: [
      "Teknik analiz: dizin, hız, yönlendirme, canonical, site haritası",
      "Search Console sorgu ve sayfa incelemesi",
      "Anahtar kelimelerin sayfalara dağıtılması",
      "Başlık, açıklama ve iç bağlantı düzeni",
      "Yapılandırılmış veri (şema)",
      "Hizmet sayfası ve blog içerik planı",
    ],
    haric: "Bağlantı satın alma, sahte yorum ve otomatik çoğaltılmış sayfa üretimi yapmıyoruz.",
    surec: [
      { ad: "Erişim", metin: "Search Console ve varsa Analytics için bize görüntüleme yetkisi veriyorsunuz; şifrenizi istemiyoruz." },
      { ad: "Analiz raporu", metin: "Sorunları önem sırasına diziyor, hangisinin neden önemli olduğunu yazıyoruz." },
      { ad: "Düzeltme", metin: "Önce dizine girmeyi engelleyenleri, sonra başlık ve içerik sorunlarını gideriyoruz." },
      { ad: "Ölçüm", metin: "Değişiklikleri tarihle not ediyor, sonraki dönemle karşılaştırıyoruz." },
    ],
    teslim: [
      "Önem sırasına dizilmiş analiz raporu",
      "Anahtar kelime ve sayfa eşleştirmesi",
      "Yapılan düzeltmelerin listesi",
      "Dönemsel ölçüm özeti",
    ],
    referanslar: { siteler: ["Köse İş Güvenliği", "Locksan Safety", "Sofilx Filtre"] },
    referansNotu:
      "Bu siteleri arama motorlarına uygun yapıda kurduk. Müşterilerimize ait trafik ve sıralama verilerini burada paylaşmıyoruz.",
    sss: [
      { q: "SEO ne kadar sürede sonuç verir?", a: "Teknik düzeltmeler Google sayfayı yeniden tarayınca etki eder. Rekabetli kelimelerde aylar sürebilir; kesin süre veren birine temkinli yaklaşın." },
      { q: "Başka bir firmanın yaptığı siteye SEO yapıyor musunuz?", a: "Sitede değişiklik yapabilecek erişim varsa evet. Kapalı bir altyapıdaysa neyin yapılamayacağını analizde yazıyoruz." },
      { q: "Reklam vermek sıralamayı yükseltir mi?", a: "Hayır. Google Ads ile organik sıralama ayrı çalışır. Reklam ilk günden ziyaretçi getirir, durunca kesilir." },
      { q: "Yapay zekâ aramalarında da görünür müyüm?", a: "Bunun garantisi yok. Net cevap veren, taranabilen ve kaynağı belli sayfalar şansı artırır." },
    ],
    yazilar: ["sitem-googleda-cikmiyor", "site-yenileme-seo", "web-sitesi-hizi-3-saniye", "yapay-zeka-aramasinda-gorunmek"],
    ilgili: ["kurumsal-web-tasarim", "e-ticaret-sitesi"],
    mesaj: "Merhaba Medya 333, SEO çalışması için yazıyorum.",
  },

  /* ----------------------------- GRAFİK ----------------------------- */
  {
    slug: "grafik-tasarim",
    grup: "grafik",
    ad: "Grafik Tasarım",
    kisa: "Logodan cepheye, ihtiyaca göre hazırlanan ve dijital teslim edilen tasarımlar.",
    seoBaslik: "Grafik Tasarım Hizmeti: İstanbul ve Uzaktan",
    seoAciklama:
      "Logo, kurumsal kimlik, sosyal medya, katalog, cephe ve vektörel çizim. İstanbul'daki stüdyomuzdan dijital teslim grafik tasarım hizmeti.",
    h1: "Grafik tasarım hizmeti",
    giris:
      "Grafik tasarımda iş, dosyanın nerede kullanılacağıyla başlar. Telefonda görünecek bir gönderi ile on metrelik bir cam yüzeyin ölçüsü, çözünürlüğü ve dosya biçimi aynı değildir. Önce bunu soruyor, sonra çiziyoruz.",
    bolumler: [
      {
        baslik: "Hangi hizmete ihtiyacınız var?",
        metin: [
          "Yeni bir marka kuruyorsanız sıra logo ile başlar, kurumsal kimlikle devam eder. Markanız hazırsa ve dükkânı ya da salonu giydirecekseniz cephe veya tabela tasarımına bakın. Elinizde yalnızca bulanık bir logo görseli varsa ihtiyacınız yeni logo değil, vektörel çizimdir.",
          "Emin değilseniz elinizdekini WhatsApp'tan gönderin. Hangisinin gerektiğini, bazen de hiçbirinin gerekmediğini söyleriz.",
        ],
      },
      {
        baslik: "İstanbul'dayız, uzaktan da çalışıyoruz",
        metin: [
          "Stüdyomuz Ümraniye'de. Teslim dijital olduğu için şehir fark etmiyor: ölçü ve fotoğrafı siz gönderiyorsunuz, tasarımı ekranda birlikte inceliyoruz.",
          "Ölçüye bağlı işlerde, örneğin cephede, son ölçüyü üretimi yapacak firmanın yerinde alması gerekir. Tasarımı o ölçüye göre kesinleştiriyoruz.",
        ],
      },
    ],
    kapsam: [
      "Logo ve kurumsal kimlik",
      "Sosyal medya şablonları ve gönderileri",
      "Cam giydirme, cephe ve tabela grafiği",
      "Katalog ve broşür",
      "Vektörel çizim ve CNC'ye uygun dosya",
      "Var olan tasarımın yeni ölçülere uyarlanması",
    ],
    haric: DIJITAL,
    surec: [
      { ad: "Kısa bilgi", metin: "Nerede kullanılacağını, ölçüyü, varsa marka dosyalarınızı alıyoruz." },
      { ad: "Yön", metin: "Tarzı örneklerle netleştiriyoruz; beğenmediklerinizi söylemeniz de işe yarıyor." },
      { ad: "Tasarım", metin: "İlk tasarımı gerçek kullanım yerinin üstünde, dijital önizlemeyle gösteriyoruz." },
      { ad: "Dosya", metin: "Onaylanan tasarımı kullanılacağı yere uygun biçimlerde teslim ediyoruz." },
    ],
    teslim: [
      "Onaylanan tasarımın kaynak ve kullanım dosyaları",
      "Gerekiyorsa üreticiye uygun PDF",
      "Dijital uygulama önizlemesi",
    ],
    referanslar: { atolye: ["ocean-gym"] },
    referansNotu: "Ocean Gym görselleri dijital uygulama önizlemesidir.",
    sss: [
      { q: "Baskısını da siz yapıyor musunuz?", a: "Hayır. Tasarımı ve dosyayı hazırlıyoruz, baskıyı seçtiğiniz matbaa ya da reklam firması yapıyor. Dosya isteklerini onlardan alıp ona göre hazırlıyoruz." },
      { q: "Tek bir iş için de çalışıyor musunuz?", a: "Evet. Aylık paket şart değil, tek bir afiş ya da tek bir çizim de olabilir." },
      { q: "Fiyat nasıl belirleniyor?", a: "Tasarlanacak yüzey ya da parça sayısı, çizimin zorluğu ve elinizdeki malzemenin durumu belirliyor. Kapsamı ve düzeltme sayısını teklifte yazıyoruz." },
      { q: "Kaynak dosyayı veriyor musunuz?", a: "Teslim edilecek dosya türleri teklifte tek tek yazar. Kaynak dosya istiyorsanız baştan belirtin, kapsama ekleyelim." },
    ],
    yazilar: ["grafik-tasarim-teklif-almadan-once", "cam-giydirme-tasariminda-olcu", "sosyal-medya-mi-web-sitesi-mi"],
    ilgili: ["logo-tasarimi", "kurumsal-kimlik-tasarimi", "cam-giydirme-cephe-grafik-tasarimi", "vektorel-cizim"],
    mesaj: "Merhaba Medya 333, grafik tasarım işi için yazıyorum.",
  },
  {
    slug: "logo-tasarimi",
    grup: "grafik",
    ad: "Logo Tasarımı",
    kisa: "Küçükken okunan, tek renkte bozulmayan ve vektörel teslim edilen logo.",
    seoBaslik: "Logo Tasarımı Yaptırmak: Süreç ve Teslim",
    seoAciklama:
      "Logo yaptırırken hangi dosyaları almalısınız, süreç nasıl işler, iyi bir logo hangi testlerden geçer? Vektörel teslim edilen logo tasarımı.",
    h1: "Logo tasarımı",
    giris:
      "İyi bir logoyu ekrandaki büyük hâli değil, en zor kullanımı belli eder: telefondaki küçük yuvarlak, tek renk kaşe, uzaktan görülen tabela. Tasarımı bu yerlerde deneyerek ilerletiyoruz.",
    bolumler: [
      {
        baslik: "Logoyu onaylamadan önce bakılacak dört şey",
        metin: [
          "Profil fotoğrafı boyutunda okunuyor mu? Yalnızca siyahla basılınca tanınıyor mu? Koyu ve açık zeminde ayrı sürümü var mı? Aynı sektördeki bilinen bir markayı andırıyor mu?",
          "Bu dört soruyu tasarım sunumunda sizinle birlikte yanıtlıyoruz. Biri tutmuyorsa beğenmiş olsanız bile söylüyoruz.",
        ],
      },
      {
        baslik: "Marka tescili ayrı bir iştir",
        metin: [
          "Logo tasarlamak, o adın ya da şeklin hukuken size ait olduğu anlamına gelmez. Adı kullanmadan önce TÜRKPATENT kayıtlarında araştırma yapmanızı, tescil için marka vekiline danışmanızı öneriyoruz. Tescil danışmanlığı vermiyoruz.",
        ],
      },
    ],
    kapsam: [
      "Kısa marka görüşmesi ve sektör incelemesi",
      "Logo yönleri ve seçilen yönün geliştirilmesi",
      "Yatay, dikey ve simge sürümleri",
      "Renkli, siyah ve beyaz sürümler",
      "Renk kodları ve yazı tipi bilgisi",
    ],
    haric: "Marka tescili, baskı ve tabela üretimi kapsamda değildir.",
    surec: [
      { ad: "Marka görüşmesi", metin: "Kime sattığınızı, adın nereden geldiğini ve logonun ilk nerede kullanılacağını soruyoruz." },
      { ad: "Yönler", metin: "Birbirinden gerçekten farklı fikirler gösteriyoruz, aynı fikrin renk değiştirmiş hâllerini değil." },
      { ad: "Geliştirme", metin: "Seçilen yönü oran, boşluk ve küçük boy okunurluğu üzerinden olgunlaştırıyoruz." },
      { ad: "Teslim", metin: "Bütün sürümleri adlandırılmış klasörlerde veriyoruz." },
    ],
    teslim: [
      "Vektörel dosyalar: SVG ve PDF",
      "Saydam zeminli PNG sürümleri",
      "Sosyal medya profil görseli",
      "Renk kodları ve kullanım notu",
    ],
    referanslar: {},
    referansNotu:
      "Bu sayfada yayımlamak üzere müşteri onayı alınmış bir logo çalışmamız henüz yok. Örnek görmek isterseniz yazın, ne gösterebileceğimizi açıkça söyleyelim.",
    sss: [
      { q: "Kaç farklı logo öneriyorsunuz?", a: "Sayı teklifte yazar. Çok öneri her zaman iyi değildir; birbirine benzeyen on taslak yerine gerçekten farklı birkaç yön seçimi kolaylaştırır." },
      { q: "Logomu yapay zekâ ile ürettim, düzeltebilir misiniz?", a: "Evet. Çoğu zaman harfleri ve çizgileri vektör olarak yeniden çizmek gerekiyor. Bu iş yeni logo değil, vektörel çizim olarak fiyatlanır." },
      { q: "Eski logomu tamamen değiştirmeli miyim?", a: "Müşterileriniz tanıyorsa genelde hayır. Oranları düzeltmek ve okunurluğu artırmak çoğu zaman yeterli olur." },
      { q: "Hangi dosyayı matbaaya vermeliyim?", a: "Vektörel PDF. PNG ya da JPG büyütülünce bulanıklaşır." },
    ],
    yazilar: ["logo-tasarimi-nasil-yapilir", "logo-dosya-turleri-svg-pdf-png"],
    ilgili: ["kurumsal-kimlik-tasarimi", "vektorel-cizim", "tabela-grafik-tasarimi"],
    mesaj: "Merhaba Medya 333, logo tasarımı için yazıyorum.",
  },
  {
    slug: "kurumsal-kimlik-tasarimi",
    grup: "grafik",
    ad: "Kurumsal Kimlik Tasarımı",
    kisa: "Logodan sonrası: renk, yazı, belge ve ekranlarda aynı görünmek.",
    seoBaslik: "Kurumsal Kimlik Tasarımı: Neler Dahil?",
    seoAciklama:
      "Renk, yazı tipi, kartvizit, antetli kâğıt, teklif şablonu ve kullanım kuralları. Kurumsal kimlik çalışmasında neler olur, ne zaman gerekir?",
    h1: "Kurumsal kimlik tasarımı",
    giris:
      "Kimlik, logonun yanındaki her şeydir. Teklif dosyanız, e-posta imzanız, araç üstü yazınız ve siteniz aynı firmadan çıkmış gibi görünüyorsa kimliğiniz vardır; her biri ayrı elden çıkmışsa yalnızca logonuz vardır.",
    bolumler: [
      {
        baslik: "Ne zaman gerekir, ne zaman erken?",
        metin: [
          "Birden fazla kişi firma adına belge hazırlıyorsa, şube ya da bayi açıyorsanız veya her tasarımcı renkleri baştan seçiyorsa vaktidir.",
          "Tek kişilik yeni bir işte ise kalın bir kılavuza gerek yok. Logo, iki renk, bir yazı tipi ve bir teklif şablonu ilk yılı rahat götürür. Bunu aşan paketi önermeyiz.",
        ],
      },
      {
        baslik: "Kılavuz kısa olmalı ki okunsun",
        metin: [
          "Kuralları, çalışanın bir dakikada bulacağı kadar kısa yazıyoruz: hangi renk nerede, logo ne kadar küçülebilir, neyin yapılmaması gerekir. Yanına da hazır şablon koyuyoruz, çünkü insanlar kuralı değil şablonu kullanır.",
        ],
      },
    ],
    kapsam: [
      "Renk paleti: ekran ve baskı değerleri",
      "Yazı tipi seçimi ve kullanım düzeni",
      "Kartvizit, antetli kâğıt ve zarf tasarımı",
      "Teklif ve sunum şablonu",
      "E-posta imzası ve sosyal medya görünümü",
      "Kısa kullanım kılavuzu",
    ],
    haric: DIJITAL,
    surec: [
      { ad: "Envanter", metin: "Bugün kullandığınız bütün belgeleri ve görselleri yan yana koyuyoruz." },
      { ad: "Temel", metin: "Renk, yazı ve boşluk kurallarını belirliyoruz." },
      { ad: "Uygulama", metin: "Kuralları gerçek belgelerinizin üstünde deniyoruz, uydurma örneklerde değil." },
      { ad: "Devir", metin: "Şablonları kullanacak kişiye nasıl açıp düzenleyeceğini gösteriyoruz." },
    ],
    teslim: [
      "Kimlik kılavuzu (PDF)",
      "Baskıya uygun belge tasarımları",
      "Düzenlenebilir teklif ve sunum şablonları",
      "Renk ve yazı tipi listesi",
    ],
    referanslar: { atolye: ["ocean-gym"] },
    referansNotu:
      "Ocean Gym tam bir kurumsal kimlik işi değil. Markanın görsel dilinin dört ayrı yüzeyde nasıl bir arada tutulduğunu göstermesi için burada.",
    sss: [
      { q: "Logom var, yine de kimlik çalışması yaptırabilir miyim?", a: "Evet. Logoya dokunmadan renk, yazı ve belge düzenini kurabiliriz. Logonun vektörel dosyası yoksa önce onu çıkarırız." },
      { q: "Yazı tipi lisansı kime ait oluyor?", a: "Ücretsiz lisanslı yazı tipleriyle çalışabiliriz. Ücretli bir yazı tipi seçilirse lisansı firmanız adına siz alırsınız." },
      { q: "Web sitesini de aynı kimliğe uyarlıyor musunuz?", a: "Evet, siteleri de biz yazdığımız için renk ve yazı düzeni doğrudan koda geçiyor." },
    ],
    yazilar: ["kurumsal-kimlikte-neler-olur", "kurumsal-web-sitesi-nasil-olmali"],
    ilgili: ["logo-tasarimi", "katalog-brosur-tasarimi", "sosyal-medya-tasarimi"],
    mesaj: "Merhaba Medya 333, kurumsal kimlik çalışması için yazıyorum.",
  },
  {
    slug: "sosyal-medya-tasarimi",
    grup: "grafik",
    ad: "Sosyal Medya Tasarımı",
    kisa: "Her hafta sıfırdan başlamamak için şablon, kapak ve gönderi tasarımları.",
    seoBaslik: "Sosyal Medya Tasarımı ve Gönderi Şablonları",
    seoAciklama:
      "Instagram ve LinkedIn için gönderi, hikâye, kapak ve düzenlenebilir şablon tasarımı. Hesap yönetimi değil, işinize göre hazırlanan görsel düzen.",
    h1: "Sosyal medya tasarımı",
    giris:
      "Hesabı yürütmeyi zorlaştıran şey fikir değil, her gönderide tasarıma baştan başlamaktır. Tekrar kullanabileceğiniz bir düzen kuruyor, isterseniz gönderileri de o düzende hazırlıyoruz.",
    bolumler: [
      {
        baslik: "Tasarım ile hesap yönetimi aynı şey değil",
        metin: [
          "Bu hizmet görselleri kapsar: şablonlar, gönderiler, hikâyeler, kapaklar. Mesaj cevaplama, günlük paylaşım ve reklam yönetimi başka bir iştir; teklifte ayrı yazılmayan hiçbir şeyi dahil saymayın.",
          "Hesabı kendiniz yürütüyorsanız çoğu zaman iyi bir şablon seti yeterli olur.",
        ],
      },
      {
        baslik: "Telefonda okunuyor mu?",
        metin: [
          "Tasarımı bilgisayarda değil telefonda onaylatıyoruz. Bir gönderide tek mesaj, büyük yazı ve bol boşluk; ayrıntı açıklama metnine ya da kaydırmalı gönderiye gider.",
        ],
      },
    ],
    kapsam: [
      "Gönderi, kaydırmalı gönderi ve hikâye tasarımı",
      "Düzenlenebilir şablon seti",
      "Profil ve öne çıkan hikâye kapakları",
      "Kampanya ve duyuru görselleri",
      "Aynı tasarımın farklı ölçülere uyarlanması",
    ],
    haric: "Ürün fotoğrafı çekimi ve takipçi, beğeni gibi etkileşim satışı yapmıyoruz.",
    surec: [
      { ad: "Hesap incelemesi", metin: "Neyi, kime, ne sıklıkta paylaştığınıza bakıyoruz." },
      { ad: "Görsel düzen", metin: "Renk, yazı ve üç dört gönderi türü belirliyoruz." },
      { ad: "Şablon", metin: "Kendi içeriğinizle doldurulmuş ilk seti hazırlıyoruz." },
      { ad: "Teslim", metin: "Görselleri ve şablonları nasıl kullanacağınızı anlatarak veriyoruz." },
    ],
    teslim: [
      "Paylaşıma hazır PNG ya da JPG dosyaları",
      "Anlaşılan araçta düzenlenebilir şablonlar",
      "Kapak ve profil görselleri",
    ],
    referanslar: { atolye: ["rg-reklam-filmleri"] },
    referansNotu:
      "Yayımlayabileceğimiz sabit gönderi seti henüz yok. R&G için hazırladığımız dikey filmler, sosyal medya ölçüsündeki gerçek bir işimiz.",
    sss: [
      { q: "Aylık kaç gönderi hazırlıyorsunuz?", a: "Sabit bir paket yok. Sizin düzenli besleyebileceğiniz sayıyı birlikte belirliyoruz; az ama düzenli olan daha iyi sonuç verir." },
      { q: "Şablonları kendim düzenleyebilir miyim?", a: "Evet. Hangi programı kullandığınızı baştan söyleyin, şablonu ona göre hazırlayalım." },
      { q: "Metinleri de yazıyor musunuz?", a: "Görselin üstündeki kısa metinleri öneriyoruz. Fiyat, kampanya ve teknik bilgi sizden gelir." },
    ],
    yazilar: ["sosyal-medya-ajansi-secmek", "sosyal-medya-mi-web-sitesi-mi", "instagram-gonderi-sablonu"],
    ilgili: ["reels-shorts-duzenleme", "kurumsal-kimlik-tasarimi", "grafik-tasarim"],
    mesaj: "Merhaba Medya 333, sosyal medya tasarımı için yazıyorum.",
  },
  {
    slug: "cam-giydirme-cephe-grafik-tasarimi",
    grup: "grafik",
    ad: "Cam Giydirme ve Cephe Grafik Tasarımı",
    kisa: "Vitrin, cam ve cepheler için ölçüye göre hazırlanan grafik ve önizleme.",
    seoBaslik: "Cam Giydirme ve Cephe Grafik Tasarımı",
    seoAciklama:
      "Mağaza, spor salonu ve ofis camları için ölçüye göre grafik tasarım ve dijital önizleme. Ocean Gym için 92,455 m² alana yönelik çalışmamızı görün.",
    h1: "Cam giydirme ve cephe grafik tasarımı",
    giris:
      "Cephedeki tasarımı insanlar yürürken ya da arabadan, birkaç saniyede görür. Bu yüzden önce neyin okunacağına karar veriyor, sonra gerçek cam ölçüleriniz ve doğramalarınız üzerinde tasarlıyoruz.",
    bolumler: [
      {
        baslik: "Ocean Gym: dört yüzey, tek görsel dil",
        metin: [
          "Ocean Gym için dört ayrı bölümde toplam 92,455 m² alana yönelik dijital cam giydirme ve cephe grafik tasarımı hazırladık. En büyük yüzey 1045 × 320 cm; pilates bölümü ise beş cam panelden oluşuyor.",
          "Ön cephede Poseidon ve dalga temalı güçlü bir anlatım, pilates bölümünde pastel tonlu sakin bir düzen kurduk. Sayfadaki görseller dijital uygulama önizlemesidir; baskı ve montaj bizim tarafımızdan yapılmadı.",
        ],
      },
      {
        baslik: "Tasarımı bozan üç ayrıntı",
        metin: [
          "Doğrama: yüzün ya da yazının tam ortasından geçen bir çerçeve bütün etkiyi siler. Işık: içerisi karanlıkken gündüz görünen tasarım, akşam içeriden aydınlanınca değişir. Çözünürlük: internetten alınmış bir fotoğraf on metreye büyütülemez.",
          "Bu üçünü tasarımdan önce soruyoruz. Malzemeyi, örneğin delikli ya da kumlu folyoyu, uygulamayı yapacak firma önerir; tasarımı ona göre uyarlarız.",
        ],
      },
    ],
    kapsam: [
      "Cephe fotoğrafı ve ölçü üzerinden yerleşim planı",
      "Panel panel tasarım, doğrama paylarıyla",
      "Özel illüstrasyon ve vektörel çizim",
      "Dijital uygulama önizlemesi",
      "Uygulamacı firmanın istediği biçimde dosya",
    ],
    haric: DIJITAL,
    surec: [
      { ad: "Fotoğraf ve ölçü", metin: "Cephenin karşıdan fotoğrafını ve her camın en, boy ölçüsünü gönderiyorsunuz." },
      { ad: "Yerleşim", metin: "Neyin hangi panele geleceğini basit bir taslakla kararlaştırıyoruz." },
      { ad: "Tasarım ve önizleme", metin: "Tasarımı cephenizin fotoğrafı üstünde gösteriyoruz." },
      { ad: "Üretim dosyası", metin: "Uygulamacının aldığı son ölçüye göre dosyaları hazırlayıp teslim ediyoruz." },
    ],
    teslim: [
      "Panel ölçülerine göre hazırlanmış tasarım dosyaları",
      "Vektörel çizimler",
      "Dijital uygulama önizlemeleri",
      "Ölçü ve panel listesi",
    ],
    referanslar: { atolye: ["ocean-gym"] },
    referansNotu: "Görseller dijital uygulama önizlemesidir, uygulanmış cephenin fotoğrafı değildir.",
    sss: [
      { q: "Folyo baskı ve montajı yapıyor musunuz?", a: "Hayır, yalnızca tasarım ve dosya hazırlığı. Baskı ve montajı seçtiğiniz reklam firması yapar, dosya isteklerini onlarla netleştiririz." },
      { q: "Ölçüyü kendim alabilir miyim?", a: "Tasarıma başlamak için evet. Üretimden önce ölçüyü mutlaka uygulamayı yapacak firma yerinde almalı; birkaç santimlik fark panellerin birleşimini bozar." },
      { q: "Cepheye tasarım koymak için izin gerekir mi?", a: "Belediyeye, binaya ve yönetime göre değişir. Üretimden önce belediyenize ve bina yönetimine sormanızı öneriyoruz." },
      { q: "Fiyat metrekareyle mi hesaplanıyor?", a: "Yalnızca metrekareyle değil. Kaç farklı yüzey olduğu ve özel çizim gerekip gerekmediği tasarım emeğini daha çok belirler." },
    ],
    yazilar: ["spor-salonu-cephe-ic-mekan-grafik", "cam-giydirme-tasariminda-olcu"],
    ilgili: ["tabela-grafik-tasarimi", "vektorel-cizim", "logo-tasarimi"],
    mesaj: "Merhaba Medya 333, cam giydirme / cephe grafik tasarımı için yazıyorum.",
  },
  {
    slug: "tabela-grafik-tasarimi",
    grup: "grafik",
    ad: "Tabela Grafik Tasarımı",
    kisa: "Uzaktan okunan tabela tasarımı ve tabelacıya verilecek çizim.",
    seoBaslik: "Tabela Tasarımı: Grafik ve Çizim Dosyası",
    seoAciklama:
      "Tabela için okunurluk, ölçü ve renk üzerinden grafik tasarım ve vektörel dosya. Üretim ve montaj yapmıyoruz, dosyayı tabelacınıza hazır veriyoruz.",
    h1: "Tabela grafik tasarımı",
    giris:
      "Tabelada ilk soru güzel mi değil, karşı kaldırımdan okunuyor mu. Tasarımı bina fotoğrafınızın üstüne, gerçek oranında yerleştirip bunu birlikte görüyoruz.",
    bolumler: [
      {
        baslik: "Tabelada ne yazmalı?",
        metin: [
          "Ad ve ne yaptığınız. Telefon, sosyal medya adresi ve hizmet listesi tabelayı kalabalıklaştırır; bunlar vitrine ya da kapıya daha yakışır. Adınız işinizi zaten anlatıyorsa ikinci satıra da gerek yok.",
        ],
      },
      {
        baslik: "Üretim tekniği çizimi değiştirir",
        metin: [
          "Kutu harfte çok ince çizgiler üretilemez, ışıklı kutuda koyu zemin ışığı keser, neon görünümünde çizgi tek kalınlıkta gitmek ister. Tekniğe karar verdiyseniz çizimi ona göre hazırlıyoruz; vermediyseniz tabelacınızın önerisini bekliyoruz.",
        ],
      },
    ],
    kapsam: [
      "Bina fotoğrafı üzerinde yerleşim ve oran",
      "Yazı, renk ve kontrast seçimi",
      "Gündüz ve gece görünümü için dijital önizleme",
      "Kutu harf ya da ışıklı kutuya uygun vektörel çizim",
      "Yönlendirme ve kapı tabelası grafikleri",
    ],
    haric: "Tabela üretimi, elektrik işi, montaj ve belediye başvurusu yapmıyoruz.",
    surec: [
      { ad: "Bilgi", metin: "Bina fotoğrafı, tabela alanının ölçüsü ve logonuzu alıyoruz." },
      { ad: "Taslak", metin: "Farklı mesafeden okunurluğu gösteren yerleşimler hazırlıyoruz." },
      { ad: "Kesinleştirme", metin: "Tabelacınızın teknik isteklerine göre çizgi ve boşlukları düzeltiyoruz." },
      { ad: "Dosya", metin: "Vektörel dosyayı ölçüleriyle teslim ediyoruz." },
    ],
    teslim: [
      "Ölçülü vektörel çizim (PDF ve anlaşılan biçim)",
      "Dijital önizleme görselleri",
      "Renk kodları",
    ],
    referanslar: { atolye: ["ocean-gym"] },
    referansNotu:
      "Yayımlayabileceğimiz ayrı bir tabela çalışması henüz yok. En yakın gerçek işimiz, Ocean Gym'in cephe grafik tasarımı.",
    sss: [
      { q: "Tabelayı da yaptırabilir miyim?", a: "Bizden değil. Dosyayı istediğiniz tabelacıya verebilirsiniz; tasarım sizde olduğu için birkaç firmadan aynı iş üzerinden fiyat alabilirsiniz." },
      { q: "Logom tabelada kötü duruyor, neden?", a: "Genelde ince çizgi, düşük kontrast ya da çok yatık oran yüzünden. Çoğu zaman tabelaya özel bir düzenleme yeterli olur, logoyu değiştirmek gerekmez." },
      { q: "Tabela boyutunu siz mi belirliyorsunuz?", a: "Öneri veriyoruz. İzin verilen ölçüyü belediyeniz ve bina yönetimi belirler, bunu üretimden önce sormalısınız." },
    ],
    yazilar: ["tabela-tasariminda-okunurluk", "logo-dosya-turleri-svg-pdf-png"],
    ilgili: ["cam-giydirme-cephe-grafik-tasarimi", "cnc-vektorel-cizim", "logo-tasarimi"],
    mesaj: "Merhaba Medya 333, tabela tasarımı için yazıyorum.",
  },
  {
    slug: "katalog-brosur-tasarimi",
    grup: "grafik",
    ad: "Katalog ve Broşür Tasarımı",
    kisa: "Ürünün koduyla bulunduğu katalog, tek bakışta anlatan broşür.",
    seoBaslik: "Katalog ve Broşür Tasarımı: Baskı ve Dijital",
    seoAciklama:
      "Ürün kataloğu ve broşür için sayfa düzeni, tablo ve görsel hazırlığı. Matbaaya uygun PDF ve dijital katalog olarak teslim edilir.",
    h1: "Katalog ve broşür tasarımı",
    giris:
      "Katalog okunmaz, aranır. Alıcı bir ürün koduna, bir ölçüye bakar ve çıkar. Bu yüzden katalogda kapaktan önce ürün tablosunu, broşürde ise tek cümlelik mesajı çözüyoruz.",
    bolumler: [
      {
        baslik: "Katalog mu, broşür mü?",
        metin: [
          "Broşür tek bir şeyi anlatır ve elden dağıtılır: kampanya, yeni ürün, fuar daveti. Katalog ise satışçının masada açtığı kaynaktır; kod, ölçü, malzeme ve paket bilgisi ister. İkisini tek belgede birleştirmek genelde ikisini de zayıflatır.",
        ],
      },
      {
        baslik: "Basılı katalog eskir, dijital olan güncellenir",
        metin: [
          "Fiyat ve ürün sık değişiyorsa katalogdaki her üründe siteye giden bir QR kod işe yarar: baskı eskise de bilgi güncel kalır. Ürün kataloğunu web sitesi olarak da kuruyoruz; aynı ürün listesi iki yerde kullanılıyor.",
        ],
      },
    ],
    kapsam: [
      "Sayfa planı ve kapak",
      "Ürün tablosu ve kod düzeni",
      "Görsellerin arka plan ve renk düzenlemesi",
      "Kırım ve taşma payları",
      "PDF ya da web üzerinden dijital katalog",
      "İkinci dil sürümü",
    ],
    haric: "Baskı, ciltleme ve ürün fotoğrafı çekimi yapmıyoruz.",
    surec: [
      { ad: "Ürün listesi", metin: "Excel listenizi ve görsellerinizi alıp eksikleri işaretliyoruz." },
      { ad: "Örnek sayfa", metin: "Bütün katalogdan önce tek bir ürün sayfasını kesinleştiriyoruz." },
      { ad: "Dizgi", metin: "Onaylanan düzeni öteki sayfalara uyguluyoruz." },
      { ad: "Son okuma", metin: "Kodları ve ölçüleri siz kontrol ediyorsunuz, ardından baskı dosyasını çıkarıyoruz." },
    ],
    teslim: [
      "Matbaaya uygun PDF",
      "Ekran için küçültülmüş PDF",
      "Anlaşıldıysa düzenlenebilir kaynak dosya",
      "Anlaşıldıysa web kataloğu",
    ],
    referanslar: { siteler: ["Köse İş Güvenliği", "Locksan Safety"] },
    referansNotu:
      "Bunlar basılı değil, web üzerinde çalışan ürün katalogları. Yayımlayabileceğimiz basılı katalog tasarımı henüz yok.",
    sss: [
      { q: "Kaç sayfalık katalog hazırlıyorsunuz?", a: "Sayfa sayısından çok kaç farklı sayfa düzeni gerektiği işi belirler. Aynı düzende yüz ürün, on ayrı düzenden kolaydır." },
      { q: "Ürün görsellerim farklı farklı, sorun olur mu?", a: "Arka planlarını ve ışığını yaklaştırabiliyoruz. Çok küçük ya da bulanık görseli ise baskıda kurtaramayız, baştan söyleriz." },
      { q: "Matbaayı siz mi buluyorsunuz?", a: "Hayır, matbaayı siz seçiyorsunuz. Dosya özelliklerini onlardan isteyip ona göre hazırlıyoruz." },
    ],
    yazilar: ["urun-katalogu-hazirlama", "kose-is-guvenligi-eked-loto-katalog"],
    ilgili: ["kurumsal-kimlik-tasarimi", "e-ticaret-sitesi", "cok-dilli-ihracat-web-sitesi"],
    mesaj: "Merhaba Medya 333, katalog / broşür tasarımı için yazıyorum.",
  },
  {
    slug: "vektorel-cizim",
    grup: "grafik",
    ad: "Vektörel Çizim",
    kisa: "Bulanık logo ve çizimlerin, büyütülünce bozulmayan hâle getirilmesi.",
    seoBaslik: "Vektörel Çizim: Logo ve Görseli Vektöre Çevirme",
    seoAciklama:
      "JPG, fotoğraf ya da eskizden elle yeniden çizilen SVG ve PDF dosyaları. Otomatik çevirme neden yetmez, hangi dosyayı göndermelisiniz?",
    h1: "Vektörel çizim",
    giris:
      "Matbaacı ya da tabelacı sizden vektörel dosya istedi ve elinizde yalnızca bir JPG var. O görseli elle, temiz çizgilerle yeniden çiziyoruz; kartvizitte de binada da aynı keskinlikte kalıyor.",
    bolumler: [
      {
        baslik: "Otomatik çevirme neden yetmiyor?",
        metin: [
          "Programların otomatik izleme özelliği pikselleri çizgiye benzetir. Sonuç uzaktan doğru görünür, yakından yüzlerce gereksiz nokta ve titrek kenar çıkar. Harfler de yazı olarak değil, yamuk şekiller olarak kalır.",
          "Biz daireyi daire, düz çizgiyi düz çizgi olarak çiziyor; mümkünse yazı tipini bulup harfleri aslına göre kuruyoruz.",
        ],
      },
      {
        baslik: "Göndereceğiniz görsel nasıl olmalı?",
        metin: [
          "Bulabildiğiniz en büyük hâli. Ekran görüntüsü yerine asıl dosya, buruşuk kâğıdın yandan fotoğrafı yerine düz tarama. Elinizde eski bir PDF varsa onu da gönderin: içinde vektörel hâli zaten duruyor olabilir, o zaman yeniden çizmeye gerek kalmaz.",
        ],
      },
    ],
    kapsam: [
      "Logo ve amblemin yeniden çizimi",
      "Eskiz ve el çiziminin dijitale aktarılması",
      "İllüstrasyon ve ikon çizimi",
      "Tek renk ve çizgi sürümleri",
      "Var olan vektörel dosyanın temizlenmesi",
    ],
    haric: "Başkasına ait bir markayı ya da eseri, kullanım hakkınız yoksa çizmiyoruz.",
    surec: [
      { ad: "İnceleme", metin: "Görseli gönderiyorsunuz, çizilebilir mi ve nerede kullanılacak, bakıyoruz." },
      { ad: "Çizim", metin: "Şekilleri ve harfleri elle kuruyoruz." },
      { ad: "Karşılaştırma", metin: "Çizimi aslının üstüne bindirip farkları birlikte görüyoruz." },
      { ad: "Teslim", metin: "Kullanacağınız yerin istediği biçimlerde veriyoruz." },
    ],
    teslim: ["SVG ve PDF dosyası", "İstenirse EPS veya DXF", "Saydam zeminli PNG", "Kullanılan renk kodları"],
    referanslar: { atolye: ["ocean-gym"] },
    referansNotu: "Ocean Gym'de cephe tasarımı için hazırlanan vektörel çizimler teslim kapsamındaydı.",
    sss: [
      { q: "Ne kadar sürer?", a: "Basit bir logo ile ayrıntılı bir illüstrasyon aynı süreyi istemez. Görseli gördükten sonra süreyi teklifte yazıyoruz." },
      { q: "Fotoğrafı vektöre çevirebilir misiniz?", a: "Birebir fotoğraf olarak hayır; sadeleştirilmiş bir illüstrasyon ya da tek renk siluet olarak evet." },
      { q: "CNC için de aynı dosya olur mu?", a: "Her zaman değil. Kesim için çizgilerin kapalı ve tek olması gerekir, bunu CNC için vektörel çizim sayfasında anlattık." },
    ],
    yazilar: ["logo-dosya-turleri-svg-pdf-png", "cnc-icin-vektorel-dosya-hazirlama"],
    ilgili: ["cnc-vektorel-cizim", "logo-tasarimi", "tabela-grafik-tasarimi"],
    mesaj: "Merhaba Medya 333, vektörel çizim için yazıyorum. Görseli gönderebilirim.",
  },
  {
    slug: "cnc-vektorel-cizim",
    grup: "grafik",
    ad: "CNC İçin Vektörel Çizim",
    kisa: "Kapalı çizgili, ölçülü ve kesim yapan atölyeye uygun dosya.",
    seoBaslik: "CNC İçin Vektörel Çizim: DXF Dosya Hazırlama",
    seoAciklama:
      "CNC router ve lazer kesim için kapalı kontur, doğru ölçek ve katman düzeniyle DXF, SVG veya PDF hazırlığı. Kesim yapmıyoruz, dosyayı hazırlıyoruz.",
    h1: "CNC için vektörel çizim",
    giris:
      "Ekranda düzgün görünen bir çizim makinede sorun çıkarabilir: açık kalan bir köşe, üst üste binen iki çizgi, yanlış ölçek. Çizimi, kesimi yapacak atölyenin istediği düzende hazırlıyoruz.",
    bolumler: [
      {
        baslik: "Kesime uygun dosyada neler kontrol edilir?",
        metin: [
          "Konturlar kapalı mı, üst üste binen çizgi var mı, birim milimetre mi, dış ölçü doğru mu, kesilecek ve kazınacak yerler ayrı katmanda mı. Harflerin ortasındaki parçalar düşmesin isteniyorsa köprü gerekir.",
          "Dosyayı göndermeden önce bu listeyi tek tek geçiyor, ölçüyü çizimin üstünde ayrıca belirtiyoruz.",
        ],
      },
      {
        baslik: "Malzemeyi ve bıçak çapını bize söyleyin",
        metin: [
          "Router ucunun çapı, iç köşelerin ne kadar keskin olabileceğini belirler. Lazer ise ince ayrıntıya daha uygundur. Malzeme, kalınlık ve uç çapını atölyenizden öğrenip iletirseniz çizimi baştan ona göre kurarız.",
          "Takım yolunu ve kesim payını genelde atölye kendi programında ayarlar. Bunu dosyaya bizim eklememiz isteniyorsa önceden netleşmeli, yoksa pay iki kez verilir.",
        ],
      },
    ],
    kapsam: [
      "Görsel, eskiz veya ölçülü krokiden 2B çizim",
      "Kapalı kontur ve tekrar eden çizgi temizliği",
      "Kesim, kazıma ve delik için ayrı katman",
      "Harf ve desenlerde köprü ekleme",
      "Var olan DXF dosyasının düzeltilmesi",
    ],
    haric: "CNC ya da lazer kesim, malzeme tedariki, 3B modelleme ve statik hesap yapmıyoruz.",
    surec: [
      { ad: "Teknik bilgi", metin: "Son ölçü, malzeme, kalınlık ve atölyenin dosya isteğini alıyoruz." },
      { ad: "Çizim", metin: "Parçayı gerçek ölçüsünde çiziyoruz." },
      { ad: "Kontrol", metin: "Açık kontur, çift çizgi ve birim denetimini yapıyoruz." },
      { ad: "Deneme parçası", metin: "Seri kesimden önce atölyenizden tek parça denemesini istiyoruz; gerekirse çizimi düzeltiyoruz." },
    ],
    teslim: ["DXF ve PDF (istenirse SVG)", "Ölçülü ön izleme", "Katman ve ölçü notu"],
    referanslar: {},
    referansNotu: "Yayımlama izni alınmış bir CNC çizimimiz henüz yok, bu yüzden örnek görsel koymadık.",
    sss: [
      { q: "Kesimi de yapıyor musunuz?", a: "Hayır. Dosyayı hazırlıyoruz, kesimi seçtiğiniz CNC ya da lazer atölyesi yapıyor." },
      { q: "Elimde JPG var, yeterli mi?", a: "Şekil anlaşılıyorsa ve en az bir gerçek ölçü biliyorsanız evet. Ölçüsüz görselden ölçülü parça çıkarılamaz." },
      { q: "Hangi dosya biçimini istemeliyim?", a: "Çoğu atölye DXF ile çalışır, ama kesin cevabı atölyeniz verir. Program sürümünü de sorarsanız açılmama sorunu yaşamazsınız." },
      { q: "Parça tam oturmazsa ne olur?", a: "Bu yüzden önce tek parça denenir. Geçme ve tolerans malzemeye ve makineye göre değişir; deneme yapılmadan seri kesime geçmeyin." },
    ],
    yazilar: ["cnc-icin-vektorel-dosya-hazirlama", "logo-dosya-turleri-svg-pdf-png"],
    ilgili: ["vektorel-cizim", "tabela-grafik-tasarimi"],
    mesaj: "Merhaba Medya 333, CNC için vektörel çizim istiyorum. Ölçüleri gönderebilirim.",
  },

  /* ------------------------------ VİDEO ------------------------------ */
  {
    slug: "video-montaj-kurgu",
    grup: "video",
    ad: "Video Montaj ve Kurgu",
    kisa: "Elinizdeki görüntüden izlenen bir video: kurgu, ses, yazı ve renk.",
    seoBaslik: "Video Montaj Hizmeti: Kurgu, Ses ve Altyazı",
    seoAciklama:
      "Gönderdiğiniz görüntülerden tanıtım filmi, röportaj, eğitim ve etkinlik videosu kurgusu. Kesme, ses temizliği, altyazı, renk ve farklı ölçülerde teslim.",
    h1: "Video montaj ve kurgu",
    giris:
      "Telefonunuzda ya da çekimi yapan kişide saatlerce görüntü duruyor ve ortada video yok. Görüntüleri alıyor, anlatılacak şeyi seçiyor, sesi ve yazısıyla bitmiş bir video olarak geri veriyoruz.",
    bolumler: [
      {
        baslik: "Kurguya başlamadan önce tek soru",
        metin: [
          "Bu videoyu izleyen kişi sonunda ne yapsın? Cevap belliyse süre, sıra ve müzik kolay seçilir. Belli değilse en güzel görüntüler bile art arda dizilmiş kalır.",
          "Bu yüzden önce yarım sayfalık bir akış yazıyoruz. Onu onayladıktan sonra kesmeye başlıyoruz; böylece büyük değişiklikler kurgu bittikten sonra çıkmıyor.",
        ],
      },
      {
        baslik: "Kurguda düzelen ve düzelmeyen şeyler",
        metin: [
          "Renk, hafif titreme, uzun boşluklar, dip gürültüsü ve küçük konuşma hataları düzelir. Netliği kaçmış görüntü, rüzgârdan patlamış ses ve hiç çekilmemiş bir sahne düzelmez. Görüntüleri izledikten sonra hangisinin kullanılabildiğini açıkça yazıyoruz.",
        ],
      },
    ],
    kapsam: [
      "Görüntü seçimi ve akış planı",
      "Kesme, geçiş ve tempo",
      "Ses temizliği, müzik ve seslendirme yerleşimi",
      "Altyazı ve ekran yazıları",
      "Renk düzenleme",
      "Yatay, dikey ve kare sürümler",
    ],
    haric: CEKIMSIZ,
    surec: [
      { ad: "Malzeme", metin: "Görüntüleri paylaşım bağlantısıyla gönderiyorsunuz, mesajlaşma uygulaması kaliteyi düşürür." },
      { ad: "Akış", metin: "Ne sırayla anlatılacağını yazılı olarak onaylatıyoruz." },
      { ad: "İlk kurgu", metin: "İzleyip dakika belirterek not veriyorsunuz." },
      { ad: "Son hâl", metin: "Ses ve renk ayarından sonra istenen ölçülerde teslim ediyoruz." },
    ],
    teslim: [
      "Yayına hazır MP4 dosyaları",
      "İstenen ölçülerde sürümler",
      "Altyazı dosyası (istenirse)",
      "Kapak görseli",
    ],
    referanslar: { atolye: ["sunpide", "stoicum", "salonkolay"] },
    referansNotu: "Bu projelerin sayfalarında hazırladığımız tanıtım filmlerini izleyebilirsiniz.",
    sss: [
      { q: "Çekime geliyor musunuz?", a: "Hayır, kamera çekimi yapmıyoruz. İsterseniz çekimi yapacak kişiye hangi planların gerektiğini anlatan kısa bir liste hazırlarız." },
      { q: "Telefonla çekilmiş görüntü olur mu?", a: "Olur. Yatay ya da dikey, tek yönde ve en yüksek kalitede çekin; ışığı arkanıza alın." },
      { q: "Müzik telif sorunu çıkarır mı?", a: "Kullanım lisansı olan müziklerle çalışıyoruz. Popüler bir şarkıyı reklamda kullanmak için hak sahibinden izin almak gerekir." },
      { q: "Fiyatı ne belirliyor?", a: "Bitmiş sürenin yanında ham görüntü miktarı, altyazı, grafik ve sürüm sayısı. Düzeltme sayısı teklifte yazar." },
    ],
    yazilar: ["video-montaj-icin-goruntu-hazirlama", "sosyal-medya-ajansi-secmek"],
    ilgili: ["reels-shorts-duzenleme", "urun-tanitim-videosu", "ai-reklam-filmleri"],
    mesaj: "Merhaba Medya 333, video montaj işi için yazıyorum.",
  },
  {
    slug: "reels-shorts-duzenleme",
    grup: "video",
    ad: "Reels ve Shorts Düzenleme",
    kisa: "Dikey, kısa ve sessiz izlenince de anlaşılan videolar.",
    seoBaslik: "Reels ve Shorts Düzenleme: Dikey Video Kurgusu",
    seoAciklama:
      "Uzun videodan kısa kesitler, altyazılı dikey kurgu ve kapak. Reels, Shorts ve TikTok ölçüsünde düzenleme; izlenme vaadi değil, düzgün iş.",
    h1: "Reels ve Shorts düzenleme",
    giris:
      "Dikey videoda izleyen kişi kalıp kalmayacağına ilk saniyelerde karar verir ve çoğu zaman sesi kapalıdır. Açılışı, yazıyı ve kesimi buna göre kuruyoruz.",
    bolumler: [
      {
        baslik: "Tek uzun videodan kaç kısa video çıkar?",
        metin: [
          "Bir röportaj, canlı yayın ya da eğitim kaydından, kendi başına anlaşılan bölümler seçiyoruz. Sayıyı baştan söylemek doğru olmaz: on dakikalık bir kayıttan bazen beş iyi kesit çıkar, bazen bir tane.",
          "Her kesit bir soru ya da net bir cümleyle açılır, cevabı verir ve biter. Uzun giriş, logo animasyonu ve teşekkür kısmı gider.",
        ],
      },
      {
        baslik: "Ekranın güvenli alanı",
        metin: [
          "Uygulamalar dikey videonun altına açıklamayı, sağına düğmeleri bindirir. Altyazıyı ve fiyatı bu alanların dışında tutuyoruz. Aynı videoyu üç uygulamada kullanacaksanız yerleşimi en dar olana göre yapıyoruz.",
        ],
      },
    ],
    kapsam: [
      "Uzun kayıttan kesit seçimi",
      "Dikey kadraja uyarlama",
      "Okunur altyazı",
      "Açılış cümlesi ve kapak görseli",
      "Seri videolar için ortak görünüm",
    ],
    haric:
      "İzlenme, beğeni ve takipçi satmıyoruz, sayı garantisi de vermiyoruz. Kamera çekimi kapsamda değildir.",
    surec: [
      { ad: "Kayıt", metin: "Uzun videoyu ya da kısa görüntüleri gönderiyorsunuz." },
      { ad: "Kesit listesi", metin: "Hangi bölümleri neden seçtiğimizi zaman koduyla yazıyoruz." },
      { ad: "Düzenleme", metin: "Önce tek videoda görünümü onaylatıyor, sonra seriye uyguluyoruz." },
      { ad: "Teslim", metin: "Dosyaları yayın sırasına göre adlandırıp veriyoruz." },
    ],
    teslim: ["1080 × 1920 dikey MP4", "Kapak görselleri", "Altyazısız sürüm (istenirse)"],
    referanslar: { atolye: ["rg-reklam-filmleri"] },
    referansNotu: "R&G için hazırladığımız 15 saniyelik iki film dikey ölçüde ve kurgusu, yazıları, müziği bize ait.",
    sss: [
      { q: "Videolarım keşfete düşer mi?", a: "Bunu kimse garanti edemez. Bizim işimiz videonun anlaşılır, okunur ve izlenir olması; dağıtımına uygulama karar verir." },
      { q: "Trend müzik kullanabilir misiniz?", a: "İşletme hesaplarında bazı şarkılar kapalıdır. Müziği uygulamanın içinde eklemenizi ya da lisanslı bir parça kullanmayı öneriyoruz." },
      { q: "Her hafta düzenli çalışabilir miyiz?", a: "Evet. Kaç video olacağını ve kaydı ne zaman göndereceğinizi netleştirirsek teslim günü de sabit olur." },
    ],
    yazilar: ["reels-altyazi-guvenli-alan", "uzun-videodan-reels-cikarmak"],
    ilgili: ["video-montaj-kurgu", "sosyal-medya-tasarimi", "urun-tanitim-videosu"],
    mesaj: "Merhaba Medya 333, Reels / Shorts düzenleme için yazıyorum.",
  },
  {
    slug: "urun-tanitim-videosu",
    grup: "video",
    ad: "Ürün Tanıtım Videosu",
    kisa: "Ürünün ne işe yaradığını gösteren, siteye ve pazaryerine uygun kısa film.",
    seoBaslik: "Ürün Tanıtım Videosu: Çekimsiz Hazırlık",
    seoAciklama:
      "Ürün fotoğrafı, ekran kaydı ya da mevcut görüntülerden ürün tanıtım videosu. Senaryo, kurgu, seslendirme ve pazaryeri ölçülerinde teslim.",
    h1: "Ürün tanıtım videosu",
    giris:
      "Alıcının fotoğraftan anlayamadığı şeyi göstermek için: ürün nasıl kullanılıyor, ne kadar büyük, hangi sorunu çözüyor. Çekim ekibi kurmadan, elinizdeki malzemeyle hazırlıyoruz.",
    bolumler: [
      {
        baslik: "Üç yoldan hangisi?",
        metin: [
          "Elinizde görüntü varsa kurgu yeterlidir. Ürün yazılım ya da uygulamaysa ekran görüntüleriyle anlatırız; SalonKolay ve STOICUM için hazırladığımız filmler bu türden. Yalnızca fotoğraf varsa sahneleri yapay zekâ ile üretebiliriz, R&G botlarında bu yolu kullandık.",
          "Üçüncü yolda bir sınır var: yapay zekâ ürünün ayrıntısını değiştirebilir. Dikişi, logosu ya da düğme sayısı farklı çıkan sahneyi kullanmıyoruz; teknik ayrıntının önemli olduğu yerde gerçek fotoğrafı gösteriyoruz.",
        ],
      },
      {
        baslik: "Videoya hangi bilgi girer?",
        metin: [
          "Müşterinizin satın almadan önce size en çok sorduğu üç soru. Bunları cevaplayan video, süslü bir tanıtımdan daha çok iş görür. Kanıtlayamayacağınız bir iddiayı metne koymuyoruz.",
        ],
      },
    ],
    kapsam: [
      "Kısa senaryo ve sahne planı",
      "Fotoğraf, görüntü ya da ekran kaydından kurgu",
      "Gerekirse yapay zekâ ile arka plan ve sahne",
      "Seslendirme, müzik ve ekran yazıları",
      "Site, pazaryeri ve reklam ölçüleri",
    ],
    haric: CEKIMSIZ,
    surec: [
      { ad: "Ürün bilgisi", metin: "Ürünü, alıcısını ve en çok gelen soruları anlatıyorsunuz." },
      { ad: "Senaryo", metin: "Sahne sahne ne görüneceğini ve ne yazacağını onaylatıyoruz." },
      { ad: "Üretim", metin: "Sahneleri hazırlıyor, ürünle uyuşmayanları eliyoruz." },
      { ad: "Teslim", metin: "Kullanacağınız yerlerin ölçülerinde veriyoruz." },
    ],
    teslim: ["Ana video (MP4)", "Kısa reklam sürümü (anlaşıldıysa)", "Dikey ve yatay ölçüler", "Kapak görseli"],
    referanslar: { atolye: ["rg-reklam-filmleri", "salonkolay", "stoicum"] },
    sss: [
      { q: "Ürünü size göndermem gerekir mi?", a: "Hayır. Farklı açılardan net fotoğraflar yeterli; ne kadar çok açı olursa sonuç o kadar doğru çıkar." },
      { q: "Video ne kadar uzun olmalı?", a: "Yayımlanan örneklerimiz 15 ile 32 saniye arasında. Kullanım anlatan videolar daha uzun olabilir." },
      { q: "Bu hizmetin AI reklam filminden farkı ne?", a: "Tanıtım videosu ürünü anlatır, reklam filmi duygu ve merak uyandırır. AI reklam filmi sayfasında sahneleri baştan sona yapay zekâ ile kurduğumuz işleri görebilirsiniz." },
    ],
    yazilar: ["urun-tanitim-videosu-senaryosu", "ai-video-urun-dogrulugu"],
    ilgili: ["ai-reklam-filmleri", "video-montaj-kurgu", "e-ticaret-sitesi"],
    mesaj: "Merhaba Medya 333, ürün tanıtım videosu için yazıyorum.",
  },
];

export const sayfaBul = (slug: string) => hizmetSayfalari.find((s) => s.slug === slug);

/**
 * Beş ana hizmetin kendi adresinde, var olan sahnenin altına eklenen bölümler.
 * Yalnızca Türkçe sayfada görünür; EN ve BS için metin yazılmadı.
 */
export const EK_ICERIK: Record<HizmetKodu, EkIcerik> = {
  web: {
    bolumler: [
      {
        baslik: "Hangi tür siteye ihtiyacınız var?",
        metin: [
          "Kendinizi anlatıp talep toplayacaksanız kurumsal site, ürün satacaksanız e-ticaret, yurt dışına çalışıyorsanız çok dilli kurulum gerekir. Reklamdan gelen ziyaretçiyi tek bir işe yönlendirecekseniz tek sayfalık bir landing page yeterli olabilir.",
          "Üçünü de aynı ekip yazıyor. Kurumsal siteyle başlayıp sonra katalog ya da mağaza eklemek mümkün; bunu bilirsek altyapıyı baştan ona göre kurarız.",
        ],
      },
    ],
    surec: [
      { ad: "Görüşme", metin: "Ne sattığınızı ve sitenin ne işe yarayacağını konuşuyoruz." },
      { ad: "Kapsam", metin: "Sayfaları, işlevleri ve fiyatı yazılı veriyoruz." },
      { ad: "Tasarım ve kod", metin: "Siteyi canlı önizlemede, sizin yorumlarınızla kuruyoruz." },
      { ad: "Yayın", metin: "Alan adınıza bağlıyor ve arama motorlarına bildiriyoruz." },
    ],
    teslim: ["Kendi alan adınızda yayında site", "Mobil ve masaüstü sürüm", "İlk yıl alan adı ve hosting", "Kullanım anlatımı"],
    sss: [
      { q: "Hazır tema kullanıyor musunuz?", a: "Hayır. Her site o firma için tasarlanıp yazılıyor." },
      { q: "Site ne kadar sürede yayına girer?", a: "İçerikler hazırsa kurumsal sitede 2 ile 7 gün. Mağazada süreyi ürün verisi belirler." },
      { q: "İkinci yıl ne ödeyeceğim?", a: "Alan adı ve hosting için yılda 100 USD. İlk yıl fiyatın içinde." },
    ],
    yazilar: ["web-sitesi-yaptirmak-rehber", "e-ticaret-sitesi-kurmak", "web-sitesi-hizi-3-saniye"],
    ilgili: ["kurumsal-web-tasarim", "e-ticaret-sitesi", "cok-dilli-ihracat-web-sitesi", "seo-hizmetleri"],
  },
  yazilim: {
    bolumler: [
      {
        baslik: "Özel yazılım ne zaman mantıklı?",
        metin: [
          "Hazır program işinizin çoğunu görüyorsa onu kullanın; daha ucuz ve hızlıdır. Özel yazılım, aynı bilgiyi üç ayrı yere yazdığınızda, Excel dosyası kimde güncel belli olmadığında ya da işinizin asıl kısmı hiçbir hazır programa sığmadığında anlam kazanır.",
          "Bu yüzden ilk görüşmede ekranları değil bir iş gününüzü soruyoruz: sipariş nereden geliyor, kim neyi nereye yazıyor, gün sonunda ne sayılıyor.",
        ],
      },
      {
        baslik: "Küçük başlayın",
        metin: [
          "Bütün firmayı tek seferde yeni sisteme geçirmek risklidir. En çok zaman kaybettiren tek işi seçip önce onu yazıyoruz. Ekip kullanmaya başlayınca sıradaki bölümü ekliyoruz.",
        ],
      },
    ],
    surec: [
      { ad: "İş akışı", metin: "Bugünkü kâğıt, Excel ve program düzenini adım adım çıkarıyoruz." },
      { ad: "İlk bölüm", metin: "En çok kazandıracak kısmı seçip kapsamını yazıyoruz." },
      { ad: "Deneme", metin: "Gerçek kullanıcılarla, eski düzen sürerken yan yana deniyoruz." },
      { ad: "Geçiş", metin: "Eski verileri aktarıyor, kullanacak kişilere gösteriyoruz." },
    ],
    teslim: ["Tarayıcıdan çalışan yönetim paneli", "Rol ve yetki ayarları", "Aktarılmış başlangıç verisi", "Kullanım anlatımı"],
    sss: [
      { q: "Mevcut programımla konuşabilir mi?", a: "Programın dışarıya veri veren bir bağlantısı (API) ya da dosya aktarımı varsa evet. Yoksa bunu görüşmede açıkça söyleriz." },
      { q: "Verilerim nerede duruyor?", a: "Barındırma yerini ve yedekleme düzenini proje başında birlikte seçiyor, kapsama yazıyoruz." },
      { q: "Sonradan yeni özellik eklenebilir mi?", a: "Evet, bölüm bölüm yazmamızın nedeni bu. Her ek kendi kapsamı ve fiyatıyla gelir." },
    ],
    yazilar: ["excelden-ozel-yazilima-gecis", "yedek-parca-e-ticaret-sitesi"],
    ilgili: ["mobil-uygulama-gelistirme", "e-ticaret-sitesi", "kurumsal-web-tasarim"],
  },
  mobil: {
    bolumler: [
      {
        baslik: "Uygulama mı, mobil uyumlu site mi?",
        metin: [
          "Müşteriniz size ayda bir uğruyorsa uygulama indirmez; hızlı bir site yeter. Her gün ya da her hafta aynı işi yapacaksa, bildirim gerekiyorsa veya internet yokken de çalışması isteniyorsa uygulama doğru karardır.",
          "Kararsızsanız önce web panelini kurup kullanım oturunca uygulamaya geçmek, iki işi aynı anda başlatmaktan daha az risklidir.",
        ],
      },
      {
        baslik: "Mağaza süreci takvime girer",
        metin: [
          "App Store ve Google Play her uygulamayı inceler, eksik bulursa geri çevirir. Gizlilik metni, test hesabı ve mağaza görselleri bu yüzden baştan hazırlanır. Kendi uygulamamız STOICUM bu süreçten geçti ve App Store'da yayında.",
        ],
      },
    ],
    surec: [
      { ad: "Tek iş", metin: "Kullanıcının uygulamayı açma nedenini tek cümleye indiriyoruz." },
      { ad: "Ekranlar", metin: "Akışı tıklanabilir taslakta deniyoruz." },
      { ad: "Geliştirme", metin: "Ara sürümleri telefonunuza kuruyor, geri bildirimle ilerliyoruz." },
      { ad: "Mağaza", metin: "Başvuruyu hazırlıyor, inceleme notlarını cevaplıyoruz." },
    ],
    teslim: ["iOS ve/veya Android uygulaması", "Mağaza metinleri ve görselleri", "Gerekiyorsa yönetim paneli", "Yayın sonrası sürüm planı"],
    sss: [
      { q: "Mağaza hesabı kimin adına açılmalı?", a: "Sizin adınıza. Uygulama firmanızın hesabında durursa ajans değişse de uygulama sizde kalır. Mağazaların geliştirici ücretini siz ödersiniz." },
      { q: "iOS ve Android ayrı ayrı mı yazılıyor?", a: "Projeye göre değişir. Çoğu iş uygulamasında ortak kod yeterlidir; cihaz özelliklerini yoğun kullananlarda ayrı yazmak daha iyi olabilir." },
      { q: "Yayından sonra bakım gerekir mi?", a: "Evet. İşletim sistemleri her yıl güncelleniyor ve mağaza kuralları değişiyor. Bakım kapsamını teklifte ayrı yazıyoruz." },
    ],
    yazilar: ["uygulama-mi-mobil-site-mi"],
    ilgili: ["ozel-yazilim-erp", "oyun-gelistirme", "urun-tanitim-videosu"],
  },
  oyun: {
    bolumler: [
      {
        baslik: "Oyun projesine nereden başlanır?",
        metin: [
          "Oynanabilir en küçük parçadan. Bütün hikâyeyi ve haritayı planlamadan önce bir dakikalık oynanışın eğlenceli olup olmadığını görmek gerekir. Değilse büyük bir bütçe harcamadan yön değiştirilir.",
          "Açık Atölye'de kendi oyunlarımızın hangi aşamada olduğunu yazıyoruz. Bitmemiş işi bitmiş gibi göstermiyoruz.",
        ],
      },
    ],
    surec: [
      { ad: "Fikir", metin: "Oyuncunun sürekli tekrar edeceği hareketi tanımlıyoruz." },
      { ad: "Prototip", metin: "Basit şekillerle oynanabilir bir deneme çıkarıyoruz." },
      { ad: "Üretim", metin: "Görsel, ses ve bölümleri tutan prototipin üstüne kuruyoruz." },
      { ad: "Yayın", metin: "Mağaza sayfasını ve test sürümünü hazırlıyoruz." },
    ],
    teslim: ["Oynanabilir prototip", "Hedef platform için oyun sürümü", "Mağaza görselleri", "Proje dosyaları (kapsama yazıldıysa)"],
    sss: [
      { q: "Tanıtım için küçük bir oyun yaptırabilir miyim?", a: "Evet. Fuar standı ya da kampanya için tarayıcıda açılan tek mekanikli oyunlar daha küçük bir kapsamdır." },
      { q: "Hazır 3B modeller kullanıyor musunuz?", a: "Gerektiğinde lisanslı ortam ve modeller kullanıyor, bunu belirtiyoruz. Istanbul Life'taki İstiklal çevresi böyle lisanslandı." },
    ],
    yazilar: [],
    ilgili: ["mobil-uygulama-gelistirme", "ozel-yazilim-erp"],
  },
  film: {
    bolumler: [
      {
        baslik: "Yapay zekâ ile film nerede işe yarar, nerede yaramaz?",
        metin: [
          "Karlı bir dağda bot göstermek ya da ürünü üç farklı şehirde denemek için set kurmak pahalıdır; burada yapay zekâ gerçek bir avantaj sağlar. Bir makinenin nasıl kurulduğunu göstermekte ise gerçek görüntünün yerini tutmaz.",
          "R&G için hazırladığımız iki filmde karlı dağ, orman ve stüdyo sahneleri yapay zekâ ile üretildi; kurgu, yazılar ve müzik üstüne eklendi. Filmler Rusça konuşan alıcılara yönelikti.",
        ],
      },
      {
        baslik: "İzleyiciyi yanıltmamak",
        metin: [
          "Ürün gerçekte neyse filmde de o görünmeli. Olmayan bir özelliği, sahte bir kullanıcı yorumunu ya da gerçek bir kişinin izinsiz görüntüsünü üretmiyoruz. Yayın yapacağınız platformun yapay zekâ etiketi isteyip istemediğini de kontrol etmenizi öneriyoruz.",
        ],
      },
    ],
    surec: [
      { ad: "Ürün fotoğrafı", metin: "Farklı açılardan net fotoğrafları alıyoruz." },
      { ad: "Senaryo", metin: "Sahneleri, yazıyı ve süreyi yazılı onaylatıyoruz." },
      { ad: "Sahne üretimi", metin: "Sahneleri üretiyor, ürünle uyuşmayanları eliyoruz." },
      { ad: "Kurgu", metin: "Ses, müzik ve yazıyı ekleyip ölçülere göre çıkarıyoruz." },
    ],
    teslim: ["Yayına hazır film (MP4)", "Reels, TikTok ve pazaryeri ölçüleri", "Altyazılı ve altyazısız sürüm", "Kapak görseli"],
    sss: [
      { q: "Tek fotoğraf yeterli mi?", a: "Kısa bir film için bazen evet. Ürün farklı açılardan görünecekse her açının fotoğrafı gerekir, yoksa yapay zekâ görmediği yeri uydurur." },
      { q: "Filmde gerçek insan yüzü kullanabilir misiniz?", a: "Yalnızca o kişinin yazılı izni varsa. Tanınmış kişilerin görüntüsünü ya da sesini taklit etmiyoruz." },
      { q: "Başka dillerde de hazırlanıyor mu?", a: "Evet, yazı ve seslendirme değiştirilerek. Son okumayı o dili bilen birinin yapmasını öneriyoruz." },
    ],
    yazilar: ["ai-video-urun-dogrulugu", "urun-tanitim-videosu-senaryosu"],
    ilgili: ["urun-tanitim-videosu", "reels-shorts-duzenleme", "video-montaj-kurgu"],
  },
};
