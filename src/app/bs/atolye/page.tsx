import { ListeSayfasi, listeMeta } from "@/components/atolye/sayfalar";

export const revalidate = 60;
export const metadata = listeMeta("bs");

export default function Sayfa() {
  return <ListeSayfasi dil="bs" />;
}
