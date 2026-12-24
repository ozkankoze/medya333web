import { ProjelerSayfasi, studyoMeta } from "@/components/studyo/sayfalar";

export const revalidate = 60;
export const metadata = studyoMeta("projeler", "en");

export default function Sayfa() {
  return <ProjelerSayfasi dil="en" />;
}
