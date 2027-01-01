import type { Metadata } from "next";
import { notFound } from "next/navigation";
import YaziSayfasi, { digerYazilar, yaziMeta } from "@/components/blog/YaziSayfasi";
import { yaziBul, yazilar } from "@/lib/blog";

export const revalidate = 3600;
// Panelden ve otomasyondan gelen yazılar yeni bir dağıtım beklemeden açılır.
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await yazilar("en")).map((y) => ({ slug: y.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const y = await yaziBul((await params).slug, "en");
  return y ? yaziMeta(y, y.karsilik ? await yaziBul(y.karsilik, "tr") : undefined) : {};
}

export default async function YaziPage({ params }: Props) {
  const y = await yaziBul((await params).slug, "en");
  if (!y) notFound();
  return (
    <YaziSayfasi
      y={y}
      digerleri={digerYazilar(y, await yazilar("en"))}
      karsilik={y.karsilik ? await yaziBul(y.karsilik, "tr") : undefined}
    />
  );
}
