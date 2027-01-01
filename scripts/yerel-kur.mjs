/** Yerel geliştirme ayarlarını bir kez hazırlar: rastgele panel şifresi ve yerel veritabanı adresi. Canlı ortamla ilgisi yoktur. */
import fs from "node:fs";
import { randomBytes } from "node:crypto";

if (fs.existsSync(".env.local")) {
  console.log(".env.local zaten var, dokunulmadı.");
  process.exit(0);
}
fs.mkdirSync("ozel", { recursive: true });
const sifre = randomBytes(9).toString("base64url");
fs.writeFileSync(".env.local", `DATABASE_URL=postgresql://yerel:yerel@localhost:54433/portal\nADMIN_PASSWORD=${sifre}\nADMIN_SECRET=${randomBytes(32).toString("hex")}\n`, { mode: 0o600 });
fs.writeFileSync("ozel/yerel-girisler.txt", `YEREL DENEME GİRİŞLERİ (canlı sitede çalışmaz)\n\nYönetim paneli: http://localhost:3033/panel/portal\nPanel şifresi:  ${sifre}\n`, { mode: 0o600 });
console.log("Hazır. Panel şifresi ozel/yerel-girisler.txt içinde.");
