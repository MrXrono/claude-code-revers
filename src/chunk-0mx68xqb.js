// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, Zo, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { SI, Qo, mC, Kv, LE, Lw } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Ui, cU, QEe, tP, lUe } from "/$bunfs/root/chunk-km97xqf9.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, e8, Xi } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { HA, ZYl, gXt } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { rei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Fp, gEe } from "/$bunfs/root/chunk-y3ygk339.js";
import { P6, ZIe, Zw } from "/$bunfs/root/chunk-dbp7h2th.js";
import { dae } from "/$bunfs/root/chunk-3qwvswtn.js";
import { ukt, _en } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Pke, gPe, TK, lE, yne, Ma, vl } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { ih, Yp } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { b4 } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { vs, Rc, tr, Gi } from "/$bunfs/root/chunk-w7t30t52.js";
import { _He, Pbe, hxe } from "/$bunfs/root/chunk-p2nm2wdf.js";
import { UYl } from "/$bunfs/root/chunk-p5r3sb8n.js";
import { Zjr, Xrt, Jrt } from "/$bunfs/root/chunk-m75wwwx3.js";
import { Grt, zrt, u3, F1o, iKs } from "/$bunfs/root/chunk-0g10ny0e.js";
import { Vq } from "/$bunfs/root/chunk-q8fe0r07.js";
import { _4 } from "/$bunfs/root/chunk-afpj92cd.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Ta, yk, Edt, qbd, DQr } from "/$bunfs/root/chunk-efszt7ay.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { De, Kb } from "/$bunfs/root/chunk-grpz3ary.js";
import { constants as v } from "fs";
import { lstat as oe, open as ne, readlink as fe, realpath as P, stat as ae } from "fs/promises";
import {
  basename as Q,
  dirname as q,
  extname as pe,
  isAbsolute as he,
  join as me,
  sep as D,
} from "path";
class EHt extends Error {
  constructor() {
    super("the name or the place of a credential");
  }
}
var se = v.O_NOFOLLOW,
  ge = v.O_NONBLOCK,
  we = v.O_DIRECTORY,
  _e = "tengu_squishy_magpie",
  be = "bot_protected_tengu_breezy_axolotl",
  THt = 10485760,
  F = {
    tag: "chrome",
    validate: KSt,
    rejection: ke,
    noPaths:
      "file_upload requires a non-empty `paths` array of files the user has shared with this session.",
    namesSource: !1,
  };
