// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b$n, Gp, ele, HV, Oqa, _u, yqe } from "/$bunfs/root/chunk-j1694q4f.js";
import { Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { BXe } from "/$bunfs/root/chunk-0pz3wppe.js";
import { y, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { DL, hOe, Gc, on } from "/$bunfs/root/chunk-jcvt2azr.js";
import { n_ } from "/$bunfs/root/chunk-16659z4r.js";
import { by, sle, hC } from "/$bunfs/root/chunk-4ja1j94k.js";
import { Yf, yrs } from "/$bunfs/root/chunk-hh04f5zh.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Rxe, JXt } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { wTo } from "/$bunfs/root/chunk-s01ey4sh.js";
import { Lze } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { RQ, dro, Len } from "/$bunfs/root/chunk-zrbddt86.js";
import { zIl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { lHn, XKe } from "/$bunfs/root/chunk-wh1zmpmx.js";
import { yUe } from "/$bunfs/root/chunk-h56r03bj.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { resolve as x } from "path";
function hTo() {
  let e = Gp();
  if (e === void 0 || ve() === "mantle") return;
  if (e === null) {
    let o = Gc();
    return hOe() !== void 0 && sle(o) ? o : "default";
  }
  if (!e) return;
  if (DL(on(e))) return;
  if (ele()?.fallbackModel === e) return;
  if (!sle(e)) return;
  return e;
}
function S(e) {
  let o = e.trim().toLowerCase();
  return o === "default" || yUe(o);
}
function lml() {
  return HV().includes("--restricted");
}
function RDe(e, o, { carryModel: r = !0 } = {}) {
  let n = l(e.additionalWorkingDirectories, ["cliArg"]),
    i = [],
    d,
    a = HV();
  for (let t = 0; t < a.length; t++) {
    let s = a[t];
    if (s === "--add-dir") t++;
    else if (s === "--settings") d = a[++t];
    else if (!r && s === "--fallback-model") {
      let R = (a[t + 1] ?? "")
        .split(",")
        .map((u) => u.trim())
        .filter((u) => S(u));
      if ((t++, R.length > 0)) i.push("--fallback-model", R.join(","));
    } else if (s !== void 0) i.push(s);
  }
  let m = gTo(d, zIl()),
    p = Lze(o),
    g = P(),
    f = hTo(),
    h = f !== void 0 && (r || S(f)) ? f : void 0,
    M = e.isBypassPermissionsModeAvailable && !i.includes("--allow-dangerously-skip-permissions"),
    C = Oqa(),
    A = yqe(),
    c = !1;
  return [
    ...[],
    ...[],
    ...[],
    ...[],
    ...(m === void 0 ? [] : ["--settings", m]),
    ...i,
    ...(A === void 0 ? [] : [A ? "--chrome" : "--no-chrome"]),
    ...(M ? ["--allow-dangerously-skip-permissions"] : []),
    ...n.flatMap((t) => ["--add-dir", t]),
    ...(h !== void 0 && !c ? ["--model", h] : []),
    ...(p !== void 0 ? ["--effort", p] : []),
    ...(g !== void 0 && !c ? ["--fast-mode", g] : []),
    ...(c ? [] : ["--permission-mode", e.mode]),
  ];
}
function gTo(e, o) {
  return e;
}
function P() {
  let e = by("--fast-mode");
  if (e !== "on" && e !== "off") return;
  let o = _u()?.fastMode;
  return typeof o === "boolean" ? (o ? "on" : "off") : e;
}
function ADi(e) {
  let o = Yf([e]);
  return o.length === 1 && o[0] === e && sle(e);
}
function dml(e, o) {
  let r = o.find((n) => n.agentType === e);
  return r?.source === "built-in" && r.tools?.includes("*") === !0;
}
function ire(e, o) {
  let r = new Set(e.alwaysDenyRules.cliArg);
  return [
    ...(o ? [`launch flags: ${wTo}`] : []),
    ...((e.alwaysDenyRules.session ?? []).length > 0 || (e.alwaysAskRules.session ?? []).length > 0
      ? ["permission rules set for this session only"]
      : []),
    ...((e.alwaysAskRules.cliArg ?? []).length > 0
      ? ["ask-before-running rules with no command-line form"]
      : []),
    ...((e.alwaysAllowRules.cliArg ?? []).some((n) => !ADi(n)) ||
    (e.alwaysDenyRules.cliArg ?? []).some((n) => !yrs(n, r) || !sle(n))
      ? ["permission rules a command line cannot carry intact"]
      : []),
    ...(l(e.additionalWorkingDirectories, ["cliArg"]).some((n) => !sle(n))
      ? ["added directories a command line cannot carry intact"]
      : []),
    ...(Rxe()
      ? [
          "where an added directory's skills and plugins are read from, as the app that launched this session chose it",
        ]
      : []),
  ];
}
function xDe(e, o) {
  return [
    ...(e.alwaysAllowRules.cliArg ?? []).flatMap((r) => ["--allowed-tools", r]),
    ...(e.alwaysDenyRules.cliArg ?? []).flatMap((r) => ["--disallowed-tools", r]),
    ...hC("--agent", o.agent),
    ...hC("--agents", o.agents),
    ...hC("--append-system-prompt", o.appendSystemPrompt),
    ...hC("--system-prompt-snapshot", yTo(o.systemPromptSnapshot)),
  ];
}
function yTo(e) {
  return e === void 0 ? void 0 : e ? "on" : "off";
}
function l(e, o) {
  return Array.from(e.values())
    .filter((r) => o.includes(r.source))
    .filter((r) => r.source !== "cliArg" || Len(r.path) || (!RQ() && (!n_() || dro())))
    .filter((r) => !Oa(r.path))
    .map((r) => r.path);
}
function _To(e) {
  return XKe({ ...lHn(HV()).config, addDir: T(e), settingSources: BXe() });
}
function cml(e, o) {
  return [...b(e), ...T(o).flatMap((r) => ["--add-dir", r])];
}
function b(e) {
  let o = [],
    r = !1;
  for (let n of e)
    if (r) r = !1;
    else if (n === "--add-dir") r = !0;
    else o.push(n);
  return o;
}
function T(e) {
  return l(e, ["cliArg"]).filter(sle);
}
function STo(e) {
  let o = new Set([...JXt()].map((r) => D(r).key));
  return l(e, ["session"]).filter((r) => {
    let { key: n, resolves: i } = D(r);
    return sle(r) && !o.has(n) && (i || o.size === 0);
  });
}
function D(e) {
  try {
    let { resolvedPath: o, isCanonical: r } = Ao(re(), x(Dt(e)));
    return { key: b$n(o), resolves: r };
  } catch {
    return { key: b$n(e), resolves: !1 };
  }
}
var CDi = "CLAUDE_RELAUNCH_SESSION_ADD_DIRS";
function ZPt(e) {
  let o = STo(e);
  return o.length > 0 ? { [CDi]: y(o) } : {};
}
function uml(e) {
  let o = [];
  for (let r = 0; r < e.length; r++) {
    let n = L(e, r);
    if (n === "--channels") {
      r++;
      continue;
    }
    if (n.startsWith("--channels=")) continue;
    o.push(n);
  }
  return o;
}
export { hTo, lml, RDe, gTo, ADi, dml, ire, xDe, yTo, _To, cml, STo, CDi, ZPt, uml };
