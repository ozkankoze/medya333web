import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Müşteri Portalları", robots: { index: false, follow: false } };

export default function Duzen({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Kök stil fare imlecini gizler (sitede özel imleç var); panelde geri gelir. */}
      <style>{`body{cursor:auto}body :is(a,button,summary,select,label){cursor:pointer}.pn-alan{width:100%;border-radius:10px;border:1px solid rgba(244,242,240,.3);background:#08080c;padding:10px 12px;font-size:15px}.pn-alan:focus{outline:2px solid #f4f2f0}.pn-tus{min-height:42px;border-radius:10px;border:1px solid rgba(244,242,240,.3);padding:0 16px;font-size:14px}.pn-tus:hover{border-color:#f4f2f0}.pn-tus.ana{background:#f4f2f0;color:#050508;font-weight:500}.pn-tus.sil{border-color:rgba(248,113,113,.6);color:#fca5a5}`}</style>
      {children}
    </>
  );
}