async function nKs(r) {
  let e = [{ path: HA(), kind: "attachments" }];
  if (r.isRemoteMode || s.CLAUDE_STAGE_FILE_ROOT)
    try {
      if (
        (e.push({ path: cU(), kind: "staging", fromChat: !0 }),
        _4(s.CLAUDE_CODE_REMOTE_SESSION_ID, s.CLAUDE_CODE_ENVIRONMENT_KIND))
      )
        e.push({ path: QEe(), kind: "staging" });
    } catch (n) {
      t(
        `[chrome file_upload] stage root unresolvable, skipping staging roots (${n instanceof Error ? n.message : String(n)})`,
      );
    }
  return e;
}
async function H1o(
  r,
  e,
  n,
  { maxTotalBytes: i = THt, hosted: a, screen: o = F.validate, rejection: l = F.rejection } = {},
) {
  let p = { remaining: i, total: i },
    u = () => N(r, e, (h) => de(h, n, p, { ...F, validate: o, rejection: l }));
  if (a === void 0) return u();
  if (r !== "file_upload") {
    let h = { error: DQr };
    return N(r, e, async () => h, Jrt.peek(a.session)?.host ? h : z);
  }
  if (
    a.cardListed === !0 &&
    !(Xrt in e) &&
    Ui({ mcpInfo: { serverName: Ta, toolName: r }, excludedFromModeBypassAllow: () => !0 }, n) !==
      "auto"
  )
    return (m("chrome_upload_card", "send_without_card"), { error: qbd });
  if ("files" in e)
    return {
      error:
        "file_upload takes `paths`, not `files`. Nothing was uploaded. Call it again without `files`.",
    };
  let f = K() ? Jrt.peek(a.session)?.host : void 0,
    g;
  if (f) {
    let { paths: h } = e;
    if (!Array.isArray(h) || h.length === 0) return { error: F.noPaths };
    g = await f.read(h, n, i, a.signal, !1);
  } else {
    let h = await u();
    g = { files: h.input?.files, error: h.error };
  }
  return g.error !== void 0 ? { error: g.error } : { input: e, callMeta: { [Zjr]: g.files } };
}
async function Pla(r, e, { hostAsksPerFile: n }) {
  if (K()) return z;
  if (Array.isArray(r.paths) && r.paths.length > 1) return { error: ie };
  let i = { remaining: THt, total: THt },
    a = j(),
    o = await de(r, e, i, {
      tag: "pane",
      validate: (l, p) => ve(l, p, n, a),
      rejection: Ujr,
      noPaths:
        "file_upload needs `paths` to be an array holding one absolute file path. Nothing was uploaded.",
      namesSource: !0,
    });
  return o.input === void 0 ? o : { ...o, secretStoresScreened: a };
}
async function oKs(r, e) {
  if (Array.isArray(r.paths) && r.paths.length > 1) return { error: ie };
  return GNd("file_upload", r, e);
}
async function GNd(r, e, n) {
  return N(r, e, async (i) => {
    let a = i.paths;
    if (!Array.isArray(a) || a.length === 0)
      return {
        error:
          "file_upload requires a non-empty `paths` array of files the user has shared with this session.",
      };
    let o = [];
    for (let u of a) {
      if (typeof u !== "string") return { error: "file_upload `paths` entries must be strings." };
      try {
        o.push(await Oe(u, n));
      } catch (f) {
        return (
          t(
            `[chrome file_upload] rejected path (pass-through): ${u} (${f instanceof Error ? f.message : String(f)})`,
          ),
          {
            error: f instanceof G ? Se(u) : f instanceof EHt ? le(u) : Ujr(u),
            refusedByRule: f instanceof T ? f.rule : void 0,
          }
        );
      }
    }
    let { files: l, ...p } = i;
    return { input: { ...p, paths: o } };
  });
}
async function Ola({ serverName: r, serverType: e, toolName: n }, i, a) {
  let o = { name: xe };
  if (
    !((e === "sdk" && ukt(r) && _en.includes(n)) || yk(r)) ||
    !vs(a).some((g) => g.ruleValue.toolName.includes("(") || Rc(a, o, g))
  )
    return;
  let p = e !== "stdio" && !s.CLAUDE_CODE_REMOTE && s.CLAUDE_CODE_IS_COWORK,
    u = !1,
    { error: f } = await N(n, i, async (g) => {
      for (let h of [g.paths].flat().map(String))
        try {
          await (p ? JJn(h, a) : x(h, a, !1));
        } catch {
          return (
            (u =
              tr(a, o) !== null ||
              (h.length <= zrt && Xi(Dt(h)).some((S) => vl(S, a, "read", "deny")))),
            { error: "refused" }
          );
        }
      return { input: g };
    });
  return u ? "covered" : f === void 0 ? void 0 : "unread";
}
async function N(r, e, n, i = z) {
  if (r === "file_upload") return K() ? i : n(e);
  if (r === "browser_batch") {
    if (!Kb(e.actions)) return { error: "browser_batch requires an `actions` array." };
    let a = [...e.actions],
      o = !1;
    for (let l = 0; l < a.length; l++) {
      let p = a[l];
      if (!De(p) || typeof p.name !== "string")
        return {
          error:
            "browser_batch sub-actions must be objects with a string name, and browser_batch cannot be nested.",
        };
      let u = p.name;
      if (!/^[\x20-\x7E]+$/.test(u)) return { error: J(u) };
      let f = u.trim().toLowerCase();
      if (f === "browser_batch")
        return {
          error:
            "browser_batch sub-actions must be objects with a string name, and browser_batch cannot be nested.",
        };
      if (f === "file_upload" && u !== "file_upload") return { error: J(u) };
      if (u !== "file_upload") continue;
      let g = De(p.input) ? p.input : {},
        h = K() ? i : await n(g);
      if (h.error) return { error: h.error };
      if (h.input !== p.input) (a[l] = { ...p, input: h.input }), (o = !0);
    }
    return o ? { input: { ...e, actions: a } } : { input: e };
  }
  return { input: e };
}
var z = { error: Edt },
  ie =
    "file_upload takes one file per call in this browser pane. Nothing was uploaded. Call it once for each file.";
