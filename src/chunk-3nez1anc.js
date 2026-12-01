// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { sCe } from "/$bunfs/root/chunk-h902kxjr.js";
import { tin } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { vte } from "/$bunfs/root/chunk-pctghnyc.js";
import { T0e } from "/$bunfs/root/chunk-nmxv13n0.js";
import { rQn, sQn } from "/$bunfs/root/chunk-ng8177a5.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function f(t) {
  return t.replace(/^www\./i, "");
}
function oCe(t) {
  if (t.startsWith("[")) {
    let n = t.indexOf("]");
    return n === -1 ? t : t.slice(0, n + 1);
  }
  let e = t.lastIndexOf(":");
  return e === -1 ? t : t.slice(0, e);
}
function GU(t) {
  let e = rQn(t)
      .replace(/\.+(?=$|:)/, "")
      .toLowerCase(),
    n = oCe(e),
    r = e.slice(n.length),
    o = (sQn(n) || n).replace(/\.+$/, "");
  return f(o + r);
}
var d = new RegExp(`^${vte}\\(([^)]+)\\)$`);
function $le(t) {
  let e = new Set(),
    n = [],
    r = new Set(),
    o = new Map();
  return (
    c(t.alwaysDenyRules, r, o),
    c(t.alwaysAllowRules, e, o, n, r),
    { allowed: e, denied: r, allowedRaw: n, sourceOf: o }
  );
}
function ZEr(t, e) {
  return t.has(e) || t.has(oCe(e));
}
function rCe(t, e) {
  let n = GU(e);
  if (!ZEr(t.denied, n)) return;
  return {
    behavior: "deny",
    message: `Claude in Chrome is denied on ${e}.`,
    decisionReason: {
      type: "rule",
      rule: {
        source: t.sourceOf.get(n) ?? t.sourceOf.get(oCe(n)) ?? "session",
        ruleBehavior: "deny",
        ruleValue: { toolName: vte, ruleContent: e },
      },
    },
  };
}
function c(t, e, n, r, o) {
  for (let [i, s] of Object.entries(t))
    for (let l of s ?? []) {
      let a = d.exec(l);
      if (a?.[1]) {
        let u = GU(a[1]);
        if (o && ZEr(o, u)) continue;
        if (!e.has(u)) e.add(u), n.set(u, i), r?.push(a[1]);
      }
    }
}
function Vgn(t) {
  return ["back", "forward"].includes(t.trim().toLowerCase());
}
var p = /^(?:https?|wss?|ftp|file)\.*(?=[\\?#]|$)/i;
function qgn(t) {
  let e = t.replace(/[\t\n\r]/g, "").replace(/^[\u0000-\u0020]+|[\u0000-\u0020]+$/g, ""),
    n;
  try {
    if (((n = new URL(e)), n.protocol !== "http:" && n.protocol !== "https:")) {
      if (!/^(localhost|[a-z0-9-]+\.[a-z0-9.-]+):\d+(?=$|[/?#])/i.test(e)) return;
      n = void 0;
    }
  } catch {}
  if (!n) {
    if (/^[^/\\?#]*:(?=$|[/\\?#])/.test(e)) return;
    try {
      n = new URL(`https://${e}`);
    } catch {
      return;
    }
    if (p.test(tin(e))) return;
  }
  if (!n.host || n.username || n.password) return;
  return { host: n.host, url: n.href };
}
function iqn(t) {
  let e = new URL(t.url);
  return e.protocol === "http:" && e.port === "" ? `${e.host}:80` : e.host;
}
function tLe(t) {
  let e = qgn(t);
  return e && { ...e, host: iqn(e) };
}
function yRs(t) {
  if (!Array.isArray(t.actions)) return [];
  let e = [];
  for (let n of t.actions) {
    if (!k(n)) continue;
    let r = k(n.input) ? n.input : {};
    if (n.name === "browser_batch") {
      let s = yRs(r);
      if (s === "unvettable") return s;
      e.push(...s);
      continue;
    }
    if (n.name !== "navigate" || typeof r.url !== "string") continue;
    let o = r.url.trim().toLowerCase();
    if (o === "back" || o === "forward") continue;
    let i = qgn(r.url);
    if (!i) return "unvettable";
    e.push(i.host, iqn(i));
  }
  return e;
}
function aqn(t) {
  if (!Array.isArray(t.actions)) return;
  for (let e of t.actions) {
    if (!k(e) || typeof e.name !== "string") continue;
    let n = k(e.input) ? e.input : {};
    if (sCe.has(e.name) && T0e(e.name, n)) continue;
    if (
      e.name === "navigate" &&
      typeof n.url === "string" &&
      (n.url.trim().toLowerCase() === "back" || n.url.trim().toLowerCase() === "forward")
    )
      continue;
    if ((e.name === "navigate" && typeof n.url === "string") || typeof n.tabId === "number")
      return { toolName: e.name, input: n };
  }
  return;
}
export { oCe, GU, $le, ZEr, rCe, Vgn, qgn, iqn, tLe, yRs, aqn };
