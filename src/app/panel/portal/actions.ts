"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { sql } from "@/lib/db";
import { adresHatasi } from "@/lib/portal/adres";
import { adTemizle, DOSYA_SINIRI, imzaDogru, mimeBul, PARCA, parcaOku, PROJE_SINIRI, uzantiBul, UZANTILAR } from "@/lib/portal/depo";
import { denetle, sifreOzetle, sifreUret } from "@/lib/portal/guvenlik";
import { planOku } from "@/lib/portal/plan";
import { portalTablolari } from "@/lib/portal/sema";
import { bugun, gunGecerli } from "@/lib/portal/tarih";
import { GOREV_DURUMLARI, ilerleme, KATEGORILER, TEMALAR, temaTemizle, type Kategori } from "@/lib/portal/tur";
import { musteriDegisti } from "@/lib/portal/veri";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const al = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);
const acik = (fd: FormData, k: string) => fd.get(k) === "on";

/** Her işlem önce yönetici oturumunu denetler. Müşteri çerezi burada hiçbir şey açmaz. */
async function kapi() {
  if (!(await isLoggedIn())) throw new Error("Yetkisiz işlem.");
  if (!sql) throw new Error("DATABASE_URL tanımlı değil.");
  await portalTablolari();
}
function kimlik(fd: FormData, k: string) {
  const v = al(fd, k, 40);
  if (!UUID.test(v)) throw new Error("Kayıt bulunamadı.");
  return v;
}
async function projeKapisi(fd: FormData) {
  await kapi();
  const id = kimlik(fd, "proje");
  const [p] = await sql!`SELECT id, arsiv FROM portal_projeleri WHERE id = ${id}`;
  if (!p) throw new Error("Proje bulunamadı.");
  return id;
}
function don(proje: string, bolum: string, mesaj: string, hata = false): never {
  revalidatePath("/panel/portal", "layout");
  redirect(`/panel/portal/${proje}?b=${bolum}&${hata ? "hata" : "mesaj"}=${encodeURIComponent(mesaj)}`);
}

/* ---------------------------------------------------------------- proje */

function projeOku(fd: FormData) {
  const d = {
    ad: al(fd, "ad", 80), slug: al(fd, "slug", 40).toLowerCase(), ajans: al(fd, "ajans", 60) || "Medya333", tur: al(fd, "tur", 80),
    asama: al(fd, "asama", 120), surum: al(fd, "surum", 40), platformlar: al(fd, "platformlar", 80),
    ekranYonu: al(fd, "ekranYonu", 60), kapsam: al(fd, "kapsam", 1000), konseptEtiketi: al(fd, "konseptEtiketi", 120),
    baslangic: al(fd, "baslangic", 10), teslim: al(fd, "teslim", 10),
    durum: GOREV_DURUMLARI.find((x) => x === fd.get("durum")) ?? "planlandi",
    tema: temaTemizle(TEMALAR[al(fd, "hazirTema", 20)] ?? Object.fromEntries(["zemin", "yuzey", "murekkep", "vurgu", "ikincil"].map((k) => [k, al(fd, `t_${k}`, 7)]))),
  };
  const hata = !d.ad ? "Proje adı zorunlu." : adresHatasi(d.slug) ??
    (!gunGecerli(d.baslangic) || !gunGecerli(d.teslim) ? "Başlangıç ve teslim tarihi zorunlu." : d.teslim < d.baslangic ? "Teslim tarihi başlangıçtan önce olamaz." : null);
  return { d, hata };
}

