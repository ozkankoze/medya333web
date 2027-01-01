import { ProjeDetay, detayMeta, detayYollari } from "@/components/atolye/sayfalar";

export const revalidate = 3600;
export const generateStaticParams = detayYollari;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return detayMeta("en", (await params).slug);
}

export default async function Sayfa({ params }: Props) {
  return <ProjeDetay dil="en" slug={(await params).slug} />;
}
