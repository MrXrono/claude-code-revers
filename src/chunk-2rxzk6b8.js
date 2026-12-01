// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { nno, fge } from "/$bunfs/root/chunk-fnbapgj3.js";
import { i_e } from "/$bunfs/root/chunk-dp4gr656.js";
import { C7 } from "/$bunfs/root/chunk-amve48s7.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Bw, hjo } from "/$bunfs/root/chunk-y7e82nq1.js";
import { b4, v$, LNe, aqo, Pj, Lke } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { ist } from "/$bunfs/root/chunk-42d244n7.js";
import { AXt } from "/$bunfs/root/chunk-r9e97rym.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstat as D } from "fs/promises";
import { basename as y, dirname as O, join as P } from "path";
import { writeFile as B } from "fs/promises";
var b = 5000;
async function tVs(e) {
  switch (E()) {
    case "windows":
      return B(
        `${e}:Zone.Identifier`,
        `[ZoneTransfer]\r
ZoneId=3\r
`,
      ).then(
        () => "marked",
        () => "failed",
      );
    case "macos": {
      let { code: r } = await dt(
        "/usr/bin/xattr",
        [
          "-s",
          "-w",
          "com.apple.quarantine",
          `0081;${Math.floor(Date.now() / 1000).toString(16)};Claude Code;`,
          e,
        ],
        { timeout: b, preserveOutputOnError: !1 },
      );
      return r === 0 ? "marked" : "failed";
    }
    default:
      return "no_such_mark";
  }
}
var k = new Ue(() => ({ store: void 0 })),
  A = { maxBytes: 0, save: async () => null };
function $Ht(e) {
  return k.peek(e)?.store ?? (e.host.launchOptions.diskless() ? A : void 0);
}
function oE() {
  return $Ht(F());
}
async function ost(e, r, n, o) {
  try {
    return await e.save(r, n, o);
  } catch {
    return (t("A result could not be saved where the model reads files", { level: "error" }), null);
  }
}
var _ = Buffer.from("%PDF-");
function AWr(e) {
  return e.subarray(0, _.length).equals(_);
}
import { dirname as I } from "path";
function wxe() {
  if (oE() !== void 0) return { dirs: [], paths: [] };
  return { dirs: [v$()], paths: [] };
}
function pjo(e, r) {
  if (!e) return;
  let n = I(r);
  if (!e.dirs.includes(n)) e.dirs.push(n);
  if (!e.paths.includes(r)) e.paths.push(r);
}
function p8l(e, r) {
  if (!e) return;
  e.paths = e.paths.filter((n) => n !== r);
}
function nVs(e, r, n, o) {
  let i = N(e.webFetchSavedFiles, r),
    s = i === e.webFetchSavedFiles ? e : { ...e, webFetchSavedFiles: i };
  return n ? s : o(s);
}
function N(e, r) {
  if (!r) return e;
  if (e && r.dirs.every((n) => e.dirs.includes(n)) && r.paths.every((n) => e.paths.includes(n)))
    return e;
  return { dirs: C([...(e?.dirs ?? []), ...r.dirs]), paths: C([...(e?.paths ?? []), ...r.paths]) };
}
function kHe(e) {
  if (!e) return "bin";
  switch (qe(e, ";").trim().toLowerCase()) {
    case "application/pdf":
      return "pdf";
    case "application/json":
      return "json";
    case "text/csv":
      return "csv";
    case "text/plain":
      return "txt";
    case "text/html":
      return "html";
    case "text/markdown":
      return "md";
    case "application/zip":
      return "zip";
    case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      return "docx";
    case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
      return "xlsx";
    case "application/vnd.openxmlformats-officedocument.presentationml.presentation":
      return "pptx";
    case "application/msword":
      return "doc";
    case "application/vnd.ms-excel":
      return "xls";
    case "audio/mpeg":
      return "mp3";
    case "audio/wav":
      return "wav";
    case "audio/ogg":
      return "ogg";
    case "video/mp4":
      return "mp4";
    case "video/webm":
      return "webm";
    case "image/png":
      return "png";
    case "image/jpeg":
      return "jpg";
    case "image/gif":
      return "gif";
    case "image/webp":
      return "webp";
    case "image/svg+xml":
      return "svg";
    case "image/x-icon":
    case "image/vnd.microsoft.icon":
      return "ico";
    case "text/css":
      return "css";
    case "text/javascript":
    case "application/javascript":
      return "js";
    case "application/xml":
    case "text/xml":
      return "xml";
    case "application/manifest+json":
      return "webmanifest";
    case "font/woff2":
    case "application/font-woff2":
      return "woff2";
    case "font/woff":
    case "application/font-woff":
      return "woff";
    case "font/ttf":
      return "ttf";
    case "font/otf":
      return "otf";
    case "application/wasm":
      return "wasm";
    default:
      return "bin";
  }
}
var j = [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ],
  R = 2097152,
  L = 65536,
  z = 46,
  X = 1024;