export async function projeOlustur(_: string | null, fd: FormData): Promise<string | null> {
  await kapi();
  const { d, hata } = projeOku(fd);
  if (hata) return hata;
  const ham = al(fd, "plan", 60_000);
  const plan = ham ? planOku(ham) : { asamalar: [], raporlar: [] };
  if (typeof plan === "string") return plan;
  const [v] = await sql!`SELECT 1 FROM portal_projeleri WHERE slug = ${d.slug}`;
  if (v) return "Bu adreste zaten bir proje var.";
  const id = crypto.randomUUID();
  const s = sql!;
  await s.transaction([
    s`INSERT INTO portal_projeleri (id, slug, ad, ajans, tur, asama, surum, platformlar, ekran_yonu, kapsam, konsept_etiketi, baslangic, teslim, durum, tema)
      VALUES (${id}, ${d.slug}, ${d.ad}, ${d.ajans}, ${d.tur}, ${d.asama}, ${d.surum}, ${d.platformlar}, ${d.ekranYonu}, ${d.kapsam}, ${d.konseptEtiketi}, ${d.baslangic}, ${d.teslim}, 'planlandi', ${JSON.stringify(d.tema)}::jsonb)`,
    ...plan.asamalar.flatMap((a, i) => {
      const aid = crypto.randomUUID();
      return [
        s`INSERT INTO portal_asamalari (id, proje_id, sira, ad, tur, baslangic, bitis) VALUES (${aid}, ${id}, ${i + 1}, ${a.ad}, ${a.tur}, ${a.baslangic}, ${a.bitis})`,
        // İçe aktarılan her görev "Planlandı" başlar; plan dosyası tamamlanmış görev getiremez.
        ...a.gorevler.map((g, j) => s`INSERT INTO portal_gorevleri (proje_id, asama_id, sira, ad) VALUES (${id}, ${aid}, ${j + 1}, ${g})`),
      ];
    }),
    ...plan.raporlar.map((r) => s`INSERT INTO portal_raporlari (proje_id, tarih, baslik) VALUES (${id}, ${r.tarih}, ${r.baslik})`),
  ]);
  await denetle(id, "yonetici", "proje_olusturuldu", d.slug);
  don(id, "proje", "Proje oluşturuldu. Müşteri erişimi kapalı; şifre belirleyip siz açana kadar kapalı kalır.");
}

export async function projeKaydet(fd: FormData) {
  const id = await projeKapisi(fd);
  const { d, hata } = projeOku(fd);
  if (hata) don(id, "proje", hata, true);
  const [v] = await sql!`SELECT 1 FROM portal_projeleri WHERE slug = ${d.slug} AND id <> ${id}`;
  if (v) don(id, "proje", "Bu adres başka bir projede kullanılıyor.", true);
  await sql!`UPDATE portal_projeleri SET slug = ${d.slug}, ad = ${d.ad}, ajans = ${d.ajans}, tur = ${d.tur}, asama = ${d.asama}, surum = ${d.surum},
    platformlar = ${d.platformlar}, ekran_yonu = ${d.ekranYonu}, kapsam = ${d.kapsam}, konsept_etiketi = ${d.konseptEtiketi}, baslangic = ${d.baslangic}, teslim = ${d.teslim}, durum = ${d.durum}, tema = ${JSON.stringify(d.tema)}::jsonb, son_guncelleme = NOW() WHERE id = ${id}`;
  await denetle(id, "yonetici", "proje_duzenlendi", `${d.slug}, ${d.baslangic} / ${d.teslim}, ${d.durum}`);
  don(id, "proje", "Proje bilgileri kaydedildi.");
}

export type SifreSonucu = { sifre?: string; hata?: string; mesaj?: string } | null;
/** Şifre yalnızca bu yanıtta görünür; veritabanında özeti durur. */
export async function sifreBelirle(_: SifreSonucu, fd: FormData): Promise<SifreSonucu> {
  const id = await projeKapisi(fd);
  const kendi = al(fd, "sifre", 200);
  if (kendi && kendi.length < 12) return { hata: "Kendi şifreniz en az 12 karakter olmalı." };
  const sifre = kendi || sifreUret();
  const ozet = await sifreOzetle(sifre);
  await sql!.transaction([
    sql!`UPDATE portal_projeleri SET sifre_ozet = ${ozet} WHERE id = ${id}`,
    sql!`DELETE FROM portal_oturumlari WHERE proje_id = ${id}`,
  ]);
  await denetle(id, "yonetici", "sifre_degisti");
  return kendi ? { mesaj: "Şifre değişti. Açık müşteri oturumları kapatıldı." } : { sifre };
}

