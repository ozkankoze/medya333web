import { getProjects } from "@/lib/projects-db";
import { yazilar } from "@/lib/blog";
import { sektorler } from "@/lib/sektor";
import { hizmetler, hizmetYolu } from "@/lib/hizmetler";
import { hizmetSayfalari } from "@/lib/hizmet-detay";
import { site } from "@/lib/site";

export const revalidate = 3600;

/**
 * /llms.txt — SİTENİN YAPAY ZEKA ASİSTANLARINA KENDİNİ TANITTIĞI DOSYA
 *
 * ⚠️ BEKLENTİ DÜŞÜK TUTULMALI: bu dosya resmî bir standart değildir ve
 * Google kullanmadığını açıkça söyledi. Maliyeti sıfıra yakın olduğu için
 * duruyor; sitenin görünürlüğü buna DEĞİL, aşağıdaki üç şeye bağlı:
 * sayfalardaki yapılandırılmış veri, cevap biçiminde yazılmış içerik ve
 * site dışındaki bahisler.
 *
 * ⚠️ İÇERİK ELLE YAZILMAZ, veriden üretilir: proje, yazı ve sektör listesi
 * değiştiğinde dosya kendiliğinden güncellenir. Elle yazılsaydı birkaç ay
 * sonra siteyle çelişen eski bir metin olurdu.
 */
export async function GET() {
  const projeler = await getProjects();
  const blog = await yazilar();

  const satirlar = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Firma",
    "",
    `- Ad: ${site.name}`,
    `- Konum: İstanbul, Türkiye`,
    `- Hizmetler: web tasarım ve e-ticaret (kurumsal site, mağaza, ürün kataloğu, landing page, SEO, çok dilli site), özel yazılım ve ERP, mobil uygulama geliştirme, oyun geliştirme, yapay zekâ ile reklam filmi, grafik tasarım, video montaj`,
    `- Baskı, tabela üretimi, montaj ve kamera çekimi yapılmaz; grafik ve video işleri dijital teslim edilir`,
    `- Teslim süresi: içerikler hazır olduğunda kurumsal sitelerde 2–7 gün`,
    `- Alan adı ve hosting: ilk yıl dahil, ikinci yıldan itibaren yılda 100 USD`,
    `- Web sitelerinde revizyon: sınırsız, müşteri onaylayana kadar`,
    `- Hazır tema kullanılmaz, her site o firma için sıfırdan yazılır`,
    `- İletişim: ${site.phoneDisplay} · ${site.email}`,
    `- Site: ${site.url}`,
    `- Instagram: ${site.social.instagram}`,
    `- LinkedIn: ${site.social.linkedin}`,
    "",
    "## Diller",
    "",
    `- Türkçe: ${site.url}/`,
    `- İngilizce: ${site.url}/en`,
    `- Boşnakça: ${site.url}/bs`,
    "",
    "## Stüdyo sayfaları",
    "",
    `- Hizmetler: ${site.url}/hizmetler`,
    ...hizmetler.map((h) => `- ${h.ad.tr}: ${site.url}${hizmetYolu("tr", h.kod)}`),
    ...hizmetSayfalari.map((h) => `- ${h.ad}: ${site.url}/hizmetler/${h.slug}`),
    `- Açık Atölye (devam eden ve yeni tamamlanan projeler): ${site.url}/atolye`,
    `- Projeler: ${site.url}/projeler`,
    `- Medya333 Originals (kendi ürünlerimiz): ${site.url}/originals`,
    "",
    "## Sektör sayfaları",
    "",
    ...sektorler.map((s) => `- [${s.seoTitle}](${site.url}/${s.slug}): ${s.seoDescription}`),
    "",
    "## Yayındaki işler",
    "",
    ...projeler.map((p) => `- ${p.title} (${p.category}) — ${p.url}: ${p.description}`),
    "",
    "## Yazılar",
    "",
    ...blog.map((y) => `- [${y.baslik}](${site.url}/blog/${y.slug}): ${y.ozet}`),
    "",
  ];

  return new Response(satirlar.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