function vGe(r) {
  return r.replace(/["\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, "\uFFFD");
}
function ke(r) {
  return `Cannot upload "${vGe(r)}": only files this session is allowed to read can be uploaded. Ask the user to share the file with this session, or to add its folder with /add-dir.`;
}
function le(r) {
  return `Cannot upload "${vGe(r)}": its name or folder is one that credentials are kept under (such as .env, a .pem or .key file, or .ssh), so it is not uploaded on Claude's word alone. Tell the user it was not uploaded.`;
}
function Ce(r) {
  return `Cannot upload "${vGe(r)}": it is a transcript, a saved tool result or a shell's output, or it is in a folder that Claude Code keeps for memory, task lists, agent teams, or sessions, so this tool doesn't upload it. Files saved there before this conversation became a new session (such as by /clear, a branch or fork, a rewind in the desktop app, or a move to the background) count as another session's. Tell the user it was not uploaded, and don't upload a copy of it. If they pasted or attached it, they can paste or attach it again.`;
}
function ye(r, e) {
  return e === "cloud_browser"
    ? `Cannot upload "${vGe(r)}": the cloud browser saved it from a website, and a file in that folder is uploaded only with the cloud browser's own upload tool. Nothing was uploaded.`
    : `Cannot upload "${vGe(r)}": the desktop app's browser downloaded it from a website, and files from that folder are never uploaded. Tell the user it was not uploaded.`;
}
function Ujr(r) {
  return `Cannot upload "${vGe(r)}": only files this session is allowed to read can be uploaded. Ask the user to share the file or its folder with this session.`;
}
function Se(r) {
  return `Cannot upload "${vGe(r)}": file_upload \`paths\` must be absolute paths as this session sees them (for example /sessions/\u2026 in a Cowork VM, or a drive-letter path on Windows).`;
}
function J(r) {
  return `browser_batch sub-action name "${vGe(r)}" is not a valid tool name.`;
}
async function de(r, e, n, i) {
  let a = r.paths;
  if (!Array.isArray(a) || a.length === 0) return { error: i.noPaths };
  let o = [],
    l = !1;
  for (let c of a) {
    if (typeof c !== "string") return { error: "file_upload `paths` entries must be strings." };
    let k, _, C, y, O;
    try {
      ({
        realPath: k,
        requiredDigest: _,
        outsideWorkingFolders: C,
        needsHostAsk: y,
        secretStore: O,
      } = await i.validate(c, e)),
        (l ||= O !== !1);
    } catch (R) {
      return (
        t(
          `[${i.tag} file_upload] rejected path: ${c} (${R instanceof Error ? R.message : String(R)})`,
        ),
        {
          error:
            R instanceof EHt
              ? le(c)
              : R instanceof Y
                ? ye(c, R.savedBy)
                : R instanceof AHt
                  ? Ce(c)
                  : i.rejection(c),
        }
      );
    }
    let I = await Le(c, k, n, i.tag, C ? i.rejection : void 0);
    if ("error" in I) return { error: I.error };
    if (_ !== void 0 && Qe(I.buf) !== _)
      return (
        t(`[${i.tag} file_upload] registered attachment digest mismatch: ${c}`),
        { error: i.rejection(c) }
      );
    o.push({
      data: I.buf.toString("base64"),
      name: await aYe(k),
      mimeType: We(k),
      ...(i.namesSource && {
        sourcePath: k,
        requestedPath: vGe(c).replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "\uFFFD"),
        needsHostAsk: y !== !1,
      }),
    });
  }
  let { paths: p, ...u } = r;
  if (!i.namesSource) return { input: { ...u, files: o } };
  let { needsHostAsk: f, sourcePath: g, requestedPath: h, hostAsksPerFile: S, ...w } = u;
  return { input: { ...w, files: o }, secretStore: l };
}
async function aYe(r) {
  let e = await P(HA()).catch(() => {
    return;
  });
  return e !== void 0 && q(r) === e ? ZYl(Q(r)) : Q(r);
}
function ue(r, e, n = !1) {
  let i = n ? r.trim() : Dt(r),
    a = r.trim();
  if (mC(a) || mC(i))
    throw new A(
      `network path not allowed: ${mC(a) ? a : i}`,
      "claudeInChrome/fileUpload: network path rejected before filesystem access",
    );
  let { paths: o, vetted: l } = n ? { paths: [i], vetted: !0 } : e8(i);
  if (!l)
    throw new A(
      "path could not be vetted (symbolic link chain or unreadable component)",
      "claudeInChrome/fileUpload: unvettable path ancestry rejected before filesystem access",
    );
  let p = e.trustedNetworkDirectories;
  for (let u of [a, ...o]) V(u, p);
  return { absPath: i, absChain: o };
}
function V(r, e) {
  if (Pke(r, e) || gPe(r, e))
    throw new A(
      `network path not allowed: ${r}`,
      "claudeInChrome/fileUpload: network path rejected",
    );
  if (TK(r, e))
    throw new A(
      `suspicious path spelling: ${r}`,
      "claudeInChrome/fileUpload: suspicious Windows path pattern rejected",
    );
}
class T extends A {
  rule;
  constructor(r, e, n) {
    super(r, e);
    this.rule = n;
  }
}
function L(r, e, n = {}) {
  for (let i of r) {
    let a = vl(i, e, "read", "deny", n);
    if (a)
      throw new T(
        `read denied: ${i}`,
        "claudeInChrome/fileUpload: path matches a read deny rule",
        a,
      );
    let o = vl(i, e, "read", "ask", n);
    if (o)
      throw new T(
        `read requires approval: ${i}`,
        "claudeInChrome/fileUpload: path matches a read ask rule",
        o,
      );
  }
}
var Re = 4096,
  Pe = 3,
  Ae = 64;
async function Oe(r, e) {
  return (await JJn(r, e)).judged;
}
async function JJn(r, e, n = Pe, i = new Set(), { mappedByHost: a = !1 } = {}) {
  let o = r.trim();
  if (o !== r)
    throw new A(
      "surrounding whitespace",
      "claudeInChrome/fileUpload: whitespace-padded path rejected on the pass-through",
    );
  if (o.length > Re)
    throw new A(
      "path too long",
      "claudeInChrome/fileUpload: over-long path rejected on the pass-through",
    );
  if (n < 0)
    throw new A(
      `nested percent-encoding: ${o}`,
      "claudeInChrome/fileUpload: multiply percent-encoded path rejected on the pass-through",
    );
  if (o.split(/[/\\]/).some((c) => c === ".."))
    throw new A(
      `parent-segment spelling not allowed: ${o}`,
      "claudeInChrome/fileUpload: dot-dot segment rejected on the pass-through",
    );
  W(o);
  let l = a ? o : Dt(o);
  if (a ? !o.startsWith("/") : !Ee(o, l)) throw new G();
  if (E() !== "windows" && o.includes("\\"))
    throw new A(
      `backslash in a POSIX spelling: ${o}`,
      "claudeInChrome/fileUpload: backslash spelling rejected on the pass-through",
    );
  if (/[/\\]\.?$/.test(o))
    throw new A(
      "trailing separator",
      "claudeInChrome/fileUpload: trailing-separator path rejected on the pass-through",
    );
  let p = tr(e, { name: xe }) ?? Gi(e, { name: xe });
  if (p !== null)
    throw new T(
      "Read tool is restricted for this session",
      "claudeInChrome/fileUpload: Read tool denied or ask-gated for this session (pass-through)",
      p,
    );
  for (let c of [o, l]) {
    let k = await Z(c);
    if (k !== void 0)
      throw k === "credential_name"
        ? new EHt()
        : M("a kernel or device path, or one of Claude Code's own credentials");
  }
  let u = o
    .split(/([/\\])/)
    .map((c) => {
      if (c === "/" || c === "\\" || !c.includes("%")) return c;
      try {
        return decodeURIComponent(c);
      } catch {
        return c;
      }
    })
    .join("");
  if (u !== o) await JJn(u, e, n - 1, i, { mappedByHost: a });
  let { absChain: f } = ue(o, e, a);
  for (let c of f) W(c);
  let {
    realPath: g,
    looped: h,
    spellings: S,
  } = a ? { realPath: void 0, looped: !1, spellings: [] } : await Ue(l);
  for (let c of S) V(c, e.trustedNetworkDirectories), W(c);
  let w = new Set();
  for (let c of new Set([o, ...f, ...S])) {
    let k = Te(c);
    if (k !== null && !i.has(k)) {
      if (i.size >= Ae)
        throw new A(
          "too many stream-base spellings",
          "claudeInChrome/fileUpload: stream-base fan-out rejected on the pass-through",
        );
      i.add(k);
      try {
        await JJn(k, e, n, i, { mappedByHost: a });
      } catch (_) {
        throw _ instanceof EHt ? M(ee) : _;
      }
    }
    for (let _ of [c, LE(c)]) w.add(_).add(_.normalize("NFC")).add(_.normalize("NFD"));
  }
  L(w, e), L(w, e, { caseInsensitiveTarget: !0 });
  for (let c of w) if ((await Z(c)) !== void 0) throw M(ee);
  return { judged: l, resolved: g, linked: f.length > 1 || h };
}
function Z(r) {
  return u3(r, r, { readable: !0, secretStores: j() });
}
var ee =
  "a name or place reached through a link, a case- or Unicode-folded spelling, or the file before a ':stream'";
function M(r) {
  return new A(
    r,
    "claudeInChrome/fileUpload: path refused by its name or place on the pass-through",
  );
}
function Ee(r, e) {
  if (Qo(r) || Qo(e)) return !0;
  if (!he(r)) return !1;
  return E() !== "windows" || /^[a-z]:[\\/]/i.test(e);
}
function Te(r) {
  let e = r.length;
  for (;;) {
    let l = r[e - 1];
    if (l === "/" || l === "\\") {
      e -= 1;
      continue;
    }
    if (l === "." && e >= 2 && (r[e - 2] === "/" || r[e - 2] === "\\")) {
      e -= 2;
      continue;
    }
    break;
  }
  let n = r.slice(0, e),
    i = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\")) + 1,
    a = n.indexOf(":", i + 1);
  if (a === -1 || (i === 0 && a === 1)) return null;
  let o = a;
  while (o > i && n[o - 1] === " ") o -= 1;
  return n.slice(0, o);
}
class G extends Error {
  constructor() {
    super("not an anchored absolute path");
  }
}
async function Ue(r) {
  let e;
  try {
    e = await P(r);
  } catch (n) {
    return { realPath: void 0, looped: b(n) === "ELOOP", spellings: [] };
  }
  return { realPath: e, looped: !1, spellings: Xi(e) };
}
function W(r) {
  let e = r.replace(/\\/g, "/");
  if (
    /^\/(?:dev|proc)(?:\/|$)/i.test(e) ||
    Kv(e) ||
    Grt(e) ||
    /:\$[a-z_]/i.test(e) ||
    Lw(e) ||
    e.split("/").some(SI)
  )
    throw new A(
      `alias namespace path not allowed: ${r}`,
      "claudeInChrome/fileUpload: kernel alias namespace path rejected on the pass-through",
    );
}
async function U(r, e, n = j()) {
  if ((await u3(r, e, { readable: !0, secretStores: n })) === "credential_name") throw new EHt();
}
function te(r) {
  return new A(
    `path through a named fork: ${r}`,
    "claudeInChrome/fileUpload: path through a named fork rejected",
  );
}
async function x(r, e, n = j()) {
  if (r.length > zrt)
    throw new A("path too long", "claudeInChrome/fileUpload: over-long path rejected");
  let i = await nKs(e),
    a = Dt(r);
  if (!i.some((w) => (w.fromChat || w.kind === "attachments") && a.startsWith(w.path + D)))
    await U(a, a, n);
  if (Grt(a)) throw te(a);
  let { absPath: o, absChain: l } = ue(r, e),
    p = e.trustedNetworkDirectories,
    u = await P(o),
    f = new Set([...l, ...Xi(u)]);
  for (let w of f) V(w, p);
  L(f, e), L(f, e, { caseInsensitiveTarget: !0 });
  let g = await u3(o, u, { readable: !0, attached: !0 });
  if (g === "named_fork") throw te(u);
  if (g !== void 0)
    throw new A(
      `kernel or device path, or one of Claude Code's credentials: ${u}`,
      "claudeInChrome/fileUpload: kernel or device path, or one of Claude Code's own credentials",
    );
  let h = lUe(o) ?? lUe(u);
  if (h !== void 0) throw new Y(u, h);
  for (let w of i) {
    let c = await oe(w.path).catch(() => null);
    if (c === null || c.isSymbolicLink() || !c.isDirectory()) continue;
    let k = await ne(w.path, v.O_RDONLY | we | se).catch(() => null);
    if (k === null) continue;
    let _;
    try {
      let C = await k.stat();
      if (!C.isDirectory()) continue;
      let y = await P(w.path).catch(() => {
        return;
      });
      if (y === void 0) continue;
      let O = await ae(y).catch(() => null);
      if (O === null || O.ino !== C.ino || O.dev !== C.dev) continue;
      _ = y;
    } finally {
      await k.close();
    }
    if (u === _ || u.startsWith(_ + D)) {
      if (w.kind === "staging") {
        let y = await P(ot()).catch(() => ot());
        if (_ === y || _.startsWith(y + D) || y.startsWith(_ + D)) continue;
        if (!w.fromChat) await U(o, u, n);
        return {
          absPath: o,
          realPath: u,
          pathsToCheck: f,
          sharedWithSession: w.fromChat ? { fromChat: !0 } : {},
          sessionRoot: w.kind,
        };
      }
      let C = gXt(u);
      if (C !== void 0)
        return {
          absPath: o,
          realPath: u,
          pathsToCheck: f,
          sharedWithSession: { requiredDigest: C },
          sessionRoot: w.kind,
        };
      break;
    }
  }
  let S = tr(e, { name: xe }) ?? Gi(e, { name: xe });
  if (S !== null)
    throw new T(
      "Read tool is restricted for this session",
      "claudeInChrome/fileUpload: Read tool denied or ask-gated for this session",
      S,
    );
  if (Zw(e))
    for (let w of f) {
      let c = Pbe(w, e, "read");
      if (
        !c.allowed &&
        c.decisionReason?.type === "safetyCheck" &&
        (c.decisionReason.reason === P6 || c.decisionReason.reason === ZIe)
      )
        throw new A(
          `read not allowed: ${w}`,
          "claudeInChrome/fileUpload: path outside the working directories under the read block",
        );
    }
  return { absPath: o, realPath: u, pathsToCheck: f };
}
class Y extends A {
  savedBy;
  constructor(r, e) {
    super(
      `a browser download: ${r}`,
      "claudeInChrome/fileUpload: a file in the folder of browser downloads",
    );
    this.savedBy = e;
  }
}
class N1o extends A {
  constructor(r) {
    super(
      `read not allowed: ${r}`,
      "claudeInChrome/fileUpload: path read not allowed by session permissions",
    );
  }
}
class AHt extends N1o {}
async function KSt(r, e) {
  let n = await x(r, e);
  return n.sharedWithSession === void 0
    ? ce(n, e, { ownSessionOnly: !0 })
    : { realPath: n.realPath, ...n.sharedWithSession };
}
async function re(r) {
  let e = await iKs(r, q(Yp())),
    n = B().toLowerCase(),
    [i, ...a] = (await iKs(r, ih()))?.slice(1) ?? (e?.[0]?.startsWith(n) ? e : []),
    [, o = "", l] = (await iKs(r, me(Fp(), gEe()))) ?? [];
  if (
    ((i !== void 0 &&
      i !== rei &&
      i !== tP &&
      (a[0] !== b4 || (a.length === 2 && UYl(a[1] ?? "")))) ||
      (l === "tasks" && (ct(o) !== null || /^(session|cse)_/.test(o) || o === n))) &&
    X(be, { safe: !0 })
  )
    throw new AHt(r);
}
async function ce({ absPath: r, realPath: e, pathsToCheck: n }, i, a) {
  if (i.mode === "bypassPermissions" && !i.restricted) {
    if ((await U(r, e), a?.ownSessionOnly)) await re(e);
    return { realPath: e };
  }
  for (let o of n) {
    let l = hxe(o, i, a);
    if (_He(l)) throw Array.from(n).every((p) => hxe(p, i).allowed) ? new AHt(o) : new N1o(o);
    if (!l.allowed)
      throw new A(
        `read not allowed: ${o}`,
        "claudeInChrome/fileUpload: path read not allowed by session permissions",
      );
    if (i.restricted && Vq(o, i))
      throw new A(
        `read not allowed under --restricted: ${o}`,
        "claudeInChrome/fileUpload: restricted mode refused a file only an allow rule opens",
      );
  }
  if ((await U(r, e), a?.ownSessionOnly)) await re(e);
  return { realPath: e };
}
async function Ila(r, e) {
  let n = await x(r, e),
    { absPath: i, realPath: a, pathsToCheck: o, sharedWithSession: l, sessionRoot: p } = n;
  if (l !== void 0) return { realPath: a, ...l, sessionRoot: p };
  if (e.mode !== "bypassPermissions" && !e.restricted) {
    let u = Array.from(o, (f) => hxe(f, e));
    if (u.some((f) => _He(f))) {
      let f = u.some((g) => !g.allowed && !_He(g))
        ? "another path of its chain is refused"
        : await u3(i, a, { realDirectory: H });
      if (f !== void 0)
        throw new A(
          `outside the working folders and refused (${f}): ${a}`,
          "claudeInChrome/fileUpload: path outside the working folders refused: another path in its link chain is refused, or it is one of Claude Code's own files, or it is named like a credential",
        );
      return { realPath: a, outsideWorkingFolders: !0 };
    }
  }
  return ce(n, e);
}
async function ve(r, e, n, i) {
  let a = !n && i,
    {
      absPath: o,
      realPath: l,
      pathsToCheck: p,
      sharedWithSession: u,
      sessionRoot: f,
    } = await x(r, e, a),
    g = i && (await u3(o, l, { readable: !0, secretStores: !0 })) === "credential_name";
  if (u !== void 0)
    return { realPath: l, ...u, needsHostAsk: !0, secretStore: g && f !== "attachments" };
  let { restricted: h } = e,
    S = Ie(l, e),
    w = !1,
    c = !1;
  for (let _ of p) {
    let C = hxe(_, e);
    if (
      C.allowed &&
      !(h && C.decisionReason?.type === "rule") &&
      (C.decisionReason !== void 0 || S)
    ) {
      c ||= C.decisionReason !== void 0;
      continue;
    }
    let y =
      !C.allowed && !_He(C)
        ? `refused by isPathAllowed (${C.decisionReason?.type ?? "no reason given"})`
        : h
          ? "--restricted session: no rule or host question reaches outside the working folders"
          : !n
            ? "outside the working folders, and the host does not ask per file"
            : void 0;
    if (y !== void 0)
      throw new A(
        `read not allowed (${y}): ${_}`,
        "claudeInChrome/fileUpload: pane path read not allowed by session permissions",
      );
    w = !0;
  }
  if (!w) {
    await U(o, l, a);
    let _ = await F1o(l, H).catch(
      (C) => (
        t(
          `[pane file_upload] own-files check failed, so the file counts as Claude Code's own: ${d(C)}`,
        ),
        !0
      ),
    );
    if (_ && c)
      throw new A(
        `refused as one of Claude Code's own files: ${l}`,
        "claudeInChrome/fileUpload: pane path is one of Claude Code's own files, reached only by a grant to read",
      );
    return { realPath: l, secretStore: g || _, needsHostAsk: c || g || _ };
  }
  let k = await u3(o, l, { realDirectory: H });
  if (k !== void 0)
    throw new A(
      `refused by its name or place (${k}): ${l}`,
      "claudeInChrome/fileUpload: pane path outside the working folders is one of Claude Code's own files or is named like a credential",
    );
  return { realPath: l, outsideWorkingFolders: !0, needsHostAsk: !0, secretStore: g };
}
function Ie(r, e) {
  return Array.from(lE(e))
    .flatMap((n) => yne(n))
    .some((n) => Ma(r, n, { caseFold: !1, skipPrivateAlias: !0, uncShapeParity: !0 }));
}
async function H(r) {
  try {
    return await P(r);
  } catch (e) {
    if (Fe(r, e)) return;
    throw e;
  }
}
function Fe(r, e) {
  if (dn(e)) return !0;
  let n = b(e);
  return r === q(dae) && (n === "EACCES" || n === "EPERM");
}
async function Ne(r, e) {
  let n = e + 1,
    i = Buffer.allocUnsafe(n),
    a = 0;
  while (a < n) {
    let { bytesRead: o } = await r.read(i, a, n - a, a);
    if (o === 0) break;
    a += o;
  }
  if (a > e) return "grew";
  return { buf: i.subarray(0, a) };
}
function $e(r) {
  return r instanceof Error && "code" in r && r.code === "ENAMETOOLONG" ? "moved" : "fallback";
}
async function rKs(r, e, n) {
  {
    let o = null;
    try {
      o = await fe(`/proc/self/fd/${r.fd}`);
    } catch (l) {
      if ($e(l) === "moved") return "moved";
      t(
        `verifyHandleBinding: /proc handle-path read unavailable, using two-sample fallback (${l instanceof Error ? l.message : String(l)})`,
      );
    }
    if (o !== null) {
      if (o.endsWith(" (deleted)")) return "moved";
      return o === e ? "ok" : "moved";
    }
  }
  let a = (await P(e).catch(() => null)) === e ? await ae(e).catch(() => null) : null;
  if (a === null || a.ino !== n.ino || a.dev !== n.dev) return "moved";
  return "ok";
}
async function pxe(r, e, n, i = r) {
  let a = await oe(i).catch(() => null);
  if (a === null || !a.isFile()) return { refusal: "not_regular" };
  let o;
  try {
    o = await ne(i, v.O_RDONLY | se | ge);
  } catch (l) {
    return (
      t(`readValidatedFileWithin: open failed: ${d(l)}`),
      { refusal: "open_failed", detail: Zo(l) ?? "unknown error" }
    );
  }
  try {
    let l = await o.stat();
    if (l.nlink > 1) return { refusal: "hard_links" };
    if (!l.isFile()) return { refusal: "moved" };
    if ((await rKs(o, r, l)) === "moved") return { refusal: "moved" };
    if (n !== void 0) {
      if (l.size > e) return { refusal: "too_large", size: l.size };
      return (await n(o, l.size), { buf: Buffer.alloc(0) });
    }
    if (l.size > e) return { refusal: "too_large" };
    let p = await Ne(o, l.size);
    if (p === "grew") return { refusal: "grew" };
    return { buf: p.buf };
  } catch (l) {
    return (
      t(`readValidatedFileWithin: read failed: ${d(l)}`),
      { refusal: "read_failed", detail: Zo(l) ?? "unknown error" }
    );
  } finally {
    await o.close();
  }
}
async function Le(r, e, n, i, a) {
  let o = await pxe(e, n.remaining);
  if ("buf" in o) return ((n.remaining -= o.buf.length), o);
  if (a !== void 0) {
    let l = "detail" in o ? `: ${o.detail}` : "";
    return (t(`[${i} file_upload] read refused (${o.refusal}${l}): ${r}`), { error: a(r) });
  }
  return { error: je(r, o, n.total) };
}
function je(r, e, n = THt) {
  let i = vGe(r);
  switch (e.refusal) {
    case "not_regular":
      return `Cannot upload "${i}": not a regular file.`;
    case "open_failed":
      return `Cannot upload "${i}": failed to open file (${e.detail}).`;
    case "hard_links":
      return `Cannot upload "${i}": the file has multiple hard links, which can alias a file outside the session's allowed directories. This commonly triggers for files inside package-manager stores like node_modules (Bun and pnpm hard-link packages). Copy the file (e.g. with cp) and upload the copy.`;
    case "moved":
      return `Cannot upload "${i}": path moved during validation.`;
    case "too_large":
      return `Cannot upload "${i}": the files in one call can total at most ${n >= 1e6 ? `${(Math.floor(n / 1e5) / 10).toFixed(1)} MB` : n >= 1000 ? `${Math.floor(n / 1000)} KB` : `${n} bytes`}, and nothing in this call was uploaded. Upload a smaller file, or one file per call if the page takes them one at a time. Otherwise ask the user to choose the file in their browser themselves.`;
    case "grew":
      return `Cannot upload "${i}": file grew during read.`;
    case "read_failed":
      return `Cannot upload "${i}": failed to read file (${e.detail}).`;
  }
}
var Me = {
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".txt": "text/plain",
  ".md": "text/markdown",
  ".csv": "text/csv",
  ".tsv": "text/tab-separated-values",
  ".json": "application/json",
  ".html": "text/html",
  ".htm": "text/html",
  ".xml": "application/xml",
  ".zip": "application/zip",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};
function We(r) {
  return Me[pe(r).toLowerCase()] ?? "application/octet-stream";
}
function j() {
  return X(_e, { safe: !0 });
}
export { EHt, THt, nKs, H1o, Pla, oKs, GNd, Ola, vGe, Ujr, aYe, JJn, N1o, AHt, KSt, Ila, rKs, pxe };
