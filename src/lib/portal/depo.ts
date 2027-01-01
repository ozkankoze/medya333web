import "server-only";
import { sql } from "@/lib/db";

/**
 * DOSYA DEPOSU
 *
 * Dosyalar veritabanında parça parça durur: public klasörüne, herkese açık
 * bir adrese ya da üçüncü taraf bir depoya çıkmaz. Başka bir depoya geçmek
 * gerekirse yalnızca bu dosya değişir.
 */
export const PARCA = 3 * 1024 * 1024; // Vercel istek sınırı 4,5 MB
export const DOSYA_SINIRI = 60 * 1024 * 1024;
export const PROJE_SINIRI = 250 * 1024 * 1024;

const TURLER: Record<string, { mime: string; imza: (b: Buffer) => boolean }> = {
  png: { mime: "image/png", imza: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  jpg: { mime: "image/jpeg", imza: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  webp: { mime: "image/webp", imza: (b) => b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP" },
  mp4: { mime: "video/mp4", imza: (b) => b.toString("latin1", 4, 8) === "ftyp" },
  webm: { mime: "video/webm", imza: (b) => b.readUInt32BE(0) === 0x1a45dfa3 },
  pdf: { mime: "application/pdf", imza: (b) => b.toString("latin1", 0, 5) === "%PDF-" },
  zip: { mime: "application/zip", imza: (b) => b.readUInt32BE(0) === 0x504b0304 },
  apk: { mime: "application/vnd.android.package-archive", imza: (b) => b.readUInt32BE(0) === 0x504b0304 },
  glb: { mime: "model/gltf-binary", imza: (b) => b.toString("latin1", 0, 4) === "glTF" },
};
export const UZANTILAR = Object.keys(TURLER);

/** SVG ve HTML bilerek yok: tarayıcıda kod çalıştırabilirler. */
export function uzantiBul(ad: string) {
  const u = ad.toLowerCase().split(".").pop() ?? "";
  const k = u === "jpeg" ? "jpg" : u;
  return Object.hasOwn(TURLER, k) ? k : null;
}
export const mimeBul = (uzanti: string) => TURLER[uzanti].mime;
export const imzaDogru = (uzanti: string, ilk: Buffer) => ilk.length >= 12 && TURLER[uzanti].imza(ilk);

/** Küçük harfle aynı ada sahip olsa da yalnızca güvenli karakterler kalır. */
export const adTemizle = (ad: string) =>
  ad.replace(/[\u0000-\u001f\u007f"\\/<>:|?*\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);

export async function parcaYaz(dosyaId: string, sira: number, veri: Buffer) {
  await sql!`INSERT INTO portal_dosya_parcalari (dosya_id, sira, veri) VALUES (${dosyaId}, ${sira}, ${veri})
    ON CONFLICT (dosya_id, sira) DO UPDATE SET veri = EXCLUDED.veri`;
}
export async function parcaOku(dosyaId: string, sira: number): Promise<Buffer | null> {
  const [p] = await sql!`SELECT veri FROM portal_dosya_parcalari WHERE dosya_id = ${dosyaId} AND sira = ${sira}`;
  return p ? (p.veri as Buffer) : null;
}

/** Dosyayı akıtır; video oynatıcının istediği aralık (Range) isteklerini karşılar. */
export function dosyaYaniti(istek: Request, d: { id: string; ad: string; uzanti: string; boyut: number }, indir: boolean, onbellek = "private, no-store") {
  const mime = mimeBul(d.uzanti);
  const ad = `${adTemizle(d.ad) || "dosya"}.${d.uzanti}`;
  const gomulu = !indir && /^(image|video)\/|pdf$/.test(mime);
  const baslik: Record<string, string> = {
    "content-type": mime,
    "content-disposition": `${gomulu ? "inline" : "attachment"}; filename="dosya.${d.uzanti}"; filename*=UTF-8''${encodeURIComponent(ad).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`,
    "cache-control": onbellek,
    "x-content-type-options": "nosniff",
    "x-robots-tag": "noindex, nofollow, noarchive",
    "cross-origin-resource-policy": "same-origin",
    "accept-ranges": "bytes",
    ...(mime === "application/pdf" ? {} : { "content-security-policy": "default-src 'none'; sandbox" }),
  };
  let bas = 0, son = d.boyut - 1, kod = 200;
  const a = /^bytes=(\d*)-(\d*)$/.exec(istek.headers.get("range") ?? "");
  if (a && (a[1] || a[2])) {
    bas = a[1] ? Number(a[1]) : Math.max(0, d.boyut - Number(a[2]));
    son = a[1] && a[2] ? Math.min(Number(a[2]), son) : son;
    if (bas > son) return new Response(null, { status: 416, headers: { "content-range": `bytes */${d.boyut}` } });
    kod = 206;
    baslik["content-range"] = `bytes ${bas}-${son}/${d.boyut}`;
  }
  baslik["content-length"] = String(son - bas + 1);
  let yer = bas;
  const akis = new ReadableStream<Uint8Array>({
    async pull(k) {
      if (yer > son) return k.close();
      const sira = Math.floor(yer / PARCA);
      const p = await parcaOku(d.id, sira);
      if (!p) return k.error(new Error("Dosya parçası eksik"));
      const ic = yer - sira * PARCA;
      const dilim = p.subarray(ic, Math.min(p.length, ic + son - yer + 1));
      if (!dilim.length) return k.error(new Error("Dosya parçası eksik"));
      yer += dilim.length;
      k.enqueue(new Uint8Array(dilim));
    },
  });
  return new Response(akis, { status: kod, headers: baslik });
}
