import { OriginalsSayfasi, studyoMeta } from "@/components/studyo/sayfalar";

export const revalidate = 3600;
export const metadata = studyoMeta("originals", "en");

export default function Sayfa() {
  return <OriginalsSayfasi dil="en" />;
}
