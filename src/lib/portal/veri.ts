import "server-only";
import { cache } from "react";
import { sql } from "@/lib/db";
import { portalTablolari } from "./sema";
import { ADRES_DESENI } from "./adres";
import {
  KONSEPT_ETIKETI, temaTemizle, type Asama, type Dosya, type Duyuru, type Gorev, type GorevDurumu, type Onay, type Rapor, type Surum, type Tema, type Yanit,
} from "./tur";

/**
 * MÜŞTERİNİN GÖREBİLDİĞİ VERİ
 *
 * Portal ekranları veritabanını yalnızca buradan okur. Sütunlar tek tek
 * yazılır: iç notlar, taslaklar ve yayınlanmamış dosyalar sorguya hiç girmez.
 * Her sorgu proje kimliğiyle sınırlıdır.
 */
const iso = (t: unknown) => (t ? new Date(t as string).toISOString() : null);

export type PortalProje = {
  id: string; slug: string; ad: string; ajans: string; tur: string; asama: string; surum: string; platformlar: string;
  ekranYonu: string; kapsam: string; konseptEtiketi: string;
  baslangic: string; teslim: string; durum: GorevDurumu; tema: Tema; kapakId: string | null; acik: boolean; sonGuncelleme: string | null;
};

/** Giriş ekranı ve oturum denetimi için. Şifre özeti bilerek dışarıda. */
export const projeBul = cache(async (slug: string): Promise<PortalProje | null> => {
  if (!sql || !ADRES_DESENI.test(slug)) return null;
  await portalTablolari();
  const [p] = await sql`SELECT id, slug, ad, ajans, tur, asama, surum, platformlar, ekran_yonu, kapsam, konsept_etiketi, baslangic::text AS baslangic, teslim::text AS teslim,
      durum, tema, kapak_id, (erisim_acik AND arsiv IS NULL AND sifre_ozet IS NOT NULL) AS acik, son_guncelleme
    FROM portal_projeleri WHERE slug = ${slug}`;
  if (!p) return null;
  return {
    id: p.id, slug: p.slug, ad: p.ad, ajans: p.ajans, tur: p.tur, asama: p.asama, surum: p.surum, platformlar: p.platformlar,
    ekranYonu: p.ekran_yonu, kapsam: p.kapsam, konseptEtiketi: p.konsept_etiketi || KONSEPT_ETIKETI,
    baslangic: p.baslangic, teslim: p.teslim, durum: p.durum, tema: temaTemizle(p.tema), kapakId: p.kapak_id, acik: p.acik,
    sonGuncelleme: iso(p.son_guncelleme),
  };
});

export async function plan(projeId: string): Promise<Asama[]> {
  const [asamalar, gorevler] = await sql!.transaction([
    sql!`SELECT id, ad, tur, baslangic::text AS baslangic, bitis::text AS bitis FROM portal_asamalari WHERE proje_id = ${projeId} ORDER BY sira`,
    sql!`SELECT id, asama_id, ad, aciklama, durum, tamamlandi::text AS tamamlandi FROM portal_gorevleri WHERE proje_id = ${projeId} ORDER BY sira`,
  ]);
  return asamalar.map((a) => ({
    id: a.id, ad: a.ad, tur: a.tur, baslangic: a.baslangic, bitis: a.bitis,
    gorevler: gorevler.filter((g) => g.asama_id === a.id).map(
      (g): Gorev => ({ id: g.id, asamaId: g.asama_id, ad: g.ad, aciklama: g.aciklama, durum: g.durum, tamamlandi: g.tamamlandi })
    ),
  }));
}

const dosyaYap = (d: Record<string, unknown>): Dosya => ({
  id: d.id as string, ad: d.ad as string, aciklama: d.aciklama as string, kategori: d.kategori as Dosya["kategori"], tur: d.tur as Dosya["tur"],
  mime: d.mime as string, boyut: Number(d.boyut), url: d.url as string, konsept: d.konsept as boolean, indirilebilir: d.indirilebilir as boolean,
  raporId: d.rapor_id as string | null, tarih: iso(d.olustu)!,
});

/** Yayında olmayan ya da taslak bir rapora bağlı dosya listeye girmez. */
export async function dosyalar(projeId: string): Promise<Dosya[]> {
  const l = await sql!`SELECT d.id, d.ad, d.aciklama, d.kategori, d.tur, d.mime, d.boyut, d.url, d.konsept, d.indirilebilir, d.rapor_id, d.olustu
    FROM portal_dosyalari d LEFT JOIN portal_raporlari r ON r.id = d.rapor_id
    WHERE d.proje_id = ${projeId} AND d.yayinda AND d.hazir AND (d.rapor_id IS NULL OR r.yayin IS NOT NULL)
    ORDER BY d.olustu DESC, d.ad`;
  return l.map(dosyaYap);
}