function Y(e, r) {
  let n = e.subarray(-X);
  switch (r) {
    case "application/pdf":
      return n.includes("%%EOF");
    case "image/png":
      return n.includes("IEND");
    case "image/jpeg":
      return n.includes("ffd9", 0, "hex");
    case "image/gif":
      return e.subarray(-2).toString("hex") === "003b";
    case "image/webp":
      return e.readUInt32LE(4) + 8 <= e.length;
  }
}
function rst(e, r) {
  if (kHe(r) !== "bin") return r;
  if (hjo(e) !== "zip") {
    let s = AWr(e) ? "application/pdf" : Bw(e);
    return s !== null && Y(e, s) ? s : r;
  }
  if (K() || Ed()) return r;
  let n = Math.min(R, e.length),
    o = 0,
    i = !1;
  try {
    let [s] = Object.values(
        ist(e, ({ name: f, originalSize: d, bytesToInflate: g }) => {
          if (((o += z + f.length), o > R)) throw Error("The zip lists too many entries");
          if (i || f !== "[Content_Types].xml" || d > n || g > L) return !1;
          return ((i = !0), !0);
        }),
      ),
      x = Buffer.from(s ?? []).toString("latin1");
    return j.find((f) => x.includes(`${f}.main+xml`)) ?? r;
  } catch {
    return r;
  }
}
var CWr = nno;
async function v(e) {
  let r = await tVs(e);
  if (r === "marked") c("binary_save_internet_mark");
  else if (r === "failed") a("binary_save_internet_mark", "failed");
}
async function mjo(e) {
  if (!S(aqo, !1)) return;
  let r = await D(e).catch(() => null);
  if (r?.isFile() && r.nlink === 1) await v(e);
}
async function bxe(e, r, n, o, i, s, x) {
  if (e.length > CWr)
    return { error: `content is ${e.length} bytes, over the ${CWr} byte persist limit` };
  let f = oE();
  if (f !== void 0) {
    let u = kHe(r),
      h,
      T =
        e.length > f.maxBytes
          ? null
          : await ost(
              f,
              { leafName: `${n}.${u}`, data: e },
              (M) => {
                h = M;
              },
              s,
            );
    if (T === null) return { error: "binary content was not saved", notSavedReason: h };
    return (
      pjo(o, T.path),
      l("tengu_binary_content_persisted", { sizeBytes: e.length, ext: p(u) }),
      { filepath: T.path, size: e.length, ext: u }
    );
  }
  let d = S(aqo, !1),
    g = v$();
  if (ae() && i !== void 0) {
    let u = await G(i, g, e, r, n, o, d, x);
    if (u !== void 0) return u;
  }
  await Pj(g, i, d ? 448 : void 0);
  let w = kHe(r),
    m = P(g, `${n}.${w}`);
  try {
    await Lke(m, e, x ?? (d ? 384 : void 0));
  } catch (u) {
    let h = H(u);
    return (
      t(`Failed to persist binary content to ${m}: ${h.message}`, { level: "error" }),
      { error: h.message }
    );
  }
  if (d) await v(m);
  return (
    pjo(o, m),
    l("tengu_binary_content_persisted", { sizeBytes: e.length, ext: p(w) }),
    { filepath: m, size: e.length, ext: w }
  );
}
function sst(e, r) {
  let n = (o) => o.replace(/[^\w-]/g, "");
  return `artifact-${n(e).slice(0, 8)}-${n(r)}`;
}
var zAn = `mcp-${xs}-`,
  gda = ".0";
