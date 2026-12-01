// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PK } from "/$bunfs/root/chunk-51v8sggp.js";
import { o, T, ce, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { xDn, B2e, Mv, GBt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { wp } from "/$bunfs/root/chunk-ggpha375.js";
import { LJn } from "/$bunfs/root/chunk-zj3ykcev.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { UIn } from "/$bunfs/root/chunk-jq8mffvc.js";
import { K, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { Qo } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Jfo, NWt } from "/$bunfs/root/chunk-m9h4vw38.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { ml } from "/$bunfs/root/chunk-16659z4r.js";
import { Hx, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { jb } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { BD } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { KI } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { xen } from "/$bunfs/root/chunk-f933qxrf.js";
import { uo } from "/$bunfs/root/chunk-xdmk0evh.js";
import { z0e } from "/$bunfs/root/chunk-xmnesbqk.js";
import { HA, xHt } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { hbe, K0e, fBr, pBr, mBr, T4l, hBr } from "/$bunfs/root/chunk-gd4qmfay.js";
import { Nde } from "/$bunfs/root/chunk-6537py46.js";
import { rGe } from "/$bunfs/root/chunk-4bf375b1.js";
import { Fze, iro, fat } from "/$bunfs/root/chunk-zhskec17.js";
import { zI } from "/$bunfs/root/chunk-g094wmcq.js";
import { OXe, vct } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Wm, man, To, Mo, ba, Nae } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { og } from "/$bunfs/root/chunk-4cbfq75c.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function wx(e) {
  let n = e.type === "user" || e.type === "attachment" ? e[PK] : void 0;
  return n !== void 0 && n.uuid === e.uuid ? n : e;
}
function L(e) {
  return (
    e?.type === "attachment" && e.attachment?.type === "file" && e.attachment.overTokenLimit === !0
  );
}
function k(e) {
  return e?.type === "attachment" && e.attachment?.type === "whole_texts_withdrawn";
}
function f4l(e) {
  let n = new Set();
  if (wp(e, "whole_texts_withdrawn").length === 0) return n;
  let r = !1;
  for (let i = e.length - 1; i >= 0; i--) {
    let s = e[i];
    if (s === void 0) continue;
    if (r && LJn(s)) r = !1;
    else if (k(s)) r = !0;
    else if (r && L(s)) n.add(s);
  }
  return n;
}
function dsa(e) {
  let n = e.findLast((r) => LJn(r) || k(r) || L(r));
  return n !== void 0 && L(n);
}
function H(e) {
  return e.some(k);
}
import { pipeline as ie, Readable as se } from "stream";
import O from "zlib";
var M = { chunkSize: 262144 },
  ae = /^(Z_|ERR__ERROR_|ZSTD_)/,
  j = "is cut short or damaged",
  G = new Map(
    Object.entries({
      gzip: () => O.createGunzip(M),
      deflate: (e) => ((e & 15) === 8 ? O.createInflate(M) : O.createInflateRaw(M)),
      ...(typeof O.createBrotliDecompress === "function" && {
        br: () => O.createBrotliDecompress(M),
      }),
      ...(typeof O.createZstdDecompress === "function" && {
        zstd: () => O.createZstdDecompress(M),
      }),
    }),
  );
function U0t(e = {}) {
  if (!og()) return { headers: e };
  return {
    headers: Object.keys(e).some((r) => r.toLowerCase() === "accept-encoding")
      ? e
      : { ...e, "Accept-Encoding": [...G.keys()].join(", ") },
    decompress: !1,
  };
}
function urt(e, n) {
  let r = (e.headers.get("content-encoding") ?? "")
      .toLowerCase()
      .split(",")
      .map((y) => y.trim())
      .filter((y) => y !== "" && y !== "identity")
      .join(),
    i = G.get(r === "x-gzip" ? "gzip" : r);
  if (!e.body || !i || !og()) return e.body;
  let s = e.body.getReader(),
    g,
    _,
    w = { bytes: 0 },
    h = 4 * n + 1048576;
  return new ReadableStream(
    {
      async pull(y) {
        if (h < 0) throw (g?.destroy(), U(e, "is too large once decompressed"));
        if (g === void 0 || _ === void 0) {
          let D = await s.read();
          while (!D.done && D.value.length === 0) D = await s.read();
          if (D.done) {
            y.close();
            return;
          }
          (g = i(D.value[0] ?? 0)),
            g.once("close", () => void s.cancel().catch(() => {})),
            ie(se.from(le(D.value, s, w)), g, () => {}),
            (_ = g[Symbol.asyncIterator]());
        }
        let x = await _.next().catch((D) => {
          let R = b(D);
          throw R !== void 0 && ae.test(R) ? U(e, `${j} (${d(D)})`, R) : D;
        });
        if (x.done) {
          if (r === "zstd" && g.bytesWritten < w.bytes) throw U(e, `${j} (unexpected data)`);
          y.close();
          return;
        }
        (h -= x.value.length), y.enqueue(x.value);
      },
      cancel(y) {
        return (g?.destroy(), s.cancel(y));
      },
    },
    { highWaterMark: 0 },
  );
}
async function* le(e, n, r) {
  (r.bytes += e.length), yield e;
  for (let i = await n.read(); !i.done; i = await n.read())
    (r.bytes += i.value.length), yield i.value;
}
function U(e, n, r) {
  let i = URL.parse(e.url);
  return Object.assign(
    new A(
      `the compressed response${i ? ` from ${i.origin}${i.pathname}` : ""} ${n}`,
      "a compressed response could not be read",
    ),
    { code: r },
  );
}
function u7t(e, n, r = "replace") {
  e((i) => {
    let s = i.alwaysDenyRules.command,
      g =
        r === "union"
          ? C([...(s ?? []), ...n.filter((w) => !jb.test(w))])
          : [...n, ...(i.turnDisallowedTools ?? [])];
    if ((s?.length ?? 0) === g.length && (s ?? []).every((w, h) => w === g[h])) return i;
    return { ...i, alwaysDenyRules: { ...i.alwaysDenyRules, command: g.length > 0 ? g : void 0 } };
  });
}
var fe = f(() => u({ disallowed_tools: I(ce()) })),
  de = f(() =>
    o()
      .max(128, { abort: !0 })
      .regex(/^mcp__[A-Za-z0-9_-]+$/),
  ),
  me = 64,
  V = `mcp__${Wn}`;
function frt(e, n = "frame") {
  let r = fe().safeParse(e).data?.disallowed_tools;
  if (r === void 0) return;
  let i = C(
      r.flatMap((h) => {
        let y = de().safeParse(h).data;
        if (y !== void 0 || typeof h !== "string") return y ?? [];
        let x = h.indexOf("*");
        return h.startsWith(Wm) || (x !== -1 && Wm.startsWith(h.slice(0, x))) ? V : [];
      }),
    ),
    s = n === "stored" ? 1 / 0 : me,
    g = i.filter((h) => dBr(h)),
    _ = i.filter((h) => !dBr(h)),
    w = [...(Math.max(g.length, _.length) > s ? [V] : g), ..._.slice(0, s)];
  return w.length === 0 && r.length !== 0 ? void 0 : w;
}
function p4l(e) {
  let n = "disallowed_tools" in e ? (e.disallowed_tools ?? []) : [];
  return !Array.isArray(n) || n.length > 0;
}
function B0t(e) {
  return e !== void 0 && e !== "" && e !== UIn && e !== "api_direct";
}
function m4l(e, n, r, i, s, g = []) {
  let _, w;
  return e.filter((h) => {
    if (n.includes(h) || i(h) || dBr(h, g) || psa(h)) return !0;
    let y = (_ ??= r()),
      x = (w ??= y.map(Z)).filter(Y(h)).map((R) => R.tool);
    if (x.length === 0)
      return msa({ turnDisallowedTools: n }, { name: h }) || lBr(h) || s(h, y) === "free";
    if (x.some(X)) return !0;
    let D =
      new Set(x.filter((R) => h === ba(R) || Fze(R).includes(h)).map((R) => R.mcpInfo?.serverName))
        .size === 1;
    return x.every((R) => {
      if (i(R.name)) return !0;
      let F = s(R, y);
      return F === "free" || (F === "costly" && !D);
    });
  });
}
function lBr(e) {
  return !e.includes("__", 5);
}
var h4l = "tengu_jaunty_nebula";
function X(e) {
  return e.mcpInfo?.serverName === Wn || (e.mcpInfo?.source === "plugin" && ml());
}
function fsa(e) {
  let n = ml();
  return e
    .filter(({ name: r, config: i }) => r === Wn || (n && KI(r, i) === "plugin"))
    .flatMap(({ name: r }) => xen(r, e));
}
function psa(e) {
  return ml() && man(e);
}
function dBr(e, n = []) {
  return [e, Jfo(e) ?? e].some((r) => [Wn, ...n].some((i) => `${r}__`.startsWith(Mo(i))));
}
function g4l(e, n) {
  return n.some((r) => X(r) && B(e, r));
}
function B(e, n) {
  let r = ba(n),
    i = n.mcpInfo && NWt(e, r);
  return e === r || (i !== void 0 && i.rule === i.row) || Fze(n).includes(e) || fat(e, n);
}
function Z(e) {
  let n = [e, ...Fze(e).map((i) => ({ name: i }))],
    r = n.map((i) => ba(i));
  return {
    tool: e,
    exactNames: [...r, ...n.flatMap((i) => Nae(i))],
    mcpInfos: r.map((i) => To(i)),
  };
}
function Y(e) {
  if (Jfo(e) !== void 0) return ({ tool: r }) => B(e, r);
  let n = iro(e);
  return ({ exactNames: r, mcpInfos: i }) => r.includes(e) || i.some(n);
}
function msa(e, n) {
  return e.turnDisallowedTools?.some((r) => B(r, n)) ?? !1;
}
function gBo(e) {
  let n = e.map(Y);
  return (r) => {
    let i = Z(r);
    return n.some((s) => s(i));
  };
}
function XXn(e, n) {
  e((r) => {
    let i = r.turnDisallowedTools ?? [];
    if (i.length === n.length && i.every((g, _) => g === n[_])) return r;
    let s = [...(r.alwaysDenyRules.command ?? []).filter((g) => !i.includes(g)), ...n];
    return {
      ...r,
      turnDisallowedTools: n.length > 0 ? n : void 0,
      alwaysDenyRules: { ...r.alwaysDenyRules, command: s.length > 0 ? s : void 0 },
    };
  });
}
import { extname as oe } from "path";
import { randomUUID as Q } from "crypto";
import {
  lstat as q,
  mkdir as pe,
  readdir as ge,
  stat as ee,
  unlink as te,
  writeFile as ne,
} from "fs/promises";
import { basename as N, dirname as he, isAbsolute as ye, join as v, resolve as _e } from "path";
var Te = hBr * 24 * 60 * 60 * 1000,
  re = "file-transfers";
function W(e) {
  t(`[peer-file-transfer] ${e}`);
}
function $0t(e) {
  let n = N(e).replace(fBr, "_") || "attachment",
    r = n.lastIndexOf("."),
    i = r > 0 && n.length - r <= 16 ? n.slice(r) : "",
    s = i ? n.slice(0, r) : n,
    g = pBr - i.length;
  return (s.length > g ? s.slice(0, g) : s) + i;
}
function sBr(e, n) {
  return `[SendFile: "${$0t(e)}" was not delivered \u2014 ${n}]`;
}
function iBr(e) {
  return `[SendFile: ${e} additional attachment(s) were dropped \u2014 max ${K0e} per message]`;
}
function aBr(e, n) {
  if (typeof n.file_size === "number" && e.length !== n.file_size) return !1;
  return Qe(e) === n.sha256;
}
function izs(e, n, r) {
  if (
    (l("tengu_send_file_received", { transport: p(e), file_count: n, verified_count: r }), r === n)
  )
    c("peer_file_receive");
  else if (r > 0) a("peer_file_receive", "partial_failed");
  else m("peer_file_receive", "all_failed");
}
async function G0e(e, n, r) {
  try {
    let s = await ee(e);
    if (!s.isFile() || s.size > n) return null;
  } catch {
    return null;
  }
  let i;
  try {
    i = await GBt(e);
  } catch {
    return null;
  }
  try {
    let s = await i.stat();
    if (!s.isFile() || s.size > n) return null;
    let g = await xDn(e, i, E());
    if (g.cause !== void 0 || (r !== void 0 && g.foundAt !== void 0 && g.foundAt !== r))
      return null;
    let _ = await Mv(i, n, s.size);
    return _.overLimit ? null : _.bytes;
  } catch {
    return null;
  } finally {
    await i.close().catch(() => {});
  }
}
function azs(e, n) {
  if (!n) return e;
  let r = /^<cross-session-message\b[^>]*>\n?/.exec(e);
  return r ? r[0] + n + e.slice(r[0].length) : n + e;
}
function hBo() {
  return v(ot(), re);
}
function xe() {
  return HA();
}
var De = /^[0-9a-f]{64}$/,
  be = f(() =>
    u({
      path: o(),
      file_name: o(),
      file_size: T().int().nonnegative(),
      sha256: o().regex(De),
      media_type: o().optional(),
    }),
  ),
  Ee = f(() => I(be()));
async function csa(e, n) {
  if (K()) throw new A(T4l, "peer file transfer: no disk in this session");
  let r = await G0e(e, hbe, n);
  if (r === null) throw new A(mBr, "peer file transfer: source unreadable or over the size limit");
  let i = Qe(r),
    s = hBo();
  await pe(s, { recursive: !0, mode: 448 });
  let g = N(e),
    _ = v(s, `${i.slice(0, 8)}-${Q().slice(0, 8)}-${$0t(g)}`);
  return (
    await ne(_, r, { mode: 384 }),
    { path: _, file_name: g, file_size: r.length, sha256: i, media_type: rGe(g) }
  );
}
async function usa() {
  if (K()) return;
  let e = hBo();
  try {
    let n = await ge(e),
      r = Date.now() - Te;
    for (let i of n.slice(0, 200)) {
      let s = v(e, i);
      try {
        let g = await ee(s);
        if (g.isFile() && g.mtimeMs < r) await te(s);
      } catch {}
    }
  } catch {}
}
var J = { prefix: "", received: 0, verified: 0 };
async function LVd(e) {
  if (K()) return J;
  let n = Ee().safeParse(e);
  if (!n.success || n.data.length === 0) {
    if (!n.success) W(`ignoring malformed file_attachments: ${n.error.message}`);
    return J;
  }
  let r = [],
    i = n.data;
  if (i.length > K0e) r.push(iBr(i.length - K0e)), (i = i.slice(0, K0e));
  let s = xe(),
    g = hBo(),
    _ = [],
    w = 0;
  for (let y of i) {
    let x = (P) => {
      W(`${y.file_name}: ${P}`), r.push(sBr(y.file_name, P));
    };
    if (Qo(y.path) || B2e(y.path) || !ye(y.path)) {
      x("invalid transfer path");
      continue;
    }
    let D = _e(y.path),
      R = he(D);
    if (Qo(D) || B2e(D) || N(R) !== re) {
      x("transfer path is outside the file-transfer spool");
      continue;
    }
    try {
      if (!(await q(R)).isDirectory() || !(await q(D)).isFile()) {
        x("the transfer copy is not a regular file");
        continue;
      }
    } catch {
      x("the transfer copy could not be read (it may have expired)");
      continue;
    }
    let F = await G0e(D, hbe);
    if (F === null) {
      x("the transfer copy could not be read (it may have expired)");
      continue;
    }
    if (!aBr(F, y)) {
      x("it failed integrity verification");
      continue;
    }
    let z = v(s, `${y.sha256.slice(0, 8)}-${Q().slice(0, 8)}-${$0t(y.file_name)}`);
    try {
      let P = await z0e(s);
      try {
        await ne(v(P.at, N(z)), F, { mode: 384, flag: "wx" });
      } finally {
        await P.release();
      }
    } catch (P) {
      x("it could not be written to the uploads directory"), W(`write ${z} failed: ${P}`);
      continue;
    }
    if ((w++, _.push(`@"${z}"`), R === g)) te(D).catch(() => {});
  }
  let h = [..._, ...r];
  return { prefix: h.length > 0 ? h.join(" ") + " " : "", received: i.length, verified: w };
}
function cBr(e) {
  return oe(e) === "";
}
function y4l(e, n) {
  return (
    (!cBr(e) || !n) &&
    !vct(e) &&
    !Nde(e) &&
    (!BD(e) || !n) &&
    !(n && S("tengu_pure_squid", We()) === !0)
  );
}
function we() {
  let e = S("tengu_brimming_kettle", 0);
  return typeof e === "number" && Number.isFinite(e) ? e : 0;
}
function _4l(e, n) {
  return e > Hx && !H(uo(n)) ? we() : 0;
}
function S4l() {
  return zI() && S("tengu_russet_envelope", !1) === !0;
}
function hsa(e) {
  return xHt("", $0t(e.file_name));
}
function sTn(e) {
  let n = 0,
    r = 0,
    i = 0,
    s = 0,
    g = 0,
    _ = 0;
  for (let h of e) {
    if (h.is_image === !0) continue;
    let y = hsa(h),
      x = h.sha256 === void 0;
    if (OXe.has(oe(y).toLowerCase().slice(1))) n++;
    else if (vct(y)) {
      if ((r++, x)) _++;
    } else if (Nde(y)) {
      if ((i++, x)) g++, _++;
    } else s++;
  }
  let w = e.length > 0;
  return {
    binary_ext_file_count: i,
    pdf_file_count: r,
    text_like_file_count: s,
    image_ext_file_count: n,
    all_files_binary_ext_no_sha256: w && g === e.length ? 1 : 0,
    all_files_binary_ext_or_pdf_no_sha256: w && _ === e.length ? 1 : 0,
  };
}
export {
  wx,
  f4l,
  dsa,
  $0t,
  sBr,
  iBr,
  aBr,
  izs,
  G0e,
  azs,
  hBo,
  csa,
  usa,
  LVd,
  U0t,
  urt,
  u7t,
  frt,
  p4l,
  B0t,
  m4l,
  lBr,
  h4l,
  fsa,
  psa,
  dBr,
  g4l,
  msa,
  gBo,
  XXn,
  cBr,
  y4l,
  _4l,
  S4l,
  hsa,
  sTn,
};
