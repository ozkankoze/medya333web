import { notFound } from "next/navigation";
import LoginForm from "../../../LoginForm";
import YaziSayfasi from "@/components/blog/YaziSayfasi";
import { isLoggedIn } from "@/lib/auth";
import { kayittanYazi } from "@/lib/blog";
import { kayitBul } from "@/lib/blog-db";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: "Yazı önizleme" };

export default async function Onizleme({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isLoggedIn())) return <LoginForm />;
  const k = await kayitBul(Number((await params).id));
  if (!k) notFound();
  return (
    <>
      <p className="bg-amber-300 px-4 py-2.5 text-center text-[14px] font-medium text-black">
        Önizleme: {k.durum === "yayinda" ? "yayındaki kayıt" : "bu yazı sitede görünmüyor"}
      </p>
      <YaziSayfasi y={kayittanYazi(k)} digerleri={[]} onizleme />
    </>
  );
}
