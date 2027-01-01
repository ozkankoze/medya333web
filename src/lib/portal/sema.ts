import "server-only";
import { ensureSchema, sql } from "@/lib/db";

/**
 * PORTAL TABLOLARI
 *
 * Her kayıt proje_id taşır ve bağlar (proje_id, id) çiftiyle kurulur: bir
 * projenin görevi, dosyası ya da onayı veritabanı düzeyinde bile başka bir
 * projeye bağlanamaz. Ortak referans, blog ve talep tablolarına dokunulmaz.
 *
 * dis_kaynak / dis_id: 333 OS ile ileride eşleşmek için boş bırakılan alanlar.
 */
let hazir: Promise<void> | null = null;

export function portalTablolari(): Promise<void> {
  if (!sql) return Promise.resolve();
  hazir ??= kur().catch((e) => {
    hazir = null;
    throw e;
  });
  return hazir;
}

async function kur() {
  const s = sql!;
  await ensureSchema();
  const [v] = await s`SELECT to_regclass('portal_denetim') IS NOT NULL AS var`;
  if (v.var) return sutunlar();
  await s.transaction([
    s`CREATE TABLE IF NOT EXISTS portal_projeleri (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug TEXT NOT NULL UNIQUE,
      ad TEXT NOT NULL,
      ajans TEXT NOT NULL DEFAULT 'Medya333',
      tur TEXT NOT NULL DEFAULT '',
      asama TEXT NOT NULL DEFAULT '',
      surum TEXT NOT NULL DEFAULT '',
      platformlar TEXT NOT NULL DEFAULT '',
      baslangic DATE NOT NULL,
      teslim DATE NOT NULL,
      durum TEXT NOT NULL DEFAULT 'planlandi',
      tema JSONB NOT NULL DEFAULT '{}'::jsonb,
      kapak_id UUID,
      sifre_ozet TEXT,
      erisim_acik BOOLEAN NOT NULL DEFAULT FALSE,
      arsiv TIMESTAMPTZ,
      son_guncelleme TIMESTAMPTZ,
      dis_kaynak TEXT,
      dis_id TEXT,
      olustu TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_asamalari (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL REFERENCES portal_projeleri(id) ON DELETE RESTRICT,
      sira INT NOT NULL,
      ad TEXT NOT NULL,
      tur TEXT NOT NULL DEFAULT 'hafta',
      baslangic DATE NOT NULL,
      bitis DATE NOT NULL,
      UNIQUE (proje_id, id)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_gorevleri (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL,
      asama_id UUID NOT NULL,
      sira INT NOT NULL,
      ad TEXT NOT NULL,
      aciklama TEXT NOT NULL DEFAULT '',
      ic_not TEXT NOT NULL DEFAULT '',
      durum TEXT NOT NULL DEFAULT 'planlandi'
        CHECK (durum IN ('planlandi','gelistiriliyor','test','onay','tamamlandi')),
      tamamlandi DATE,
      dis_id TEXT,
      CHECK ((durum = 'tamamlandi') = (tamamlandi IS NOT NULL)),
      UNIQUE (proje_id, id),
      FOREIGN KEY (proje_id, asama_id) REFERENCES portal_asamalari(proje_id, id)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_raporlari (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL REFERENCES portal_projeleri(id),
      tarih DATE NOT NULL,
      baslik TEXT NOT NULL,
      yapilan TEXT NOT NULL DEFAULT '',
      devam TEXT NOT NULL DEFAULT '',
      hedef TEXT NOT NULL DEFAULT '',
      onay_notu TEXT NOT NULL DEFAULT '',
      ic_not TEXT NOT NULL DEFAULT '',
      ilerleme INT,
      yayin TIMESTAMPTZ,
      UNIQUE (proje_id, id),
      UNIQUE (proje_id, tarih)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_dosyalari (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL REFERENCES portal_projeleri(id),
      rapor_id UUID,
      ad TEXT NOT NULL,
      aciklama TEXT NOT NULL DEFAULT '',
      kategori TEXT NOT NULL,
      tur TEXT NOT NULL DEFAULT 'dosya' CHECK (tur IN ('dosya','baglanti')),
      mime TEXT NOT NULL DEFAULT '',
      uzanti TEXT NOT NULL DEFAULT '',
      boyut BIGINT NOT NULL DEFAULT 0,
      url TEXT NOT NULL DEFAULT '',
      konsept BOOLEAN NOT NULL DEFAULT FALSE,
      indirilebilir BOOLEAN NOT NULL DEFAULT FALSE,
      yayinda BOOLEAN NOT NULL DEFAULT FALSE,
      hazir BOOLEAN NOT NULL DEFAULT FALSE,
      olustu TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (proje_id, id),
      FOREIGN KEY (proje_id, rapor_id) REFERENCES portal_raporlari(proje_id, id)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_dosya_parcalari (
      dosya_id UUID NOT NULL REFERENCES portal_dosyalari(id) ON DELETE CASCADE,
      sira INT NOT NULL,
      veri BYTEA NOT NULL,
      PRIMARY KEY (dosya_id, sira)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_onaylari (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL REFERENCES portal_projeleri(id),
      baslik TEXT NOT NULL,
      aciklama TEXT NOT NULL DEFAULT '',
      durum TEXT NOT NULL DEFAULT 'bekliyor'
        CHECK (durum IN ('bekliyor','revize','calisiliyor','onaylandi','kapali')),
      olustu TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (proje_id, id)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_surumleri (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL,
      onay_id UUID NOT NULL,
      no INT NOT NULL,
      notu TEXT NOT NULL DEFAULT '',
      karar TEXT CHECK (karar IN ('onay','revize')),
      karar_zamani TIMESTAMPTZ,
      olustu TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (proje_id, id),
      UNIQUE (onay_id, no),
      FOREIGN KEY (proje_id, onay_id) REFERENCES portal_onaylari(proje_id, id)
    )`,
    // ON DELETE yok: onaya sunulmuş bir dosya silinemez, eski sürümler korunur.
    s`CREATE TABLE IF NOT EXISTS portal_surum_dosyalari (
      proje_id UUID NOT NULL,
      surum_id UUID NOT NULL,
      dosya_id UUID NOT NULL,
      PRIMARY KEY (surum_id, dosya_id),
      FOREIGN KEY (proje_id, surum_id) REFERENCES portal_surumleri(proje_id, id),
      FOREIGN KEY (proje_id, dosya_id) REFERENCES portal_dosyalari(proje_id, id)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_yanitlari (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL,
      surum_id UUID NOT NULL,
      kimden TEXT NOT NULL CHECK (kimden IN ('musteri','ajans')),
      tur TEXT NOT NULL CHECK (tur IN ('onay','revize','yorum')),
      metin TEXT NOT NULL DEFAULT '',
      olustu TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      FOREIGN KEY (proje_id, surum_id) REFERENCES portal_surumleri(proje_id, id)
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_duyurulari (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      proje_id UUID NOT NULL REFERENCES portal_projeleri(id),
      baslik TEXT NOT NULL,
      metin TEXT NOT NULL DEFAULT '',
      yayin TIMESTAMPTZ,
      olustu TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_oturumlari (
      ozet TEXT PRIMARY KEY,
      proje_id UUID NOT NULL REFERENCES portal_projeleri(id) ON DELETE CASCADE,
      son_kullanim TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      bitis TIMESTAMPTZ NOT NULL,
      olustu TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
    s`CREATE TABLE IF NOT EXISTS portal_denemeleri (
      id BIGSERIAL PRIMARY KEY,
      kapi TEXT NOT NULL,
      ip_ozet TEXT NOT NULL,
      zaman TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
    s`CREATE INDEX IF NOT EXISTS portal_denemeleri_i ON portal_denemeleri (kapi, zaman)`,
    s`CREATE INDEX IF NOT EXISTS portal_gorevleri_i ON portal_gorevleri (proje_id, asama_id, sira)`,
    s`CREATE INDEX IF NOT EXISTS portal_dosyalari_i ON portal_dosyalari (proje_id, olustu)`,
    s`CREATE INDEX IF NOT EXISTS portal_yanitlari_i ON portal_yanitlari (proje_id, olustu)`,
    // Bu tablo en son kurulur: varlığı, kurulumun tamamlandığını gösterir.
    s`CREATE TABLE IF NOT EXISTS portal_denetim (
      id BIGSERIAL PRIMARY KEY,
      proje_id UUID,
      kim TEXT NOT NULL,
      islem TEXT NOT NULL,
      ayrinti TEXT NOT NULL DEFAULT '',
      ip_ozet TEXT NOT NULL DEFAULT '',
      zaman TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
  ]);
  await sutunlar();
}

/** Sonradan eklenen alanlar. Yalnızca sütun ekler; var olan kayıtları değiştirmez, silmez. */
async function sutunlar() {
  const s = sql!;
  const [v] = await s`SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'portal_projeleri' AND column_name = 'konsept_etiketi'`;
  if (v) return;
  await s.transaction([
    s`ALTER TABLE portal_projeleri ADD COLUMN IF NOT EXISTS ekran_yonu TEXT NOT NULL DEFAULT ''`,
    s`ALTER TABLE portal_projeleri ADD COLUMN IF NOT EXISTS kapsam TEXT NOT NULL DEFAULT ''`,
    s`ALTER TABLE portal_projeleri ADD COLUMN IF NOT EXISTS konsept_etiketi TEXT NOT NULL DEFAULT ''`,
  ]);
}
