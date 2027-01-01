import { ProjeDetay, detayMeta, detayYollari } from "@/components/atolye/sayfalar";

export const revalidate = 3600;
export const generateStaticParams = detayYollari;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return detayMeta("bs", (await params).slug);
}

export default async function Sayfa({ params }: Props) {
  return <ProjeDetay dil="bs" slug={(await params).slug} />;
}
