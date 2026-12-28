/**
 * İLK 30 GÜNÜN YAZI TAKVİMİ
 *
 * Veritabanı ilk kurulduğunda blog_konulari tablosuna aktarılır; sonrasında
 * sıra ve konular /panel/blog/takvim sayfasından yönetilir. Her konunun ayrı
 * bir müşteri sorusu ve ayrı bir anahtar kelimesi vardır.
 *
 * `aci` yazıda mutlaka olması gerekenleri, `gercek` ise kullanılabilecek
 * doğrulanmış firma bilgisini taşır. Orada yazmayan bir proje bilgisi
 * yazıya eklenmez.
 */
export type Konu = {
  sira: number;
  slug: string;
  baslik: string;
  anahtar: string;
  niyet: "Bilgi" | "Karar öncesi araştırma" | "Sorun çözme" | "Satın alma";
  kategori: string;
  hizmetler: string[];
  soru: string;
  aci: string;
  gercek?: string;
  kapak?: string;
  kapakAlt?: string;
};

const OCEAN =
  "Ocean Gym için dört bölümde toplam 92,455 m² alana yönelik dijital cam giydirme ve cephe grafik tasarımı hazırladık. Ön cephe üst kat 1045 × 320 cm. Pilates bölümü beş cam panel. Cephede Poseidon ve dalga teması, pilates bölümünde pastel tonlar ve sade figürler var. Baskı ve montajı biz yapmadık; görseller dijital uygulama önizlemesi. Proje sayfası: /atolye/ocean-gym";
const OCEAN_KAPAK = {
  kapak: "/atolye/ocean-gym-on-cephe-ust-kat.webp",
  kapakAlt: "Ocean Gym ön cephe üst kat cam giydirme tasarımının dijital uygulama önizlemesi",
};

