import olculer from "@/lib/atolye-gorseller.json";

/** [genişlik, yükseklik, küçük kopya]: 1 = 900 px, başka sayı = kopyanın kendi genişliği. */
const OLCU = olculer as unknown as Record<string, [number, number, number?]>;

/** Görselin en/boy oranı; ölçüsü bilinmeyen dosyada 16:10 sayılır. */
export const gorselOrani = (src: string) => {
  const o = OLCU[src];
  return o ? o[0] / o[1] : 1.6;
};

/** Görselin adresi ve varsa telefona giden küçük kopyası. */
export function kaynak(src: string): { src: string; srcSet?: string } {
  const o = OLCU[src];
  return o?.[2]
    ? {
        src,
        srcSet: `${src.replace(/\.webp$/, "-s.webp")} ${o[2] === 1 ? 900 : o[2]}w, ${src} ${o[0]}w`,
      }
    : { src };
}

/**
 * Açık Atölye görseli.
 *
 * `atolye-gorseller.json` içinde kayıtlı dosyaların ölçüsü bilinir (sayfa
 * yüklenirken kayma olmaz) ve telefona küçük kopyası (-s.webp) gider.
 * Panelden eklenen, listede olmayan bir adres de sorunsuz görünür.
 */
export default function Gorsel({
  src,
  alt,
  sizes = "100vw",
  odak,
  oncelik = false,
  className,
}: {
  src: string;
  alt: string;
  sizes?: string;
  odak?: string;
  oncelik?: boolean;
  className?: string;
}) {
  if (!src) return null;
  const o = OLCU[src];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={kaynak(src).srcSet}
      sizes={o?.[2] ? sizes : undefined}
      width={o?.[0]}
      height={o?.[1]}
      alt={alt}
      loading={oncelik ? "eager" : "lazy"}
      fetchPriority={oncelik ? "high" : undefined}
      decoding="async"
      className={className}
      style={odak ? { objectPosition: odak } : undefined}
    />
  );
}