export async function erisimDegistir(fd: FormData) {
  const id = await projeKapisi(fd);
  const ac = fd.get("deger") === "ac";
  if (ac) {
    if (!acik(fd, "onay")) don(id, "proje", "Erişimi açmak için onay kutusunu işaretleyin.", true);
    const [p] = await sql!`UPDATE portal_projeleri SET erisim_acik = TRUE WHERE id = ${id} AND sifre_ozet IS NOT NULL AND arsiv IS NULL RETURNING id`;
    if (!p) don(id, "proje", "Önce proje şifresi belirleyin. Arşivdeki proje müşteriye açılamaz.", true);
  } else {
    await sql!.transaction([
      sql!`UPDATE portal_projeleri SET erisim_acik = FALSE WHERE id = ${id}`,
      sql!`DELETE FROM portal_oturumlari WHERE proje_id = ${id}`,
    ]);
  }
  await denetle(id, "yonetici", ac ? "erisim_acildi" : "erisim_kapatildi");
  don(id, "proje", ac ? "Müşteri erişimi açıldı." : "Müşteri erişimi kapatıldı, açık oturumlar sonlandırıldı.");
}

export async function arsivle(fd: FormData) {
  const id = await projeKapisi(fd);
  const geri = fd.get("deger") === "geri";
  await sql!.transaction([
    geri ? sql!`UPDATE portal_projeleri SET arsiv = NULL WHERE id = ${id}` : sql!`UPDATE portal_projeleri SET arsiv = NOW(), erisim_acik = FALSE WHERE id = ${id}`,
    sql!`DELETE FROM portal_oturumlari WHERE proje_id = ${id}`,
  ]);
  await denetle(id, "yonetici", geri ? "arsivden_cikti" : "arsivlendi");
  don(id, "proje", geri ? "Proje arşivden çıkarıldı. Müşteri erişimi hâlâ kapalı." : "Proje arşivlendi. Kayıtlar duruyor, müşteri erişimi kapandı.");
}

/* ----------------------------------------------------------------- plan */

export async function asamaKaydet(fd: FormData) {
  const p = await projeKapisi(fd);
  const ad = al(fd, "ad", 80), b = al(fd, "baslangic", 10), s = al(fd, "bitis", 10), tur = fd.get("tur") === "teslim" ? "teslim" : "hafta";
  if (!ad || !gunGecerli(b) || !gunGecerli(s) || s < b) don(p, "plan", "Hafta adı ve geçerli bir tarih aralığı gerekli.", true);
  if (fd.get("asama")) await sql!`UPDATE portal_asamalari SET ad = ${ad}, baslangic = ${b}, bitis = ${s}, tur = ${tur} WHERE id = ${kimlik(fd, "asama")} AND proje_id = ${p}`;
  else await sql!`INSERT INTO portal_asamalari (proje_id, sira, ad, tur, baslangic, bitis)
    SELECT ${p}, COALESCE(MAX(sira), 0) + 1, ${ad}, ${tur}, ${b}::date, ${s}::date FROM portal_asamalari WHERE proje_id = ${p}`;
  await musteriDegisti(p);
  await denetle(p, "yonetici", "hafta_kaydedildi", ad);
  don(p, "plan", "Hafta kaydedildi.");
}

export async function asamaSil(fd: FormData) {
  const p = await projeKapisi(fd);
  const a = kimlik(fd, "asama");
  const [s] = await sql!`DELETE FROM portal_asamalari a WHERE a.id = ${a} AND a.proje_id = ${p} AND NOT EXISTS (SELECT 1 FROM portal_gorevleri g WHERE g.asama_id = a.id) RETURNING ad`;
  if (!s) don(p, "plan", "İçinde görev olan hafta silinmez. Önce görevleri silin ya da taşıyın.", true);
  await denetle(p, "yonetici", "hafta_silindi", s.ad);
  don(p, "plan", "Hafta silindi.");
}

