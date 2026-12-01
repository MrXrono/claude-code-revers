// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { GS } from "/$bunfs/root/chunk-09sg9z2y.js";
import { MZ, i0, Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { op } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ks } from "/$bunfs/root/chunk-s10z1ywp.js";
import { gHt, S1o } from "/$bunfs/root/chunk-vaverb5r.js";
import { vN, Trt, eHt, tHt, zBo, C7t, eHe } from "/$bunfs/root/chunk-xtzfcntk.js";
import { wYt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { tcr } from "/$bunfs/root/chunk-v4avakjr.js";
import { ds } from "/$bunfs/root/chunk-qtqktx6d.js";
import { Nce } from "/$bunfs/root/chunk-hk9vg122.js";
var Ijn = ["on", "name-only", "user-invocable-only", "off"];
function x(e) {
  return (
    e.type === "prompt" &&
    e.hiddenBehindPlugin === void 0 &&
    (e.loadedFrom === "skills" ||
      e.loadedFrom === "syncedSkills" ||
      e.loadedFrom === "commands_DEPRECATED" ||
      e.loadedFrom === "plugin" ||
      e.loadedFrom === "mcp")
  );
}
function ovi(e) {
  let n = C7t(e);
  if (n) {
    let t = e.source === "plugin" ? eHe(e) : n.value;
    return {
      value: t,
      source: t !== n.value ? "plugin" : n.source === "policySettings" ? "policy" : "flag",
    };
  }
  if (!Trt(e.name))
    return {
      value: e.disableModelInvocation ? "user-invocable-only" : "on",
      source: "reserved-name",
    };
  if (e.disableModelInvocation) return { value: "user-invocable-only", source: "author" };
  if (e.source === "plugin") return { value: eHe(e), source: "plugin" };
  return;
}
function F(e, { skipLocalBareKey: n = !1 } = {}) {
  if (e.loadedFrom === "mcp") {
    let a = [e.name, ...zBo(e)];
    for (let y of ["projectSettings", "userSettings"]) {
      if (!Yt(y)) continue;
      let m = tHt(ge(y)?.skillOverrides, a);
      if (m !== void 0) return m;
    }
    return;
  }
  let t = (a) => (Yt(a) ? ge(a)?.skillOverrides : void 0),
    o = (a) => vN(t("projectSettings"), a) ?? vN(t("userSettings"), a),
    i = eHt(e),
    f = n ? void 0 : vN(ge("localSettings")?.skillOverrides, i);
  return o(e.name) ?? (i != null ? (f ?? o(i)) : void 0);
}
function b(e, n) {
  return e.loadedFrom === "mcp" ? tHt(n, [e.name, ...zBo(e)]) : vN(n, e.name);
}
function YQe({ source: e, loadedFrom: n, pluginInfo: t }) {
  if (n === "syncedSkills" || Nce(t?.repository)) return MZ;
  switch (e) {
    case "mcp":
    case "plugin":
      return e;
    case "memoryStore":
      return "memory store";
    case "bundled":
    case "builtin":
      return "built-in";
    default:
      return i0(e);
  }
}
function yKt(e) {
  let n = S1o(e);
  return n !== void 0 && ds(e) === n ? n : e.name;
}
function rvi(e, n) {
  let t = n.filter((l) => l.loadedFrom !== "syncedSkills"),
    o = [];
  for (let l of e) {
    let S = l.unqualifiedName;
    if (l.loadedFrom !== "syncedSkills" || S === void 0 || gHt(l) !== void 0) continue;
    let r = GS(S),
      u = ks(S, t),
      O = op(S),
      v = (g) => [g.name, ds(g), ...(g.aliases ?? [])],
      C = (g) => v(g).find((R) => op(R) === O),
      d = u ?? t.find((g) => C(g));
    if (!d) {
      o.push({
        bare: r,
        sentence: `Your claude.ai skill can't use /${r} in this session.`,
        held: !1,
        userCanFree: !1,
        renameNeedsNameLine: !1,
      });
      continue;
    }
    let p = d.type === "prompt" ? d : void 0,
      k = p?.skillRoot !== void 0 ? "skill" : `command file ${GS(d.name)}.md`,
      c,
      s = "",
      h = !1;
    if (d.kind === "workflow") c = "a workflow";
    else if (d.loadedFrom === "plugin") c = "a command from a plugin";
    else
      switch (tcr(d)) {
        case "user": {
          let g = p?.skillRoot !== void 0 ? ` in ${GS(Ms(p.skillRoot))}` : "";
          (c = `your own ${k}${g}`),
            (h = d.loadedFrom === "skills"),
            (s = h
              ? " Rename it (folder and SKILL.md name) or delete it to use the claude.ai one."
              : " Rename or delete it to use the claude.ai one.");
          break;
        }
        case "project":
          c = `this project's ${k}`;
          break;
        case "managed":
          c = `a ${k} your organization manages`;
          break;
        case "plugin":
          c = "a command from a plugin";
          break;
        case "remote":
          c =
            d.loadedFrom === "mcp"
              ? "a skill from an MCP server"
              : d.isMcp
                ? "a prompt from an MCP server"
                : "another command";
          break;
        case "builtin":
        case "bundled":
          c = "a built-in Claude Code command";
          break;
        default:
          c = "another command";
      }
    let w = `/${GS(C(d) ?? d.name)}`,
      N =
        u !== void 0
          ? `/${r} runs ${c}${s ? `.${s}` : ", not your claude.ai skill."}`
          : `/${r} is too close to ${w}, ${c}${s ? `.${s}` : ", so your claude.ai skill can't use it."}`;
    o.push({ bare: r, sentence: N, held: !0, userCanFree: s !== "", renameNeedsNameLine: h });
  }
  if (o.length === 0) return;
  if (o.length === 1 && o[0] !== void 0) return o[0].sentence;
  let i = o.every((l) => l.held)
      ? "are taken by other commands"
      : "are taken by other commands or unavailable in this session",
    f = `${L(o)} ${i}, so they don't run your claude.ai skills.`,
    a = o.filter((l) => l.userCanFree);
  if (a.length === 0) return f;
  let y = a.some((l) => l.renameNeedsNameLine) ? "Rename (folder and SKILL.md name)" : "Rename",
    m = a.length === 1 ? "one" : "ones";
  return `${f} ${y} or delete your own ${L(a)} to use the claude.ai ${m}.`;
}
function L(e) {
  let n = e.map((t) => `/${t.bare}`);
  if (n.length === 1 && n[0] !== void 0) return n[0];
  if (n.length <= 4) return `${n.slice(0, -1).join(", ")} and ${n.at(-1)}`;
  return `${n.slice(0, 3).join(", ")} and ${n.length - 3} more`;
}
function _Kt(e, { sortByTokens: n = !1 } = {}) {
  let t = e.filter(x);
  if (n) {
    let o = new Map(t.map((i) => [i, wYt(i)]));
    return t.sort((i, f) => (o.get(f) ?? 0) - (o.get(i) ?? 0) || yKt(i).localeCompare(yKt(f)));
  }
  return t.sort((o, i) => YQe(o).localeCompare(YQe(i)) || yKt(o).localeCompare(yKt(i)));
}
function hms() {
  return Object.assign(Object.create(null), ge("localSettings")?.skillOverrides);
}
function SKt(e, n = hms()) {
  let t = new Map(),
    o = new Map();
  for (let i of e) {
    let f = F(i);
    if (f) t.set(i.name, f);
    let a = ovi(i);
    if (a) o.set(i, a);
  }
  return { localOverrides: n, lowerTier: t, locked: o };
}
function wKt(e, n) {
  let t = Object.create(null);
  for (let o of e) {
    if (Object.hasOwn(t, o.name)) continue;
    t[o.name] = n.locked.get(o)?.value ?? b(o, n.localOverrides) ?? n.lowerTier.get(o.name) ?? "on";
  }
  return t;
}
function awo(e, n, t) {
  let { localOverrides: o, lowerTier: i, locked: f } = t,
    a = new Set(Array.from(f.keys(), (r) => r.name)),
    y = new Set(a),
    m = Object.create(null),
    l = 0,
    S = 0;
  for (let r of e) {
    if (y.has(r.name)) continue;
    y.add(r.name);
    let u = vN(n, r.name) ?? "on",
      O = i.get(r.name) ?? "on",
      v = b(r, o) ?? O;
    if (r.loadedFrom === "mcp") {
      if (u === v) continue;
      let p = !1,
        k = u === O ? void 0 : u;
      if (k !== vN(o, r.name) || Object.hasOwn(m, r.name)) (m[r.name] = k), (p = !0);
      for (let c of zBo(r)) {
        if (vN(o, c) === void 0) continue;
        for (let s of e) {
          if (
            s.name === r.name ||
            s.loadedFrom !== "mcp" ||
            !zBo(s).includes(c) ||
            Object.hasOwn(m, s.name)
          )
            continue;
          let h = b(s, o);
          if (
            (a.has(s.name) || (vN(n, s.name) ?? "on") === (h ?? i.get(s.name) ?? "on")) &&
            h !== void 0
          )
            m[s.name] = h;
        }
        (m[c] = void 0), (p = !0);
      }
      if (p) l++;
      S++;
      continue;
    }
    let C = r.loadedFrom === "syncedSkills" ? eHt(r) : void 0;
    if (C != null && vN(o, C) !== void 0 && u !== v) {
      let p = F(r, { skipLocalBareKey: !0 }) ?? "on",
        k = u === p ? void 0 : u;
      if (k !== vN(o, r.name)) m[r.name] = k;
      (m[C] = void 0), l++, S++;
      continue;
    }
    if (r.loadedFrom === "syncedSkills" && u === v) continue;
    let d = u === O ? void 0 : u;
    if (d !== vN(o, r.name)) (m[r.name] = d), l++;
    if (u !== v) S++;
  }
  return { diff: m, writes: l, effectiveChanged: S };
}
export { Ijn, ovi, YQe, yKt, rvi, _Kt, hms, SKt, wKt, awo };
