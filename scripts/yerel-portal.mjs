/** Yerel veritabanını ve siteyi birlikte açar:  node scripts/yerel-portal.mjs [port] */
import { spawn } from "node:child_process";
process.chdir(new URL("..", import.meta.url).pathname);
const port = process.argv[2] || process.env.PORT || "3033";
const ac = (...a) => spawn(process.execPath, a, { stdio: "inherit" });
const surecler = [ac("scripts/yerel-db.mjs"), ac("node_modules/next/dist/bin/next", "dev", "-p", port)];
const kapat = () => surecler.forEach((s) => s.kill());
for (const s of surecler) s.on("exit", () => { kapat(); process.exit(); });
process.on("SIGTERM", kapat);
process.on("SIGINT", kapat);
