import olculer from "@/lib/atolye-gorseller.json";

const OLCU = olculer as unknown as Record<string, [number, number, number?]>;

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
      srcSet={
        o?.[2] ? `${src.replace(/\.webp$/, "-s.webp")} 900w, ${src} ${o[0]}w` : undefined
      }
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
