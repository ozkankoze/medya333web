import { revalidateTag, unstable_cache } from "next/cache";

/**
 * ORTAK VERİ ÖNBELLEĞİ
 *
 * Neon, veritabanı açık kaldığı sürece ücret alır ve ancak 5 dakika hiç
 * sorgu gelmezse kapanır. Ziyaretçiye açık sayfalar bu yüzden veriyi doğrudan
 * değil, saatte en çok bir kez tazelenen bu ortak önbellekten okur.
 *
 * Panelde yapılan değişiklik beklemez: kaydeden işlem `veriTazele()` çağırır,
 * önbellek ve ona dayanan bütün sayfalar o anda geçersiz olur.
 *
 * ⚠️ Veritabanı panel dışında, elle değiştirilirse sitede görünmesi bir saati
 *    bulabilir. Panel sayfaları önbelleği kullanmaz.
 */
export const SAAT = 3600;
const ETIKET = "site-verisi";

/** `oku` hata verirse sonuç saklanmaz; bir sonraki istek yeniden dener. */
export const onbellekli = <T>(ad: string, oku: () => Promise<T>) =>
  unstable_cache(oku, [ETIKET, ad], { revalidate: SAAT, tags: [ETIKET] });

export const veriTazele = () => revalidateTag(ETIKET, { expire: 0 });

/**
 * Veritabanı okunamadı. Derlemede koddaki veriyle devam edilir. Yayındaki
 * sitede hata yukarı verilir: sayfa yenilenmez, son sağlam hali görünmeye
 * devam eder. Yutsaydık eksik sayfa bir saat boyunca yayında kalırdı.
 */
export function derlemedeYut(e: unknown, mesaj: string) {
  if (process.env.NEXT_PHASE !== "phase-production-build") throw e;
  console.error(mesaj, e);
}
