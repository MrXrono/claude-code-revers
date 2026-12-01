// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { OTe } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe, Cp, p$n } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { K4, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { e1 } from "/$bunfs/root/chunk-we8hdwty.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Bte } from "/$bunfs/root/chunk-2ebcsb2r.js";
import { Pj, BZt } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { NGi, FGi, gPo, yPo } from "/$bunfs/root/chunk-dv2z4mbg.js";
import { _3e } from "/$bunfs/root/chunk-nmxv13n0.js";
import { E2 } from "/$bunfs/root/chunk-d0qm1gnw.js";
import { ola, bGe } from "/$bunfs/root/chunk-aamye81m.js";
import { UA } from "/$bunfs/root/chunk-adw1e4aw.js";
import { E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { randomBytes as I } from "crypto";
import { constants as y } from "fs";
import { mkdir as N, open as A, statfs as O, unlink as x } from "fs/promises";
import { join as h, parse as v } from "path";
import { pipeline as C } from "stream/promises";
var vqn = "task-files",
  L = 60000,
  B = 67108864,
  dPo = 20,
  T = 200,
  P = /\.[A-Za-z0-9]{1,16}$/,
  z = 1024,
  D = [
    "scf url lnk pif website shs shb xnk library-ms searchconnector-ms search-ms osdx settingcontent-ms appcontent-ms",
    "appref-ms application appinstaller vsto xbap jnlp",
    "theme themepack deskthemepack msstyles wmz wms wmd",
    "hta chm its scr cpl msc wsf wsh ws wsc sct vbe jse psc1 wsb gadget",
    "diagcab diagpkg diagcfg printerexport webpnp ins isp prf ops reg",
    "rdp ica wcx msrcincident mcl remmina vnc",
    "iqy dqy oqy rqy slk odc udl pbids xlw xlb xll xlam xla ppam ppa wll accda accde mda mde ade adp",
    "mad maf mag mam maq mar mas mau mav maw",
    "webloc inetloc fileloc afploc ftploc mailloc newsloc vncloc atloc savedsearch terminal mobileconfig desktop kdelnk",
  ]
    .join(" ")
    .split(" "),
  M = new RegExp(`(?:\\.(?:${D.join("|")})|^desktop\\.ini|^autorun\\.inf)$`, "i"),
  H =
    "\xA5\u20A9\u2216\u2044\u2215\u02BA\u030E\u02B9\u02BC\u02C8\u2032\u02CB\u0300\u2035\u0589\u2236\u066A\u2217\u3008\u3009\u01C0\u2223\u2758\u01C3\u02C4\u0302\u2303\u0303\u223C",
  E = "\\-\u2010\u2013\u2014\u2015\u2212\u2500\u252C\u2534\u2550\u2564-\u2569",
  U = new RegExp(
    `${NGi.source}|${FGi.source}|\\p{Default_Ignorable_Code_Point}|[%\\p{Cs}\\u2018-\\u201f\\u1680\\u2800${H}]`,
    "u",
  ),
  R = /^[\u200c\u200d\ufe0e\ufe0f]$/,
  W = new RegExp(
    `^(?![${E}])(?:[^\\P{L}\\p{ASCII}]|[^\\P{M}\\p{ASCII}]|[^\\P{N}\\p{ASCII}]|[^\\P{S}\\p{ASCII}])`,
    "u",
  ),
  X = new RegExp(`^[.${E}+@ ]+`, "u"),
  j = new RegExp(`(\\s)[${E}+@](?=\\S)`, "gu"),
  q = {
    no_disk: !0,
    bad_id: !0,
    bad_size: !0,
    too_large: !0,
    egress_blocked: !0,
    essential_traffic: !0,
    policy_pending: !0,
    not_https: !0,
    no_token: !0,
    sign_in_expired: !0,
    no_room: !0,
    refused: !0,
    size_mismatch: !0,
    stalled: !0,
    canceled: !0,
    name_taken: !0,
    write_failed: !0,
    network: !0,
  },
  cPo = Object.keys(q);
function lIt(e, n) {
  let o = e.length > z ? "" : (e.normalize("NFKC").split(/[/\\]/).at(-1) ?? ""),
    r = Cp(Y(o).replace(X, ""), ". "),
    s =
      r === "" ||
      Buffer.byteLength(r, "utf8") > T ||
      Buffer.byteLength(F(r), "utf8") > T ||
      p$n.test(qe(r, ".").trim().toLowerCase()) ||
      V(r)
        ? `${n}${P.exec(r)?.[0] ?? ""}`
        : r;
  return F(s);
}
function Eqn(e, n) {
  if (!_3e.test(e.fileId)) return { ok: !1, code: "bad_id" };
  if (!Number.isSafeInteger(e.sizeBytes) || e.sizeBytes < 0) return { ok: !1, code: "bad_size" };
  if (e.sizeBytes > bGe) return { ok: !1, code: "too_large" };
  let o = e1(),
    r = E2({ oauthToken: K4(), isStoredLogin: !0 });
  if (r !== void 0) return { ok: !1, code: r };
  if (o) return { ok: !1, code: "policy_pending" };
  if (!mn().BASE_API_URL.startsWith("https://")) return { ok: !1, code: "not_https" };
  if (n.aborted) return { ok: !1, code: "canceled" };
  return;
}
async function GRs(e, n, o) {
  let r = new AbortController(),
    s = { bytes: 0 },
    l = setTimeout((a) => a.abort(), L, r),
    u,
    f = () => {
      clearTimeout(l), u?.destroy();
    },
    m = !1;
  try {
    let a;
    try {
      a = await Qt.get(`/v1/files/${encodeURIComponent(e.fileId)}/content`, {
        auth: "claude-ai-oauth",
        refreshOAuth: !0,
        recoverOAuth401: !0,
        storageV5: n,
        host: "api",
        headers: {
          "anthropic-client-os": OTe(),
          "anthropic-client-platform": E_(),
          "anthropic-client-version": {
            ISSUES_EXPLAINER:
              "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.1.333",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2026-11-30T17:08:29Z",
            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
            HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
            DD_SOURCEMAP_GROUP: "default",
          }.VERSION,
          "anthropic-version": ola,
          "Accept-Encoding": "identity",
        },
        responseType: "stream",
        timeout: 0,
        signal: AbortSignal.any([o, r.signal]),
        maxRedirects: 0,
        validateStatus: () => !0,
      });
    } catch (p) {
      return (
        t(`[task files] ${e.fileId} request failed: ${d(p)}`, { level: "error" }),
        { ok: !1, code: o.aborted ? "canceled" : r.signal.aborted ? "stalled" : "network" }
      );
    }
    if (!a.ok)
      return {
        ok: !1,
        code:
          a.reason === "essential-traffic-only"
            ? "essential_traffic"
            : a.reason === "no-auth"
              ? "no_token"
              : "egress_blocked",
      };
    if (((u = a.data), u.on("error", () => {}), a.status === 401))
      return { ok: !1, code: "sign_in_expired" };
    if (a.status !== 200) return { ok: !1, code: "refused", status: a.status };
    let k = a.response.headers["content-length"];
    if (k !== void 0 && Number(k) !== e.sizeBytes) return { ok: !1, code: "size_mismatch" };
    return (
      (m = !0),
      {
        ok: !0,
        bytes: G(u, e.sizeBytes, l, s),
        bytesRead: () => s.bytes,
        codeOfFailure(p) {
          if (o.aborted) return "canceled";
          if (r.signal.aborted) return "stalled";
          if (s.fault !== void 0)
            return (t(`[task files] ${e.fileId} not saved: ${d(p)}`, { level: "error" }), s.fault);
          return (i(p), "write_failed");
        },
        close: f,
      }
    );
  } finally {
    if (!m) f();
  }
}
async function pGi(e, n, o, r) {
  let s, l, u;
  try {
    if (K()) return { ok: !1, code: "no_disk" };
    if ((await Bte({ isFilesDial: !0, signal: r }), r.aborted)) return { ok: !1, code: "canceled" };
    let f = Eqn(e, r);
    if (f !== void 0) return f;
    let m = h(n, vqn),
      a = lIt(e.name, e.fileId);
    if ((await Pj(n, o), !(await zRs(n, e.sizeBytes)))) return { ok: !1, code: "no_room" };
    let k = await GRs(e, o, r);
    if (!k.ok) return k;
    s = k;
    let { bytes: p } = s;
    if (ae() && o !== void 0)
      for (let c = 1; c <= dPo; c++) {
        let _ = h(m, eAr(a, c)),
          w = UA(_);
        if (w === void 0) break;
        let g = await o.writeFromStream(w, p, {
          maxBytes: e.sizeBytes,
          precondition: { type: "ifAbsent" },
          mode: 384,
        });
        if (g.ok) return { ok: !0, filepath: _, bytes: g.value.bytes };
        if (g.error.code === "AlreadyExists" && s.bytesRead() > 0)
          return { ok: !1, code: "name_taken" };
        if (g.error.code !== "AlreadyExists")
          throw (
            t(`[task files] storage write failed (${g.error.code})`, { level: "error" }),
            Error("a task file was not stored")
          );
        if (c === dPo) return { ok: !1, code: "name_taken" };
      }
    await BZt(m, Xn());
    try {
      await N(m, { mode: 448 });
    } catch (c) {
      if (b(c) !== "EEXIST") throw c;
    }
    (l = h(m, `.${I(8).toString("hex")}.partial`)),
      (u = await A(l, y.O_WRONLY | y.O_CREAT | y.O_EXCL | Ho, 384)),
      await C(p, u.createWriteStream());
    let S = await A(l, Lr | Ho);
    try {
      for (let c = 1; c <= dPo; c++) {
        let _ = h(m, eAr(a, c));
        if ((await yPo(l, S, _, 384)) !== void 0)
          return { ok: !0, filepath: _, bytes: s.bytesRead() };
      }
    } finally {
      await S.close();
    }
    return { ok: !1, code: "name_taken" };
  } catch (f) {
    if (s !== void 0) return { ok: !1, code: s.codeOfFailure(f) };
    if (r.aborted) return { ok: !1, code: "canceled" };
    return (i(f), { ok: !1, code: "write_failed" });
  } finally {
    if ((s?.close(), await u?.close().catch(() => {}), l !== void 0)) await x(l).catch(() => {});
  }
}
async function zRs(e, n) {
  let o = await O(e, { bigint: !0 }).catch(() => {
    return;
  });
  return o === void 0 || o.blocks <= 0n || o.bsize <= 0n || o.bavail * o.bsize >= BigInt(n + B);
}
function eAr(e, n) {
  if (n === 1) return e;
  let { name: o, ext: r } = v(e);
  return `${o} (${n})${r}`;
}
function F(e) {
  return M.test(Aa(e)) ? `${e}.download` : e;
}
function V(e) {
  let n = gPo(e, !0);
  return Aa(e) === "architecture.md" || (n !== void 0 && n !== "odd_spelling");
}
function Y(e) {
  let n = "",
    o = "";
  for (let r of e)
    (o = (
      R.test(r)
        ? R.test(o)
          ? r === "\u200D" && /[\ufe0e\ufe0f]/u.test(o)
          : W.test(o)
        : !U.test(r)
    )
      ? r
      : "_"),
      (n += o);
  return n.replace(j, "$1_").replace(/ {2,}/g, " ");
}
async function* G(e, n, o, r) {
  try {
    for await (let s of e) {
      if ((o.refresh(), (r.bytes += s.length), r.bytes > n)) break;
      yield s;
    }
  } catch (s) {
    throw ((r.fault = "network"), s);
  }
  if ((clearTimeout(o), r.bytes !== n))
    throw (
      (r.fault = "size_mismatch"), Error("a task file did not have the size the server listed")
    );
}
export { vqn, dPo, cPo, lIt, Eqn, GRs, pGi, zRs, eAr };
