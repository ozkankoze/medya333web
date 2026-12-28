import { Marked } from "marked";

/**
 * Markdown → HTML.
 *
 * ⚠️ Yazı panelden ya da otomasyondan gelebildiği için ham HTML hiçbir zaman
 *    işlenmez, metin olarak yazılır. Bağlantı ve görselde yalnızca site içi
 *    yol ile https adresine izin var; `javascript:` gibi adresler düşer.
 */
const kacar = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const guvenliAdres = (s: string) => /^(\/(?![/\\])|#|https:\/\/|mailto:|tel:)/i.test(s.trim());

const md = new Marked({
  renderer: {
    html({ text }) {
      return kacar(text);
    },
    link({ href, title, tokens }) {
      const ic = this.parser.parseInline(tokens);
      if (!guvenliAdres(href)) return ic;
      const dis = /^https:/i.test(href) && !/^https:\/\/www\.medya333\.com(\/|$)/i.test(href);
      return `<a href="${kacar(href)}"${title ? ` title="${kacar(title)}"` : ""}${
        dis ? ' target="_blank" rel="noopener noreferrer"' : ""
      }>${ic}</a>`;
    },
    image({ href, text }) {
      if (!/^(\/(?![/\\])|https:\/\/)/i.test(href)) return kacar(text);
      return `<img src="${kacar(href)}" alt="${kacar(text)}" loading="lazy" decoding="async">`;
    },
    // Sayfanın tek h1'i yazının başlığıdır.
    heading({ tokens, depth }) {
      const d = Math.max(2, depth);
      return `<h${d}>${this.parser.parseInline(tokens)}</h${d}>\n`;
    },
    table(t) {
      const hucre = (h: (typeof t.header)[number], e: "th" | "td") =>
        `<${e}>${this.parser.parseInline(h.tokens)}</${e}>`;
      return `<div class="tablo"><table><thead><tr>${t.header.map((h) => hucre(h, "th")).join("")}</tr></thead><tbody>${t.rows
        .map((r) => `<tr>${r.map((h) => hucre(h, "td")).join("")}</tr>`)
        .join("")}</tbody></table></div>`;
    },
  },
});

export const mdHtml = (govde: string) => md.parse(govde, { async: false }) as string;

/** Biçim işaretlerinden arındırılmış düz metin: sayım ve benzerlik için. */
export const duzMetin = (govde: string) =>
  govde
    .replace(/^::proje:[a-z0-9-]+::$/gim, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_>#|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const kelimeSay = (govde: string) => duzMetin(govde).split(" ").filter(Boolean).length;