export async function gorevKaydet(fd: FormData) {
  const p = await projeKapisi(fd);
  const a = kimlik(fd, "asama"), ad = al(fd, "ad", 160);
  if (!ad) don(p, "plan", "Görev adı zorunlu.", true);
  if (!fd.get("gorev")) {
    const [g] = await sql!`INSERT INTO portal_gorevleri (proje_id, asama_id, sira, ad)
      SELECT ${p}, a.id, COALESCE((SELECT MAX(sira) FROM portal_gorevleri WHERE asama_id = a.id), 0) + 1, ${ad} FROM portal_asamalari a WHERE a.id = ${a} AND a.proje_id = ${p} RETURNING id`;
    if (!g) don(p, "plan", "Hafta bulunamadı.", true);
    await denetle(p, "yonetici", "gorev_eklendi", ad);
  } else {
    const durum = GOREV_DURUMLARI.find((d) => d === fd.get("durum")) ?? "planlandi";
    const t = al(fd, "tamamlandi", 10);
    if (t && (!gunGecerli(t) || t > bugun())) don(p, "plan", "Tamamlanma tarihi bugün ya da daha önce olmalı.", true);
    await sql!`UPDATE portal_gorevleri SET asama_id = ${a}, ad = ${ad}, aciklama = ${al(fd, "aciklama", 2000)}, ic_not = ${al(fd, "ic_not", 2000)}, durum = ${durum},
      tamamlandi = ${durum === "tamamlandi" ? t || bugun() : null}::date WHERE id = ${kimlik(fd, "gorev")} AND proje_id = ${p}`;
    await denetle(p, "yonetici", "gorev_kaydedildi", `${ad}: ${durum}`);
  }
  await musteriDegisti(p);
  don(p, "plan", "Görev kaydedildi.");
}

/** Listedeki hızlı tik: tamamla ya da geri al. */
export async function gorevTikle(fd: FormData) {
  const p = await projeKapisi(fd);
  const [g] = await sql!`UPDATE portal_gorevleri SET
      durum = CASE WHEN durum = 'tamamlandi' THEN 'gelistiriliyor' ELSE 'tamamlandi' END,
      tamamlandi = CASE WHEN durum = 'tamamlandi' THEN NULL ELSE ${bugun()}::date END
    WHERE id = ${kimlik(fd, "gorev")} AND proje_id = ${p} RETURNING ad, durum`;
  if (!g) don(p, "plan", "Görev bulunamadı.", true);
  await musteriDegisti(p);
  await denetle(p, "yonetici", "gorev_kaydedildi", `${g.ad}: ${g.durum}`);
  don(p, "plan", g.durum === "tamamlandi" ? "Görev tamamlandı." : "Tik geri alındı, görev Geliştiriliyor durumuna döndü.");
}

export async function gorevSil(fd: FormData) {
  const p = await projeKapisi(fd);
  const [g] = await sql!`DELETE FROM portal_gorevleri WHERE id = ${kimlik(fd, "gorev")} AND proje_id = ${p} RETURNING ad`;
  if (g) await denetle(p, "yonetici", "gorev_silindi", g.ad);
  await musteriDegisti(p);
  don(p, "plan", "Görev silindi.");
}

/* --------------------------------------------------------------- rapor */

