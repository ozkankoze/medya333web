import { duzMetin } from "@/lib/blog-md";

/**
 * KONU VE METİN BENZERLİĞİ
 *
 * Türkçe eklemeli olduğu için kelimeler ilk beş harfine indirilir:
 * "tasarımı", "tasarım" ve "tasarımında" aynı kök sayılır. Kusursuz bir kök
 * bulucu değil; aynı konunun ikinci kez yazılmasını yakalamaya yeter.
 */
const DURAK = new Set(
  ("ve ile için bir bu şu o da de mi mı mu mü ne nasıl neden nedir hangi kaç gibi daha en çok az ama ya veya ki " +
    "olan olur olmalı yapılır gerekir önce sonra kadar göre her the a an of for to and or in on how what is do your").split(" ")
);

export const sade = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const DURAK_SADE = new Set([...DURAK].map(sade));

export const kokler = (s: string) =>
  new Set(
    sade(s)
      .split(" ")
      .filter((k) => k.length > 1 && !DURAK_SADE.has(k))
      .map((k) => k.slice(0, 5))
  );

/** Ortak kök oranı, 0–1. */
export function konuBenzerligi(a: string, b: string) {
  const x = kokler(a);
  const y = kokler(b);
  if (!x.size || !y.size) return 0;
  const ortak = [...x].filter((k) => y.has(k)).length;
  return ortak / (x.size + y.size - ortak);
}

function parcalar(govde: string, n = 5) {
  const k = sade(duzMetin(govde)).split(" ");
  const s = new Set<string>();
  for (let i = 0; i + n <= k.length; i++) s.add(k.slice(i, i + n).join(" "));
  return s;
}

/** Yeni yazıdaki beş kelimelik dizilerin kaçı eski yazıda aynen geçiyor, 0–1. */
export function metinOrtakligi(yeni: string, eski: string) {
  const x = parcalar(yeni);
  if (!x.size) return 0;
  const y = parcalar(eski);
  return [...x].filter((p) => y.has(p)).length / x.size;
}

/** Aynı anahtar kelimenin yazım farkıyla tekrarı. */
export const ayniKelime = (a: string, b: string) => {
  const x = [...kokler(a)].sort().join(" ");
  return x !== "" && x === [...kokler(b)].sort().join(" ");
};
