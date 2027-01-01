import { isLoggedIn } from "@/lib/auth";
import { sql } from "@/lib/db";
import { PARCA, parcaYaz } from "@/lib/portal/depo";

/** Dosya parçası alır. Sunucu işlemlerinin 1 MB sınırına takılmamak için ayrı durur; aynı-site denetimi bu yüzden elle yapılır. */
export async function POST(istek: Request) {
  const koken = istek.headers.get("origin");
  const sunucu = istek.headers.get("x-forwarded-host") ?? istek.headers.get("host");
  if (!koken || !URL.canParse(koken) || new URL(koken).host !== sunucu) return new Response("İstek reddedildi.", { status: 403 });
  if (!(await isLoggedIn()) || !sql) return new Response("Yetkisiz.", { status: 401 });
  const q = new URL(istek.url).searchParams;
  const id = q.get("dosya") ?? "", sira = Number(q.get("sira"));
  if (!/^[0-9a-f-]{36}$/.test(id) || !/^\d{1,2}$/.test(q.get("sira") ?? "") || Number(istek.headers.get("content-length")) > PARCA) return new Response("Geçersiz parça.", { status: 400 });
  const [d] = await sql`SELECT boyut::int AS boyut FROM portal_dosyalari WHERE id = ${id} AND NOT hazir`;
  if (!d || sira >= Math.ceil(d.boyut / PARCA)) return new Response("Dosya bulunamadı.", { status: 404 });
  const veri = Buffer.from(await istek.arrayBuffer());
  if (!veri.length || veri.length > PARCA) return new Response("Geçersiz parça.", { status: 400 });
  await parcaYaz(id, sira, veri);
  return new Response(null, { status: 204 });
}
