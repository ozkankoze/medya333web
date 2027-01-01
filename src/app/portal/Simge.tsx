const YOL: Record<string, string> = {
  "": "M3 11.5 12 4l9 7.5M5.5 9.8V20h13V9.8",
  takvim: "M4 6h16v14H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4",
  gorevler: "M4 6.5l1.6 1.6L8.4 5M4 13l1.6 1.6 2.8-3.1M4 19.5l1.6 1.6L8.4 18M12 6.5h8M12 13h8M12 19.5h8",
  raporlar: "M6 3.5h8.5L19 8v12.5H6zM14 3.5V8.5h5M9 13h7M9 16.5h5",
  galeri: "M4 5h16v14H4zM4 16l4.5-4.5 4 4 2.5-2.5 5 5M15.5 9.2h.01",
  dosyalar: "M3.5 6.5h6l2 2.5h9v10.5h-17z",
  onaylar: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.3l2.7 2.7L16 9.6",
  gecmis: "M12 7.5V12l3 2M4.2 9.5A8.5 8.5 0 1 1 3.5 13M4 5v4.7h4.7",
  menu: "M4 7h16M4 12h16M4 17h16",
  ok: "M6 9l6 6 6-6",
  tik: "M6 12.5l4 4 8-9",
  kapat: "M6 6l12 12M18 6L6 18",
  goz: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  cikis: "M10 4H5v16h5M15 8l4 4-4 4M19 12H9.5",
};
export default function Simge({ ad, boy = 20 }: { ad: string; boy?: number }) {
  return (
    <svg width={boy} height={boy} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={ad === "tik" ? 2.6 : 1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false" style={{ flexShrink: 0 }}>
      <path d={YOL[ad] ?? YOL.dosyalar} />
    </svg>
  );
}
