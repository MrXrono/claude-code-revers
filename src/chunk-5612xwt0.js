// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { q, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { hl } from "/$bunfs/root/chunk-8e8ebty4.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Wo, P, Cc, ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o_ } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { xCt } from "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { vf, rC } from "/$bunfs/root/chunk-km97xqf9.js";
import { FH } from "/$bunfs/root/chunk-0y35wvft.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Yi } from "/$bunfs/root/chunk-16659z4r.js";
import { o, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { M0, HLe } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ty, eH } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { tr } from "/$bunfs/root/chunk-w7t30t52.js";
import { sa } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { hbe } from "/$bunfs/root/chunk-gd4qmfay.js";
import { WHo } from "/$bunfs/root/chunk-ktyjw6aw.js";
import { yBs } from "/$bunfs/root/chunk-g5z0r4bt.js";
import { H1e } from "/$bunfs/root/chunk-k0rm5fkg.js";
import { Ezn } from "/$bunfs/root/chunk-thbgbpr1.js";
import { LC } from "/$bunfs/root/chunk-cf3fe025.js";
import { JSt, ist } from "/$bunfs/root/chunk-42d244n7.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { lstat as Z, open as We, readdir as Ke, stat as pe } from "fs/promises";
import { join as H } from "path";
var K = 10485760,
  v = 26214400,
  G = 20000,
  ne = [".claude-plugin/plugin.json", ".claude-plugin/marketplace.json"],
  Xe = 1048576,
  Ye = /(?:^|[^A-Za-z0-9_-])sk-ant-[A-Za-z0-9_-]{40,}/,
  fe = "Anthropic Key",
  J = "<name holding a secret>";