export async function raporKaydet(fd: FormData) {
  const p = await projeKapisi(fd);
  const tarih = al(fd, "tarih", 10), baslik = al(fd, "baslik", 120);
  if (!baslik || !gunGecerli(tarih)) don(p, "rapor", "Rapor başlığı ve tarihi zorunlu.", true);
  const id = fd.get("rapor") ? kimlik(fd, "rapor") : crypto.randomUUID();
  const [cakisan] = await sql!`SELECT 1 FROM portal_raporlari WHERE proje_id = ${p} AND tarih = ${tarih} AND id <> ${id}`;
  if (cakisan) don(p, "rapor", "Bu tarihte zaten bir rapor var.", true);
  const m = { yapilan: al(fd, "yapilan", 8000), devam: al(fd, "devam", 8000), hedef: al(fd, "hedef", 8000), onay: al(fd, "onay_notu", 4000), ic: al(fd, "ic_not", 4000) };
  if (fd.get("rapor")) await sql!`UPDATE portal_raporlari SET tarih = ${tarih}, baslik = ${baslik}, yapilan = ${m.yapilan}, devam = ${m.devam}, hedef = ${m.hedef}, onay_notu = ${m.onay}, ic_not = ${m.ic} WHERE id = ${id} AND proje_id = ${p}`;
  else await sql!`INSERT INTO portal_raporlari (id, proje_id, tarih, baslik, yapilan, devam, hedef, onay_notu, ic_not) VALUES (${id}, ${p}, ${tarih}, ${baslik}, ${m.yapilan}, ${m.devam}, ${m.hedef}, ${m.onay}, ${m.ic})`;
  await denetle(p, "yonetici", "rapor_kaydedildi", baslik);
  don(p, "rapor", "Rapor kaydedildi.");
}

export async function raporYayin(fd: FormData) {
  const p = await projeKapisi(fd);
  const id = kimlik(fd, "rapor");
  if (fd.get("deger") === "taslak") {
    await sql!`UPDATE portal_raporlari SET yayin = NULL, ilerleme = NULL WHERE id = ${id} AND proje_id = ${p}`;
    await denetle(p, "yonetici", "rapor_taslaga_alindi", id);
    don(p, "rapor", "Rapor taslağa alındı, müşteri artık göremez.");
  }
  const [r] = await sql!`SELECT yapilan, devam, hedef, yayin FROM portal_raporlari WHERE id = ${id} AND proje_id = ${p}`;
  if (!r || (!r.yapilan && !r.devam)) don(p, "rapor", "Boş rapor yayınlanmaz. Tamamlanan ya da devam eden çalışmaları yazıp kaydedin.", true);
  const g = await sql!`SELECT durum FROM portal_gorevleri WHERE proje_id = ${p}`;
  await sql!`UPDATE portal_raporlari SET yayin = COALESCE(yayin, NOW()), ilerleme = ${ilerleme(g.map((x) => x.durum)).yuzde} WHERE id = ${id} AND proje_id = ${p}`;
  await musteriDegisti(p);
  await denetle(p, "yonetici", "rapor_yayinlandi", id);
  don(p, "rapor", "Rapor yayınlandı.");
}

/* --------------------------------------------------------------- dosya */

const kategoriOku = (v: unknown): Kategori | null => (typeof v === "string" && Object.hasOwn(KATEGORILER, v) ? (v as Kategori) : null);
async function raporOku(p: string, v: string) {
  if (!UUID.test(v)) return null;
  const [r] = await sql!`SELECT id FROM portal_raporlari WHERE id = ${v} AND proje_id = ${p}`;
  return (r?.id as string) ?? null;
}

export async function yuklemeBaslat(g: { proje: string; dosyaAdi: string; boyut: number; ad: string; kategori: string; konsept: boolean; rapor: string }): Promise<{ id?: string; parca?: number; hata?: string }> {
  await kapi();
  if (!UUID.test(g.proje)) return { hata: "Proje bulunamadı." };
  const u = uzantiBul(String(g.dosyaAdi)), k = kategoriOku(g.kategori), boyut = Number(g.boyut);
  if (!u) return { hata: `Bu dosya türü yüklenemez. İzin verilenler: ${UZANTILAR.join(", ")}.` };
  if (!k) return { hata: "Kategori seçin." };
  if (!Number.isInteger(boyut) || boyut < 12 || boyut > DOSYA_SINIRI) return { hata: `Dosya en fazla ${DOSYA_SINIRI / 1048576} MB olabilir. Daha büyükleri bağlantı olarak ekleyin.` };
  // Yarım kalmış eski yüklemeler yer tutmasın.
  await sql!`DELETE FROM portal_dosyalari WHERE NOT hazir AND olustu < NOW() - INTERVAL '1 day'`;
  const [t] = await sql!`SELECT COALESCE(SUM(boyut), 0)::float8 AS n FROM portal_dosyalari WHERE proje_id = ${g.proje}`;
  if (t.n + boyut > PROJE_SINIRI) return { hata: `Projenin ${PROJE_SINIRI / 1048576} MB dosya alanı doldu. Bu dosyayı bağlantı olarak ekleyin.` };
  const ad = adTemizle(String(g.ad)) || adTemizle(String(g.dosyaAdi).replace(/\.[^.]+$/, "")) || "Dosya";
  const [d] = await sql!`INSERT INTO portal_dosyalari (proje_id, rapor_id, ad, kategori, mime, uzanti, boyut, konsept)
    SELECT id, ${await raporOku(g.proje, String(g.rapor))}::uuid, ${ad}, ${k}, ${mimeBul(u)}, ${u}, ${boyut}, ${Boolean(g.konsept)} FROM portal_projeleri WHERE id = ${g.proje} RETURNING id`;
  return d ? { id: d.id, parca: PARCA } : { hata: "Proje bulunamadı." };
}