export async function raporlar(projeId: string): Promise<Rapor[]> {
  // Taslağın metni veritabanından hiç çıkmaz.
  const [l, d] = await Promise.all([
    sql!`SELECT id, tarih::text AS tarih, baslik, yayin IS NOT NULL AS yayinda,
        CASE WHEN yayin IS NULL THEN '' ELSE yapilan END AS yapilan, CASE WHEN yayin IS NULL THEN '' ELSE devam END AS devam,
        CASE WHEN yayin IS NULL THEN '' ELSE hedef END AS hedef, CASE WHEN yayin IS NULL THEN '' ELSE onay_notu END AS onay_notu,
        CASE WHEN yayin IS NULL THEN NULL ELSE ilerleme END AS ilerleme
      FROM portal_raporlari WHERE proje_id = ${projeId} ORDER BY tarih`,
    dosyalar(projeId),
  ]);
  return l.map((r) => ({
    id: r.id, tarih: r.tarih, baslik: r.baslik, yayinda: r.yayinda, yapilan: r.yapilan, devam: r.devam, hedef: r.hedef,
    onayNotu: r.onay_notu, ilerleme: r.ilerleme, dosyalar: d.filter((x) => x.raporId === r.id),
  }));
}

export async function onaylar(projeId: string): Promise<Onay[]> {
  const [o, s, d, y] = await sql!.transaction([
    sql!`SELECT id, baslik, aciklama, durum FROM portal_onaylari WHERE proje_id = ${projeId} ORDER BY (durum = 'bekliyor') DESC, olustu DESC`,
    sql!`SELECT id, onay_id, no, notu, karar, karar_zamani, olustu FROM portal_surumleri WHERE proje_id = ${projeId} ORDER BY no DESC`,
    sql!`SELECT sd.surum_id, d.id, d.ad, d.aciklama, d.kategori, d.tur, d.mime, d.boyut, d.url, d.konsept, d.indirilebilir, d.rapor_id, d.olustu
      FROM portal_surum_dosyalari sd JOIN portal_dosyalari d ON d.id = sd.dosya_id
      WHERE sd.proje_id = ${projeId} AND d.hazir ORDER BY d.ad`,
    sql!`SELECT id, surum_id, kimden, tur, metin, olustu FROM portal_yanitlari WHERE proje_id = ${projeId} ORDER BY olustu`,
  ]);
  return o.map((a) => ({
    id: a.id, baslik: a.baslik, aciklama: a.aciklama, durum: a.durum,
    surumler: s.filter((x) => x.onay_id === a.id).map(
      (x): Surum => ({
        id: x.id, no: x.no, notu: x.notu, zaman: iso(x.olustu)!, karar: x.karar, kararZamani: iso(x.karar_zamani),
        dosyalar: d.filter((f) => f.surum_id === x.id).map(dosyaYap),
        yanitlar: y.filter((f) => f.surum_id === x.id).map(
          (f): Yanit => ({ id: f.id, kimden: f.kimden, tur: f.tur, metin: f.metin, zaman: iso(f.olustu)! })
        ),
      })
    ),
  }));
}

/** Geçmiş ayrı bir listeden değil, gerçek kayıtlardan kurulur. */
export async function gecmis(projeId: string): Promise<Duyuru[]> {
  const l = await sql!`
    SELECT id::text, 'guncelleme' AS tur, baslik, metin, yayin AS zaman FROM portal_duyurulari WHERE proje_id = ${projeId} AND yayin IS NOT NULL
    UNION ALL SELECT id::text, 'rapor', baslik || ' yayınlandı', '', yayin FROM portal_raporlari WHERE proje_id = ${projeId} AND yayin IS NOT NULL
    UNION ALL SELECT 's' || s.id, 'sunum', o.baslik || ', sürüm ' || s.no || ' onayınıza sunuldu', '', s.olustu
      FROM portal_surumleri s JOIN portal_onaylari o ON o.id = s.onay_id WHERE s.proje_id = ${projeId}
    UNION ALL SELECT 'k' || s.id, 'karar', o.baslik || ', sürüm ' || s.no || CASE s.karar WHEN 'onay' THEN ' onaylandı' ELSE ' için revize istendi' END, '', s.karar_zamani
      FROM portal_surumleri s JOIN portal_onaylari o ON o.id = s.onay_id WHERE s.proje_id = ${projeId} AND s.karar IS NOT NULL
    ORDER BY zaman DESC LIMIT 300`;
  return l.map((g) => ({ id: g.id, tur: g.tur, baslik: g.baslik, metin: g.metin, zaman: iso(g.zaman)! }));
}

export const musteriDegisti = (projeId: string) => sql!`UPDATE portal_projeleri SET son_guncelleme = NOW() WHERE id = ${projeId}`;