function RWr(e, r) {
  if (oE() !== void 0 || !e.startsWith(zAn)) return e;
  let n = Array.isArray(r) && !C7(r).some((o) => o.includes(i_e));
  return `${e.replaceAll(".", "_")}${n ? gda : ""}`;
}
function m8l(e) {
  return e === xs && oE() === void 0 ? `${zAn}task-result` : "mcp-task-result";
}
function h8l(e) {
  let r = y(e).toLowerCase();
  return (r.startsWith("artifact-") || r.startsWith(zAn)) && y(O(e)).toLowerCase() === b4;
}
async function G(e, r, n, o, i, s, x, f) {
  let d = kHe(o),
    g = `${i}.${d}`,
    w = LNe(r, g);
  if (w === void 0) return;
  let m = P(r, g),
    u = await e.write(w, n, { mode: f ?? (x ? 384 : 438 & ~process.umask()) });
  if (!u.ok) {
    let h = bn(u.error);
    return (
      t(`Failed to persist binary content to ${m}: ${h}`, { level: "error" }),
      { error: `storage write failed (${h})` }
    );
  }
  if (x) await v(m);
  return (
    pjo(s, m),
    l("tengu_binary_content_persisted", { sizeBytes: n.length, ext: p(d) }),
    { filepath: m, size: n.length, ext: d }
  );
}
function KAn(e, r, n, o) {
  return `${o}Binary content (${r || "unknown type"}, ${wn(n)}) saved to ${e}`;
}
function g8l(e, r, n) {
  let o = oE();
  if (
    qe(r ?? "", ";")
      .trim()
      .toLowerCase() !== "application/pdf" ||
    !AWr(e)
  )
    return;
  if (e.length > (o?.inlinePdfBytes?.(n) ?? 0))
    return o?.servesTheModelsFiles?.(n) === !0 ? { type: "text", text: W(e.length) } : void 0;
  return {
    type: "document",
    source: { type: "base64", media_type: "application/pdf", data: e.toString("base64") },
  };
}
function W(e) {
  return `[This PDF (${wn(e)}) cannot be shown whole in this session. Read it again with the pages parameter, for example pages: "1-5", at most ${fge} pages per call.]`;
}
var Z = "[Another PDF in this result was left out: only the first is shown.]";
function y8l(e) {
  if (!Array.isArray(e) || U(e, (n) => n.type === "document") < 2) return e;
  let r = !1;
  return e.map((n) => {
    if (n.type !== "document" || !r) return ((r ||= n.type === "document"), n);
    return { type: "text", text: Z };
  });
}
function VAn(e, r, n) {
  return `[Binary content (${AXt(e) ?? "application/octet-stream"}, ${wn(r)}) was not kept: ${V(n)}]`;
}
function V(e) {
  switch (e) {
    case "budget":
      return "there is too little room left for saved files to keep this one. Repeating the call now would end the same way, and later files may too. Tell the user which files are missing.";
    case "timeout":
      return "saving files timed out, and saving can stay paused for a few minutes. If you need this file, repeat the call that returned it after that. If it is still missing, tell the user.";
    case "not_allowed":
      return "this session cannot keep tool results as files right now, so repeating the call may end the same way. Tell the user which files are missing.";
    case "no_container":
      return "this session's cloud environment could not be reached. If you need this file, repeat the call once. If that ends the same way, tell the user.";
    case "no_space":
    case void 0:
      return "it could not be saved.";
  }
}
var _8l = "[The portion truncated above was not kept: it could not be saved.]";
export {
  tVs,
  $Ht,
  oE,
  ost,
  AWr,
  wxe,
  pjo,
  p8l,
  nVs,
  kHe,
  rst,
  CWr,
  mjo,
  bxe,
  sst,
  zAn,
  gda,
  RWr,
  m8l,
  h8l,
  KAn,
  g8l,
  y8l,
  VAn,
  _8l,
};
