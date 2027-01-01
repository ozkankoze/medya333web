# Müşteri proje portalı

Her müşteri projesi `medya333.com/<proje-adresi>` altında şifreyle açılan ayrı bir portaldır. Yönetimi `/panel/portal` altındadır. Bu depo herkese açık olduğu için müşteri adı, plan, şifre ve dosya buraya yazılmaz; hepsi veritabanında durur.

## Günlük kullanım

1. `/panel` adresine yönetici şifresiyle girin, **Müşteri portalları**nı açın.
2. Projeyi seçin. İşler yedi bölümde toplanır:

| Bölüm | Ne yapılır |
|---|---|
| Takvim ve görevler | Yuvarlağa basınca görev tamamlanır, tekrar basınca geri alınır. “Düzenle” ile durum, açıklama, tarih ve kurum içi not girilir. |
| Haftalık raporlar | Rapor taslak olarak yazılır, hazır olunca “Raporu yayınla” denir. O anki ilerleme yüzdesi rapora sabitlenir. |
| Dosyalar | Görsel, video, PDF, zip, apk ve glb yüklenir; test sürümü bağlantısı eklenir. “Müşteriye yayınla” işaretlenene kadar müşteri göremez. |
| Onay ve revizeler | Dosya seçilip onaya sunulur. Revize gelirse “Yeni sürüm sun” kullanılır; eski sürümler ve kararlar silinmez. |
| Güncellemeler | Kısa duyurular. Taslak tutulabilir. |
| Proje ve erişim | Ad, adres, tarihler, ekran yönü, kapsam açıklaması, konsept etiketi, renkler, şifre, erişim ve arşiv. |
| İşlem kaydı | Kim, ne zaman, ne yaptı (son 200 kayıt). |

İlerleme yüzdesi yalnızca “Tamamlandı” durumundaki görevlerden hesaplanır; elle yazılamaz, zamanla artmaz.

Müşterinin göremediği yerler: kurum içi notlar, taslak raporlar, taslak güncellemeler, yayınlanmamış dosyalar, işlem kaydı.

## Yeni proje

**Yeni proje oluştur** formunu doldurun. Takvimi tek seferde eklemek için “Hazır plan” alanına şu biçimde JSON yapıştırılabilir:

```json
{
  "asamalar": [
    { "ad": "Hafta 1", "tur": "hafta", "baslangic": "2030-01-07", "bitis": "2030-01-13", "gorevler": ["Görev bir", "Görev iki"] },
    { "ad": "Teslim", "tur": "teslim", "baslangic": "2030-01-14", "bitis": "2030-01-16", "gorevler": ["Son kontrol"] }
  ],
  "raporlar": [{ "tarih": "2030-01-11", "baslik": "1. hafta raporu" }]
}
```

Bütün görevler “Planlandı” başlar. Sonra **Proje ve erişim** bölümünde şifre oluşturup erişimi açın. Şifre bir kez gösterilir. Yeni adresin açılması 30 saniyeyi bulabilir.

Müşteri şifreyi unutursa yenisi oluşturulur; eski oturumlar kapanır.

## Sınırlar

- Dosya başına 60 MB, proje başına 250 MB. Daha büyük videolar ve test sürümleri bağlantı olarak eklenir.
- Dosyalar Postgres'te tutulur, ek servis gerekmez. Veritabanı planınızın depolama sınırı geçerlidir; panelden izleyin. Büyürse özel (private) bir dosya deposuna geçilebilir, değişecek tek dosya `src/lib/portal/depo.ts`'tir.
- Sitenin kendi adresleri projeye verilemez. Kökte yeni bir sayfa açılırsa `src/lib/portal/adres.ts` ve `src/proxy.ts` listelerine eklenmelidir; test bunu denetler.

## Teknik yapı

- `src/proxy.ts`: kök adresi portala yönlendirir, güvenlik başlıklarını ekler. Güvenlik kapısı değildir.
- `src/app/portal/`: müşteri ekranları. Oturum her sayfada, işlemde ve dosyada yeniden denetlenir.
- `src/app/panel/portal/`: yönetim. Her işlem yönetici oturumunu kendi denetler.
- `src/lib/portal/sema.ts`: tablolar ilk kullanımda kendiliğinden oluşur, hepsi `portal_` önekiyle başlar; mevcut tablolara dokunulmaz.
- `dis_kaynak` ve `dis_id` sütunları boştur, ileride başka bir sistemle eşleme için ayrılmıştır.

Ortam değişkenleri sitedekilerle aynıdır: `DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SECRET`.

## Yerelde çalıştırma

```bash
node scripts/yerel-kur.mjs
```

```bash
node scripts/yerel-portal.mjs
```

Yerel veritabanı `ozel/yerel-db` içindedir, canlıyla bağlantısı yoktur. Giriş bilgileri `ozel/yerel-girisler.txt` dosyasına yazılır (git dışı).

Testler (Chrome kurulu olmalı, kendi boş veritabanını açar):

```bash
npm run build && node scripts/portal-test.mjs
```