export async function yuklemeBitir(id: string): Promise<{ hata?: string }> {
  await kapi();
  if (!UUID.test(id)) return { hata: "Dosya bulunamadı." };
  const [d] = await sql!`SELECT id, proje_id, ad, uzanti, boyut::int AS boyut FROM portal_dosyalari WHERE id = ${id} AND NOT hazir`;
  if (!d) return { hata: "Dosya bulunamadı." };
  const l = await sql!`SELECT sira, octet_length(veri) AS n FROM portal_dosya_parcalari WHERE dosya_id = ${id} ORDER BY sira`;
  const tam = l.length === Math.ceil(d.boyut / PARCA) && l.every((x, i) => x.sira === i && x.n === Math.min(PARCA, d.boyut - i * PARCA));
  const ilk = tam ? await parcaOku(id, 0) : null;
  // Uzantıya güvenilmez: dosyanın ilk baytları da türüne uymalı.
  if (!ilk || !imzaDogru(d.uzanti, ilk)) {
    await sql!`DELETE FROM portal_dosyalari WHERE id = ${id}`;
    return { hata: tam ? "Dosyanın içeriği uzantısıyla uyuşmuyor; yüklenmedi." : "Dosya eksik yüklendi. Yeniden deneyin." };
  }
  await sql!`UPDATE portal_dosyalari SET hazir = TRUE WHERE id = ${id}`;
  await denetle(d.proje_id, "yonetici", "dosya_yuklendi", d.ad);
  revalidatePath("/panel/portal", "layout");
  return {};
}

export async function baglantiEkle(fd: FormData) {
  const p = await projeKapisi(fd);
  const ad = adTemizle(al(fd, "ad", 120)), k = kategoriOku(fd.get("kategori"));
  let u: URL | null = null;
  try { u = new URL(al(fd, "url", 1000)); } catch {}
  if (!ad || !k || !u || u.protocol !== "https:" || u.username || u.password) don(p, "dosya", "Ad, kategori ve https:// ile başlayan bir bağlantı gerekli.", true);
  await sql!`INSERT INTO portal_dosyalari (proje_id, ad, aciklama, kategori, tur, url, hazir) VALUES (${p}, ${ad}, ${al(fd, "aciklama", 1000)}, ${k}, 'baglanti', ${u.href}, TRUE)`;
  await denetle(p, "yonetici", "baglanti_eklendi", ad);
  don(p, "dosya", "Bağlantı eklendi. Müşteri, siz yayınlayınca görür.");
}

