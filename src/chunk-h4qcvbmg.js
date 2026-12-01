// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { qNn, iRd, SWt, aRd, ie, Dos, rC } from "/$bunfs/root/chunk-km97xqf9.js";
import { Y7, OIe, vBa, oAd, yQo, rAd } from "/$bunfs/root/chunk-ztabswsf.js";
import { Eb, o_ } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { dd } from "/$bunfs/root/chunk-789n3rpq.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function pl() {
  let e = null;
  return {
    get: () => e,
    set: (n) => {
      e = n;
    },
  };
}
var Yjt = Object.freeze([
    [1564, 1564],
    [8234, 8238],
    [8294, 8297],
  ]),
  $li = Yjt.map(
    ([e, n]) => `\\u{${e.toString(16)}}` + (n > e ? `-\\u{${n.toString(16)}}` : ""),
  ).join(""),
  GHn = new RegExp(`[${$li}]`, "gu");
var H = /^\[M[\x60-\x7f][\x20-\uffff]?$/,
  K = /\x1b\[(?:\d+;\d+R|\?[\d;]*c)/,
  j = /^\x1b\]8(?:;|\r?$)/,
  z = "\x1B]8;;\x1B\\",
  G = /^(?:\[(?:\d{1,2}(?:;\d{1,2})?[~^$@]|(?:1;\d{1,2})?[A-DFHa-d])|O[A-DFHa-d])/;
class zHn {
  #n;
  #e = "";
  constructor(e = {}) {
    this.#n = e;
  }
  feed(e) {
    let { tokens: n, unfinished: s } = gQo(this.#e + e, this.#n);
    return ((this.#e = s), n);
  }
  flush() {
    let e = gns(this.#e, this.#n);
    return ((this.#e = ""), e);
  }
  reset() {
    this.#e = "";
  }
  buffer() {
    return this.#e;
  }
}
var k = /[\x00\x07\x08\x0e\x0f]/g;
function Uli(e) {
  let n = e.search(k) !== -1;
  return gQo(e.replace(/(^|\n)\uFEFF/g, "$1"), { stringsEndAtLineFeed: !0 }).tokens.map((s) =>
    s.type === "text" && (n || s.value.includes("\x1B"))
      ? { type: "text", value: s.value.replaceAll("\x1B", "\x18").replace(k, "") }
      : s,
  );
}
function KHn(e) {
  return gns(e, {});
}
function gns(e, n) {
  let { tokens: s, unfinished: i } = gQo(e, n);
  if (i !== "") s.push({ type: "sequence", value: i });
  return s;
}
function gQo(e, n) {
  let s = n.x10Mouse ?? !1,
    i = n.escPrefixedKeyIsAlt ?? !1,
    r = n.sizeLeavesOutReplies ?? !1,
    f = n.stringsEndAtLineFeed ?? !1,
    d = n.intermediatesRunToFinal ?? !1,
    o = [],
    l = "ground",
    t = 0,
    u = 0,
    c = 0,
    g = -1,
    m = -1,
    p = e.length < 64 || (r && e.split(K).join("").length < 64);
  while (t < e.length) {
    let a = e.charCodeAt(t);
    switch (l) {
      case "ground":
        if (a === Y7.ESC) h(o, e, u, t), (c = t), (l = "escape"), t++;
        else if (a === Y7.DEL)
          if (H.test(e.slice(u, t))) t++;
          else h(o, e, u, t), t++, o.push({ type: "text", value: "\x7F" }), (u = t);
        else if (s && a < 32 && (p || a === Y7.BS)) {
          if ((h(o, e, u, t), t++, a === 13 && e.charCodeAt(t) === 10)) t++;
          o.push({ type: "text", value: String.fromCharCode(a) }), (u = t);
        } else if (s) t++;
        else {
          if (g < t) (g = e.indexOf("\x7F", t)), (g = g < 0 ? e.length : g);
          if (m < t) (m = e.indexOf("\x1B", t)), (m = m < 0 ? e.length : m);
          t = Math.min(g, m);
        }
        break;
      case "escape":
        if (a === OIe.CSI) (l = "csi"), t++;
        else if (a === OIe.OSC) (l = "osc"), t++;
        else if (a === OIe.DCS) (l = "dcs"), t++;
        else if (a === OIe.APC && (!s || t + 1 >= e.length || E(e, t + 1, t + 1))) (l = "apc"), t++;
        else if (!s && a === OIe.PM) (l = "pm"), t++;
        else if (!s && (a === OIe.SOS || a === 107)) (l = "sos"), t++;
        else if (s && a === 79) (l = "ss3"), t++;
        else if (s && (a === 32 || a === 13 || a === 10 || a === 9))
          t++, o.push({ type: "text", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else if (s && yQo(a))
          o.push({ type: "text", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else if (yQo(a)) (l = "escapeIntermediate"), t++;
        else if (a === Y7.DEL)
          t++, o.push({ type: "text", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else if (vBa(a))
          t++, o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else if (a === Y7.ESC && i && t === c + 1 && G.test(e.slice(t + 1, t + 1 + 8))) t++;
        else if (a === Y7.ESC) o.push({ type: "sequence", value: e.slice(c, t) }), (c = t), t++;
        else if (a < 32)
          t++, o.push({ type: "text", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else (l = "ground"), (u = c);
        break;
      case "escapeIntermediate":
        if (d && yQo(a)) t++;
        else if (yQo(a) || vBa(a))
          t++, o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else (l = "ground"), (u = c);
        break;
      case "csi":
        if (
          s &&
          a === 77 &&
          t - c === 2 &&
          (t + 1 >= e.length || e.charCodeAt(t + 1) >= 32) &&
          (t + 2 >= e.length || e.charCodeAt(t + 2) >= 32) &&
          (t + 3 >= e.length || e.charCodeAt(t + 3) >= 32)
        ) {
          if (t + 4 <= e.length)
            (t += 4), o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
          else t = e.length;
          break;
        }
        if (rAd(a))
          t++, o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else if (oAd(a) || yQo(a)) t++;
        else (l = "ground"), (u = c);
        break;
      case "ss3":
        if (a >= 64 && a <= 126)
          t++, o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else (l = "ground"), (u = c);
        break;
      case "osc":
      case "dcs":
      case "apc":
      case "pm":
      case "sos":
        if (s && l === "apc" && !E(e, c + 2, t))
          (u = c + 2), o.push({ type: "sequence", value: e.slice(c, u) }), (l = "ground");
        else if (a === Y7.BEL && l !== "pm" && l !== "sos")
          t++, o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else if (a === Y7.ESC && t + 1 < e.length)
          if (e.charCodeAt(t + 1) === OIe.ST)
            (t += 2), o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
          else o.push({ type: "sequence", value: e.slice(c, t) }), (c = t), (l = "escape"), t++;
        else if (a === Y7.CAN || a === Y7.SUB)
          t++, o.push({ type: "sequence", value: e.slice(c, t) }), (l = "ground"), (u = t);
        else if (f && a === Y7.LF) {
          if (j.test(e.slice(c, Math.min(t, c + 5)))) o.push({ type: "sequence", value: z });
          (l = "ground"), (u = t);
        } else t++;
        break;
    }
  }
  if (l === "ground") return (h(o, e, u, t), { tokens: o, unfinished: "" });
  return { tokens: o, unfinished: e.slice(c) };
}
function h(e, n, s, i) {
  if (i > s) e.push({ type: "text", value: n.slice(s, i) });
}
function E(e, n, s) {
  let i = e[s],
    r = s - n;
  if (r === 0) return i === "G";
  if (r === 1) return i === "i" || i === "O" || i === "E";
  let f = e[n + 1];
  if (f === "i") return r > 2 || i === "=";
  let d = e.charCodeAt(s),
    o = d === Y7.ESC || d === Y7.BEL;
  if (f === "O") return r === 2 ? i === "K" : o;
  let l = e.indexOf(":", n + 3);
  if (l !== -1 && l < s) return !0;
  return (i >= "A" && i <= "Z") || (r > 2 && (i === ":" || o));
}
var IXe = 8,
  q = /(\t|\n)/,
  U = /[\x1b\x9b]/g,
  V = /[\x90\x98\x9d-\x9f]/g,
  X = /[\x1b\x90\x98\x9b\x9d-\x9f]/,
  Y = /^\x1b[P\]X^_k]/,
  Q = /^\x1b[P_].*\x07$|\x9c/s;
function MXe(e, n = IXe) {
  return e.includes("\t") || bBa([e]) ? wBa([e], n).join("") : e;
}
function wBa(e, n = IXe) {
  let s = 0,
    i = "";
  return e.map((r, f) => {
    if (!PIe(r) && !r.includes("\t")) {
      let o =
        r.lastIndexOf(`
`) + 1;
      if (o > 0) (s = 0), (i = "");
      return ((i += o > 0 ? r.slice(o) : r), r);
    }
    let d = "";
    for (let o of R(r, f === e.length - 1)) {
      let l = b(o);
      if (l === void 0) {
        (d += o.value), (i += o.value);
        continue;
      }
      for (let t of l.split(q))
        if (t === "\t") {
          s += ie(i);
          let u = n - (s % n);
          (d += " ".repeat(u)), (s += u), (i = "");
        } else if (
          t ===
          `
`
        )
          (d += t), (s = 0), (i = "");
        else (d += t), (i += t);
    }
    return d;
  });
}
function PIe(e) {
  return X.test(e);
}
function bBa(e) {
  return e.some(
    (n, s) => PIe(n) && R(n, s === e.length - 1).some((i) => (b(i) ?? i.value) !== i.value),
  );
}
function R(e, n) {
  if (!PIe(e)) return [{ type: "text", value: e }];
  let s = new zHn(),
    i = s.feed(e);
  for (let [f, d] of i.entries())
    if (d.type === "sequence" && d.value === "\x1B") i[f] = { type: "text", value: d.value };
  let r = s.buffer();
  if (r !== "") i.push({ type: n && !Y.test(r) ? "sequence" : "text", value: r });
  return i;
}
function b(e) {
  if (
    e.type === "text" ||
    e.value.includes(`
`) ||
    Q.test(e.value)
  )
    return A(e.value.replace(U, "\x18"));
  if (e.value.startsWith("\x1Bk")) return A(`\x18${e.value.slice(2).replace(/\x9b/g, "\x18")}`);
  return;
}
function A(e) {
  return e.replace(V, "\uFFFD");
}
function M(e) {
  if (e === 9 || e === 10) return !1;
  return e < 32 || (e >= 127 && e <= 159);
}
function O(e) {
  return e === 1564 || (e >= 8234 && e <= 8238) || (e >= 8294 && e <= 8297);
}
function Z(e) {
  return e === 65038 || e === 65039;
}
function J(e) {
  return e >= 55296 && e <= 57343;
}
function N(e) {
  let n = e.codePointAt(0);
  if (e.length === 1) {
    if (n <= 31) return 0;
    if (O(n)) return 1;
  }
  return Dos(e);
}
var fVe = 4096,
  pVe = /\u2026 \[\+\d+ graphemes\]/,
  ee = 4064,
  ne = 256;
function nAd(e) {
  if (e.length <= fVe) return e;
  return e
    .split(`
`)
    .map((n) => {
      if (n.length <= fVe) return n;
      let s = [],
        i = "";
      for (let { segment: r } of dd().segment(n))
        if (i.length > 0 && i.length + r.length > ne) s.push(i), (i = r);
        else i += r;
      if (i.length > 0) s.push(i);
      return s.join(`
`);
    })
    .join(`
`);
}
function v(e) {
  if (/^[\x20-\x7e]*$/.test(e)) return !0;
  let n = "",
    s = 0;
  for (let { segment: i } of dd().segment(e)) {
    n += i;
    let r = Dos(n),
      f = r - s;
    if (((s = r), f !== N(i))) return !1;
  }
  return !0;
}
function te(e) {
  let n = "",
    s = "",
    i = 0;
  for (let { segment: r } of dd().segment(e)) {
    s += r;
    let f = Dos(s),
      d = f - i;
    (i = f), (n += d === N(r) ? r : "\uFFFD");
  }
  return n;
}
function I(e) {
  if (!qNn(e)) return;
  let n = aRd(e),
    s = "",
    i = [],
    r = 0,
    f = 0,
    d = n !== void 0;
  for (let { segment: o } of dd().segment(e)) {
    i.push(o), (r += o.length);
    let l = n?.get(r);
    if (l !== void 0) {
      let t = oe(i, l - f);
      (d &&= t === void 0), (s += t ?? i.join("")), (i = []), (f = l);
    }
  }
  return d ? void 0 : s + S(i);
}
var re = 32;
function oe(e, n) {
  if (e.length > re) return n === 0 && !qNn(e.join("")) ? void 0 : S(e);
  let s = "",
    i = "",
    r = 0,
    f = !0;
  for (let d of e) {
    i += d;
    let o = SWt(i),
      l = i === d || o - r === SWt(d);
    (f &&= l), (s += l ? d : "\uFFFD"), (r = o);
  }
  if (!f) return s;
  return r === n ? void 0 : S(e);
}
function S(e) {
  return e.map((n) => (/^[ -~]$/.test(n) ? n : "\uFFFD")).join("");
}
var le = 512,
  ae = 512,
  y = se(new Map(), (e) => e.clear());
function _(e) {
  if (P.test(e)) return e;
  if (e.length < le) return w(e);
  let n = y.get(e);
  if (n === void 0) {
    if (y.size >= ae) y.clear();
    let s = OE(e);
    (n = w(s)), y.set(s, n);
  }
  return n === e ? e : n;
}
function w(e) {
  let n = e;
  for (let s = 0; s < 16; s++) {
    let i = I(n);
    if (i === void 0 && v(n)) return n;
    let r = i ?? te(n);
    if (r === n) break;
    n = r;
  }
  if (I(n) === void 0 && v(n)) return n;
  return [...dd().segment(n)].map(() => "\uFFFD").join("");
}
function de(e, n) {
  let s = "";
  for (let { segment: i } of dd().segment(e)) {
    if (s.length + i.length > n) break;
    s += i;
  }
  return s;
}
function ue(e) {
  return D(e, ee);
}
function D(e, n) {
  let s = de(e, n);
  if (s.length > 0) return s;
  let i = Math.min(n, e.length),
    r = e.charCodeAt(i - 1);
  if (r >= 55296 && r <= 56319) i -= 1;
  return e.slice(0, i);
}
var ce = 4 * fVe * fVe,
  x = 1024,
  fe = 64 * x * x;
function me(e) {
  let n = ce,
    s = fe,
    i = (r) => [...dd().segment(r)].length;
  return e
    .split(`
`)
    .map((r) => {
      if (r === "") return r;
      if (/^\u2026 \[\+\d+ graphemes\]$/.test(r)) return r;
      let f = r.match(/\u2026 \[\+\d+ graphemes\]$/),
        d = f ? f[0] : "",
        o = f ? r.slice(0, r.length - d.length) : r,
        l = o.length > fVe,
        t = l ? ue(o) : o,
        u = l ? `\u2026 [+${i(o.slice(t.length))} graphemes]` : "",
        c = t.length + u.length + d.length,
        g = c * c;
      if (g <= n) return ((n -= g), _(t) + u + d);
      let m = D(o, x),
        p = m.length < o.length ? `\u2026 [+${i(o.slice(m.length))} graphemes]` : "",
        a = m.length + p.length + d.length,
        T = a * a;
      if (m.length > 0 && T <= s) return ((s -= T), _(m) + p + d);
      return `\u2026 [+${i(o)} graphemes]` + d;
    })
    .join(`
`);
}
function dM(e) {
  for (let n = 0; n < e.length; n++) if (M(e.charCodeAt(n))) return !1;
  return !0;
}
function Ya(e) {
  return C(e, !0, !1);
}
function Xue(e) {
  return C(e, !0, !0);
}
function C(e, n, s) {
  let i = "";
  for (let f of e) {
    let d = rC(f, 0);
    if (Z(d) && !s) continue;
    i += M(d) || O(d) || J(d) ? "\uFFFD" : f;
  }
  let r = MXe(i);
  return n ? me(r) : r;
}
var ge = /\p{DI}/gu;
function tin(e) {
  return e.replace(ge, "");
}
function Bli(e) {
  return kBa(e) === void 0;
}
function kBa(e) {
  let n = pe.exec(e);
  if (n !== null) return n[0].codePointAt(0);
  if (P.test(e)) return;
  for (let { segment: s } of dd().segment(e)) {
    if (he.test(s)) continue;
    let i = ie(s);
    if (i === 0) return s.codePointAt(0);
    let r = iRd(s);
    if (r !== void 0) return r;
    if (i - SWt(s) > 2 && s.length > 1) {
      for (let f of s) if (ie(f) === 0) return f.codePointAt(0);
    }
  }
  return;
}
var L = /[\u{1107F}\u{16FE4}]/gu,
  pe = new RegExp(`(?![\\t\\n\\r])[${Eb}]|${L.source}`, "u"),
  he = /^[\t\n\r]+$/,
  P = /^[\t\n\r\x20-\x7e]*$/;
function uV(e) {
  return C(tin(o_(e)).replace(L, ""), !1, !1);
}
var ye = "cli";
class B {
  bundledSkills = [];
  bundledSkillKillSwitchSurvivors = new Set();
  unshadowableBundledSkills = new Set();
  skillsClosedToRepositories = new Map();
  skillFoldersReadByBundledSkills = new Set();
  bundledSkillSessionResetHooks = [];
  bundledSkillsInitialized = !1;
  shippedTablesFillFailed = !1;
  validateChild;
  bundledSkillFilesElsewhere = void 0;
  commandsOffHere = void 0;
  attachedFolderSkills = void 0;
  userSkillsElsewhere = [];
  builtinToolsServedByMcp = void 0;
  builtinCommandTable = void 0;
  builtinCommandNames = void 0;
  shippedCommandNames = void 0;
  loadedCommands = new Map();
  skillToolCommands = new Map();
  slashCommandToolSkills = new Map();
  reservedSpellingsByLoadedResult = new WeakMap();
  loadedResultsMissingTrustedNames = new WeakSet();
  commandsAwaitingLoad = new Map();
  skillDirCommands = new Map();
  skillsHeldUntilTrust = !1;
  dynamicSkillStates = new Map();
  dynamicSkillStateKey = () => ye;
  dynamicSkillsLoaded = ze();
  skillsChanged = ze();
  isAnnouncingFreshLoad = !1;
  fallbackShadowTelemetryLogged = new Set();
  skillContentIntern = new Map();
  keptSkillFiles = { byPath: new Map(), byHash: new Map() };
  skillFiles = new WeakMap();
  builtinPlugins = new Map();
  builtinPluginsInitialized = !1;
  agentsMdInCore;
  bundledAllowed;
  carrySeenMarks;
  namesKeptInChild = [];
  builtinPluginFailures = new Map();
  builtinPluginWiredSkills = new WeakMap();
  bundledWorkflows = [];
  markdownFiles = new Map();
  markdownScansGivenUp = 0;
  agentDefinitions = new Map();
  projectAgentsElsewhere = [];
  namesNotShown = new Set();
  namesKeptFromOtherCommands = new Set();
  namesKeptFromWorkflows = new Set();
  pluginNamesClosedToRepositories = new Set();
  commandsOfAddedFolders = new WeakSet();
  workflowFoldersNeverTrusted = new Set();
  skillFoldersNeverTrusted = new Set();
  realSkillRootByCommand = new WeakMap();
  projectOutputStylesElsewhere = [];
  outputStyleDirStyles = new Map();
  allOutputStyles = new Map();
  routines = new Map();
  routineCronTasks = new Map();
  allWorkflows = new Map();
  reservedSpellingsFor(e, n) {
    let s = this.reservedSpellingsByLoadedResult.get(e);
    if (s) return s;
    let i = n();
    return (this.reservedSpellingsByLoadedResult.set(e, i), i);
  }
  refusedReservedSkillNames() {
    return Array.from(
      this.dynamicSkillStates.get(this.dynamicSkillStateKey())?.refusedReservedNames.values() ?? [],
    );
  }
  markLoadedResultMissingTrustedNames(e) {
    this.loadedResultsMissingTrustedNames.add(e);
  }
  loadedResultIsMissingTrustedNames(e) {
    return this.loadedResultsMissingTrustedNames.has(e);
  }
  clearLoadCaches() {
    this.invalidateCommands(),
      this.skillDirCommands.clear(),
      (this.skillsHeldUntilTrust = !1),
      this.markdownFiles.clear(),
      this.agentDefinitions.clear(),
      this.outputStyleDirStyles.clear(),
      this.allOutputStyles.clear(),
      this.routines.clear(),
      this.routineCronTasks.clear(),
      this.allWorkflows.clear(),
      this.namesNotShown.clear(),
      (this.namesKeptFromOtherCommands = new Set()),
      (this.namesKeptFromWorkflows = new Set()),
      (this.pluginNamesClosedToRepositories = new Set()),
      this.workflowFoldersNeverTrusted.clear(),
      this.skillFoldersNeverTrusted.clear();
  }
  invalidateCommands() {
    (this.builtinCommandTable = void 0),
      (this.builtinCommandNames = void 0),
      (this.shippedCommandNames = void 0),
      this.loadedCommands.clear(),
      this.commandsAwaitingLoad.clear(),
      this.skillToolCommands.clear(),
      this.slashCommandToolSkills.clear();
  }
  invalidateSkillDirs() {
    this.skillDirCommands.clear();
    let e = this.dynamicSkillStates.get(this.dynamicSkillStateKey());
    if (e) e.conditionalSkills.clear(), e.activatedConditionalSkillNames.clear();
  }
  evictDynamicSkillState(e) {
    this.dynamicSkillStates.delete(e);
    let n = `${e}:`;
    for (let s of [...this.skillDirCommands.keys()])
      if (s.startsWith(n)) this.skillDirCommands.delete(s);
  }
}
function OEe(e, n, s) {
  let i = e.get(n);
  if (i !== void 0) return i;
  let r = s();
  return (e.set(n, r), r);
}
function X$e(e) {
  return e ?? "\x00";
}
var Se = new W(() => new B());
function ao() {
  return Se.of(F().host);
}
function y6(e) {
  let n = ao().builtinToolsServedByMcp,
    s = e.mcpInfo;
  return n !== void 0 &&
    s !== void 0 &&
    s.serverName === n.serverName &&
    n.toolNames.has(s.toolName)
    ? s.toolName
    : void 0;
}
function nin(e) {
  let n = ao().builtinToolsServedByMcp;
  return n === void 0 ? void 0 : Array.from(n.toolNames).find((s) => go(n.serverName, s) === e);
}
function VHn() {
  let e = ao().builtinToolsServedByMcp;
  return e === void 0
    ? void 0
    : Object.freeze(Object.fromEntries(Array.from(e.toolNames, (n) => [n, go(e.serverName, n)])));
}
function xh(e) {
  return nin(e) ?? e;
}
function Tae(e) {
  let n = VHn() ?? {};
  return (Object.hasOwn(n, e) && n[e]) || e;
}
export {
  Yjt,
  $li,
  GHn,
  zHn,
  Uli,
  KHn,
  gns,
  gQo,
  IXe,
  MXe,
  wBa,
  PIe,
  bBa,
  fVe,
  pVe,
  nAd,
  dM,
  Ya,
  Xue,
  tin,
  Bli,
  kBa,
  uV,
  pl,
  OEe,
  X$e,
  ao,
  y6,
  nin,
  VHn,
  xh,
  Tae,
};
