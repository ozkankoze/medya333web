import { ProjeDetay, detayMeta, detayYollari } from "@/components/atolye/sayfalar";

export const revalidate = 3600;
export const generateStaticParams = detayYollari;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return detayMeta("tr", (await params).slug);
}

export default async function Sayfa({ params }: Props) {
  return <ProjeDetay dil="tr" slug={(await params).slug} />;
}