function V(e, t = J) {
  let n = e
    .split(/([\\/])/)
    .map((r) => (r !== "/" && r !== "\\" && O(r).length > 0 ? t : r))
    .join("");
  return O(n).length > 0 ? t : n;
}
function he(e) {
  return Ge(V(e, "\x00")).replaceAll("\x00", J);
}
function Ge(e) {
  let t = e.replaceAll("\x00", "_");
  if (/^[!-~](?:[ -~]*[!-~])?$/.test(t) && !/["\\:<>]/.test(t)) return e;
  return `"${[...e].map((r) => (r === "\x00" ? r : r === '"' || r === "\\" ? `\\${r}` : /[ -~]/.test(r) && r !== "<" && r !== ">" ? r : `\\u{${rC(r, 0).toString(16)}}`)).join("")}"`;
}
var ue = "\uFFFD";
async function zfl(e, { maxTotalBytes: t = v, readDenied: n, approved: r } = {}) {
  if (e.split(/[\\/]/).some(ke))
    return {
      ok: !1,
      error: "the folder is a .git folder or inside one, which the scan does not read",
    };
  let s;
  try {
    s = await pe(e, { bigint: !0 });
  } catch (y) {
    return {
      ok: !1,
      error: r !== void 0 ? $Pt : q(y) ? "no such folder" : "the folder cannot be read",
    };
  }
  if (r !== void 0 && (s.dev !== r.dev || s.ino !== r.ino)) return { ok: !1, error: $Pt };
  if (!s.isDirectory()) return { ok: !1, error: "not a folder" };
  let d = await Z(e, { bigint: !0 }).catch(() => {
    return;
  });
  if (d === void 0) return { ok: !1, error: r !== void 0 ? $Pt : "the folder cannot be read" };
  if (!d.isDirectory())
    return { ok: !1, error: "the folder is a link, not the folder it leads to" };
  let l = await Ze(e, { dev: d.dev, ino: d.ino });
  if (l === void 0) return { ok: !1, error: "the folder cannot be read" };
  if (l === "changed") return { ok: !1, error: $Pt };
  let p = [...l.skipped].map(([y, w]) => ({ path: y, reason: w })),
    h = me(
      [...l.files].map(([y, { size: w }]) => [y, w]),
      t,
      p,
    ),
    k = n === void 0 ? new Set() : await n(h),
    _ = new Map(),
    S = new Map();
  for (let y of h) {
    if (k.has(y)) {
      p.push({ path: y, reason: "read denied" });
      continue;
    }
    let w = y.includes("/") ? y.slice(0, y.lastIndexOf("/")) : "";
    if (!(await j(e, w, l.folderIds))) return { ok: !1, error: $Pt };
    let A = await Je(H(e, y), l.files.get(y));
    if (!(await j(e, w, l.folderIds))) return { ok: !1, error: $Pt };
    let N = A === void 0 ? "unreadable" : ye(A);
    if (Array.isArray(N)) _.set(y, N);
    else p.push({ path: y, reason: N });
    if (A !== void 0 && ne.includes(y) && A.length <= Xe)
      try {
        let R = te(A.toString("utf8"))?.name;
        if (typeof R === "string" && R !== "") S.set(y, R);
      } catch {}
    await ei();
  }
  if (r !== void 0 && !(await Ve(e, r))) return { ok: !1, error: $Pt };
  for (let y of l.folderIds.keys())
    if (!(await j(e, y, l.folderIds))) return { ok: !1, error: $Pt };
  let g = S.get(ne[0]),
    b = S.get(ne[1]);
  return {
    ok: !0,
    scannedCount: _.size,
    findings: _e([...l.files.keys(), ...l.skipped.keys()], _),
    notScanned: p.toSorted(oe),
    ...(l.capped && { capped: !0 }),
    ...(g !== void 0 && b !== void 0 && { pluginNames: { plugin: g, marketplace: b } }),
  };
}
async function ge(e, t, n, r, s = v) {
  let d = [],
    l = me([...e], s, d),
    p = n(l),
    h = new Map();
  for (let k of l) {
    let _ = p.get(k),
      S = _ === void 0 ? "unreadable" : ye(Buffer.from(_.buffer, _.byteOffset, _.byteLength));
    if (Array.isArray(S)) h.set(k, S);
    else d.push({ path: k, reason: S });
    await ei();
  }
  return {
    ok: !0,
    scannedCount: h.size,
    findings: _e([...e.keys(), ...t], h),
    notScanned: d.toSorted(oe),
    ...(r && { capped: !0 }),
  };
}
function me(e, t, n) {
  let r = [],
    s = 0;
  for (let [d, l] of e.toSorted(([p, h], [k, _]) => Number(W(p)) - Number(W(k)) || h - _))
    if (l > K) n.push({ path: d, reason: "too large" });
    else if (s + l > t) n.push({ path: d, reason: "total limit" });
    else (s += l), r.push(d);
  return r;
}
function _e(e, t) {
  return e
    .flatMap((n) => {
      let r = C([...(t.get(n) ?? []), ...O(n)]);
      return r.length > 0 ? [{ path: n, kinds: r }] : [];
    })
    .toSorted(oe);
}
function oe(e, t) {
  return Number(W(e.path)) - Number(W(t.path)) || (e.path < t.path ? -1 : e.path > t.path ? 1 : 0);
}
async function Ze(e, t) {
  let n = new Map(),
    r = new Map(),
    s = new Map([["", t]]),
    d = E() === "windows",
    l = [""],
    p = [],
    h = 0,
    k = !1;
  for (let _ = l.shift() ?? p.shift(); _ !== void 0; _ = l.shift() ?? p.shift()) {
    if (!(await j(e, _, s))) return "changed";
    let S = await Ke(_ === "" ? e : H(e, _), { withFileTypes: !0 }).catch(() => {
      return;
    });
    if (S === void 0) {
      if (_ === "") return;
      r.set(_, "unreadable");
      continue;
    }
    for (let g of S) {
      if (ke(g.name)) continue;
      if (++h > G) {
        k = !0;
        break;
      }
      let b = _ === "" ? g.name : `${_}/${g.name}`;
      if (!d && g.isSymbolicLink()) {
        r.set(b, "link");
        continue;
      }
      let y = await Z(H(e, b), { bigint: !0 }).catch(() => {
        return;
      });
      if (y === void 0) r.set(b, "unreadable");
      else if (y.isFile() && y.nlink > 1n) r.set(b, "hard link");
      else if (y.isFile()) n.set(b, { dev: y.dev, ino: y.ino, size: Number(y.size) });
      else if (y.isDirectory())
        if (await FH(H(e, b))) r.set(b, "link");
        else if ((s.set(b, { dev: y.dev, ino: y.ino }), W(b))) p.push(b);
        else l.push(b);
      else r.set(b, y.isSymbolicLink() ? "link" : "not a plain file");
    }
    if (!(await j(e, _, s))) return "changed";
    if (k) break;
  }
  return { files: n, skipped: r, folderIds: s, capped: k };
}
async function j(e, t, n) {
  let r = n.get(t);
  if (r === void 0) return !0;
  let s = await Z(H(e, t), { bigint: !0 }).catch(() => {
    return;
  });
  return s?.isDirectory() === !0 && s.dev === r.dev && s.ino === r.ino;
}
var qe = [".mcpb-cache", ".claude-plugin/types"];
function W(e) {
  return qe.some((t) => e === t || e.startsWith(`${t}/`));
}
function ke(e) {
  return e.toLowerCase() === ".git";
}
async function Je(e, t) {
  if (E() === "windows") {
    let r = await Z(e, { bigint: !0 }).catch(() => {
      return;
    });
    if (r?.isFile() !== !0 || r.dev !== t.dev || r.ino !== t.ino) return;
  }
  let n;
  try {
    n = await We(e, vf());
  } catch {
    return;
  }
  try {
    let r = await n.stat({ bigint: !0 });
    if (!r.isFile() || r.nlink !== 1n || r.dev !== t.dev || r.ino !== t.ino || Ni(r.ino)) return;
    let s = Buffer.alloc(Math.min(t.size, K) + 1),
      d = 0;
    while (d < s.length) {
      let { bytesRead: l } = await n.read(s, d, s.length - d, d);
      if (l === 0) break;
      d += l;
    }
    return d > t.size ? void 0 : s.subarray(0, d);
  } catch {
    return;
  } finally {
    await n.close().catch(() => {
      return;
    });
  }
}
var $Pt = "the folder changed while it was being scanned";
async function DIi(e) {
  let t = await pe(e, { bigint: !0 }).catch(() => {
    return;
  });
  return t === void 0 || Ni(t.ino) ? void 0 : { dev: t.dev, ino: t.ino };
}
async function Ve(e, t) {
  let n = await DIi(e);
  return n?.dev === t.dev && n.ino === t.ino;
}
function O(e) {
  let t = e.includes(ue) ? C([...WHo(e), ...WHo(e.replaceAll(ue, ""))]) : WHo(e),
    n = t.flatMap((r) => xCt(r).map((s) => (s.ruleId.startsWith("anthropic-") ? fe : s.label)));
  if (t.some((r) => Ye.test(r))) n.push(fe);
  return C(n);
}
function ye(e) {
  let t = e.toString("utf8"),
    n = O(t);
  return n.length === 0 && t.startsWith(yBs) ? "lfs pointer" : n;
}
var en = 100,
  nn = 30,
  tn = 300,
  Se = 3,
  on = {
    "too large": `over ${K / 1048576} MB`,
    "total limit": `the scan reads at most ${v / 1048576} MB in all`,
    "lfs pointer": "a Git LFS pointer",
    unreadable: "it could not be read",
    "read denied":
      "the person's Read permission rules do not allow reading it without asking, or could not be checked",
    link: "a link, which the scan does not follow",
    "hard link":
      "a hard link, a second name for a file that may sit outside the folder, which the scan does not read",
    "not a plain file": "not a plain file or folder",
  },
  rn = {
    "too large": () => `over ${K / 1048576} MB`,
    "total limit": () => `past the ${v / 1048576} MB total`,
    "lfs pointer": (e) => P(e, "Git LFS pointer"),
    unreadable: () => "that couldn't be read",
    "read denied": () => "that the person's Read rules keep from the scan",
    link: (e) => P(e, "link"),
    "hard link": (e) => P(e, "hard link"),
    "not a plain file": (e) =>
      e === 1 ? "that is not a plain file or folder" : "that are not plain files or folders",
  },
  sn = new RegExp(`${Wo(J)}|\\\\u\\{[0-9a-f]+\\}|\\\\["\\\\]|[\\s\\S]`, "gu");
function we(e, t) {
  if (e.length <= t) return e;
  let n = e.match(sn) ?? [],
    r = Math.max(t - 32, 8),
    s = Math.ceil(r / 3),
    d = "",
    l = 0;
  while (l < n.length && d.length + L(n, l).length <= s) (d += n[l]), l++;
  let p = "",
    h = n.length;
  while (h > l && p.length + L(n, h - 1).length <= r - d.length) (p = n[h - 1] + p), h--;
  let k = e.length - d.length - p.length;
  return `${d}\u2026(${k} characters left out)\u2026${p}`;
}
function UZe(e, t) {
  let n = ul(o_(e)).replace(/[<>]/g, (r) => (r === "<" ? "\\u{3c}" : "\\u{3e}"));
  return we(V(n), t);
}
function an(e) {
  return Cc(V(ul(o_(e))), 400);
}
function Kfl(e, t) {
  let n = UZe(e, 200);
  if (!t.ok) return { text: `Result: the scan could not run in ${n}: ${an(t.error)}`, isError: !0 };
  let { scannedCount: r, findings: s, notScanned: d, capped: l } = t,
    p = [
      ...(d.length > 0
        ? [`${d.length} ${P(d.length, "file or folder was", "files or folders were")} not scanned`]
        : []),
      ...(l === !0 ? ["part of the folder was not looked at"] : []),
    ].join("; "),
    h =
      s.length > 0
        ? `Result: possible secrets in ${s.length} ${P(s.length, "file")}${p === "" ? "" : `; ${p}`}. Values are not shown.`
        : p !== ""
          ? `Result: no known key or token format in the scanned files; ${p}.`
          : "Result: no known key or token format found.",
    k = s.slice(0, en),
    _ = d.slice(0, nn);
  return {
    text: [
      h,
      `Scanned ${r} ${P(r, "file")} in ${n} for known key and token formats.`,
      ...k.map((g) => be(Fe.cross, g.path, cn(g.kinds))),
      ...(s.length > k.length
        ? [
            `${Fe.cross} \u2026 and ${s.length - k.length} more ${P(s.length - k.length, "file")} with possible secrets, not listed here.`,
          ]
        : []),
      ..._.map((g) => be(Fe.warning, g.path, `not scanned (${on[g.reason]})`)),
      ...(d.length > _.length
        ? [
            `${Fe.warning} \u2026 and ${d.length - _.length} more not scanned: ${ln(d.slice(_.length))}.`,
          ]
        : []),
      ...(l === !0
        ? [
            `${Fe.warning} Only the first ${G.toLocaleString("en-US")} files and folders were looked at; the rest of the folder was not scanned, and which files it holds is unknown.`,
          ]
        : []),
      h,
    ].join(`
`),
    isError: !1,
  };
}
function cn(e) {
  let t = e.slice(0, Se).join(", "),
    n = e.length - Se;
  return n > 0 ? `${t} and ${n} more ${P(n, "kind")}` : t;
}
function be(e, t, n) {
  let r = Math.max(40, tn - n.length - e.length - 3);
  return `${e} ${we(he(t), r)}: ${n}`;
}
function ln(e) {
  let t = new Map();
  for (let { reason: n } of e) t.set(n, (t.get(n) ?? 0) + 1);
  return [...t].map(([n, r]) => `${r} ${rn[n](r)}`).join("; ");
}
import { constants as Ae } from "fs";
import { lstat as pn, open as ze, stat as de } from "fs/promises";
import { basename as hn } from "path";
import { basename as ie, resolve as Ee } from "path";
var U = ".plugin",
  re = se(ko(), (e) => e.set(void 0)),
  Q = f(() => pt([o().transform((e) => [e]), I(o())])),
  un = f(() => u({ attachments: I(u({ path: o(), upload_error: o().optional() })) }));
function ZMd(e, t) {
  re.set({ session: B(), name: ie(e), isClean: t });
}
function LIi() {
  re.set(void 0);
}
function eDd(e, t) {
  let n = M0.get()?.folder,
    r = Q().safeParse(e);
  if (n === void 0 || !r.success || Ezn() !== void 0) return;
  let s = t === void 0 ? void 0 : un().safeParse(t),
    d = new Set(
      (s?.success === !0 ? s.data.attachments : [])
        .filter((p) => p.upload_error === void 0)
        .map((p) => ie(p.path)),
    ),
    l = { chat_origin: Yi() };
  for (let p of r.data) {
    let h = p.endsWith(U) ? ie(p, U) : void 0,
      k = h === void 0 ? void 0 : LC(h)?.pluginRoot;
    if (h === void 0 || k === void 0 || HLe(Ee(n), Ee(k)) === void 0) continue;
    if (!d.has(h + U)) {
      m(
        "plugin_authoring_package_hand_over",
        s?.success === !1 ? "result_unread" : "not_delivered",
        l,
      );
      continue;
    }
    let _ = re.get();
    if (_?.session !== B() || _.name !== h) {
      a("plugin_authoring_package_hand_over", "not_scanned", l);
      continue;
    }
    if (_.isClean) c("plugin_authoring_package_hand_over", l);
    else a("plugin_authoring_package_hand_over", "scan_not_clean", l);
    LIi();
  }
}
var $e = "plugin_authoring_package_hand_over",
  Ce = "tengu_humming_squirrel",
  Te = hbe,
  gn = 65557,
  mn = 8388608,
  ae = 5,
  F = 80,
  _n = 200,
  Pe = "PK\x03\x04",
  Oe = /\.(?:plugin|zip)$/i,
  kn = /(?:^|[\\/])\.claude-plugin(?:[\\/]|$)/i,
  ce = "the plugin-authoring skill's reference.md, Packaging a mod in a chat",
  T = "Nothing in this call was sent: ",
  Jgr =
    T +
    "the check for secret keys that runs before a plugin file or a zip is handed over did not finish. Try the call once more; if it fails again, tell the person the file could not be checked and was not sent.",
  Ne = {
    "too large": "too large to check",
    "total limit": "too large to check",
    "lfs pointer": "its contents are stored elsewhere",
  },
  Re = "could not be read",
  yn = "could not be opened to check it",
  Sn = "a zip inside a zip, not opened",
  Me = { "too large": "over_size", "total limit": "over_size", "lfs pointer": "lfs_pointer" };
function tDd(e) {
  let t = Q().safeParse(e);
  return X(Ce, { safe: !0 }) && t.success && t.data.some((n) => Oe.test(n.trimEnd()))
    ? Jgr
    : void 0;
}
async function nDd(e, t) {
  let n = await HIi(e, bn);
  if ("refusal" in n) return n.refusal;
  let { stamped: r, asks: s } = n;
  for (let p of s) {
    let h = await Rn(p, t);
    if (h !== void 0) return h;
  }
  let d = s.length === 1 ? s[0]?.recorded : void 0,
    l;
  for (let { path: p, shown: h, seen: k, basis: _ } of s.length === 0 ? [] : r) {
    let S = await de(p).catch(() => {
        return;
      }),
      g = ve(k, S);
    if (g === void 0) continue;
    let b = g === "times" || g === "ino" || g === "ino_and_times" ? g : void 0,
      w =
        _ !== void 0 && (_ !== "no_zip_start" || b !== void 0) && (await An(p, _))
          ? await de(p).catch(() => {
              return;
            })
          : void 0;
    if (w !== void 0 && ve(S, w) === void 0) {
      l ??= _ === "no_zip_start" && b !== void 0 ? `plain_changed_${b}` : `restamped_${g}`;
      continue;
    }
    return (
      x("changed_during_check", !0),
      z(`changed_${g}`, !0, d),
      `${T}${h} changed while the person was being asked. Send it again, and it is checked again.`
    );
  }
  if (l !== void 0) z(l, !1, d);
  return;
}
async function HIi(e, t) {
  let n = Q().safeParse(e);
  if (!n.success || !X(Ce, { safe: !0 })) return { stamped: [], asks: [] };
  let r = t(),
    s = [],
    d = [];
  for (let l of C(n.data)) {
    let p = Ca(l);
    if (p === null || hl(p) || (r !== void 0 && wn(p, r))) continue;
    let h = UZe(hn(p), F),
      k = await En(p, h);
    if (k.kind === "refused") return { refusal: k.refusal };
    if ((s.push({ path: p, shown: h, seen: k.seen, basis: k.basis }), k.kind === "ask"))
      d.push({ ...k, shown: h });
  }
  return { stamped: s, asks: d };
}
function bn() {
  try {
    let e = sa();
    return e === void 0 ? void 0 : Y(e.toolContext(new AbortController()));
  } catch {
    i(Error("the hand-over check could not read the permission rules"));
    return;
  }
}
function wn(e, t) {
  return tr(t, Ty) !== null || eH(Ty, { file_path: e }, t).behavior === "deny";
}
async function En(e, t) {
  let n = e.toLowerCase().endsWith(U),
    r = Oe.test(e),
    s,
    d = await ze(e, Be()).catch(async (l) =>
      dn(l) && (await pn(e).then(() => !1, dn)) ? "absent" : "failed",
    );
  if (typeof d === "string") {
    if (r && d === "failed") return (x("check_failed", !0), { kind: "refused", refusal: Jgr });
    return {
      kind: "other",
      seen: await de(e).catch(() => {
        return;
      }),
    };
  }
  try {
    try {
      let l = await d.stat();
      if (((s = Mn(l)), !l.isFile())) return { kind: "other", seen: s };
      let p = await Ue(d);
      if (!n && !p) return { kind: "other", seen: s, basis: "no_zip_start" };
      if (((r = !0), !p)) return (x("archive_unreadable", !0), { kind: "refused", refusal: le(t) });
      if (l.size > Te) return await Nn(d, s, t, n);
      let h = await d.readFile(),
        k = await $n(h, s, t, n);
      return k.kind === "refused" ? k : { ...k, basis: { digest: Qe(h) } };
    } finally {
      await d.close().catch(() => {
        return;
      });
    }
  } catch {
    if (!r) return { kind: "other", seen: s };
    return (
      i(Error("the hand-over check threw an unexpected error")),
      x("check_failed", !0),
      { kind: "refused", refusal: Jgr }
    );
  }
}
function Be() {
  return Ae.O_RDONLY | (E() === "windows" ? 0 : Ae.O_NONBLOCK);
}
async function Ue(e) {
  let t = Buffer.alloc(4),
    { bytesRead: n } = await e.read(t, 0, 4, 0);
  return t.subarray(0, n).toString("latin1") === Pe;
}
async function An(e, t) {
  let n = await ze(e, Be()).catch(() => {
    return;
  });
  if (n === void 0) return !1;
  try {
    let r = await n.stat();
    if (!r.isFile()) return !1;
    if (t === "no_zip_start") return !(await Ue(n));
    return r.size <= Te && Qe(await n.readFile()) === t.digest;
  } catch {
    return !1;
  } finally {
    await n.close().catch(() => {
      return;
    });
  }
}
async function $n(e, t, n, r) {
  let s = Ie(e);
  if (typeof s === "string") {
    if (r) return (x("archive_unreadable", !0), { kind: "refused", refusal: le(n) });
    return {
      kind: "ask",
      seen: t,
      isPlugin: !1,
      recorded: { case: `unlistable_${s}`, count: 0 },
      found: `${n} could not be checked for secret keys`,
      question: `${n} could not be checked for secret keys. Send it anyway?

It may be damaged.`,
    };
  }
  if (!r && !s.listed.some(De)) return { kind: "other", seen: t };
  let d = { bytes: v, entries: G },
    l = await Le(e, s.end.listStart, s.listed, d);
  if (l === void 0) return (x("archive_unreadable", !0), { kind: "refused", refusal: le(n) });
  let p = l.scan.findings.map((w) => `${UZe(w.path, F)} (${w.kinds.join(", ")})`),
    h = l.scan.notScanned.map((w) => `${UZe(w.path, F)} (${Ne[w.reason] ?? Re})`),
    k = l.scan.notScanned.map((w) => Me[w.reason] ?? "unreadable"),
    _ = l.scan.capped === !0;
  for (let [w, A] of l.zipsInside) {
    if (d.entries <= 0) {
      _ = !0;
      continue;
    }
    let N = Buffer.from(A.buffer, A.byteOffset, A.byteLength),
      R = Ie(N),
      D = typeof R === "string" ? void 0 : await Le(N, R.end.listStart, R.listed, d);
    if (D === void 0) {
      h.push(`${UZe(w, F)} (${yn})`), k.push("nested_zip");
      continue;
    }
    _ ||= D.scan.capped === !0;
    let ee = ` in ${UZe(w, F)}`;
    for (let M of D.scan.findings) p.push(`${UZe(M.path, F)}${ee} (${M.kinds.join(", ")})`);
    for (let M of D.scan.notScanned)
      h.push(`${UZe(M.path, F)}${ee} (${Ne[M.reason] ?? Re})`),
        k.push(Me[M.reason] ?? "unreadable");
    for (let M of D.zipsInside.keys()) h.push(`${UZe(M, F)}${ee} (${Sn})`), k.push("nested_deeper");
  }
  let S = O(s.end.comment.toString("utf8"));
  if (p.length === 0 && S.length === 0 && h.length === 0 && !_) return { kind: "clean", seen: t };
  let g = p.length > 0 || S.length > 0;
  if (_) k.push("too_many_entries");
  let [b, ...y] = C(k);
  return {
    kind: "ask",
    seen: t,
    isPlugin: !0,
    recorded: {
      case:
        b === void 0
          ? "plugin_possible_key"
          : g
            ? "plugin_key_and_unchecked"
            : `plugin_unchecked_${y.length === 0 ? b : "mixed"}`,
      count: p.length + h.length,
    },
    found: [
      ...(p.length > 0
        ? [`a check found a possible secret key in ${p.length} of the files in ${n}`]
        : []),
      ...(S.length > 0 ? [`a check found a possible secret key in the comment of ${n}`] : []),
      ...(h.length > 0
        ? [`${h.length} of the files in ${n} could not be checked for secret keys`]
        : []),
      ...(_ ? [`${n} has too many files for all of them to be checked`] : []),
    ].join(", and "),
    question: [
      g
        ? `${n} may contain a secret key. Anyone who opens the file could read it. Send it anyway?`
        : `Part of ${n} could not be checked for secret keys. Send it anyway?`,
      "",
      ...(p.length > 0 ? [`Found in ${p.length} ${P(p.length, "file")}:`, ...xe(p)] : []),
      ...(S.length > 0 ? [`Found in the zip file's own comment: ${S.join(", ")}`] : []),
      ...(h.length > 0
        ? [`${h.length} ${P(h.length, "file")} could not be checked:`, ...xe(h)]
        : []),
      ...(_ ? ["It and any zip files inside it have too many files to check them all."] : []),
    ].join(`
`),
  };
}
function Ie(e) {
  let t = He(e, e.length);
  if (typeof t === "string") return t;
  let n = je(e.subarray(t.listStart, t.listStart + t.listBytes), t.count);
  return typeof n === "string" ? n : { end: t, listed: n };
}
async function Le(e, t, n, r) {
  let s = r.entries,
    d = new Map(),
    l = new Set(),
    p = !0,
    h = 0,
    k = !1;
  for (let g of n.toSorted((b, y) => b.at - y.at)) {
    let b = g.name.endsWith("/"),
      y = g.at - h,
      w = g.at + 30 <= e.length && e.readUInt32LE(g.at) === 67324752,
      A = w ? g.at + 30 + e.readUInt16LE(g.at + 26) : 0;
    if (
      ((p &&=
        w &&
        (y === 0 || (k && (y === 12 || y === 16))) &&
        (e.readUInt16LE(g.at + 6) & 1) === 0 &&
        e.readUInt16LE(g.at + 8) === g.method &&
        e.subarray(g.at + 30, A).equals(g.rawName) &&
        ((e.readUInt16LE(g.at + 6) & 8) !== 0 ||
          (e.readUInt32LE(g.at + 18) === g.packed && e.readUInt32LE(g.at + 22) === g.size)) &&
        !g.isEncrypted &&
        !d.has(g.name) &&
        !l.has(g.name) &&
        g.name !== "__proto__" &&
        JSt(g.name) &&
        !(b && (g.size > 0 || g.packed > 2))),
      !p)
    )
      break;
    if (
      ((h = A + e.readUInt16LE(g.at + 28) + g.packed),
      (k = (e.readUInt16LE(g.at + 6) & 8) !== 0),
      b)
    )
      l.add(g.name);
    else if (d.size + l.size < s) d.set(g.name, Math.max(g.size, g.packed));
  }
  let _ = t - h;
  if (((p &&= n.length > 0 && (_ === 0 || (k && (_ === 12 || _ === 16)))), !p)) return;
  r.entries -= d.size + l.size;
  let S = new Map();
  try {
    return {
      scan: await ge(
        d,
        [...l],
        (b) => {
          let y = new Set(b);
          for (let N of b) r.bytes -= d.get(N) ?? 0;
          let w = ist(e, ({ name: N }) => y.has(N)),
            A = new Map();
          for (let N of b) {
            let R = Object.hasOwn(w, N) ? w[N] : void 0;
            if (R !== void 0) {
              if ((A.set(N, R), Buffer.from(R.subarray(0, 4)).toString("latin1") === Pe))
                S.set(N, R);
            }
          }
          return A;
        },
        n.length > s,
        r.bytes,
      ),
      zipsInside: S,
    };
  } catch {
    return;
  }
}
function De(e) {
  return kn.test(e.name) || e.name.toLowerCase().endsWith(U);
}
async function Nn(e, t, n, r) {
  let s = Buffer.alloc(Math.min(t.size, gn));
  await e.read(s, 0, s.length, t.size - s.length);
  let d = He(s, t.size),
    l = typeof d === "string" || d.listBytes > mn ? void 0 : Buffer.alloc(d.listBytes);
  if (typeof d !== "string" && l !== void 0) await e.read(l, 0, l.length, d.listStart);
  let p = typeof d === "string" ? d : l === void 0 ? "long_list" : je(l, d.count),
    h = r || (typeof p !== "string" && p.some(De));
  if (!h && typeof p !== "string") return { kind: "other", seen: t };
  return {
    kind: "ask",
    seen: t,
    isPlugin: h,
    recorded: {
      case: h || typeof p !== "string" ? "too_large_plugin" : `too_large_unlistable_${p}`,
      count: 0,
    },
    found: `${n} is too large to check for secret keys`,
    question: `${n} is too large to check for secret keys. Send it anyway?`,
  };
}
function He(e, t) {
  let n = e.lastIndexOf("PK\x05\x06", void 0, "latin1");
  if (n === -1) return "no_end";
  if (n + 22 > e.length) return "end_cut";
  let r = e.readUInt16LE(n + 8),
    s = e.readUInt16LE(n + 10),
    d = e.readUInt32LE(n + 12),
    l = e.readUInt32LE(n + 16);
  if (s === 65535 || r === 65535 || d === 4294967295 || l === 4294967295) return "zip64";
  if (e.readUInt32LE(n + 4) !== 0 || r !== s) return "multi_disk";
  let p = n + 22 + e.readUInt16LE(n + 20);
  if (p !== e.length) return p < e.length ? "trailing_bytes" : "comment_cut";
  let h = t - (e.length - n) - (l + d);
  if (h < 0) return "list_outside";
  if (h > 0) {
    if (n >= 20 && e.readUInt32LE(n - 20) === 117853008) return "zip64";
    return n >= d && e.readUInt32LE(n - d) === 33639248 ? "prefix_bytes" : "list_gap";
  }
  return { listStart: l, listBytes: d, count: s, comment: e.subarray(n + 22) };
}
function je(e, t) {
  let n = new TextDecoder(),
    r = [],
    s = 0;
  for (let d = 0; d < t; d++) {
    if (s + 46 > e.length || e.readUInt32LE(s) !== 33639248) return "bad_record";
    let l = e.readUInt16LE(s + 8),
      p = s + 46 + e.readUInt16LE(s + 28),
      h = p + e.readUInt16LE(s + 30) + e.readUInt16LE(s + 32),
      k = {
        size: e.readUInt32LE(s + 24),
        packed: e.readUInt32LE(s + 20),
        at: e.readUInt32LE(s + 42),
      };
    if (h > e.length) return "bad_record";
    if (Object.values(k).includes(4294967295)) return "zip64_entry";
    let _ = e.subarray(s + 46, p);
    r.push({
      ...k,
      rawName: _,
      name: l & 2048 ? n.decode(_) : _.toString("latin1"),
      method: e.readUInt16LE(s + 10),
      isEncrypted: (l & 1) === 1,
    }),
      (s = h);
  }
  return s === e.length ? r : "list_leftover";
}
async function Rn(e, t) {
  let { shown: n, found: r, question: s, isPlugin: d, recorded: l } = e,
    p = `${T}the turn was stopped before the person answered whether to send ${n}.`,
    h =
      ` Leave ${n} unsent, under this or any other name and in any other form, unless the person asks for it. If they do, call SendUserFile again: they are asked again, and only their own pick of Send it sends it.` +
      (d ? ` If they want it changed first, start again from step 1 of ${ce}.` : "");
  if (t.aborted) return (z("stopped_before_asking", !1, l), p);
  let k = sa(),
    _ = new AbortController();
  t.addEventListener("abort", () => _.abort(), { once: !0 });
  let S =
    k === void 0
      ? void 0
      : await Promise.resolve()
          .then(() =>
            H1e({
              canUseTool: k.canUseTool,
              toolUseContext: k.toolContext(_),
              source: "plugin_authoring_hand_over_check",
              header: "Key check",
              question: s,
              choices: [
                {
                  value: "hold",
                  label: "Don't send",
                  description: "Nothing is sent. You can ask Claude to change the file first.",
                },
                {
                  value: "send",
                  label: "Send it",
                  description: "The file is added to this chat as it is.",
                },
              ],
              personOnly: !0,
            }),
          )
          .catch(() => {
            return;
          });
  if (S?.kind === "aborted" && t.aborted) return (z("stopped_while_asking", !1, l), p);
  if (S === void 0 || S.kind === "unanswered") {
    if (
      (x("cannot_ask", !0),
      z(S === void 0 ? "cannot_ask" : `unanswered_${S.reason}`, !0, l),
      S?.reason === "no_selection" || S?.reason === "host_closed")
    )
      return (
        `${T}${r}, and ` +
        (S.reason === "no_selection"
          ? "the question whether to send it anyway was closed with no pick that this check could read. The person may have answered in their next message: go by what they say there."
          : "no answer to the question whether to send it anyway reached this check.") +
        " Tell the person it was not sent." +
        h
      );
    return (
      `${T}${r}, and this session could not ask the person whether to send it anyway. Tell the person so, in plain words.` +
      (d ? ` To find and leave out such files, follow ${ce}.` : "")
    );
  }
  if (S.kind === "chose" && S.value === "send") {
    z("person_chose_send", !1, l);
    return;
  }
  x("person_declined", !1), z("person_declined", !1, l);
  let g = S.kind === "declined" && S.typedAnswer !== void 0 ? ul(S.typedAnswer).slice(0, _n) : "";
  return (
    `${T}${r}, and the person, asked whether to send it anyway, did not choose to` +
    (g === "" ? "." : `, and wrote: "${g}".`) +
    h
  );
}
function le(e) {
  return `${T}${e} could not be read as a plain zip file, so its files could not be checked for secret keys. Make it again with \`zip -r\`, as in step 4 of ${ce}, and send that.`;
}
function xe(e) {
  return [...e.slice(0, ae), ...(e.length > ae ? [`and ${e.length - ae} more`] : [])];
}
function Mn(e) {
  return { dev: e.dev, ino: e.ino, size: e.size, mtimeMs: e.mtimeMs, ctimeMs: e.ctimeMs };
}
function ve(e, t) {
  if (e === void 0 || t === void 0) return e === t ? void 0 : "presence";
  if (e.dev !== t.dev) return "dev";
  let n = e.ino !== t.ino;
  if (e.size !== t.size) return n ? "size_and_ino" : "size";
  if (e.mtimeMs !== t.mtimeMs || e.ctimeMs !== t.ctimeMs) return n ? "ino_and_times" : "times";
  return n ? "ino" : void 0;
}
function x(e, t) {
  if (Ezn() !== void 0) return;
  let n = { chat_origin: Yi() };
  if (t) m($e, e, n);
  else a($e, e, n);
}
function z(e, t, n) {
  if (Ezn() !== void 0) return;
  let r = n === void 0 ? e : `${e}-${n.case}`,
    s = { chat_origin: Yi(), ...(n !== void 0 && { count: n.count }) };
  if (t) m("plugin_authoring_hand_over_ask", r, s);
  else a("plugin_authoring_hand_over_ask", r, s);
}
export { zfl, $Pt, DIi, UZe, Kfl, ZMd, LIi, eDd, Jgr, tDd, nDd, HIi };
