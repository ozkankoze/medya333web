import "server-only";
import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { sql } from "@/lib/db";
import { portalTablolari } from "./sema";

/* ---------------------------------------------------------------- şifre */

const SCRYPT = { N: 32768, r: 8, p: 1, maxmem: 128 * 1024 * 1024 };
const turet = (sifre: string, tuz: Buffer) =>
  new Promise<Buffer>((tamam, hata) =>
    scrypt(sifre.normalize("NFKC"), tuz, 64, SCRYPT, (e, k) => (e ? hata(e) : tamam(k)))
  );

/** scrypt$N$tuz$özet. Düz şifre hiçbir yerde saklanmaz ve kayda geçmez. */
export async function sifreOzetle(sifre: string) {
  const tuz = randomBytes(16);
  return `scrypt$${SCRYPT.N}$${tuz.toString("hex")}$${(await turet(sifre, tuz)).toString("hex")}`;
}

export async function sifreDogru(sifre: string, kayit: string | null) {
  const [tip, n, tuz, ozet] = (kayit ?? "").split("$");
  const gecerli = tip === "scrypt" && Number(n) === SCRYPT.N && /^[0-9a-f]{32}$/.test(tuz ?? "") && /^[0-9a-f]{128}$/.test(ozet ?? "");
  // Kayıt yoksa da aynı süre harcanır: yanıt hızından bilgi sızmaz.
  const k = await turet(sifre, gecerli ? Buffer.from(tuz, "hex") : Buffer.alloc(16));
  return gecerli && timingSafeEqual(k, Buffer.from(ozet, "hex"));
}

export function sifreUret() {
  const h = "abcdefghjkmnpqrstuvwxyz23456789"; // karışan karakterler (0/o, 1/l/i) yok
  let s = "";
  while (s.length < 16) {
    const b = randomBytes(1)[0];
    if (b < 256 - (256 % h.length)) s += h[b % h.length];
  }
  return s.match(/.{4}/g)!.join("-");
}

/* ----------------------------------------------------------- ip ve hız */

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

/** Ham IP saklanmaz; yalnızca sunucu anahtarıyla üretilmiş kısa özeti tutulur. */
export async function ipOzeti() {
  const h = await headers();
  // Vercel bu başlıkları kendisi yazar, ziyaretçi değiştiremez.
  const ip = h.get("x-vercel-forwarded-for") ?? h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? "yerel";
  return createHmac("sha256", process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "portal").update(ip.trim()).digest("hex").slice(0, 20);
}

const PENCERE_DK = 15;
const IP_SINIRI = 5;
const KAPI_SINIRI = 50;

/**
 * Deneme, şifre kontrolünden ÖNCE kaydedilir; aynı anda gönderilen istekler
 * sınırı aşamaz. Doğru girişte o IP'nin kayıtları silinir.
 */
export async function denemeAc(kapi: string) {
  await portalTablolari();
  const ip = await ipOzeti();
  await sql!`DELETE FROM portal_denemeleri WHERE zaman < NOW() - INTERVAL '1 day'`;
  const [y] = await sql!`INSERT INTO portal_denemeleri (kapi, ip_ozet) VALUES (${kapi}, ${ip}) RETURNING id`;
  const [n] = await sql!`SELECT
      COUNT(*) FILTER (WHERE ip_ozet = ${ip})::int AS ip, COUNT(*)::int AS kapi
    FROM portal_denemeleri
    WHERE kapi = ${kapi} AND zaman > NOW() - make_interval(mins => ${PENCERE_DK}::int) AND id <= ${y.id}`;
  const izin = n.ip <= IP_SINIRI && n.kapi <= KAPI_SINIRI;
  // Engellenen istek sayılmaz; yoksa ısrar eden biri kilidi süresiz uzatırdı.
  if (!izin) await sql!`DELETE FROM portal_denemeleri WHERE id = ${y.id}`;
  return { izin, ip, temizle: () => sql!`DELETE FROM portal_denemeleri WHERE kapi = ${kapi} AND ip_ozet = ${ip}` };
}
export const KILIT_MESAJI = `Çok fazla hatalı deneme yapıldı. ${PENCERE_DK} dakika sonra yeniden deneyin.`;

/* -------------------------------------------------------------- oturum */

const OTURUM_GUN = 7;
const BOSTA_SAAT = 24;
const cerezAdi = (projeId: string) => `m333_portal_${projeId.slice(0, 8)}`;

export async function oturumAc(projeId: string, slug: string) {
  const jeton = randomBytes(32).toString("base64url");
  await sql!`DELETE FROM portal_oturumlari WHERE bitis < NOW()`;
  await sql!`INSERT INTO portal_oturumlari (ozet, proje_id, bitis)
    VALUES (${sha(jeton)}, ${projeId}, NOW() + make_interval(days => ${OTURUM_GUN}::int))`;
  (await cookies()).set(cerezAdi(projeId), jeton, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: `/${slug}`, maxAge: OTURUM_GUN * 86400,
  });
}

/** Oturum yalnızca kendi projesinde, erişim açıkken ve arşivlenmemişken geçerlidir. */
export async function oturumVar(projeId: string) {
  const jeton = (await cookies()).get(cerezAdi(projeId))?.value;
  if (!jeton || jeton.length > 100) return false;
  const [o] = await sql!`SELECT o.ozet, o.son_kullanim < NOW() - INTERVAL '5 minutes' AS eski
    FROM portal_oturumlari o JOIN portal_projeleri p ON p.id = o.proje_id
    WHERE o.ozet = ${sha(jeton)} AND o.proje_id = ${projeId} AND o.bitis > NOW()
      AND o.son_kullanim > NOW() - make_interval(hours => ${BOSTA_SAAT}::int)
      AND p.erisim_acik AND p.arsiv IS NULL`;
  if (!o) return false;
  if (o.eski) await sql!`UPDATE portal_oturumlari SET son_kullanim = NOW() WHERE ozet = ${o.ozet}`;
  return true;
}

export async function oturumKapat(projeId: string, slug: string) {
  const c = await cookies();
  const jeton = c.get(cerezAdi(projeId))?.value;
  if (jeton) await sql!`DELETE FROM portal_oturumlari WHERE ozet = ${sha(jeton)} AND proje_id = ${projeId}`;
  c.set(cerezAdi(projeId), "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: `/${slug}`, maxAge: 0 });
}

/* ------------------------------------------------------------- denetim */

/** Şifre, yorum metni ya da iç not yazılmaz; yalnızca kim, ne, ne zaman. */
export async function denetle(projeId: string | null, kim: "yonetici" | "musteri" | "sistem", islem: string, ayrinti = "") {
  await sql!`INSERT INTO portal_denetim (proje_id, kim, islem, ayrinti, ip_ozet)
    VALUES (${projeId}, ${kim}, ${islem}, ${ayrinti.slice(0, 300)}, ${await ipOzeti()})`;
}
