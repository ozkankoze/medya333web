import { ListeSayfasi, listeMeta } from "@/components/atolye/sayfalar";

export const revalidate = 3600;
export const metadata = listeMeta("en");

export default function Sayfa() {
  return <ListeSayfasi dil="en" />;
}
