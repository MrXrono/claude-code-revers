// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { em, Zr, A6 } from "/$bunfs/root/chunk-km97xqf9.js";
import { UP, G0t } from "/$bunfs/root/chunk-zwb7rzez.js";
import { Jyt } from "/$bunfs/root/chunk-va1dhz3w.js";
import { q5 } from "/$bunfs/root/chunk-a8s94k5s.js";
import { du } from "/$bunfs/root/chunk-qd7a6mhx.js";
import { rxe } from "/$bunfs/root/chunk-cf3fe025.js";
import { ea } from "/$bunfs/root/chunk-a6kafetf.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var T = [Zr, em];
function uHr(e) {
  return A6({ name: e, source: `${e}@${Zr}` }).some((o) => {
    let t = rxe(o);
    return (
      t !== void 0 &&
      t.status().kind === "live" &&
      T.some((r) => t.args.pluginStorageId === `${o}@${r}`)
    );
  });
}
import { randomUUID as b } from "crypto";
var a = 3;
function p(e, o) {
  if (e.bytes === void 0) return e;
  let t = e.bytes.length,
    r = Math.min(o + q5, t),
    m = r < t ? r - ((r - o) % a) : r;
  return o > 0 && o >= t
    ? { deny: `offset ${o} is at or past the item's ${t} bytes` }
    : {
        type: e.type,
        mediaType: e.mediaType,
        base64: e.bytes.subarray(o, m).toString("base64"),
        size: t,
        ...(m < t && { next: m }),
      };
}
var YBs = Object.freeze({ deny: "no prompt.submit in flight carries an attachment under that id" });
function s() {
  let e = new Map();
  return {
    hold: (o, t) =>
      o.map((r) => {
        let m = `media_${b().replace(/-/g, "")}`;
        return (
          e.set(
            m,
            Dl(() => r.read(t)),
          ),
          { ...r.attachment, id: m }
        );
      }),
    release: (o) => o.forEach((t) => e.delete(t.id ?? "")),
    read: async ({ id: o, offset: t }) => {
      let r = await e.get(o)?.();
      return r === void 0 || !e.has(o) ? YBs : p(r, t ?? 0);
    },
    clear: () => e.clear(),
  };
}
var XBs = se(s(), (e) => {
  e.clear();
});
function NHd(e, o, t) {
  let r = XBs.hold(e, o);
  return new Promise((m) => {
    m(t(r));
  }).finally(() => XBs.release(r));
}
var n = Object.freeze({ deny: "the image is not held inline: its block names a URL or a file" });
function d(e) {
  if (e.block.type === "text") return { unreadable: e.block.text };
  let { source: o } = e.block;
  return o.type === "base64"
    ? { type: "image", mediaType: o.media_type, bytes: Buffer.from(o.data, "base64") }
    : n;
}
var f = Object.freeze({
  deny: "the document is not held as inline bytes: its block names a URL or a file, or nests other blocks",
});
var c = "application/octet-stream";
function u(e) {
  let o = k(e) ? e : {},
    { data: t, media_type: r } = o,
    m = o.type === "base64";
  return typeof t === "string" && (m || o.type === "text")
    ? {
        type: "document",
        mediaType: typeof r === "string" ? r : c,
        bytes: Buffer.from(t, m ? "base64" : "utf8"),
      }
    : f;
}
var l = (e) => ({ attachment: { type: "document" }, read: async () => u(e.source) });
function y({ source: e }) {
  let o = ea(e) ? e : void 0,
    t = o?.type === "base64" ? o.media_type : void 0;
  return { type: "image", mediaType: typeof t === "string" ? t : void 0 };
}
var x = (e) => ({ attachment: y(e), read: async (o) => d(await G0t(e, du(o))) });
function g(e) {
  if (!ea(e)) return [];
  return e.type === "image" ? [x(e)] : e.type === "document" ? [l(e)] : [];
}
var I = Object.freeze({ unreadable: "the pasted image is empty" });
var M = (e) => ({
  attachment: { type: "image", mediaType: e.mediaType, filename: e.filename },
  read: async (o) =>
    Jyt(e) ? d(await UP({ data: e.content, mediaType: e.mediaType, limits: du(o) })) : I,
});
var qJi = (e, o) => [
  ...(typeof e === "string" ? [] : e.flatMap(g)),
  ...Object.values(o ?? {})
    .filter((t) => t.type === "image")
    .map(M),
];
export { uHr, YBs, XBs, NHd, qJi };
