// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
var xIi = !0;
var yEo = () => Vt("tengu_agents_md_mod", xIi);
function qgr(t, o) {
  let r = new Set([t.path]),
    { path: n, parent: e } = t;
  while (e !== void 0 && !r.has(e)) r.add(e), (n = e), (e = o.get(e)?.parent);
  return n;
}
var JVt = (t) =>
  t.flatMap((o) =>
    o.parts.map((r, n) => ({
      path: r.path,
      kind: "project",
      content: r.content,
      ...(n > 0 && { parent: o.parts[0]?.path ?? r.path }),
    })),
  );
function Wfl(t, o, r) {
  if ((t === "~" || t.startsWith("~/")) && r !== void 0) {
    let e = r.replace(/(?<=.)[\\/]+$/, "");
    return t === "~" ? e : `${e}${l(e)}${t.slice(2)}`;
  }
  return /^(?:[A-Za-z]:)?[\\/]/.test(t) ? t : `${o}${l(o)}${t}`;
}
var l = (t) => (t.includes("\\") ? "\\" : "/");
var o1e = (t) => t.replaceAll("\\", "/").replace(/(?<=.)\/+$/, "");
var Ygr = (t, o) => o1e(t).startsWith(`${o1e(o)}/`);
var PIi = (t, o) => o1e(t.path) === o1e(o);
var OIi = (t) => `Contents of ${t.path}:

${t.content}`;
function Xgr(t, o) {
  let r = new Set(o.map((n) => n.dir));
  return t.filter((n) => !r.has(n.dir));
}
var IIi = (t, o) => [...(t ?? []), ...o.map(OIi)];
var QVt = (t) => t.kind === "project" || t.kind === "local";
function wzn(t) {
  let o = o1e(t),
    r = o.lastIndexOf("/.claude/"),
    n = r === -1 ? o.lastIndexOf("/") : r;
  return n <= 0 ? "/" : o.slice(0, n);
}
function MIi(t, o) {
  let r = new Map(t.map((s) => [s.path, s])),
    n = t.findIndex((s) => QVt(s) && Ygr(wzn(qgr(s, r)), o));
  if (n !== -1) return n;
  let e = t.findLastIndex(QVt);
  if (e !== -1) return e + 1;
  let i = t.findIndex((s) => s.kind === "memory");
  return i === -1 ? t.length : i;
}
var bzn = ["AGENTS.md", ".claude/AGENTS.md"];
var FPt = ["CLAUDE.md", ".claude/CLAUDE.md", "CLAUDE.local.md"];
var Ypn = "main";
var Gfl = ["clear", "compact", "resume"];
function abs(t, o) {
  if (!(QVt(t) && t.parent === void 0 && FPt.some((i) => o1e(t.path).endsWith(`/${i}`)))) return !1;
  let n = wzn(t.path),
    e = o1e(o);
  return n === e || Ygr(e, n);
}
function kzn(t, o) {
  let r = new Set(o.map((i) => o1e(i.path))),
    n = new Set(o.filter(QVt).map((i) => i.content.trim())),
    e = [];
  for (let i of t) {
    let s = o1e(i.path),
      c = i.content.trim();
    if (!(r.has(s) || (c !== "" && n.has(c)))) r.add(s), e.push(i);
  }
  return e;
}
function lbs(t, o) {
  if (o.length === 0) return t;
  let r = [...t],
    n = new Map(o.map((i) => [i.path, i])),
    e = new Map();
  for (let i of o) {
    let s = wzn(qgr(i, n));
    e.set(s, [...(e.get(s) ?? []), i]);
  }
  for (let [i, s] of e) r.splice(MIi(r, i), 0, ...s);
  return r;
}
export {
  xIi,
  yEo,
  qgr,
  JVt,
  Wfl,
  o1e,
  Ygr,
  PIi,
  OIi,
  Xgr,
  IIi,
  QVt,
  wzn,
  MIi,
  bzn,
  FPt,
  Ypn,
  Gfl,
  abs,
  kzn,
  lbs,
};
