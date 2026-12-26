/** globals.css içindeki .form-renk / .form-beyaz ile aynı dosyalar ve aynı kırılma. */
const FORM = [
  ["form-renk-s", "(max-width: 640px)"],
  ["form-beyaz-s", "(max-width: 640px)"],
  ["form-renk", "(min-width: 641px)"],
  ["form-beyaz", "(min-width: 641px)"],
];

/**
 * İlk ekranın görsellerini önden ister. Arka plan formu CSS'ten, vitrin
 * ekranları betikten çağrıldığı için tarayıcı ikisini de geç fark ediyordu.
 * Sıra önemli: önce bütün ekranı kaplayan form, sonra vitrin.
 */
export default function UstGorseller({ vitrin }: { vitrin: string[] }) {
  return (
    <>
      {FORM.map(([ad, media]) => (
        <link
          key={ad}
          rel="preload"
          as="image"
          href={`/form/${ad}.webp`}
          media={media}
          fetchPriority="high"
        />
      ))}
      {vitrin.map((href) => (
        <link key={href} rel="preload" as="image" href={href} />
      ))}
    </>
  );
}
