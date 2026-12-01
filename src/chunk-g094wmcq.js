// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { UQ, BQ } from "/$bunfs/root/chunk-51v8sggp.js";
import { Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { T7 } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { mg } from "/$bunfs/root/chunk-71f4rng9.js";
import { Vt, Inn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { R$ } from "/$bunfs/root/chunk-cjbjkwqk.js";
function zI() {
  return C() ?? Vt("tengu_virtual_pancake", _());
}
var P = "inline_paste_blocks_tagged_v1";
function D3r() {
  return (C() ?? Inn("tengu_virtual_pancake", _())) && zI() ? [P] : [];
}
function _() {
  return We() || yu() || R$();
}
function C() {
  return;
}
function L3r(e) {
  let n = new Uint16Array(e.length);
  for (let t = 0; t < e.length; t++) n[t] = e.charCodeAt(t);
  return n;
}
function iTa(e) {
  let n = new Int32Array(e.length);
  for (let t = 1, i = 0; t < e.length; t++) {
    while (i > 0 && e[t] !== e[i]) i = n[i - 1];
    if (e[t] === e[i]) i++;
    n[t] = i;
  }
  return n;
}
var b = 8,
  M = 1024;
function Ven(e) {
  let n,
    t = new Map();
  return (i) => {
    let o = t.get(i);
    if (o !== void 0) return o;
    let l = i.slice(0, b),
      m = i.length > e.length ? -1 : e.indexOf(l);
    if (m === -1) {
      let s = () => -1;
      return (t.set(i, s), s);
    }
    let d = L3r(i),
      h = iTa(d),
      k = d.length - h.at(-1),
      y = [],
      f = [],
      x = (n ??= L3r(e));
    for (let s = m, r = 0; s < x.length; s++) {
      if (r === 0) {
        let u = e.indexOf(l, s);
        if (u === -1) break;
        (s = u + l.length - 1), (r = l.length - 1);
      }
      let g = x[s];
      while (r > 0 && g !== d[r]) r = h[r - 1];
      if (g === d[r]) r++;
      if (r === d.length) {
        let u = s + 1 - d.length,
          p = f.length - 1;
        if (p >= 0 && u - f[p] === k) f[p] = u;
        else y.push(u), f.push(u);
        r = h[r - 1];
      }
    }
    let O = (s) => {
      let r = 0,
        g = f.length;
      while (r < g) {
        let p = (r + g) >> 1;
        if (f[p] < s) r = p + 1;
        else g = p;
      }
      let u = y[r];
      if (u === void 0) return -1;
      return s > u ? u + Math.ceil((s - u) / k) * k : u;
    };
    if (y.length <= M) t.set(i, O);
    return O;
  };
}
function mcd(e, n, t) {
  return e !== void 0 && e.mode === "poll-event" && (e.pollEvent?.wake === !0 || t) && !n;
}
function z7s(e, n) {
  return (
    e === "prompt" ||
    (e === "bash" && n === !0) ||
    e === "orphaned-permission" ||
    e === "task-notification" ||
    e === "poll-event"
  );
}
function cu(e) {
  return e.agentId === at();
}
function Fl(e) {
  return cu(e) && e.passive !== !0 && e.waitsOutStop !== !0;
}
function $3(e) {
  return e.runsAlone === !0 && e.priority === "later" && e.drainOnly !== !0;
}
function Kze(e) {
  return $3(e) || e.waitsOutStop === !0;
}
var hcd = { kind: "task-notification", source: "goal-checkin" };
function B4o(e) {
  return e.origin?.kind === "task-notification" && e.origin.source === "goal-checkin";
}
var gcd = { kind: "task-notification", source: "worker-checkin" };
function qen(e) {
  return (
    e.origin?.kind === "task-notification" &&
    (e.origin.source === "goal-checkin" ||
      e.origin.source === "worker-checkin" ||
      e.origin.source === "shell-checkin")
  );
}
function kat(e) {
  return cu(e) && e.mode === "task-notification";
}
function aie(e) {
  return cu(e) && e.mode === "prompt";
}
function j4o(e) {
  let n = e.queueOrigin ?? e.origin;
  return qen({ origin: n }) ? UQ(n) : n;
}
function aTa(e) {
  return e.queueMode ?? I(j4o(e));
}
function Pro(e) {
  return e.queueSkipAttachments === !0 || aTa(e) === "task-notification" ? !0 : void 0;
}
function S(e) {
  return (
    (e.startsWith("<ide_selection>") && e.endsWith("</ide_selection>")) ||
    (e.startsWith('<terminal name="') && e.endsWith("</terminal>"))
  );
}
function W4o(e, n) {
  if (!T7(e) && !T(e)) return;
  if (!T7(e) || ("text_not_typed" in e && e.text_not_typed === !0)) c("input_text_not_typed");
  else a("input_text_not_typed", "malformed_mark");
  let t = (n?.writtenFiles ?? []).flatMap((i) => (i.inlined ? [] : [i.path]));
  return { textNotTyped: !0, skipSlashCommands: !0, ...(t.length > 0 && { ownFilePaths: t }) };
}
var A = /\n<system-reminder>Message sent at [^<\n]*<\/system-reminder>\s*$/;
function T(e) {
  if (
    !("inline_pastes" in e) ||
    !Array.isArray(e.inline_pastes) ||
    !("message" in e) ||
    typeof e.message !== "object" ||
    e.message === null ||
    !("content" in e.message) ||
    !Array.isArray(e.message.content) ||
    e.message.content.length < 2
  )
    return !1;
  if (e.inline_pastes.some((o) => typeof o !== "string")) return !0;
  let n = e.inline_pastes.flatMap((o) =>
    typeof o === "string" && o.trim().startsWith(">") ? [o.trim()] : [],
  );
  if (n.length === 0) return !1;
  if (e.inline_pastes.length > 100) return !0;
  let t = zI(),
    i = e.message.content.findLastIndex((o) => o?.type === "text");
  return e.message.content.slice(0, Math.max(i, 0)).some((o) => {
    if (o?.type !== "text" || typeof o.text !== "string") return !1;
    let l = o.text.trim(),
      m = o.text.replace(A, "").trim();
    if (S(m)) return !1;
    let d = n.includes(l) || n.includes(m);
    if (d || l.startsWith(">")) return !d || !t;
    let h = Ven(l);
    return n.some((k) => h(k)(0) !== -1);
  });
}
function Oro(e) {
  if (e.handedOff !== !0 && e.textNotTyped !== !0)
    return e.queueSkipSlashCommands === !0 && mg(e.message.content)
      ? { skipSlashCommands: !0 }
      : void 0;
  return {
    textNotTyped: !0,
    noPersonArrived: !0,
    drainOnly: !0,
    ...(e.consent !== void 0 && { consent: !0 }),
    ...(mg(e.message.content) && { skipSlashCommands: !0 }),
  };
}
function vat(e) {
  let n = e.map((t) => t.sentAtMs ?? Date.parse(t.timestamp ?? "")).filter(Number.isFinite);
  return n.length > 0 ? Math.min(...n) : void 0;
}
function I(e) {
  return e?.kind === "task-notification" ? "task-notification" : "prompt";
}
function XOn(e) {
  let { origin: n } = e,
    t =
      n?.kind === "plugin"
        ? n.name
        : typeof n === "object" && n !== null && "plugin" in n
          ? n.plugin
          : void 0;
  return e.scheduledByPlugin ?? t;
}
function G4o(e, n) {
  return XOn(e) === XOn(n);
}
function H3r(e) {
  return e.some(BQ) ? void 0 : e.map(XOn).find((n) => n !== void 0);
}
export {
  zI,
  D3r,
  L3r,
  iTa,
  Ven,
  mcd,
  z7s,
  cu,
  Fl,
  $3,
  Kze,
  hcd,
  B4o,
  gcd,
  qen,
  kat,
  aie,
  j4o,
  aTa,
  Pro,
  W4o,
  Oro,
  vat,
  XOn,
  G4o,
  H3r,
};