export async function dosyaKaydet(fd: FormData) {
  const p = await projeKapisi(fd);
  const ad = adTemizle(al(fd, "ad", 120)), k = kategoriOku(fd.get("kategori"));
  if (!ad || !k) don(p, "dosya", "Ad ve kategori zorunlu.", true);
  await sql!`UPDATE portal_dosyalari SET ad = ${ad}, aciklama = ${al(fd, "aciklama", 1000)}, kategori = ${k}, konsept = ${acik(fd, "konsept")},
    indirilebilir = ${acik(fd, "indirilebilir")}, yayinda = ${acik(fd, "yayinda")}, rapor_id = ${await raporOku(p, al(fd, "rapor", 40))}::uuid WHERE id = ${kimlik(fd, "dosya")} AND proje_id = ${p}`;
  await musteriDegisti(p);
  await denetle(p, "yonetici", "dosya_kaydedildi", `${ad}: ${acik(fd, "yayinda") ? "yayında" : "gizli"}`);
  don(p, "dosya", "Dosya kaydedildi.");
}

export async function dosyaSil(fd: FormData) {
  const p = await projeKapisi(fd);
  const id = kimlik(fd, "dosya");
  const [s] = await sql!`SELECT 1 FROM portal_surum_dosyalari WHERE dosya_id = ${id}`;
  if (s) don(p, "dosya", "Onaya sunulmuş dosya silinmez; sürüm geçmişi korunur.", true);
  await sql!`UPDATE portal_projeleri SET kapak_id = NULL WHERE id = ${p} AND kapak_id = ${id}`;
  const [d] = await sql!`DELETE FROM portal_dosyalari WHERE id = ${id} AND proje_id = ${p} RETURNING ad`;
  if (d) await denetle(p, "yonetici", "dosya_silindi", d.ad);
  don(p, "dosya", "Dosya silindi.");
}

export async function kapakSec(fd: FormData) {
  const p = await projeKapisi(fd);
  const [k] = await sql!`UPDATE portal_projeleri SET kapak_id = d.id FROM portal_dosyalari d
    WHERE portal_projeleri.id = ${p} AND d.id = ${kimlik(fd, "dosya")} AND d.proje_id = ${p} AND d.hazir AND d.mime LIKE 'image/%' RETURNING d.ad`;
  if (!k) don(p, "dosya", "Kapak için yüklenmiş bir görsel seçin.", true);
  await denetle(p, "yonetici", "kapak_secildi", k.ad);
  don(p, "dosya", "Kapak değişti. Kapak, şifre girilmeden önce giriş ekranında da görünür.");
}

/** Dosya silinmez, yalnızca kapak olmaktan çıkar. */
export async function kapakKaldir(fd: FormData) {
  const p = await projeKapisi(fd);
  await sql!`UPDATE portal_projeleri SET kapak_id = NULL WHERE id = ${p}`;
  await denetle(p, "yonetici", "kapak_kaldirildi");
  don(p, "dosya", "Kapak kaldırıldı, dosya duruyor.");
}

/* ---------------------------------------------------------------- onay */

async function surumYaz(p: string, onay: string, fd: FormData) {
  const sec = fd.getAll("dosyalar").map(String).filter((x) => UUID.test(x));
  const s = sql!;
  const sid = crypto.randomUUID();
  // Seçilen dosyalar başka projeninse veritabanı bağı işlemi tümüyle reddeder.
  await s.transaction([
    s`UPDATE portal_onaylari SET durum = 'bekliyor' WHERE id = ${onay} AND proje_id = ${p}`,
    s`INSERT INTO portal_surumleri (id, proje_id, onay_id, no, notu) SELECT ${sid}, ${p}, ${onay}, COALESCE(MAX(no), 0) + 1, ${al(fd, "notu", 4000)} FROM portal_surumleri WHERE onay_id = ${onay}`,
    ...sec.map((d) => s`INSERT INTO portal_surum_dosyalari (proje_id, surum_id, dosya_id) VALUES (${p}, ${sid}, ${d})`),
  ]);
  await musteriDegisti(p);
}

