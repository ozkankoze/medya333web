import { ProjelerSayfasi, studyoMeta } from "@/components/studyo/sayfalar";

export const revalidate = 60;
export const metadata = studyoMeta("projeler", "tr");

export default function Sayfa() {
  return <ProjelerSayfasi dil="tr" />;
}
