import { ImageResponse } from "next/og";
import { yaziBul } from "@/lib/blog";
import { site } from "@/lib/site";

export const revalidate = 3600;

/**
 * Kapak görseli seçilmemiş yazılar için başlıktan üretilen 1200×630 kapak.
 * ⚠️ /api altında DEĞİL: robots.txt orayı kapatıyor, paylaşım robotları okuyamazdı.
 */
export async function GET(_: Request, { params }: { params: Promise<{ dil: string; slug: string }> }) {
  const { dil, slug } = await params;
  const y = dil === "tr" || dil === "en" ? await yaziBul(slug, dil) : undefined;
  if (!y) return new Response("Bulunamadı", { status: 404 });
  const boy = y.baslik.length > 70 ? 56 : y.baslik.length > 45 ? 66 : 78;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, color: "#f4f3ef", backgroundColor: "#050508",
          backgroundImage: `radial-gradient(circle at 100% 0%, ${y.renk}66 0%, #05050800 58%)`,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: y.renk }}>{y.etiket}</div>
        <div style={{ display: "flex", fontSize: boy, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1000 }}>
          {y.baslik}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
          <div style={{ width: 44, height: 6, backgroundColor: y.renk, marginRight: 20 }} />
          {`${site.parentBrand.name}  ${site.domain}`}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
