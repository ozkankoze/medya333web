/**
 * YEREL VERİTABANI — yalnızca geliştirme ve test.
 *
 * Gerçek Postgres motorunu (PGlite) bu bilgisayarda çalıştırır ve Neon'un
 * HTTP protokolünü taklit eder. Böylece uygulama canlıdaki sürücüyle aynı
 * kodu çalıştırır, canlı veritabanına hiç bağlanmaz.
 *
 *   node scripts/yerel-db.mjs            → ozel/yerel-db klasöründe kalıcı
 *   node scripts/yerel-db.mjs --bellek   → her açılışta boş (testler için)
 */
import http from "node:http";
import { PGlite } from "@electric-sql/pglite";

const PORT = Number(process.env.YEREL_DB_PORT || 54433);
const bellek = process.argv.includes("--bellek");
const db = await PGlite.create(bellek ? "memory://" : "ozel/yerel-db");

// Neon ham metin döndürür; tür dönüşümünü istemci yapar.
const aynen = new Proxy({}, { get: () => (x) => x, has: () => true });
const { rows: turler } = await db.query("SELECT oid::int AS oid FROM pg_type");
const parsers = Object.fromEntries(turler.map((t) => [t.oid, aynen.x]));
const serializers = Object.fromEntries(turler.map((t) => [t.oid, (x) => String(x)]));

const calistir = async (baglanti, { query, params = [] }) => {
  const s = await baglanti.query(query, params, { rowMode: "array", parsers, serializers });
  return {
    command: query.trim().split(/\s+/)[0].toUpperCase(),
    rowCount: s.affectedRows || s.rows.length,
    rowAsArray: true,
    fields: s.fields.map((f) => ({ name: f.name, dataTypeID: f.dataTypeID })),
    rows: s.rows,
  };
};

http
  .createServer((istek, yanit) => {
    const parcalar = [];
    istek.on("data", (p) => parcalar.push(p));
    istek.on("end", async () => {
      const yaz = (kod, veri) => {
        yanit.writeHead(kod, { "content-type": "application/json" });
        yanit.end(JSON.stringify(veri));
      };
      if (istek.method === "GET") return yaz(200, { hazir: true });
      try {
        const govde = JSON.parse(Buffer.concat(parcalar).toString("utf8"));
        if (Array.isArray(govde.queries)) {
          const results = await db.transaction(async (t) => {
            const l = [];
            for (const q of govde.queries) l.push(await calistir(t, q));
            return l;
          });
          return yaz(200, { results });
        }
        yaz(200, await calistir(db, govde));
      } catch (e) {
        yaz(400, { message: e.message, code: e.code, detail: e.detail, constraint: e.constraint, severity: "ERROR" });
      }
    });
  })
  .listen(PORT, "127.0.0.1", () => console.log(`Yerel veritabanı hazır: 127.0.0.1:${PORT}${bellek ? " (bellek)" : ""}`));