export async function onayIste(fd: FormData) {
  const p = await projeKapisi(fd);
  const baslik = al(fd, "baslik", 120);
  if (!baslik) don(p, "onay", "Onay başlığı zorunlu.", true);
  if (!fd.getAll("dosyalar").length && !al(fd, "notu", 4000)) don(p, "onay", "Müşterinin inceleyeceği en az bir dosya seçin ya da bir açıklama yazın.", true);
  const [o] = await sql!`INSERT INTO portal_onaylari (proje_id, baslik, aciklama) VALUES (${p}, ${baslik}, ${al(fd, "aciklama", 2000)}) RETURNING id`;
  await surumYaz(p, o.id, fd);
  await denetle(p, "yonetici", "onaya_sunuldu", baslik);
  don(p, "onay", "Çalışma müşterinin onayına sunuldu.");
}

export async function yeniSurum(fd: FormData) {
  const p = await projeKapisi(fd);
  const o = kimlik(fd, "onay");
  if (!fd.getAll("dosyalar").length && !al(fd, "notu", 4000)) don(p, "onay", "Yeni sürüm için dosya seçin ya da açıklama yazın.", true);
  const [v] = await sql!`SELECT baslik FROM portal_onaylari WHERE id = ${o} AND proje_id = ${p} AND durum <> 'bekliyor'`;
  if (!v) don(p, "onay", "Bu çalışma zaten müşterinin kararını bekliyor.", true);
  await surumYaz(p, o, fd);
  await denetle(p, "yonetici", "yeni_surum_sunuldu", v.baslik);
  don(p, "onay", "Yeni sürüm sunuldu. Önceki sürümler ve kararlar duruyor.");
}

export async function onayDurumu(fd: FormData) {
  const p = await projeKapisi(fd);
  const d = fd.get("deger") === "calisiliyor" ? "calisiliyor" : "kapali";
  const [o] = await sql!`UPDATE portal_onaylari SET durum = ${d} WHERE id = ${kimlik(fd, "onay")} AND proje_id = ${p} AND (${d} = 'kapali' OR durum = 'revize') RETURNING baslik`;
  if (!o) don(p, "onay", "Durum değişmedi.", true);
  await musteriDegisti(p);
  await denetle(p, "yonetici", d === "kapali" ? "onay_kapatildi" : "revize_isleme_alindi", o.baslik);
  don(p, "onay", d === "kapali" ? "Çalışma kapatıldı." : "Revize işleme alındı.");
}

export async function ajansYaniti(fd: FormData) {
  const p = await projeKapisi(fd);
  const m = al(fd, "metin", 4000);
  if (!m) don(p, "onay", "Yanıt metni boş olamaz.", true);
  await sql!`INSERT INTO portal_yanitlari (proje_id, surum_id, kimden, tur, metin) VALUES (${p}, ${kimlik(fd, "surum")}, 'ajans', 'yorum', ${m})`;
  await denetle(p, "yonetici", "yanit_yazildi");
  don(p, "onay", "Yanıtınız müşterinin portalında görünüyor.");
}

/* ---------------------------------------------------------- güncelleme */

export async function duyuruKaydet(fd: FormData) {
  const p = await projeKapisi(fd);
  const baslik = al(fd, "baslik", 160);
  if (!baslik) don(p, "guncelleme", "Başlık zorunlu.", true);
  const yayin = fd.get("niyet") === "yayinla";
  if (fd.get("duyuru")) await sql!`UPDATE portal_duyurulari SET baslik = ${baslik}, metin = ${al(fd, "metin", 6000)}, yayin = CASE WHEN ${yayin}::boolean THEN COALESCE(yayin, NOW()) ELSE NULL END WHERE id = ${kimlik(fd, "duyuru")} AND proje_id = ${p}`;
  else await sql!`INSERT INTO portal_duyurulari (proje_id, baslik, metin, yayin) VALUES (${p}, ${baslik}, ${al(fd, "metin", 6000)}, CASE WHEN ${yayin}::boolean THEN NOW() END)`;
  if (yayin) await musteriDegisti(p);
  await denetle(p, "yonetici", yayin ? "guncelleme_yayinlandi" : "guncelleme_taslagi", baslik);
  don(p, "guncelleme", yayin ? "Güncelleme yayınlandı." : "Taslak olarak kaydedildi, müşteri göremez.");
}
