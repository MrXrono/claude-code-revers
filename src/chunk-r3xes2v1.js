// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { MH } from "/$bunfs/root/chunk-k5vzsefg.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, b, q, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ua, Td, Qz, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, y, e8 } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Wo, Hf, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rP, KZ, _fe, gss } from "/$bunfs/root/chunk-fec5znh0.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { o, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Wz, Tfe, Jan } from "/$bunfs/root/chunk-16659z4r.js";
import { Tn, pR, lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Sd, Mc } from "/$bunfs/root/chunk-3az1ma9k.js";
import { uoe, rF } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { hh } from "/$bunfs/root/chunk-nygg6d2r.js";
import { UB, $pd, Upd, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import {
  Tct,
  DBa,
  LBa,
  HBa,
  NBa,
  FBa,
  $Ba,
  UBa,
  BBa,
  jBa,
  WBa,
  qTt,
  Zue,
} from "/$bunfs/root/chunk-dp4gr656.js";
import { ZA, ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { J7 } from "/$bunfs/root/chunk-bsm28qf6.js";
import { yi, Jt, ph, i9o, $r, Iye, Yn, Kf, yDa } from "/$bunfs/root/chunk-146dcaqz.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import {
  Q2o,
  mNe,
  jQt,
  p3s,
  $T,
  M_a,
  D_a,
  i8e,
  Pto,
  Mxn,
  wFt,
  y3s,
  nPe,
  Mto,
  zVr,
  fze,
} from "/$bunfs/root/chunk-vdhp21md.js";
import { N3s, rge, Xc, fKo } from "/$bunfs/root/chunk-psw496zp.js";
import {
  BSa,
  dge,
  Bse,
  _ke,
  jSa,
  XQt,
  JQt,
  qto,
  Ske,
  C3,
  SB,
  rPe,
  V9,
  sPe,
  Yto,
  Jxn,
  bNe,
  PFt,
  QQt,
  Cit,
  wB,
  Hh,
} from "/$bunfs/root/chunk-vwzz30b6.js";
import { C3s } from "/$bunfs/root/chunk-wzw5g28y.js";
import { aQ, lQ, Rj } from "/$bunfs/root/chunk-63ex2r81.js";
import { bFe, Ine, Gtn, JCa, KIn, VIn, kFe } from "/$bunfs/root/chunk-fsz9bxdd.js";
import { sge, Lh, ige } from "/$bunfs/root/chunk-51cgqxjk.js";
import { Pxn } from "/$bunfs/root/chunk-2h34ry6c.js";
import { Y2o } from "/$bunfs/root/chunk-dab4yafe.js";
import { $xn } from "/$bunfs/root/chunk-nt10cxhz.js";
import { w$, vze } from "/$bunfs/root/chunk-t357ka0x.js";
import {
  cno,
  Abt,
  Oit,
  vYs,
  HFt,
  sn,
  uwa,
  pwa,
  pno,
  mwa,
  hwa,
  TYs,
  AYs,
  aZt,
  lPn,
  Mit,
  NFt,
  $G,
  hno,
  yge,
  dPn,
  cPn,
  S$,
  kke,
} from "/$bunfs/root/chunk-xqza341a.js";
import { B_ } from "/$bunfs/root/chunk-2y4qz8jq.js";
import { K9 } from "/$bunfs/root/chunk-mdyb8egw.js";
import { FG } from "/$bunfs/root/chunk-ex6chwz6.js";
import { hZt, BT } from "/$bunfs/root/chunk-rn28h404.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k, De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { lstat as ye, readlink as Ot, realpath as xe, stat as Ct } from "fs/promises";
async function Sce(e, n) {
  let r = Buffer.alloc(n + 1),
    d = 0;
  while (d < r.length) {
    let { bytesRead: l } = await e.read(r, d, r.length - d, d);
    if (l === 0) break;
    d += l;
  }
  return d === n ? r.subarray(0, n) : null;
}
import {
  dirname as Ge,
  isAbsolute as ee,
  join as Te,
  normalize as Z,
  relative as $t,
  sep as ae,
} from "path";
function MQt(e) {
  return Oa(e) || Td(e) || Qz(e);
}
function y$(e) {
  if (MQt(e)) return !0;
  let { paths: n, vetted: r } = e8(e);
  return !r || n.some(MQt);
}
function _nd() {
  return B_() ? ph : Jt;
}
function r_a() {
  return B_()
    ? `the ${ph} tool (load it with ${vr}, query \`select:${ph}\`, if it is not loaded)`
    : `the ${Jt} tool`;
}
function nge(e) {
  return `${ph} tool, action "${e === "comments" ? "read" : e}"`;
}
function gf(e, n) {
  return B_() ? n() : e;
}
function Snd(e, n) {
  return B_() ? { name: ph, input: Pxn("comments", n) } : { name: e, input: n };
}
function ce(e) {
  return Oa(e) || Td(e) || Qz(e);
}
var K0 = 512,
  d4 = 255,
  RVr = zVr - 1,
  ize = d4 + 1;
function Ne(e, n) {
  if (e.length === 0) return { errMsg: `${n} may not be empty` };
  if (e.length > K0) return { errMsg: `${n} is longer than ${K0} characters` };
  let r = e.normalize("NFC");
  if (/[\p{Cc}\p{Cf}\p{Co}\p{Zl}\p{Zp}]/u.test(r) || !Hf(r))
    return {
      errMsg: `${n} ${Xc(e)} contains control, formatting, line-separator, or private-use characters, or a malformed one`,
    };
  if (r.includes("\\"))
    return {
      errMsg: `${n} ${Xc(e)} contains a backslash \u2014 published paths use forward slashes on every platform`,
    };
  if (/[?#%]/.test(r))
    return {
      errMsg: `${n} ${Xc(e)} contains characters that cannot appear in a served URL path ("?", "#", "%")`,
    };
  if (r.startsWith("/"))
    return {
      errMsg: `${n} ${Xc(e)} is absolute \u2014 published paths are relative to the artifact root`,
    };
  let d = r.split("/");
  if (d.some((l) => l === "")) return { errMsg: `${n} ${Xc(e)} has an empty path segment` };
  if (d.some((l) => l === "." || l === ".."))
    return {
      errMsg: `${n} ${Xc(e)} contains "." or ".." segments \u2014 pass the plain served path`,
    };
  if (d.some((l) => l === "__proto__" || l === "constructor" || l === "prototype"))
    return {
      errMsg: `${n} ${Xc(e)} contains a reserved name ("__proto__", "constructor", "prototype")`,
    };
  if (/[:;]/.test(r))
    return { errMsg: `${n} ${Xc(e)} contains ":" or ";", which no published path may` };
  return { nfc: r };
}
function U2o(e, { removal: n = !1 } = {}) {
  let r = Ne(e, "files: published path");
  if ("errMsg" in r) return r;
  let { nfc: d } = r;
  if (d === "index.html")
    return {
      errMsg:
        'files: "index.html" cannot be a published path: that name is the page itself, the file sent as `file_path`, so `files` takes no entry for it. On an artifact made from a type, the type supplies the page and it cannot be replaced.',
    };
  if (d.startsWith("_"))
    return {
      errMsg: `files: published path ${Xc(e)} starts with "_", which the artifact service reserves for its own names \u2014 rename the file or its top-level directory`,
    };
  if (!n && Z5s(d))
    return {
      errMsg: `files: published path ${Xc(e)} is a name the artifact service answers with one of its own views, so the file could never be read back \u2014 rename it`,
    };
  return { key: d };
}
function Z5s(e) {
  return e.startsWith("_") || e === "index.html.json" || e === ".json";
}
function W9(e) {
  if (e.length <= K0 && i9o.test(e))
    return {
      errMsg: `path ${Xc(e)} is the address of an uploaded asset, not a published file. An asset is read one per call by its 32-character id, the part after "_blob/": ${gf('action "read_asset" with the id as `asset_id`', () => 'action "read" with the id as `path`')}`,
    };
  let n = Ne(e, "path");
  if ("errMsg" in n) return n;
  let { nfc: r } = n;
  if (Z5s(r))
    return {
      errMsg: `path ${Xc(e)} names one of the artifact service's own views, not a published file; list_files shows the readable paths`,
    };
  return { key: r };
}
function xVr(e) {
  return e === Iye ? { key: e } : W9(e);
}
var wnd = 1048576,
  Mt = /\.(?:png|jpe?g)$/i;
function bnd(e) {
  let n = Ne(e, "thumbnail href");
  if ("errMsg" in n) return n;
  if (!Mt.test(n.nfc))
    return {
      errMsg: `thumbnail href ${JSON.stringify(e)} is not a .png, .jpg or .jpeg file \u2014 custom thumbnails are PNG or JPEG images`,
    };
  return { rel: n.nfc };
}
function mFt(e, n, r) {
  return e === n || e.startsWith(n + ae) || e === r || e.startsWith(r + ae);
}
function yit(e, n, r) {
  let d = DQt(Z(n));
  if (d === r) return e;
  if (e === d) return r;
  return e.startsWith(d + ae) ? r + e.slice(d.length) : e;
}
function DQt(e) {
  let n = e.replace(/\/+$/, "");
  return n === "" ? e : n;
}
function LQt(e, n) {
  if (ce(e)) return null;
  if (e === "~" || e.startsWith(`~${ae}`) || e.startsWith("~/")) return null;
  if (ee(e)) {
    let d = Z(e);
    return ce(d) ? null : d;
  }
  let r = Z(e);
  if (r === ".." || r.startsWith(`..${ae}`)) return null;
  return Te(n, r);
}
function s_a(e) {
  return `files: ${JSON.stringify(e)} is a symlink whose chain cannot be safely resolved (network target, a \`..\` segment in link text, or too many links) \u2014 list the link's target path instead`;
}
async function uke(e) {
  let n = DQt(e);
  for (let r = 0; r < 40; r++) {
    let d;
    try {
      d = await Ot(n);
    } catch {
      return !1;
    }
    if (Ua(d, Ge(n))) return !0;
    if (d.split(/\/+/).includes("..")) return !0;
    if (((n = DQt(ee(d) ? Z(d) : Te(Ge(n), d))), ce(n))) return !0;
  }
  return !0;
}
function Bt(e, n) {
  return n.some((r) => mFt(e, r.lex, r.real));
}
function ve(e, n) {
  return n.some((r) => e === r.real || e.startsWith(r.real + ae));
}
function Oe(e) {
  return !e.isSymbolicLink() && e.isDirectory();
}
async function Pt(e) {
  if (e === void 0 || !ee(e)) return [];
  let n = DQt(Z(e)),
    r;
  try {
    r = await ye(n);
  } catch (h) {
    return q(h) ? [{ kind: "scratchpad", lex: n, real: n }] : [];
  }
  if (!Oe(r) || (await uke(n))) return [];
  let d = await xe(n).catch(() => n),
    l = await ye(n).catch(() => {
      return;
    });
  return l !== void 0 && Oe(l) && l.ino === r.ino && l.dev === r.dev
    ? [{ kind: "scratchpad", lex: n, real: d }]
    : [];
}
async function i_a(e, n) {
  let r = [];
  for (let d of e ?? []) {
    if (!ee(d) || ce(d)) continue;
    let l = DQt(Z(d));
    if (l === n.lex || l === n.real) continue;
    try {
      let h = await ye(l);
      if (!Oe(h) || (await uke(l))) continue;
      if (s.CLAUDE_CODE_EVAL_CONFINED && l === ke()) {
        r.push({ kind: "dir", lex: l, real: l });
        continue;
      }
      let g = await xe(l);
      if (ce(g)) continue;
      let _ = await ye(l);
      if (Oe(_) && _.ino === h.ino && _.dev === h.dev) r.push({ kind: "dir", lex: l, real: g });
    } catch {}
  }
  return r;
}
function Ce(e) {
  let n = e.filter((h) => h.kind !== "scratchpad"),
    r = n.map((h) => y(h.lex)).join(", "),
    d = e.some((h) => h.kind === "scratchpad") ? " or your scratchpad directory" : "",
    l = n.length > 1 || d !== "" ? "inside one of those directories" : "inside that directory";
  return {
    where:
      n.length > 1
        ? `the session's working directories (${r})${d}`
        : `the working directory (${r})${d}`,
    under: `a path ${l}`,
    tail: l,
  };
}
function ze(e) {
  return e.kind === "scratchpad"
    ? "your scratchpad directory"
    : e.kind === "cwd"
      ? `the working directory (${y(e.lex)})`
      : `${y(e.lex)} (one of the session's working directories)`;
}
async function Je(e, n) {
  let r = { kind: "cwd", lex: DQt(Z(e)), real: await xe(e) };
  return [r, ...(await i_a(n?.workingDirs, r)), ...(await Pt(n?.scratchpadDir))];
}
function Ye(e, n) {
  let { where: r, tail: d } = Ce(n);
  if (ce(e)) return `root: ${y(e)} is a network path \u2014 the publish base must lie within ${r}`;
  let l = Z(e);
  if (!ee(l) && (l === ".." || l.startsWith(`..${ae}`)))
    return (
      `root: ${y(e)} escapes the working directory \u2014 ` +
      "a relative publish base must lie within it"
    );
  if (ee(l) && !n.some((h) => mFt(l, h.lex, h.real)))
    return `root: ${y(e)} is outside ${r}, so a publish cannot read from it. Copy the files to a folder ${d} and pass that folder as \`root\`.`;
  return;
}
function Xe(e, n, r) {
  let { where: d, under: l } = Ce(r);
  if (ce(e))
    return {
      errMsg: `files: ${y(e)} is a network path \u2014 only files under ${d} can be published`,
    };
  if (e === "~" || e.startsWith(`~${ae}`) || e.startsWith("~/"))
    return {
      errMsg: `files: ${y(e)} \u2014 "~" is not expanded here; pass a base-relative or absolute path`,
    };
  let h = ee(e) ? void 0 : Z(e);
  if (h !== void 0 && (h === ".." || h.startsWith(`..${ae}`)))
    return {
      errMsg:
        `files: ${y(e)} escapes the publish base \u2014 ` +
        `only files under ${d} can be published`,
    };
  let g = LQt(e, n);
  if (g === null) return { errMsg: `files: ${y(e)} cannot be resolved` };
  if (ee(e) && !Bt(g, r))
    return {
      errMsg: `files: ${y(e)} is outside ${d}, so a publish cannot read it. Copy the file to ${l} and use the copy's path.`,
    };
  return { lexicalAbs: g };
}
async function a_a(e) {
  return y$(e) || (await uke(e));
}
async function l_a(e, n, r, d) {
  if (await a_a(n)) return;
  let l;
  try {
    l = await Je(n, d);
  } catch (h) {
    if (
      (t(`artifact publish: working directory cannot be resolved: ${b(h) ?? "unknown error"}`),
      !_n(h))
    )
      i(Error("artifact publish: working directory cannot be resolved"));
    return;
  }
  if (r !== void 0) {
    let h = Ye(r, l);
    if (h !== void 0) return h;
  }
  for (let h of e) {
    let g = Xe(h.from, L(l, 0).real, l);
    if ("errMsg" in g) return g.errMsg;
  }
  return;
}
async function Nt(e, n, r) {
  let d = await Je(e, r),
    l = L(d, 0).real,
    { where: h } = Ce(d);
  if (n === void 0) return { anchors: d, realRoot: l, lexRoot: Z(e) };
  let g = Ye(n, d);
  if (g !== void 0) return { errMsg: g };
  let _ = Z(n),
    x = ee(_) ? d.find((S) => mFt(_, S.lex, S.real)) : d[0],
    O = ee(_) ? _ : Te(l, _),
    N = r?.denyPath?.(O, !1, n);
  if (N !== void 0) return { errMsg: N };
  if (y$(O) || (await uke(O)))
    return {
      errMsg: `root: ${JSON.stringify(n)} is a symlink whose chain cannot be safely resolved (network target, a \`..\` segment in link text, or too many links) \u2014 pass the target directory itself`,
    };
  let U;
  try {
    U = await xe(O);
  } catch {
    return { errMsg: `root: ${JSON.stringify(n)} not found` };
  }
  if (ce(U))
    return {
      errMsg: `root: ${JSON.stringify(n)} resolves to a network path \u2014 the publish base must lie within ${h}`,
    };
  if (!ve(U, [x]))
    return {
      errMsg: ve(U, d)
        ? `root: ${y(n)} is a link from ${ze(x)} into ${ze(d.find((S) => ve(U, [S])) ?? x)} \u2014 pass the directory it points to instead`
        : `root: ${JSON.stringify(n)} resolves outside ${h} \u2014 the publish base must lie within it`,
    };
  let v;
  try {
    v = await Ct(U);
  } catch {
    return { errMsg: `root: ${JSON.stringify(n)} not found` };
  }
  if (!v.isDirectory()) return { errMsg: `root: ${JSON.stringify(n)} is not a directory` };
  let W = DQt(ee(_) ? _ : Te(Z(e), _));
  return { anchors: d, realRoot: U, lexRoot: W };
}
async function d_a(e, n, r, d) {
  let l = await Nt(n, r, d);
  if ("errMsg" in l) return l;
  let { anchors: h, realRoot: g, lexRoot: _ } = l,
    { where: x } = Ce(h);
  if (d?.expectedRealRoot !== void 0 && d.expectedRealRoot !== g)
    return {
      errMsg:
        "root: the publish base resolves to a different location than " +
        "was approved \u2014 it changed between approval and publishing; " +
        "retry the publish",
    };
  if (e.length === 0)
    return { errMsg: "files: the file map is empty \u2014 list at least one file" };
  if (e.length > d4)
    return {
      errMsg: `files: ${e.length} files + index.html exceeds the ${d4 + 1} entries one publish may name; send at most ${d4} now and the rest in another publish to the same url`,
    };
  let O = [],
    N = new Set(),
    U = 0;
  for (let v of e) {
    let W = U2o(v.to);
    if ("errMsg" in W) return W;
    let S = W.key;
    if (N.has(S)) return { errMsg: `files: published path ${Xc(S)} appears more than once` };
    N.add(S);
    let C = v.from,
      F = Xe(C, g, h);
    if ("errMsg" in F) return F;
    let { lexicalAbs: V } = F,
      ne = ee(C) ? void 0 : Z(C),
      re = d?.denyPath?.(V, !1, C);
    if (re !== void 0) return { errMsg: re };
    if (_ !== g) {
      let B = ne ?? (V.startsWith(g + ae) ? $t(g, V) : void 0);
      if (B !== void 0) {
        let z = d?.denyPath?.(Te(_, B), !0, C);
        if (z !== void 0) return { errMsg: z };
      }
    }
    if (y$(V) || (await uke(V))) return { errMsg: s_a(C) };
    let A;
    try {
      A = await xe(V);
    } catch (B) {
      return {
        errMsg:
          ne !== void 0 && q(B)
            ? `files: ${JSON.stringify(C)} not found in ${y(_)}. A relative source is read from that folder, which is \`root\` if given and otherwise the working directory, even when file_path is somewhere else. Give its path relative to that folder, or give its absolute path in the map form ({"published/path": "/absolute/source"}).`
            : `files: ${JSON.stringify(C)} not found`,
        ...(q(B) && { missing: !0 }),
      };
    }
    if (ce(A))
      return {
        errMsg: `files: ${JSON.stringify(C)} resolves to a network path \u2014 only files under ${x} can be published`,
      };
    if (!ve(A, h))
      return {
        errMsg: `files: ${JSON.stringify(C)} resolves outside ${x} (symlink?) \u2014 only files under it can be published`,
      };
    if (A !== V) {
      let B = d?.denyPath?.(A, !0, C);
      if (B !== void 0) return { errMsg: B };
    }
    try {
      let B = await ye(A);
      if (B.isSymbolicLink())
        return {
          errMsg: `files: ${JSON.stringify(C)} changed to a symlink after it was checked \u2014 retry the publish`,
        };
      if (!B.isFile()) return { errMsg: `files: ${JSON.stringify(C)} is not a regular file` };
    } catch (B) {
      return { errMsg: `files: ${JSON.stringify(C)} not found`, ...(q(B) && { missing: !0 }) };
    }
    let te;
    try {
      te = await _fe(A, [A], void 0, E() === "macos" ? await KZ([A]) : void 0, "by-spelling", MH);
    } catch (B) {
      if (B instanceof rP)
        return {
          errMsg: `files: ${JSON.stringify(C)} changed to a symlink after it was checked \u2014 retry the publish`,
        };
      return { errMsg: `files: ${JSON.stringify(C)} not found`, ...(q(B) && { missing: !0 }) };
    }
    let R = te.handle,
      Y,
      K;
    try {
      try {
        if ((await ye(A)).isSymbolicLink())
          return {
            errMsg: `files: ${JSON.stringify(C)} changed to a symlink after it was checked \u2014 retry the publish`,
          };
      } catch (X) {
        return { errMsg: `files: ${JSON.stringify(C)} not found`, ...(q(X) && { missing: !0 }) };
      }
      let B = await R.stat();
      if (!B.isFile()) return { errMsg: `files: ${JSON.stringify(C)} is not a regular file` };
      let z = s.CLAUDE_CODE_EVAL_CONFINED ? void 0 : d?.checkedHardLinks;
      if ((s.CLAUDE_CODE_EVAL_CONFINED || d?.refuseHardLinks === !0) && (await gss(te, z ?? [])))
        return {
          errMsg:
            z === void 0
              ? `files: ${JSON.stringify(C)} has more than one hard link`
              : `files: ${JSON.stringify(C)} is an unchecked hard link, or was just replaced. Retry the publish, or publish a plain copy.`,
        };
      if (B.size > $T)
        return {
          errMsg: `files: ${JSON.stringify(C)} is ${Math.ceil(B.size / 1024 / 1024)}MB (per-file max ${$T / 1024 / 1024}MB)`,
          tooLarge: !0,
        };
      if (((U += B.size), U > nPe))
        return {
          errMsg: `files: total content exceeds ${nPe / 1024 / 1024}MB at ${JSON.stringify(C)} \u2014 the most one publish sends; publish the files up to it now and the rest in another publish to the same url (a version may total ${Mto / 1024 / 1024}MB)`,
        };
      if (((K = v.contentType ?? rge(S)), K === void 0))
        return { errMsg: fKo("files", S), notServedPath: S };
      try {
        let X = await Sce(R, B.size);
        if (X === null)
          return {
            errMsg: `files: ${JSON.stringify(C)} changed while it was read \u2014 retry the publish`,
          };
        Y = X;
      } catch {
        return { errMsg: `files: ${JSON.stringify(C)} could not be read` };
      }
      O.push({ path: S, content: Y, contentType: K });
    } finally {
      await R.close();
    }
  }
  return { files: O };
}
async function knd(e, n, r, d) {
  let l = /\.png$/i.test(n) ? ".png" : ".jpg",
    h = await d_a([{ to: `thumbnail${l}`, from: n }], r, void 0, d);
  if ("errMsg" in h)
    return {
      errMsg: `thumbnail ${JSON.stringify(e)}: ${h.errMsg.replace(/^files: /, "")}`,
      missing: h.missing === !0,
      tooLarge: h.tooLarge === !0,
    };
  let g = L(h.files, 0).content;
  return { content: typeof g === "string" ? Buffer.from(g) : g };
}
var yto = "passive";
function Axn(e, n) {
  let r = n.toLowerCase();
  return e.namespace === "html"
    ? e.attributes?.get(r)
    : e.attrs.find((d) => d.name.toLowerCase() === r)?.value;
}
var Ft = /^[a-z0-9][a-z0-9-]{0,63}$/;
function It(e, n) {
  let r = `id="${n}"`,
    d = [],
    l = e.indexOf(r);
  while (l !== -1) {
    let h = l + r.length,
      g = h + N3s(e, h);
    if (e.charCodeAt(g) === 62) d.push([l, g + 1]);
    l = e.indexOf(r, h);
  }
  return d;
}
async function Ze(e, n) {
  try {
    let { nestingBudgetExceeded: r } = await import("/$bunfs/root/chunk-g3m3ee8h.js");
    if (r(e)) return null;
    return await Lt(e, n);
  } catch {
    return null;
  }
}
async function Lt(e, n) {
  let { parse: r } = await import("/$bunfs/root/chunk-c9qvgcxg.js"),
    d = r(e),
    l = [],
    h = [{ node: d, inTemplate: !1 }];
  for (;;) {
    let g = h.pop();
    if (g === void 0) break;
    let { node: _, inTemplate: x } = g;
    if (_.tagName !== void 0) {
      if (Axn(_, "id") === n) l.push({ node: _, inTemplate: x });
    }
    for (let O of _.childNodes) h.push({ node: O, inTemplate: x });
    for (let O of _.content?.childNodes ?? []) h.push({ node: O, inTemplate: !0 });
  }
  return l;
}
async function wce(e, n) {
  if (!Ft.test(n)) return { ambiguous: !0 };
  let r = It(e, n);
  if (r.length === 0) {
    let U = await Ze(e, n);
    if (U === null) return { ambiguous: !0 };
    return U.length === 0 ? null : { ambiguous: !0 };
  }
  if (r.length !== 1 || r[0] === void 0) return { ambiguous: !0 };
  let [d, l] = r[0],
    h = await Ze(e, n);
  if (h === null || h.length !== 1 || h[0] === void 0 || h[0].inTemplate) return { ambiguous: !0 };
  let g = h[0].node,
    _ = (Axn(g, "type") ?? "").trim().toLowerCase(),
    { startTagAt: x, textAt: O, endTagAt: N } = g;
  if (
    (g.tagName ?? "").toLowerCase() !== "script" ||
    _ !== "application/json" ||
    x === void 0 ||
    N === void 0
  )
    return { ambiguous: !0 };
  if (d < x || l !== O) return { ambiguous: !0 };
  return { json: e.slice(O, N) };
}
var Dt = 600000,
  Qe = /^(\d{1,15})-/;
function $e(e) {
  let n = e === void 0 ? void 0 : Qe.exec(e)?.[1];
  return n !== void 0 && Number(n) * 1000 <= Date.now() + Dt ? e : void 0;
}
function c_a(e, n) {
  let { live: r } = le();
  if ($e(n) === void 0) {
    if (!r.heardAheadOfClockReported && Qe.test(n))
      (r.heardAheadOfClockReported = !0),
        a("artifact_live_subscribe", "heard_version_skipped_ahead_of_clock");
    return;
  }
  let d = r.heardVersions.get(e),
    l = d === void 0 ? 1 : K9(n, d.ver);
  if (l !== null && l > 0) r.heardVersions.set(e, { ver: n, toldTo: new Set() });
}
function B2o(e, n) {
  let { supervisors: r, heardVersions: d } = le().live,
    l = r.get(e);
  if (l === void 0 || n === void 0) return { behind: !1 };
  let h = Ut($e(d.get(e)?.ver), $e(l.carriedVer));
  if (h === void 0 || jQt(l.ownPublishes, e) || Q2o(l.ownPublishes, e, h)) return { behind: !1 };
  let g = K9(h, n);
  return g !== null && g > 0 ? { behind: !0, liveVer: h } : { behind: !1 };
}
function vnd(e, n, r) {
  let d = B2o(e, n);
  if (!d.behind) return;
  let l = le().live.heardVersions.get(e);
  return l?.ver === d.liveVer && l.toldTo.has(r ?? "main") ? void 0 : { liveVer: d.liveVer };
}
function End(e, n, r) {
  if ($e(n) === void 0) return;
  let d = le().live.heardVersions,
    l = d.get(e),
    h = r ?? "main";
  if (l?.ver === n) {
    l.toldTo.add(h);
    return;
  }
  let g = l === void 0 ? -1 : K9(l.ver, n);
  if (g !== null && g < 0) d.set(e, { ver: n, toldTo: new Set([h]) });
}
function PVr(e, n) {
  let r = le().live.heardVersions;
  if (n === void 0 || r.get(e)?.ver === n) r.delete(e);
}
function Ut(e, n) {
  if (e === void 0 || n === void 0) return e ?? n;
  let r = K9(e, n);
  return r !== null && r < 0 ? n : e;
}
var Tnd = ["org_pinned_instance", "pipeline_instance", "template_instance"],
  et = { first_party_type: 0, org_pinned_instance: 1, pipeline_instance: 2, template_instance: 3 };
function j2o(e, n, r) {
  if (S$(r)) return;
  let { attestedTypeArtifacts: d } = le(),
    l = d.get(e) ?? {},
    h = l.revokedAt?.[n];
  if (h !== void 0 && r <= h) return;
  let g = l.mark;
  if (g === void 0 || r > g.issuedAt || (r === g.issuedAt && et[n] < et[g.kind]))
    d.set(e, { ...l, mark: { kind: n, issuedAt: r } });
}
function e3s(e, n, r) {
  if (S$(r)) return;
  let { attestedTypeArtifacts: d } = le(),
    l = d.get(e) ?? {},
    h = { ...l.revokedAt };
  for (let x of n) h[x] = Math.max(h[x] ?? r, r);
  let g = l.mark,
    _ = g !== void 0 && !(n.includes(g.kind) && g.issuedAt <= r) ? g : void 0;
  d.set(e, { ...(_ && { mark: _ }), revokedAt: h });
}
var Ht = f(() =>
  u({ firstPartyType: M().optional(), typeFirstParty: M().optional(), template: M().optional() }),
);
function nt(e, n, r, d, l) {
  if (n === void 0) return;
  let h = Ht().safeParse(n);
  if (!h.success) return;
  let g = h.data,
    _ = l.external;
  if (g.firstPartyType === !0) {
    if (!_) j2o(e, "first_party_type", d);
    return;
  }
  if (g.typeFirstParty !== !0) return;
  if (r !== void 0 && $r.test(r)) j2o(r, "first_party_type", d);
  if (_) return;
  if (g.template === !0) j2o(e, "template_instance", d);
  else e3s(e, ["template_instance"], d);
}
function MR(e) {
  return le().attestedTypeArtifacts.get(e)?.mark?.kind;
}
function And(e) {
  return MR(e) !== void 0;
}
function u_a(e) {
  switch (e) {
    case "first_party_type":
      return "a published first-party Artifact type";
    case "org_pinned_instance":
      return "an Artifact the organization's admins pinned for its type (its design system or template)";
    case "pipeline_instance":
      return "a template the organization's publishing pipeline owns";
    case "template_instance":
      return "a design system (an Artifact made from a template Artifact type) in the user's organization";
  }
}
function Cxn(e) {
  let n = MR(e);
  return n === void 0 ? "" : ` [attested: ${u_a(n)}]`;
}
var Wt = 600000;
function rt(e, n) {
  let r = le();
  if (n === void 0) {
    if (r.sandboxEgress.delete(e)) t(`[artifact] sandbox egress setting for ${e} withdrawn`);
    return;
  }
  r.sandboxEgress.set(e, { setting: n, at: Date.now() }),
    t(`[artifact] sandbox egress setting for ${e}: ${n}`);
}
function ynd(e = yi()) {
  if (!pR()) return s.CLAUDE_CODE_REMOTE === !0 && !lu() ? void 0 : !1;
  let n = le().sandboxEgress.get(e);
  if (n === void 0 || Date.now() - n.at >= Wt) return;
  return n.setting === "disabled";
}
var Cnd =
  "what the artifact is for and the key decisions; the repo, branch, and commit it was built from; data sources used (MCP servers, load-bearing files); whether embedded data is a snapshot and as of when; known limitations and suggested next steps";
var Vt = 16384;
var Tr = `
[prompt truncated: exceeded ${Vt / 1024}KB]`;
var Kt = /^[\w.:@+-]{1,56}(?:\[[A-Za-z0-9]{1,6}\])?$/,
  jt = f(() => {
    let e = o()
        .refine((r) => r.trim() !== "")
        .optional()
        .catch(void 0),
      n = o()
        .trim()
        .regex(Kt)
        .optional()
        .catch(void 0);
    return u({ prompt: e, context: e, model: n, client_version: n });
  });
function st(e) {
  let n = jt().safeParse(e);
  if (!n.success) return;
  let { prompt: r, context: d, model: l, client_version: h } = n.data,
    g = {
      ...(r !== void 0 && { prompt: r }),
      ...(d !== void 0 && { context: d }),
      ...(l !== void 0 && { model: l }),
      ...(h !== void 0 && { clientVersion: h }),
    };
  return Object.keys(g).length > 0 ? g : void 0;
}
var Gt = 2000,
  zt = 6000;
function Yt(e) {
  return {
    prompt: Math.min(Gt, Math.floor(e / 16)),
    context: Math.min(zt, Math.floor((3 * e) / 16)),
  };
}
function ot(e, n, r) {
  let d = e.trim(),
    l = Array.from(d);
  return l.length <= n
    ? d
    : `${l.slice(0, n).join("")}
[${r} truncated after ${n} characters]`;
}
function f_a(e, n) {
  return "";
}
var Xt = /[\x00-\x08\x0b-\x1f\x7f-\x9f\u2028\u2029]+/g;
function p_a(e) {
  return Kf(J7(qTt, e.replace(Xt, " ")));
}
var m_a = 4194304,
  ut = 3149824,
  at = '<script type="application/json" id="__frame_comments__">',
  dt = "</script>";
function ft(e) {
  let n = e.length;
  while (
    n > 0 &&
    ` 	\r
`.includes(e[n - 1])
  )
    n--;
  let r = e.slice(0, n);
  if (!r.endsWith(dt)) return e;
  let d = r.slice(0, r.length - dt.length),
    l = d.lastIndexOf(at);
  if (l === -1) return e;
  let h = d.slice(l + at.length);
  if (h.includes("<")) return e;
  let g;
  try {
    g = JSON.parse(h);
  } catch {
    return e;
  }
  if (!k(g)) return e;
  if (typeof g.mac !== "string" || g.mac.length === 0) return e;
  if (!Object.hasOwn(g, "payload")) return e;
  let _ = d.slice(0, l);
  if (
    _.endsWith(`
`)
  )
    _ = _.slice(0, -1);
  return _;
}
function OVr(e) {
  return IVr(e) || e.outsideOrg === !0;
}
function fNe(e) {
  return OVr(e) || e.outsidersMayHaveWritten === !0;
}
function HQt(e) {
  return e.outsidersMayHaveWritten === !0 && !OVr(e);
}
function W2o(e) {
  return IVr(e) || e.outsideWriter === !0;
}
function IVr(e) {
  return (
    e.authoredByOthers === !0 || e.role !== "owner" || e.publicRead || e.cowritten || e.typeLocked
  );
}
function t3s(e) {
  if (!Array.isArray(e)) return;
  let n = {};
  for (let d of e) {
    if (!De(d) || typeof d.path !== "string") return;
    n[d.path] = d;
  }
  let r = Pto({ manifest: n });
  return r !== void 0 && r.type.length > 0 ? r : void 0;
}
var qt = /^[a-z][a-z0-9_-]{0,63}$/,
  lt = ["users", "org", "public"];
function Zt(e) {
  let n = it(e, "documents");
  return typeof n === "number" && Number.isSafeInteger(n) && n >= 0 ? n : void 0;
}
var _bt = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/,
  en = new RegExp(_bt, "g");
function G2o(e) {
  return e.replace(en, "");
}
function yt(e, n, r, d, l) {
  let h = mNe(n, r, e.ver),
    g = !e.typeLocked && !e.publicRead && !d && !l,
    _ = g && !fNe(e);
  return { workshopPage: d, ownVersion: h, ownBytesPage: g, plainOwner: _, vouchedOwn: _ && h };
}
async function h_a(e, n, r, d = {}) {
  return yt(e, n, r, (await wce(e.html, "ws-decisions")) !== null, d.savedInPage === !0);
}
async function g_a(e, n, r, d) {
  return (
    yt(e, n, r, d ?? !1, !1).vouchedOwn &&
    (d !== void 0 || (await wce(e.html, "ws-decisions")) === null)
  );
}
function MVr(e) {
  if (e.publicRead || e.offOrgRamp === !0 || e.external === !0 || e.role === "owner") return null;
  if (e.role === "writer" && e.sameChannel === !0 && M_a()) return "channel";
  return D_a() ? "shared" : null;
}
function z2o(e) {
  let n = e.role !== "owner" || e.cowritten || e.typeLocked === !0 || e.outsideOrg === !0,
    r = G9(e.html, "page"),
    d = (l) => K2o(r, l, "page");
  if (n || !e.vouchedOwn) {
    let [l, h] =
      n && e.sameChannel === !0
        ? [FBa, $Ba]
        : e.typeLocked
          ? [UBa, BBa]
          : e.role === "owner" && e.outsideOrg === !0
            ? [HBa, NBa]
            : n
              ? [DBa, LBa]
              : [jBa, WBa];
    return {
      enveloped: !0,
      otherWriters: n,
      lead: `${l}
<${Tct}>
`,
      body: r,
      tail: `
</${Tct}>

${h}`,
      head: d,
    };
  }
  return { enveloped: !1, otherWriters: !1, lead: "", body: r, tail: "", head: d };
}
function DVr(e) {
  return $xn(e, Zue);
}
function G9(e, n = "all") {
  return DVr(Kf(e, n));
}
function K2o(e, n, r = "all") {
  if (n <= 0) return "";
  for (let d = n; ; d--) {
    let l = DVr(yDa(e, d, r));
    if (l.length <= n) return l;
  }
}
function LVr(e) {
  if (!i8e()) return;
  if (e.syncClient === !0)
    return typeof e.syncToken === "string" && e.syncToken !== ""
      ? { transport: "sync", token: e.syncToken }
      : void 0;
  return e.subscriptionToken ? { transport: "live", token: e.subscriptionToken } : void 0;
}
function V0(e, n = {}) {
  let r = Yn(e);
  if (r === null)
    return { ok: !1, message: n.notUrlMessage ?? Y2o(e, { field: n.field }), errorCode: 4 };
  let d = yi();
  if (r.env !== d) {
    let l = n.envHint ? ` \u2014 ${n.envHint(d)}` : "";
    return {
      ok: !1,
      message: `that artifact URL is for ${r.env}, but this session targets ${d} claude.ai${l}`,
      errorCode: 5,
    };
  }
  return { ok: !0, parsed: r };
}
var bt = 60000;
function aze(e) {
  return e.gone === !0;
}
function NQt(e) {
  return e.neverPublished === !0;
}
function z9(e) {
  return e.otherOrg === !0;
}
function tn(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    fze(e)?.reason === "org_mismatch" &&
    "owner_org" in e &&
    typeof e.owner_org === "string" &&
    ct(e.owner_org) !== null
  );
}
var hFt =
    "this Artifact is in another of the user's organizations, or one they are no longer part of, not the one this session is signed in to",
  tPe = "the user runs /login and signs in to that organization, if they still can",
  Sbt =
    "If it is in a personal account whose data the user has since moved, they can look for a copy among their Artifacts in the organization the data went to, which may be this one",
  _to =
    "this is a public artifact from outside the user's organization: it can be read, but not watched";
var nn = `${hFt} \u2014 it opens here only after ${tPe}`,
  _t =
    "If it was shared with you by email, accept the invitation in a browser first, and check that Claude Code is signed in to the invited account",
  Le =
    "If this was shared with you from another organization, open it in Claude Code on your computer or in a Claude Code on the web session",
  Rxn = "boot_403_restricted_sandbox";
function y_a(e) {
  return e?.probeFailed === !0 && e.probeErrorCode === Rxn && !Ske();
}
var rn = new Set([
    cPn,
    "boot_403_agent_not_added",
    "boot_403_agent_owned",
    "boot_403_request_access",
  ]),
  __a =
    "Do not retry this read; tell the user now that the artifact could not be read, then go on without it.";
function S_a(e) {
  return aze(e) || (e.errorCode !== void 0 && rn.has(e.errorCode));
}
function w_a(e) {
  return e.replace(`. ${_t}`, "").replace(`. ${Le}`, "");
}
var on = f(() => u({ request_access: M(), reason: o().optional() })),
  HVr = 15000;
async function V2o(
  { slug: e, env: n, sk: r, vanity: d },
  l,
  {
    kind: h = "probe",
    relayOnly: g = !1,
    agentPeer: _ = !1,
    actorId: x = !1,
    syncLive: O = !1,
    watchBoot: N = !1,
    readBack: U = !1,
    lean: v,
    pastVer: W,
    credentials: S,
    audienceOutside: C,
  },
) {
  let F = yi();
  if (n !== F)
    return {
      err: `that artifact URL is for ${n} claude.ai, but this session targets ${F}`,
      errorCode: "env_mismatch",
    };
  let V =
      "via=model_read" +
      (h === "probe" ? "&bk=probe" : "") +
      (h === "probe" && v !== void 0 ? `&lean=${encodeURIComponent(v)}` : "") +
      (_ ? "&peer=agent" : "") +
      (x ? "&actor=id" : "") +
      (O ? "&live=sync" : "") +
      (N || _ || O ? `&vn=${yto}` : "") +
      (U ? "&readback=1" : "") +
      (C ? "&audience=outside" : "") +
      (W !== void 0 ? `&ver=${encodeURIComponent(W)}` : ""),
    ne = r === void 0 ? "" : `&sk=${encodeURIComponent(r)}`,
    re = d === void 0 ? "" : `&vanity=${encodeURIComponent(d)}`,
    A = `/api/frame/${e}?${V}${ne}${re}`,
    te = { refreshOAuth: !0, credentials: S, headers: Lh(), timeout: HVr, signal: l },
    R,
    Y = Date.now(),
    K = performance.now();
  try {
    R = g || C3() ? await Hh.getRelayOnly(A, te) : await Hh.get(A, te);
  } catch (H) {
    if (Mc(H)) throw H;
    return {
      err: "artifact read failed (network error)",
      errorCode: "boot_request_error",
      ...(ZA(H) && { transient: !0 }),
      request: { ...FG(H, K), wall_elapsed_ms: Date.now() - Y, ...(wB(H) && { relay: !0 }) },
    };
  }
  if ((rt(n, BSa(R)), !R.ok)) {
    if (R.reason === "relay-unavailable")
      return {
        err: `artifact read failed (relay unavailable${R.status ? `, HTTP ${R.status}` : ""})`,
        ...(R.status !== 0 && { status: R.status }),
        errorCode: "boot_relay_error",
      };
    if (R.reason === "relay-not-served")
      return {
        err: "artifact read failed (the session gateway does not serve this session)",
        errorCode: "boot_relay_not_served",
      };
    return {
      err: R.reason === "no-auth" ? BT(R.detail) : `artifact read unavailable: ${R.reason}`,
      errorCode: R.reason.replace(/-/g, "_"),
    };
  }
  if (!R.fromFrame)
    return {
      err: `artifact read failed (relay HTTP ${R.status})`,
      status: R.status,
      errorCode: "boot_relay_error",
    };
  let B = Tfe() ? "Slack" : Jan() ? "Teams" : void 0,
    z = `${B ?? "chat"} channel`,
    X = `add this ${z} (paste this channel's link or ID into the box at the top)`,
    be = `sharing with a person or service account does not reach a ${z}'s Claude \u2014 ask the owner to open Share and ${X}, or widen General access to the organization`,
    _e = `${be}.`;
  if (R.status === 404) {
    let H = jSa(R.data),
      me = Tn() && R.route === "direct";
    return {
      err: H
        ? "this artifact exists but nothing has been published to it yet, so there is nothing to read"
        : `artifact not found \u2014 it may have been deleted, or it has not been shared with you${B === void 0 ? (me ? `. ${Le}` : `. ${_t}`) : `. If it is restricted to specific people, ${be}${me ? `. ${Le}` : ""}`}`,
      status: 404,
      ...(_ke(R.data) && { gone: !0 }),
      ...(H && { neverPublished: !0 }),
      errorCode: "boot_404",
    };
  }
  if (R.status === 403 && tn(R.data)) return { err: nn, status: 403, otherOrg: !0, errorCode: cPn };
  if (dge(R.status, R.data)) return { err: `${Bse}.`, status: 403, errorCode: Rxn };
  if (R.status === 403) {
    let H = on().safeParse(R.data);
    if (H.success && H.data.reason === "agent_not_added")
      return {
        err: `this artifact is restricted to specific people, and this ${z}'s Claude is not one of them: ${_e}`,
        status: 403,
        errorCode: "boot_403_agent_not_added",
      };
    if (H.success && H.data.reason === "agent_owned")
      return {
        err:
          B === void 0
            ? "this artifact belongs to a chat channel's Claude and has not been shared with you \u2014 ask someone in the channel it was published from to open Share on it and add you."
            : `this artifact belongs to another ${z}'s Claude and has not been shared with this one \u2014 ask someone in the channel it was published from to open Share on it and ${X}.`,
        status: 403,
        errorCode: "boot_403_agent_owned",
      };
    if (H.success && H.data.request_access)
      return {
        err: "you do not have access to this artifact. Open the link in a browser to request access from the owner.",
        status: 403,
        errorCode: "boot_403_request_access",
      };
  }
  if (R.status === 400 && W !== void 0)
    return {
      err: "the server refused that version id (HTTP 400). Most likely it is not among the ones kept for this artifact: list its versions for the ids that are.",
      status: 400,
      errorCode: "boot_unknown_ver",
    };
  if (R.status < 200 || R.status >= 300)
    return {
      err: `artifact read failed (HTTP ${R.status})`,
      status: R.status,
      errorCode: "boot_failed",
    };
  let I = R.data ?? {},
    { ver: oe, assetToken: pe } = I,
    we = I.mode === "public" || I.kind === "public";
  if (!oe || (!pe && !we))
    return { err: "artifact read failed: incomplete boot response", errorCode: "boot_incomplete" };
  if (!ige.test(oe))
    return { err: "artifact read failed: malformed boot response", errorCode: "boot_bad_ver" };
  if (W !== void 0) {
    if (
      (pno(e, I.cowritten),
      TYs(e, I.authoredByOthers),
      AYs(e, I.outsidersMayHaveWritten),
      aZt(e, I[lQ]),
      aZt(e, I.fromUnlinkedChat),
      I.outsideWriter === !0)
    )
      lPn(e, !0);
    if (oe !== W)
      return {
        err: "artifact read failed: the server served a different version from the one asked for, so nothing was read. It does that for an account that cannot edit the artifact; for one that can, the server ignored the version asked for.",
        errorCode: "boot_past_ver_ignored",
      };
    return { err: null, data: I, ver: oe, assetToken: pe || void 0, route: R.route };
  }
  pwa(e, I.artifactKind),
    hno(e, p3s(I), Y),
    pno(e, I.cowritten),
    TYs(e, I.authoredByOthers),
    AYs(e, I.outsidersMayHaveWritten),
    aZt(e, I[lQ]),
    aZt(e, I.fromUnlinkedChat),
    lPn(e, I.outsideWriter);
  let Ae = I.lean === !0,
    ge = I.mode === "external";
  if (!Ae) hwa(e, ge);
  if (w$()) mwa(e, !pe);
  if ((NFt(e, I.type), !S$(Y))) uwa(e, oe);
  let { probeBoots: fe } = le().shareStatus,
    de = fe.get(e);
  if (de !== void 0 && de.boot.ver !== oe) fe.delete(e);
  if (!Ae && !we && (!ge || I.perm?.role === "writer"))
    nt(e, I.typeFacts, $G(sn(e)), Y, { external: ge });
  return { err: null, data: I, ver: oe, assetToken: pe || void 0, route: R.route };
}
async function Tj(
  e,
  n,
  r,
  {
    kind: d = "probe",
    gatePublicRead: l = !0,
    relayOnly: h = !1,
    agentPeer: g = !1,
    actorId: _ = !1,
    syncLive: x = !1,
    watchBoot: O = !1,
    lean: N,
    speculative: U = !1,
    readBack: v = !1,
    audienceOutside: W,
    pastVer: S,
    credentials: C,
    probeToolUseId: F,
  },
) {
  let V = U ? a : m,
    ne;
  if (F !== void 0 && !g && !_ && !x && !O && N === void 0 && S === void 0 && !U) {
    let { probeBoots: R } = le().shareStatus,
      Y = Date.now();
    for (let [B, z] of R) if (Y - z.issuedAt > bt) R.delete(B);
    let K = R.get(e.slug);
    if (
      K !== void 0 &&
      K.toolUseId === F &&
      (d === "probe" || K.boot.data.typeInstance === !1) &&
      !(h && Tn() && K.boot.route !== "relay") &&
      !B2o(e.slug, K.boot.ver).behind
    )
      (ne = { ...K.boot, reused: !0 }),
        t(
          `[artifact] ${n}: ${d}-kind boot served from this tool use's share probe (probe issued ${Y - K.issuedAt}ms ago) slug=${e.slug}`,
        );
  }
  let re = {
      kind: d,
      relayOnly: h,
      agentPeer: g,
      actorId: _,
      syncLive: x,
      watchBoot: O,
      readBack: v,
      audienceOutside: W,
      pastVer: S,
      credentials: C,
    },
    A = ne ?? (await V2o(e, r, { ...re, lean: N?.version }));
  if (
    N !== void 0 &&
    (A.err === null
      ? A.data.lean === !0 && !N.mustCarry(A.data)
      : A.errorCode === "boot_incomplete")
  )
    a(n, "lean_boot_incomplete"),
      t(
        `[artifact] ${n}: the answer to a lean boot request was incomplete; booting in full slug=${e.slug}`,
      ),
      (A = await V2o(e, r, re));
  if (A.err !== null) {
    let R =
      A.errorCode === "boot_request_error" || A.errorCode === "boot_failed"
        ? {
            ...A.request,
            ...(A.status !== void 0 && { http_status: A.status }),
            ...(x && { sync_live: !0 }),
            ...(g && { agent_peer: !0 }),
            ...(h && { relay_only: !0 }),
          }
        : void 0;
    if (R !== void 0) V(n, A.errorCode, R);
    else V(n, A.errorCode);
    return {
      err: A.err,
      ...(A.status !== void 0 && { status: A.status }),
      ...(A.gone && { gone: !0 }),
      ...(A.neverPublished && { neverPublished: !0 }),
      ...(A.otherOrg && { otherOrg: !0 }),
      ...(A.transient && { transient: !0 }),
      errorCode: A.errorCode,
    };
  }
  let te = A;
  if (l && te.assetToken === void 0 && !w$())
    return (
      V(n, "public_read_disabled"),
      {
        err: "artifact read failed: this artifact is served to you as a public (non-member) reader, and reading public artifacts that way is not enabled yet",
        errorCode: "public_read_disabled",
      }
    );
  return te;
}
async function b_a(e, n, r, { syncLive: d = !1, lean: l } = {}) {
  let h = yi(),
    g = await Tj({ slug: e, env: h }, "artifact_live_subscribe", n, {
      agentPeer: d,
      syncLive: d,
      watchBoot: !0,
      ...(l !== void 0 && {
        lean: {
          version: l,
          mustCarry: (N) =>
            "subscriptionToken" in N &&
            "syncToken" in N &&
            "syncClient" in N &&
            "subscriptionTokenExp" in N &&
            "watchTokenRenewEnabled" in N &&
            "perm" in N,
        },
      }),
      credentials: r,
    });
  if (g.err !== null)
    return {
      err: g.err,
      ...(g.status && { status: g.status }),
      ...(g.otherOrg && { otherOrg: !0 }),
      ...(one(g.status) && { unavailable: !0 }),
      ...(g.errorCode === "boot_request_error" && { noAnswer: !0 }),
    };
  if (g.assetToken === void 0) return { err: _to, publicOutsideOrg: !0 };
  let _ = LVr(g.data),
    x = g.data.syncClient === !0,
    O = Oit(g.data.outsideWriter);
  return {
    err: null,
    token: _?.token,
    transport: _?.transport ?? (x ? "sync" : "live"),
    ver: g.ver,
    editor: an(g),
    tokenExp: x ? void 0 : wt(g.data.subscriptionTokenExp),
    renewable: _?.transport === "live" && g.data.watchTokenRenewEnabled === !0,
    ...(typeof g.data.title === "string" && { title: g.data.title }),
    ...(g.data.perm?.role === "owner" && { owner: !0 }),
    ...(O !== void 0 && { outsideWriter: O }),
  };
}
function wt(e) {
  return typeof e === "number" && Number.isFinite(e) ? e : void 0;
}
function one(e) {
  return e !== void 0 && (e >= 500 || e === 429 || e === 408);
}
async function k_a(e, n, r) {
  let d;
  try {
    d = await Hh.post(
      `/api/frame/watch-token/${e}?vn=${yto}`,
      {},
      { refreshOAuth: !0, credentials: r, headers: Lh(), timeout: HVr, signal: n },
    );
  } catch (_) {
    if (Mc(_)) throw _;
    return { err: "renew_miss" };
  }
  if (!d.ok || !d.fromFrame || d.status < 200 || d.status >= 300)
    return { err: "renew_miss", ...(d.ok && { status: d.status }) };
  let l = d.data ?? {},
    h = LVr(l),
    g = h?.transport === "live" ? h.token : void 0;
  if (!l.ver || !ige.test(l.ver) || g === void 0) return { err: "renew_miss", status: d.status };
  return {
    err: null,
    token: g,
    transport: "live",
    ver: l.ver,
    editor: void 0,
    tokenExp: wt(l.subscriptionTokenExp),
    renewable: !0,
  };
}
function an(e) {
  return e.assetToken !== void 0 && rne(e.data.perm?.role);
}
function rne(e) {
  return e === "owner" || e === "writer";
}
function At(e, n) {
  return n && e === "owner" ? void 0 : e;
}
function n3s(e) {
  return e === "reader" || e === "viewer" || e === "commenter";
}
async function FQt(e, n, r, d) {
  let l = await V2o(e, n, { readBack: d?.readBack === !0, credentials: r, audienceOutside: !0 });
  if (l.err !== null) return { err: l.err, errorCode: l.errorCode, ...(l.gone && { gone: !0 }) };
  let h = l.assetToken === void 0,
    g = l.data.perm?.role,
    _ = Oit(l.data.outsideWriter),
    x = typeof l.data.outsideAudience === "boolean" ? l.data.outsideAudience : void 0,
    O = He(l.data);
  return {
    err: null,
    mode: h ? "public" : (l.data.perm?.mode ?? l.data.mode),
    shared: l.data.shared,
    role: At(g, h),
    outsideOrgReader: h,
    cowritten: l.data.cowritten === !0,
    ...(_ !== void 0 && { outsideWriter: _ }),
    ...(x !== void 0 && { outsideAudience: x }),
    ...(typeof l.data.title === "string" && { title: l.data.title }),
    ...(O !== void 0 && { readBack: O }),
    boot: l,
  };
}
function He(e) {
  if (e.readback === void 0 || typeof e.typeInstance !== "boolean") return;
  let n = y3s(e.readback);
  if (n === void 0) return;
  let r = e.typeInstance || Mxn(e.type) !== void 0,
    d = n.typeLock;
  if (r && d === void 0) return;
  if (d?.latest !== void 0 && d.latest !== d.current) return;
  return n;
}
function xxn(e, n) {
  let r = Rt(e, n);
  return r === void 0 ? void 0 : He(r);
}
function Rt(e, n) {
  if (n === void 0) return;
  let r = le().shareStatus.probeBoots.get(e);
  return r !== void 0 &&
    r.toolUseId === n &&
    Date.now() - r.issuedAt <= bt &&
    !B2o(e, r.boot.ver).behind
    ? r.boot.data
    : void 0;
}
var Ue = sge + wFt + ut + 65536,
  s8e = sge + wFt + 1,
  pt = {
    relayed: !1,
    why: "the session gateway declined an artifact read a few minutes ago, so this read did not retry it",
    code: "declined",
  },
  dn = 5000,
  un = 1000;
function gFt() {
  return { remaining: 1 };
}
function Sto(e) {
  return `the session gateway could not serve this read just now (HTTP ${e}, after one retry); this is transient \u2014 retry shortly`;
}
async function wto(e, n, r) {
  let d = () =>
      Qt.get($pd(e, n), {
        host: "ccr-gateway",
        auth: "session-jwt",
        headers: Upd(r.token),
        timeout: r.timeout,
        responseType: "arraybuffer",
        maxRedirects: 0,
        maxContentLength: r.maxContentLength,
        validateStatus: () => !0,
        signal: r.signal,
      }),
    l = await d();
  if (!l.ok || !one(l.status) || r.retryBudget.remaining < 1) return l;
  r.retryBudget.remaining--;
  let h = Math.min(hh(l.response.headers?.["retry-after"]) ?? un, dn);
  return (
    t(`[artifact] mount answered HTTP ${l.status}; retrying once in ${h}ms slug=${e}`),
    await G(h, r.signal, { abortError: () => new Ie() }),
    d()
  );
}
function bto(e) {
  return e.contentVia === "frame" && o3s();
}
function o3s() {
  return !s.CLAUDE_CODE_REMOTE || (SB(qto) && (!V9(qto) || Yto(qto)));
}
var cn = "x-frame-content-route",
  fn = 3,
  ln = 1e4;
async function kto(e, n, r) {
  let d = `/api/frame/content/${encodeURIComponent(e)}${n}`,
    l = Date.now() + r.timeout,
    h = !1,
    g = 0;
  for (;;) {
    let _;
    try {
      _ = await Hh.getRelayStrict(d, {
        headers: { ...Lh(), "x-frame-asset-token": r.token },
        credentials: r.credentials,
        recoverOAuth401: !0,
        responseType: "arraybuffer",
        timeout: Math.max(l - Date.now(), 1),
        maxContentLength: r.maxContentLength,
        signal: r.signal,
      });
    } catch (O) {
      if (Mc(O) || O instanceof Ie || h || !ZA(O) || Date.now() >= l) throw O;
      h = !0;
      continue;
    }
    if (!_.ok) return { kind: "declined" };
    let x = _.response.headers;
    if ((_.status === 429 || _.status === 503) && g < fn) {
      let O = Math.min(hh(x?.["retry-after"]) ?? 500 * 2 ** g, ln);
      if (Date.now() + O + 1000 < l) {
        g++, await G(O, r.signal, { abortError: () => new Ie() });
        continue;
      }
    }
    if (x?.[cn] !== "served") return { kind: "declined" };
    return { kind: "answer", status: _.status, headers: x, data: _.data };
  }
}
function yFt(e) {
  let n = e;
  return n?.["x-frame-asset-content-type"] ?? n?.["content-type"];
}
async function pn(e, n) {
  let r = gFt(),
    d = (g) =>
      wto(e.slug, g, {
        token: e.token,
        timeout: 30000,
        maxContentLength: e.fileRead ? s8e : Ue,
        signal: e.signal,
        retryBudget: r,
      });
  if (e.source !== void 0 && !e.source.fellBack) {
    let g;
    try {
      g = await d(e.source.path);
    } catch (_) {
      if (Mc(_) || _ instanceof Ie) throw _;
    }
    if (g?.ok && g.status === 200)
      return (
        bNe(UB),
        {
          relayed: !0,
          result: n(Buffer.from(g.data ?? new ArrayBuffer(0)), yFt(g.response.headers), !0),
        }
      );
    (e.source.fellBack = g?.ok ? g.status : 0),
      t(
        `[artifact] stored-source read via the gateway fell back (${e.source.fellBack}) slug=${e.slug}`,
      );
  }
  let l = (g, _, x) => {
      if (x === 404 && !e.fileRead && !Jxn(UB) && (rPe() || !PFt(UB))) sPe(UB);
      return { relayed: !1, why: g, code: _, ...(x !== void 0 && { status: x }) };
    },
    h;
  try {
    h = await d(e.servedPath);
  } catch (g) {
    if (Mc(g) || g instanceof Ie) throw g;
    return (Cit(), l("the gateway request failed in transport", "request_error"));
  }
  if (!h.ok)
    return h.reason === "no-auth"
      ? l(hZt(), "no_auth")
      : l(`the gateway request was skipped (${h.reason})`, "client_policy");
  if (QQt(h.status))
    return l(
      "artifact reads through the session gateway are not enabled for this session",
      "not_served",
      h.status,
    );
  if (h.status === 404 && e.fileRead)
    return (
      m(e.feature, "asset_file_not_found", { relay: !0 }),
      {
        relayed: !0,
        result: {
          err: "no file is published at that path in the served version \u2014 or artifact reads through the session gateway are not enabled for this session",
          status: 404,
          ...(Jxn(UB) &&
            cno(
              h.response.headers,
              bFe(h.response.headers, h.data, (_) => UQt(_, e.token)),
            ) && { missingFile: !0 }),
        },
      }
    );
  if (h.status === 404)
    return l(
      "artifact reads through the session gateway are not enabled for this session, or the artifact service no longer serves this version",
      "not_served",
      404,
    );
  if (JQt(h.status, h.data)) return l(XQt, "network_off", 403);
  if (one(h.status))
    return l(
      `temporarily unable: HTTP ${h.status} after one retry, so a later read may succeed`,
      "unavailable",
      h.status,
    );
  if (h.status < 200 || h.status >= 300)
    return (
      Cit(h.status), l(`the gateway refused the relay with HTTP ${h.status}`, "http", h.status)
    );
  return (
    bNe(UB),
    {
      relayed: !0,
      result: n(Buffer.from(h.data ?? new ArrayBuffer(0)), yFt(h.response.headers), !1),
    }
  );
}
function hn(e) {
  if (e === void 0) return "";
  if (!Hf(e) || Buffer.byteLength(e, "utf8") > 512) return;
  let n = e.split("/");
  for (let r of n) if (r === "" || r === "." || r === ".." || /[\\%\x00-\x1f\x7f]/.test(r)) return;
  return n.map(encodeURIComponent).join("/");
}
function NVr(e) {
  return (
    e.servedAudienceVersion === !0 ||
    e.audience === "owner" ||
    e.audienceView === "live" ||
    e.audienceView === "pinned-current"
  );
}
var gn = "_src";
function r3s(e) {
  return e.assetToken !== void 0 && (e.data.mode !== "external" || e.data.perm?.role === "writer");
}
function s3s(e) {
  let { mode: n, perm: r } = e.data;
  if (n === "external") return "external";
  if (e.assetToken === void 0) return "public";
  if (n !== void 0) return "unproven";
  if (r?.role === "owner") return "own";
  return typeof r?.mode === "string" && r.mode !== "" ? "same" : "unproven";
}
function FVr(e) {
  return e !== "own" && e !== "same";
}
function i3s(e, n) {
  return `/_f/${e}/${gn}/${n === "" ? "index.html" : n}`;
}
var $Vr = 30000;
function vto(e) {
  let n = `${e.slug}.frame.${e.env === "staging" ? "staging." : ""}claudeusercontent.com`,
    r = void 0;
  return { host: n, base: `https://${n}` };
}
function kt(e) {
  return e === "staging"
    ? "*.frame.staging.claudeusercontent.com"
    : "*.frame.claudeusercontent.com";
}
function Eto(e) {
  let n = kt(e);
  return Wz()
    ? C3s(n)
    : Tn()
      ? `To allow direct artifact reads here, add ${n} to the environment's allowed domains: environment settings \u2192 Code \u2192 Network access \u2192 Custom \u2192 Allowed domains. An admin can add the same entry to a shared environment from admin settings \u2192 Cloud environments; sessions that run in that environment get the access.`
      : s.CLAUDE_CODE_REMOTE
        ? `To allow artifact reads here, add ${n} to the network allowlist of the environment this remote session runs in.`
        : `To allow artifact reads here, add ${n} to the network allowlist this session runs behind \u2014 the sandbox's allowed domains, or the Claude desktop app's network settings (Settings \u2192 Capabilities; a workspace admin can add it on Team/Enterprise).`;
}
function sne(e, n, r, d = "artifact_webfetch_read", l = "probe", h, g, _ = !1) {
  return We(e, n, d, e.file, r, l, h, g, _);
}
async function $Qt(e, n, r, d, l = "artifact_webfetch_read", h) {
  let g = W9(n);
  if ("errMsg" in g) return (m(l, "invalid_path"), { err: `artifact read failed: ${g.errMsg}` });
  return We(e, r, l, g.key, d, "probe", void 0, h);
}
function v_a(e, n, r, d, l) {
  return We(e, r, l, void 0, d, "probe", void 0, void 0, !1, n);
}
async function We(e, n, r, d, l, h, g, _, x = !1, O) {
  let N = hn(d);
  if (N === void 0)
    return (m(r, "invalid_file_path"), { err: "artifact file path is not a clean relative path" });
  let U = Rt(e.slug, _),
    v = await Tj(e, r, n, {
      kind: h,
      readBack: x,
      audienceOutside: _ !== void 0 && U === void 0,
      pastVer: O,
      credentials: l,
      probeToolUseId: _,
    });
  if (v.err !== null) return v;
  let { ver: W, assetToken: S } = v;
  if (d !== void 0 && S === void 0)
    return (
      m(r, "public_file"),
      {
        err: "the files of a public artifact read from outside its organization are not readable this way",
        status: 403,
        publicFile: !0,
      }
    );
  if (S === void 0 && g?.() !== !0)
    return (
      a(r, vze),
      {
        err: "this is a public artifact from outside your organization; its page is fetched only on a read the user approved, and this call carries no such approval \u2014 nothing was fetched",
        status: 403,
        publicUnasked: !0,
      }
    );
  let C = `/_f/${W}/${N}`,
    F = r3s(v) ? { path: i3s(W, N) } : void 0,
    V = (w) => {
      let T = {
        ...(w && { source: !0 }),
        ...(!w && F?.fellBack !== void 0 && { source_fallback_status: F.fellBack }),
        ...(v.reused && { boot_reused: !0 }),
      };
      return Object.keys(T).length > 0 ? T : void 0;
    },
    { title: ne, favicon: re, perm: A, cowritten: te } = v.data,
    R = v.data.artifactKind === Rj || sn(e.slug)?.artifactKind === Rj,
    Y = S === void 0 ? "public" : A?.mode,
    K = (U ?? v.data).perm,
    B =
      K?.placedAudience === void 0 ? K?.placedAudienceEnabled === !0 : K.placedAudience !== "owner",
    z = s3s(v),
    X = A?.role === "owner" ? "owner" : A?.role === "writer" ? "writer" : "reader",
    be = kke({ role: dPn(At(A?.role, S === void 0)) }),
    _e = A?.assignableReadModes,
    I =
      X === "owner" &&
      Array.isArray(_e) &&
      _e.every((w) => w === "owner" || lt.some((T) => T === w))
        ? {
            modes: lt.filter((w) => _e.includes(w) && !(R && w === "public")),
            ...(typeof A?.externalSharingEnabled === "boolean" && {
              externalSharing: A.externalSharingEnabled,
            }),
            ...(typeof A?.externalInvitesEnabled === "boolean" && {
              externalInvites: A.externalInvitesEnabled,
            }),
          }
        : void 0,
    oe = st(v.data.origin_metadata),
    pe = He(v.data),
    we = t3s(v.data.files),
    Ae = Zt(v.data.dbUsage),
    ge =
      typeof v.data.contentStore === "string" && qt.test(v.data.contentStore)
        ? v.data.contentStore
        : void 0,
    fe = (w, T, P, se = () => c(r, V(P))) => {
      se();
      let D =
          d === void 0 ? "text/html" : typeof T === "string" ? qe(T, ";").trim().toLowerCase() : "",
        Q = w.toString("utf-8"),
        ue = D === "text/html" ? ft(Q) : Q,
        Re = Oit(v.data.outsideWriter),
        ie = vYs(Re, sn(e.slug)?.outsideWriter);
      return {
        err: null,
        html: ue,
        contentType: D,
        raw: w,
        role: X,
        ...(P && { source: !0 }),
        cowritten: te === !0 || R || sn(e.slug)?.cowritten === !0,
        publicRead: S === void 0,
        ...(n3s(A?.role) && { servedAudienceVersion: !0 }),
        ...(be !== void 0 && { owned: be }),
        sameChannel: A?.sameChannel === !0 && X === "writer",
        ...(z === "external" && { external: !0 }),
        ...(FVr(z) && { offOrgRamp: !0 }),
        typeLocked: Mit(e.slug, v.data.type),
        ...((v.data.authoredByOthers === !0 || sn(e.slug)?.authoredByOthers === !0) && {
          authoredByOthers: !0,
        }),
        ...((aQ(v.data.outsidersMayHaveWritten) || sn(e.slug)?.outsidersMayHaveWritten === !0) && {
          outsidersMayHaveWritten: !0,
        }),
        ...(HFt(X === "owner" && S !== void 0, Re, ie) && { outsideOrg: !0 }),
        ...(ie !== void 0 && { outsideWriter: ie }),
        ...(I !== void 0 && { shareMenu: I }),
        ...(B && { folderMayLetOthersIn: !0 }),
        ...(Y !== void 0 &&
          (() => {
            let J = yge(Y, v.data.shared),
              xt = rne(A?.role),
              { live: je, shared: Ee } = v.data,
              St = typeof je === "string" && ige.test(je),
              Pe = typeof Ee === "string" && ige.test(Ee) ? Ee : void 0,
              vt = (St && (Ee === void 0 || Ee === "")) || Pe !== void 0;
            return {
              audience: J.mode,
              ...(xt &&
                vt &&
                J.mode !== "owner" && {
                  audienceView:
                    Pe === void 0 ? "live" : Pe === W ? "pinned-current" : "pinned-earlier",
                }),
            };
          })()),
        bytes: D === "text/html" ? Buffer.byteLength(ue, "utf8") : w.length,
        title: typeof ne === "string" ? ne : "",
        ...(re !== void 0 && { favicon: re }),
        ver: W,
        ...(typeof v.data.fileCount === "number" &&
          Number.isSafeInteger(v.data.fileCount) &&
          v.data.fileCount > 0 && { fileCount: v.data.fileCount }),
        ...(we !== void 0 && { manifestPaths: we }),
        ...(Ae !== void 0 && { storeDocuments: Ae }),
        ...(ge !== void 0 && { contentStore: ge }),
        ...(oe !== void 0 && { origin: oe }),
        ...(pe !== void 0 && { readBack: pe }),
      };
    },
    de = `${e.slug}.frame.${e.env === "staging" ? "staging." : ""}claudeusercontent.com`,
    H = Eto(e.env),
    me = (w, T) => {
      if (w.code === "unavailable" && w.status !== void 0)
        return (
          m(r, "asset_relay_unavailable", { relay_status: w.status }),
          {
            err: `${Sto(w.status)}. Your access to the artifact itself is fine (the permission check passed); this environment cannot reach ${de} directly, so its reads go through the gateway.`,
            status: w.status,
          }
        );
      return (
        m(r, "asset_egress_blocked", {
          relay: p(w.code),
          ...(w.status !== void 0 && { relay_status: w.status }),
          ...(!T && { connect: !0 }),
        }),
        {
          err: `this environment's network allowlist blocks ${de}, and the session gateway could not serve the read either (${w.why}); your access to the artifact itself is fine (the permission check passed). ${H}`,
          status: 403,
          ...(T && { deterministic: "egress-blocked" }),
        }
      );
    },
    Et = async (w) => {
      let T = (D) =>
          kto(e.slug, D, {
            token: w,
            timeout: $Vr,
            maxContentLength: d === void 0 ? Ue : s8e,
            signal: n,
            credentials: l,
          }),
        P;
      try {
        if (F !== void 0 && F.fellBack === void 0) {
          let D = await T(F.path).catch((Q) => {
            if (Mc(Q) || Q instanceof Ie) throw Q;
            return { kind: "answer", status: 0, headers: void 0, data: void 0 };
          });
          if (D.kind === "answer" && D.status === 200)
            return fe(Buffer.from(D.data ?? new ArrayBuffer(0)), yFt(D.headers), !0, () =>
              c(r, { ...V(!0), frame_content: !0 }),
            );
          if (D.kind === "answer") F.fellBack = D.status;
        }
        P = await T(C);
      } catch (D) {
        if (Mc(D) || D instanceof Ie) throw D;
        if (s.CLAUDE_CODE_REMOTE) {
          if (F !== void 0) F.fellBack = void 0;
          return;
        }
        m(r, "asset_request_error", { frame_content: !0 });
        let Q = ZA(D),
          ue = Sd(D) && /^[A-Z][A-Z0-9_]{1,48}$/.test(D.code ?? "") ? ` ${D.code}` : "";
        return {
          err: `artifact content fetch failed (${Q ? `network error${ue} reaching the artifact service` : "read failed"})`,
          ...(Q && { transient: !0 }),
        };
      }
      if (P.kind === "declined") {
        if (F !== void 0) F.fellBack = void 0;
        return;
      }
      if (P.status >= 200 && P.status < 300)
        return fe(Buffer.from(P.data ?? new ArrayBuffer(0)), yFt(P.headers), !1, () =>
          c(r, { ...V(!1), frame_content: !0 }),
        );
      let se = bFe(P.headers, P.data, (D) => UQt(D, w));
      if (P.status === 404 && N !== "" && cno(P.headers, se))
        return (
          a(r, "file_not_in_manifest"),
          {
            err: "this version of the artifact has no file at that path",
            status: 404,
            missingFile: !0,
          }
        );
      return (
        m(r, "asset_failed", { frame_content: !0 }),
        {
          err: `artifact content fetch failed (${ht(P.status, P.headers, se)})`,
          status: P.status,
          respondent: !0,
        }
      );
    },
    Me = (w, T) =>
      pn(
        {
          slug: e.slug,
          servedPath: C,
          fileRead: d !== void 0,
          feature: r,
          token: w,
          signal: n,
          ...(F !== void 0 && { source: F }),
        },
        (P, se, D) => fe(P, se, D, () => a(r, T, V(D))),
      );
  if (S !== void 0 && bto(v.data)) {
    let w = await Et(S);
    if (w !== void 0) return w;
  }
  let he;
  if (S !== void 0 && le().contentHostEgressDenied.has(e.env) && Ske() && !V9(UB)) {
    let w = await Me(S, "asset_egress_relayed");
    if (w.relayed) return w.result;
    he = w;
  }
  let Ve = void 0,
    Be = Ve ?? `https://${de}`,
    Tt = S === void 0 ? `${Be}${C}` : `${Be}${C}?__frame_t=${encodeURIComponent(S)}`,
    Se = async (w) => {
      le().contentHostEgressDenied.add(e.env);
      let T = Ske();
      if (S !== void 0 && T) {
        if (he !== void 0) return me(he, w);
        if (V9(UB)) return me(pt, w);
        let P = await Me(S, "asset_egress_relayed");
        return P.relayed ? P.result : me(P, w);
      }
      return (
        m(r, "asset_egress_blocked", { ...(!w && { connect: !0 }) }),
        {
          err:
            S === void 0 && T
              ? `this environment's network allowlist blocks ${de}, and public (tokenless) artifacts are not served through the session gateway, so the artifact's content cannot be fetched (your access to the artifact itself is fine \u2014 the permission check passed). ${H}`
              : `this environment's network allowlist blocks ${de}, so the artifact's content cannot be fetched (your access to the artifact itself is fine \u2014 the permission check passed). ${H}`,
          status: 403,
          ...(w && { deterministic: "egress-blocked" }),
        }
      );
    },
    Ke = (w) =>
      ec.get(w, {
        signal: n,
        timeout: $Vr,
        responseType: "arraybuffer",
        maxRedirects: 0,
        maxContentLength: d === void 0 ? Ue : s8e,
        validateStatus: () => !0,
        ...(Ve && { headers: { Host: `${e.slug}.frame.localhost` } }),
      });
  if (
    F !== void 0 &&
    S !== void 0 &&
    F.fellBack === void 0 &&
    !le().contentHostEgressDenied.has(e.env)
  ) {
    let w;
    try {
      w = await Ke(`${Be}${F.path}?__frame_t=${encodeURIComponent(S)}`);
    } catch (T) {
      if (Mc(T)) throw T;
      if (Gtn(T)) return Se(!1);
    }
    if (w !== void 0 && Ine(w.status, w.headers)) return Se(!0);
    if (w !== void 0 && w.status === 200)
      return fe(Buffer.from(w.data), w.headers?.["content-type"], !0);
    (F.fellBack = w?.status ?? 0),
      t(`[artifact] stored-source read fell back (${F.fellBack}) slug=${e.slug}`);
  }
  let j;
  try {
    j = await Ke(Tt);
  } catch (w) {
    if (Mc(w)) throw w;
    if (Gtn(w)) return Se(!1);
    let T = rF(w),
      P = T === void 0 ? void 0 : (VIn(T.headers) ?? kFe(T.headers)),
      se = ZA(w),
      D = Sd(w) && /^[A-Z][A-Z0-9_]{1,48}$/.test(w.code ?? "") ? ` ${w.code}` : "",
      Q =
        T !== void 0
          ? `proxy refused the connection: ${uoe(T.connectStatus)}${P === void 0 ? "" : `, ${P}`}`
          : se
            ? `network error${D}: could not connect to ${de} on port 443 \u2014 the machine running Claude Code needs outbound HTTPS to ${kt(e.env)} to read artifacts`
            : "read failed",
      ue = (J) =>
        J === void 0 ? "" : `, and the session gateway could not serve the read either (${J.why})`,
      Re = (J) =>
        J !== void 0 && {
          relay: p(J.code),
          ...(J.status !== void 0 && { relay_status: J.status }),
        };
    if (T !== void 0 && T.connectStatus === 407)
      return (
        m(r, "asset_proxy_refused", { status: T.connectStatus, ...Re(he) }),
        {
          err: `artifact content fetch failed (${Q})${ue(he)}`,
          status: T.connectStatus,
          ...(P !== void 0 && {
            respondent: !0,
            safeErr: `artifact content fetch failed (proxy refused the connection: ${uoe(T.connectStatus)})${ue(he)}`,
          }),
        }
      );
    let ie = he;
    if (S !== void 0 && ie === void 0 && se && Ske())
      if (V9(UB)) ie = pt;
      else {
        let J = await Me(S, "asset_unreachable_relayed");
        if (J.relayed) return J.result;
        ie = J;
      }
    return (
      m(r, "asset_request_error", { ...(T !== void 0 && { status: T.connectStatus }), ...Re(ie) }),
      {
        err: `artifact content fetch failed (${Q})${ue(ie)}`,
        ...(se && T === void 0 && { transient: !0 }),
        ...(T !== void 0 && T.connectStatus !== 0 && { status: T.connectStatus }),
        ...(T !== void 0 &&
          P !== void 0 && {
            respondent: !0,
            safeErr: `artifact content fetch failed (proxy refused the connection: ${uoe(T.connectStatus)})${ue(ie)}`,
          }),
      }
    );
  }
  if (Ine(j.status, j.headers)) return Se(!0);
  if ((le().contentHostEgressDenied.delete(e.env), j.status < 200 || j.status >= 300)) {
    let w = bFe(j.headers, j.data, (P) => UQt(P, S));
    if (j.status === 403 && S === void 0 && Abt(j.headers, w))
      return (
        m(r, "public_asset_forbidden"),
        { err: "artifact is not publicly readable at this version", status: 403 }
      );
    if (j.status === 404 && N !== "" && S !== void 0 && cno(j.headers, w))
      return (
        a(r, "file_not_in_manifest"),
        {
          err: "this version of the artifact has no file at that path",
          status: 404,
          missingFile: !0,
        }
      );
    let T = JCa(j.status, w);
    return (
      m(r, T ?? "asset_failed"),
      {
        err: `artifact content fetch failed (${ht(j.status, j.headers, w)})`,
        status: j.status,
        respondent: !0,
        ...(T !== void 0 && { safeErr: KIn[T], proxyDeny: T }),
      }
    );
  }
  return fe(Buffer.from(j.data), j.headers?.["content-type"], !1);
}
function ht(e, n, r) {
  let d = [`HTTP ${e}`],
    l = kFe(n);
  if (l === void 0 && r.reason !== void 0)
    d.push(`response body: "${Kf(r.reason.replaceAll('"', "'"))}"`);
  else if (l !== void 0) d.push(`the environment's egress proxy reported: ${l}`);
  else if (r.proxyError !== void 0)
    d.push(`x-proxy-error header: "${Kf(r.proxyError.replaceAll('"', "'"))}"`);
  if (r.requestId !== void 0) d.push(`x-request-id: ${r.requestId}`);
  return d.join("; ");
}
function lze(e) {
  return e.respondent
    ? (e.safeErr ?? `artifact content fetch failed (HTTP ${e.status ?? "error"})`)
    : e.err;
}
function UQt(e, n) {
  let r = e.replace(
    /(?:_|%(?:25)*5f){2}frame(?:_|%(?:25)*5f)t(?:=|%(?:25)*3d)["']?[^\s&"'<>]*/gi,
    "__frame_t=[redacted]",
  );
  if (n !== void 0 && n !== "") {
    r = mt(r, n, "g");
    let d = encodeURIComponent(n);
    if (d !== n) r = mt(r, d, "gi");
  }
  return r;
}
var Fe = 16,
  gt = /[A-Za-z0-9._~%-]/;
function mt(e, n, r) {
  if (n.length <= Fe) return e.replaceAll(n, "[redacted]");
  let d = new Set();
  for (let _ = 0; _ + Fe <= n.length; _++) d.add(Wo(n.slice(_, _ + Fe)));
  let l = new RegExp(`(?:${[...d].join("|")})${gt.source}*`, r),
    h = "",
    g = 0;
  for (let _ of e.matchAll(l)) {
    let x = _.index;
    while (x > g && gt.test(e.charAt(x - 1))) x--;
    (h += `${e.slice(g, x)}[redacted]`), (g = _.index + _[0].length);
  }
  return h + e.slice(g);
}
export {
  ynd,
  Sce,
  MQt,
  y$,
  _nd,
  r_a,
  nge,
  gf,
  Snd,
  K0,
  d4,
  RVr,
  ize,
  U2o,
  Z5s,
  W9,
  xVr,
  wnd,
  bnd,
  mFt,
  yit,
  DQt,
  LQt,
  s_a,
  uke,
  i_a,
  a_a,
  l_a,
  d_a,
  knd,
  yto,
  Axn,
  wce,
  c_a,
  B2o,
  vnd,
  End,
  PVr,
  Tnd,
  j2o,
  e3s,
  MR,
  And,
  u_a,
  Cxn,
  Cnd,
  f_a,
  p_a,
  m_a,
  OVr,
  fNe,
  HQt,
  W2o,
  IVr,
  t3s,
  _bt,
  G2o,
  h_a,
  g_a,
  MVr,
  z2o,
  DVr,
  G9,
  K2o,
  LVr,
  V0,
  aze,
  NQt,
  z9,
  hFt,
  tPe,
  Sbt,
  _to,
  Rxn,
  y_a,
  __a,
  S_a,
  w_a,
  HVr,
  V2o,
  Tj,
  b_a,
  one,
  k_a,
  rne,
  n3s,
  FQt,
  xxn,
  s8e,
  gFt,
  Sto,
  wto,
  bto,
  o3s,
  kto,
  yFt,
  NVr,
  r3s,
  s3s,
  FVr,
  i3s,
  $Vr,
  vto,
  Eto,
  sne,
  $Qt,
  v_a,
  lze,
  UQt,
};
