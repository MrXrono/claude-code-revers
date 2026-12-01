// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { TOe, Lu } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { ot, DE } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ac } from "/$bunfs/root/chunk-09sg9z2y.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { dw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { KFt, lba, KP, d8s } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { H_n } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Pvn, NFo } from "/$bunfs/root/chunk-nmxv13n0.js";
import { join as m } from "path";
function c(t) {
  return lo(t) !== null;
}
function uar(t, o, n = "  ") {
  let r = m(ot(), "CLAUDE.md"),
    s = m(o, "CLAUDE.md"),
    i = m(o, ".claude", "CLAUDE.md"),
    p = m(o, "CLAUDE.local.md"),
    f = t.some((e) => e.path === r),
    g = t.some((e) => e.path === s),
    y = [
      ...t.filter((e) => e.type !== "AutoMem" && !H_n(e.path)).map((e) => ({ ...e, exists: !0 })),
      ...(f ? [] : [{ path: r, type: "User", content: "", exists: !1 }]),
      ...(g ? [] : [{ path: s, type: "Project", content: "", exists: !1 }]),
    ],
    h = c(o),
    u = new Map();
  return y.map((e) => {
    let d = jr(e.path),
      a = e.parent ? (u.get(e.parent) ?? 0) + 1 : 0;
    u.set(e.path, a);
    let b = a > 0 ? Ac(n, a - 1) : "",
      l =
        e.type === "User" && e.path === r
          ? "user"
          : e.type === "Project" && e.path === s
            ? "project"
            : a === 0 && e.type === "Project" && e.path === i
              ? "project-alt"
              : a === 0 && e.type === "Local" && e.path === p
                ? "local"
                : "other",
      M =
        l === "user"
          ? "User instructions"
          : l === "project"
            ? "Project instructions"
            : a > 0
              ? `${b}L ${d}`
              : d,
      R =
        e.type === "User"
          ? "Saved in ~/.claude/CLAUDE.md"
          : l === "project"
            ? `${h ? "Checked in at" : "Saved in"} ./CLAUDE.md`
            : e.parent
              ? "@-imported"
              : "";
    return { kind: l, path: e.path, label: M, description: R, exists: e.exists };
  });
}
function far() {
  let t = [{ kind: "auto", path: Lu(), label: "Open auto-memory folder", description: "" }];
  if (TOe() && lba())
    t.push({ kind: "team", path: KP(), label: "Open team memory folder", description: "" });
  return t;
}
function par(t, o = (n) => n) {
  let n = [];
  for (let r of t)
    if (r.memory)
      n.push({
        kind: "agent",
        path: d8s(r.prefixedType ?? r.agentType, r.memory),
        label: `Open ${o(r.agentType)} agent memory`,
        description: `${r.memory} scope`,
      });
  return n;
}
function GXa() {
  let t = NFo();
  if (t === "open" || t === "pending") return t;
  if (t === "account_off" || t === "local_memory_off") {
    let o = Pvn();
    return o === "denied" ? "closed" : o;
  }
  return "closed";
}
function r2t() {
  return KFt();
}
function zXa() {
  return !1;
}
var mar = "can't be turned on here; use a session started outside Claude Code";
function har({ enabled: t, modelDisabled: o, safeMode: n, raiseAllowed: r }) {
  if (o && !t)
    return { status: "unavailable for current model", detail: "", dim: !0, toggleable: !1 };
  if (n)
    return { status: "off in safe mode", detail: `${DE()} to re-enable`, dim: !0, toggleable: !1 };
  if (!t && !r) return { status: "off", detail: mar, dim: !0, toggleable: !1 };
  return { status: t ? "on" : "off", detail: "", dim: !1, toggleable: !o };
}
function gar({
  autoMemoryOn: t,
  enabled: o,
  running: n,
  lastDreamAt: r,
  raiseAllowed: s,
  heldDetail: i,
}) {
  if (!t) return { status: "off while auto-memory is off", detail: "", dim: !0, toggleable: !1 };
  if (i !== void 0) return { status: o ? "on" : "off", detail: i, dim: !0, toggleable: !1 };
  if (!o && !s) return { status: "off", detail: mar, dim: !0, toggleable: !1 };
  let p = n ? "running" : r === null ? "" : r === 0 ? "never" : `last ran ${dw(new Date(r))}`;
  return { status: o ? "on" : "off", detail: p, dim: !1, toggleable: !0 };
}
export { uar, far, par, GXa, r2t, zXa, mar, har, gar };