const liste: Omit<Konu, "sira">[] = [
  {
    slug: "kurumsal-web-sitesi-nasil-olmali", baslik: "Kurumsal web sitesi nasıl olmalı? Ziyaretçinin aradığı yedi bilgi",
    anahtar: "kurumsal web sitesi nasıl olmalı", niyet: "Bilgi", kategori: "Web Tasarım",
    hizmetler: ["kurumsal-web-tasarim"], soru: "Kurumsal sitemde hangi sayfalar ve bilgiler olmalı?",
    aci: "Sayfa sayfa kontrol listesi; olmasa da olur denebilecek bölümler; ana sayfada ilk ekranda ne yazmalı; kötü ve iyi giriş cümlesi örneği.",
  },
  {
    slug: "logo-tasarimi-nasil-yapilir", baslik: "Logo tasarımı nasıl yapılır? Fikirden teslim dosyasına adımlar",
    anahtar: "logo tasarımı nasıl yapılır", niyet: "Bilgi", kategori: "Grafik Tasarım",
    hizmetler: ["logo-tasarimi"], soru: "Logo yaptırırken süreç nasıl işler ve benden ne istenir?",
    aci: "Görüşmede sorulan sorular, eskiz, küçük boy ve tek renk denemesi, teslim dosyaları; yapay zekâ ile üretilen logonun tipik sorunları.",
  },
  {
    slug: "cnc-icin-vektorel-dosya-hazirlama", baslik: "CNC için vektörel dosya nasıl hazırlanır? Kesimden önce kontrol listesi",
    anahtar: "cnc için vektörel dosya hazırlama", niyet: "Bilgi", kategori: "Grafik Tasarım",
    hizmetler: ["cnc-vektorel-cizim", "vektorel-cizim"], soru: "Atölye dosyamı neden geri gönderdi, nasıl düzeltirim?",
    aci: "Kapalı kontur, çift çizgi, birim ve ölçek, katman, harf içi köprü, uç çapı ve iç köşe; atölyeye sorulacak sorular. Kesim yapmadığımız belirtilsin.",
  },
  {
    slug: "spor-salonu-cephe-ic-mekan-grafik", baslik: "Spor salonu cephe ve cam grafikleri nasıl planlanır?",
    anahtar: "spor salonu grafik tasarımı", niyet: "Karar öncesi araştırma", kategori: "Sektör",
    hizmetler: ["cam-giydirme-cephe-grafik-tasarimi"], soru: "Salonumun camlarına ne yaptırmalıyım, nereden başlamalıyım?",
    aci: "Bölümlere göre görsel dil (ağırlık alanı ile pilates farkı), dışarıdan görünürlük, mahremiyet, panel bölünmesi.", gercek: OCEAN, ...OCEAN_KAPAK,
  },
  {
    slug: "insaat-firmasi-web-sitesi", baslik: "İnşaat firması web sitesinde neler olmalı? Projeyi satan sayfa düzeni",
    anahtar: "inşaat firması web sitesi", niyet: "Karar öncesi araştırma", kategori: "Sektör",
    hizmetler: ["kurumsal-web-tasarim"], soru: "Müteahhit olarak sitemde projeleri nasıl göstermeliyim?",
    aci: "Devam eden, tamamlanan proje ayrımı; daire planı, konum, teslim durumu; render ile gerçek fotoğrafın etiketlenmesi; arsa sahibine ayrı sayfa.",
  },
  {
    slug: "logo-dosya-turleri-svg-pdf-png", baslik: "SVG, PDF, PNG, AI: logonun hangi dosyası nerede kullanılır?",
    anahtar: "logo dosya türleri", niyet: "Bilgi", kategori: "Grafik Tasarım",
    hizmetler: ["vektorel-cizim", "logo-tasarimi"], soru: "Matbaa vektörel logo istiyor, elimdeki dosya olur mu?",
    aci: "Dosya türü ve kullanım yeri tablosu (en çok üç sütun); elindeki dosyanın gerçekten vektörel olup olmadığını anlama yöntemi.",
  },
  {
    slug: "kurumsal-kimlikte-neler-olur", baslik: "Kurumsal kimlik çalışmasında neler olur, hangisi size gerekli?",
    anahtar: "kurumsal kimlik çalışması neleri kapsar", niyet: "Karar öncesi araştırma", kategori: "Grafik Tasarım",
    hizmetler: ["kurumsal-kimlik-tasarimi"], soru: "Kurumsal kimlik paketinde yazan kalemlerin hangisi işime yarar?",
    aci: "Firma büyüklüğüne göre üç senaryo: tek kişilik iş, ekip, şubeli firma; paketten çıkarılabilecek kalemler.",
  },
  {
    slug: "sanayi-uretici-firma-web-sitesi", baslik: "Sanayi firması web sitesi: satın almacı ilk nereye bakar?",
    anahtar: "sanayi firması web sitesi", niyet: "Karar öncesi araştırma", kategori: "Sektör",
    hizmetler: ["kurumsal-web-tasarim", "cok-dilli-ihracat-web-sitesi"], soru: "Üretici firmayız, müşteri zaten bizi tanıyor; site ne işe yarayacak?",
    aci: "Makine parkuru, kapasite, belge, teknik föy, numune ve teklif akışı; gizlilik gereği adı yazılamayan referanslar nasıl anlatılır.",
    gercek: "Lockout Turkey ve Köse İş Güvenliği sitelerinde alıcı ürünleri teklif sepetine ekliyor.",
  },
  {
    slug: "tabela-tasariminda-okunurluk", baslik: "Tabela tasarımında okunurluk: uzaktan görünen yazı nasıl seçilir?",
    anahtar: "tabela tasarımı okunurluk", niyet: "Bilgi", kategori: "Grafik Tasarım",
    hizmetler: ["tabela-grafik-tasarimi"], soru: "Tabelam güzel ama uzaktan okunmuyor, neden?",
    aci: "Kontrast, harf kalınlığı, satır sayısı, gece görünümü; telefonla karşı kaldırımdan yapılan basit deneme. Üretim ve montaj yapmadığımız belirtilsin.",
  },
  {
    slug: "uygulama-mi-mobil-site-mi", baslik: "Mobil uygulama mı, mobil uyumlu site mi? Karar için beş soru",
    anahtar: "mobil uygulama mı web sitesi mi", niyet: "Karar öncesi araştırma", kategori: "Yazılım",
    hizmetler: ["mobil-uygulama-gelistirme"], soru: "İşim için uygulama yaptırmalı mıyım?",
    aci: "Kullanım sıklığı, bildirim, çevrimdışı çalışma, mağaza incelemesi, bakım yükü; uygulamanın gereksiz olduğu durumlar.",
    gercek: "Kendi uygulamamız STOICUM App Store'da yayında. SalonKolay randevu platformunun iOS uygulaması var.",
  },
  {
    slug: "cam-giydirme-tasariminda-olcu", baslik: "Cam giydirme tasarımı için ölçü ve fotoğraf nasıl alınır?",
    anahtar: "cam giydirme ölçüsü nasıl alınır", niyet: "Bilgi", kategori: "Grafik Tasarım",
    hizmetler: ["cam-giydirme-cephe-grafik-tasarimi"], soru: "Tasarımcıya hangi ölçüleri ve fotoğrafları göndermeliyim?",
    aci: "Cam numaralandırma, doğrama payı, karşıdan fotoğraf, kol ve menteşe gibi engeller; üretim öncesi son ölçüyü uygulamacının alması.",
    gercek: OCEAN, kapak: "/atolye/ocean-gym-pilates-bolumu.webp",
    kapakAlt: "Ocean Gym pilates bölümünün beş cam panelli tasarımı, dijital uygulama önizlemesi",
  },
  {
    slug: "personel-tasimaciligi-web-sitesi", baslik: "Personel taşımacılığı firması için web sitesi: teklif getiren düzen",
    anahtar: "personel taşımacılığı web sitesi", niyet: "Karar öncesi araştırma", kategori: "Sektör",
    hizmetler: ["kurumsal-web-tasarim"], soru: "Servis firmasıyım, fabrikalardan teklif almak için sitede ne olmalı?",
    aci: "İnsan kaynakları ve idari işler sorumlusunun soruları; güzergâh, vardiya ve kişi sayısı alan teklif formu; belge ve araç bilgisi.",
  },
  {
    slug: "video-montaj-icin-goruntu-hazirlama", baslik: "Video montajı için görüntüler nasıl hazırlanır ve gönderilir?",
    anahtar: "video montaj için görüntü hazırlama", niyet: "Bilgi", kategori: "Video",
    hizmetler: ["video-montaj-kurgu"], soru: "Telefonla çektim, kurguya nasıl göndereyim?",
    aci: "Çekim ayarı, ses, klasör adlandırma, özgün dosyayı bağlantıyla gönderme, akış notu; kurguda düzelmeyen hatalar. Çekim yapmadığımız belirtilsin.",
  },
  {
    slug: "chatgpt-reklam-metrikleri", baslik: "ChatGPT reklamlarında hangi metrikler takip edilmeli?",
    anahtar: "chatgpt reklamlarında hangi metrikler takip edilir", niyet: "Bilgi", kategori: "Yapay Zeka",
    hizmetler: ["seo-hizmetleri"], soru: "Reklamın işe yaradığını hangi sayıdan anlarım?",
    aci: "Yalnızca ölçüme odaklan: gösterim, tıklama, dönüşüm, site içi etiketleme. Güncel resmî yardım sayfasından doğrula, doğrulanamayanı yazma. Sistemi tanıtma; /blog/chatgpt-reklamlari-turkiye yazısına bağla.",
  },
  {
    slug: "emlak-ofisi-web-sitesi", baslik: "Emlak ofisi web sitesi: ilan portalı varken neden gerekir?",
    anahtar: "emlak web sitesi", niyet: "Karar öncesi araştırma", kategori: "Sektör",
    hizmetler: ["kurumsal-web-tasarim"], soru: "İlanlarım portalda, kendi siteme gerek var mı?",
    aci: "Mülk sahibini ikna eden sayfa ile alıcı sayfası farkı; bölge rehberi; ilan güncelliği sorunu; sitenin gereksiz olduğu durum.",
  },
  {
    slug: "reels-altyazi-guvenli-alan", baslik: "Reels ve Shorts altyazısı ekranın neresine konur?",
    anahtar: "reels altyazı güvenli alan", niyet: "Sorun çözme", kategori: "Video",
    hizmetler: ["reels-shorts-duzenleme"], soru: "Altyazım düğmelerin altında kalıyor, ne yapmalıyım?",
    aci: "Uygulama arayüzünün kapattığı bölgeler, yazı boyu, satır uzunluğu, sessiz izleme; ölçü verilecekse resmî kaynaktan alınsın.",
  },
  {
    slug: "excelden-ozel-yazilima-gecis", baslik: "Excel ne zaman yetmez? Özel yazılıma geçişin işaretleri",
    anahtar: "excelden özel yazılıma geçiş", niyet: "Karar öncesi araştırma", kategori: "Yazılım",
    hizmetler: ["ozel-yazilim-erp"], soru: "İşimi Excel ile yürütüyorum, yazılım yaptırmanın zamanı geldi mi?",
    aci: "Beş somut işaret, hazır programın yettiği durumlar, tek süreçle başlama, geçiş haftası; kısa bir örnek iş akışı (örnek olduğu belirtilsin).",
  },
  {
    slug: "urun-katalogu-hazirlama", baslik: "Ürün kataloğu hazırlarken tasarımcıya ne verilmeli?",
    anahtar: "ürün kataloğu hazırlama", niyet: "Bilgi", kategori: "Grafik Tasarım",
    hizmetler: ["katalog-brosur-tasarimi"], soru: "Katalog yaptıracağım, işe nereden başlayayım?",
    aci: "Ürün tablosunun sütunları, görsel adı ve ürün kodu eşleşmesi, örnek sayfa onayı, son okuma; sık değişen fiyatın katalogdan çıkarılması.",
  },
  {
    slug: "teklif-formunda-hangi-alanlar", baslik: "Web sitesi teklif formunda hangi alanlar olmalı?",
    anahtar: "teklif formu alanları", niyet: "Sorun çözme", kategori: "Web Tasarım",
    hizmetler: ["kurumsal-web-tasarim", "e-ticaret-sitesi"], soru: "Formu açıyorlar ama göndermiyorlar, neden?",
    aci: "Zorunlu alan sayısı, telefon ile e-posta seçimi, hata mesajı, gönderim sonrası ekran; sektöre göre üç kısa form örneği.",
  },
  {
    slug: "urun-tanitim-videosu-senaryosu", baslik: "Ürün tanıtım videosu senaryosu nasıl yazılır? 30 saniyelik örnek",
    anahtar: "ürün tanıtım videosu senaryosu", niyet: "Bilgi", kategori: "Video",
    hizmetler: ["urun-tanitim-videosu"], soru: "Videoda ne anlatacağımı nasıl planlarım?",
    aci: "Sahne, görüntü ve yazı sırasıyla kurgu bir ürün için örnek senaryo (örnek olduğu belirtilsin); en çok sorulan üç soru yöntemi.",
    gercek: "R&G kışlık botları için 15 saniyelik iki dikey reklam filmi hazırladık. Proje sayfası: /atolye/rg-reklam-filmleri",
    kapak: "/atolye/rg.webp", kapakAlt: "R&G kışlık botları için hazırlanan reklam filminden kare",
  },
  {
    slug: "search-console-hangi-sayfa", baslik: "Search Console'da gösterim var tıklama yok: ne yapmalı?",
    anahtar: "search console gösterim var tıklama yok", niyet: "Sorun çözme", kategori: "SEO",
    hizmetler: ["seo-hizmetleri"], soru: "Google beni gösteriyor ama kimse tıklamıyor, neden?",
    aci: "Ortalama konumu okuma, sorgu ile sayfa eşleşmesi, başlık ve açıklama düzeltme, yanlış sorguda görünme; adım adım inceleme sırası.",
  },
  {
    slug: "instagram-gonderi-sablonu", baslik: "Instagram gönderi şablonu nasıl kurulur? Dört gönderi türü yeter",
    anahtar: "instagram gönderi şablonu", niyet: "Bilgi", kategori: "Grafik Tasarım",
    hizmetler: ["sosyal-medya-tasarimi"], soru: "Her gönderide sıfırdan başlamamak için ne yapabilirim?",
    aci: "Dört tekrar eden tür, yazı ve boşluk kuralı, şablonun bozulmaması; küçük bir işletme için bir haftalık örnek plan.",
  },
  {
    slug: "e-ticaret-urun-aciklamasi", baslik: "E-ticarette ürün açıklaması nasıl yazılır? Kopya metinden kurtulmak",
    anahtar: "e-ticaret ürün açıklaması nasıl yazılır", niyet: "Bilgi", kategori: "E-Ticaret",
    hizmetler: ["e-ticaret-sitesi"], soru: "Üreticinin metnini kopyalıyorum, sorun olur mu?",
    aci: "Teknik bilgi ile fayda ayrımı, iade nedeni olan eksik bilgiler, önce hangi ürünlerin yazılacağı; aynı ürün için kötü ve iyi örnek.",
  },
  {
    slug: "ai-video-urun-dogrulugu", baslik: "Yapay zekâ ürün videosunda ürün değişiyor: nasıl kontrol edilir?",
    anahtar: "yapay zeka ürün videosu", niyet: "Sorun çözme", kategori: "Yapay Zeka",
    hizmetler: ["ai-reklam-filmleri", "urun-tanitim-videosu"], soru: "Yapay zekâ ile çekilen videoda ürünüm doğru görünür mü?",
    aci: "Logo, dikiş, renk ve oran kontrolü; hangi açıların fotoğrafı gerekir; yapay zekânın uygun olmadığı ürün sahneleri; izleyiciyi yanıltmama.",
    gercek: "R&G filmlerinde karlı dağ, orman ve stüdyo sahneleri yapay zekâ ile üretildi; kurgu, yazı ve müzik eklendi. Proje sayfası: /atolye/rg-reklam-filmleri",
  },
  {
    slug: "landing-page-mi-ana-sayfa-mi", baslik: "Reklamı ana sayfaya mı, landing page'e mi yönlendirmeli?",
    anahtar: "landing page mi ana sayfa mı", niyet: "Karar öncesi araştırma", kategori: "Web Tasarım",
    hizmetler: ["web-tasarim-e-ticaret"], soru: "Reklam veriyorum, tıklayan kişi nereye gitmeli?",
    aci: "Reklam sözü ile sayfa sözünün uyumu, tek hedef, menünün kalıp kalmaması, ölçüm; ana sayfanın doğru olduğu durumlar.",
  },
  {
    slug: "grafik-tasarim-teklif-almadan-once", baslik: "Grafik tasarım teklifi alırken hangi bilgileri vermelisiniz?",
    anahtar: "grafik tasarım teklifi", niyet: "Satın alma", kategori: "Grafik Tasarım",
    hizmetler: ["grafik-tasarim"], soru: "Aynı iş için neden çok farklı fiyatlar geliyor?",
    aci: "Kısa iş tanımı şablonu, dosya teslimi, kaynak dosya, düzeltme hakkı, kullanım alanı; rakam verilmeden fiyatı belirleyen kalemler.",
  },
  {
    slug: "web-sitesi-bakimi-neleri-kapsar", baslik: "Web sitesi bakımı neleri kapsar, yaptırmazsanız ne olur?",
    anahtar: "web sitesi bakımı neleri kapsar", niyet: "Bilgi", kategori: "Web Tasarım",
    hizmetler: ["web-tasarim-e-ticaret", "kurumsal-web-tasarim"], soru: "Site bitti, neden her yıl ödeme yapayım?",
    aci: "Alan adı, barındırma, güvenlik güncellemesi, yedek, form denemesi; altyapıya göre farklar; sözleşmede yazması gerekenler.",
    gercek: "Yaptığımız sitelerde ilk yıl alan adı ve hosting fiyata dahil, ikinci yıldan itibaren yılda 100 USD.",
  },
  {
    slug: "uzun-videodan-reels-cikarmak", baslik: "Uzun videodan Reels çıkarmak: hangi bölüm kesilir, hangisi kalır?",
    anahtar: "uzun videodan reels çıkarma", niyet: "Bilgi", kategori: "Video",
    hizmetler: ["reels-shorts-duzenleme", "video-montaj-kurgu"], soru: "Bir saatlik kaydım var, kısa videoya nasıl dönüştürürüm?",
    aci: "Kendi başına anlaşılan bölüm testi, açılış cümlesi, dikey kadraja uyarlama, seri adlandırma; kesilmemesi gereken bağlam.",
  },
  {
    slug: "seo-raporu-nasil-okunur", baslik: "SEO raporu nasıl okunur? Ajansa sorulacak altı soru",
    anahtar: "seo raporu nasıl okunur", niyet: "Karar öncesi araştırma", kategori: "SEO",
    hizmetler: ["seo-hizmetleri"], soru: "Her ay rapor geliyor ama işe yarıyor mu anlamıyorum.",
    aci: "Gösterim, tıklama, konum ve talep ayrımı; kolay kelimelerle şişirilen rapor; yapılan işin kaydı; erişimin kimde olduğu.",
  },
  {
    slug: "fuar-icin-dijital-katalog-qr", baslik: "Fuarda QR kodlu dijital katalog nasıl hazırlanır?",
    anahtar: "fuar dijital katalog", niyet: "Karar öncesi araştırma", kategori: "Rehber",
    hizmetler: ["katalog-brosur-tasarimi", "e-ticaret-sitesi"], soru: "Fuarda katalog dağıtmak yerine QR kod kullanabilir miyim?",
    aci: "QR kodun açtığı sayfa, stand internetinin zayıf olması, ürün bazlı kod, fuar sonrası takip; /fuar-cozumleri sayfasına bağla.",
    kapak: "/mockup/sofilx-d.webp", kapakAlt: "Sofilx dijital ürün kataloğunun masaüstü ekran görüntüsü",
  },
];

export const TAKVIM: Konu[] = liste.map((k, i) => ({ ...k, sira: i + 1 }));

/** Önerilen ilk yayın günü. Otomasyon tarihe değil sıraya bakar. */
export const TAKVIM_BASI = "2027-01-04";
export const onerilenGun = (sira: number) =>
  new Date(Date.parse(`${TAKVIM_BASI}T00:00:00Z`) + (sira - 1) * 86_400_000).toISOString().slice(0, 10);
