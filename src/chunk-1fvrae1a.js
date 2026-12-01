// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { RBa, _Ad, Cae, wAd } from "/$bunfs/root/chunk-789n3rpq.js";
function sdt(t) {
  return `${(t / 1000).toFixed(1)}s`;
}
function Mn(t, e) {
  if (t < 60000) {
    if (t === 0) return "0s";
    if (t < 1) return `${(t / 1000).toFixed(1)}s`;
    return `${Math.floor(t / 1000).toString()}s`;
  }
  let n = Math.floor(t / 86400000),
    r = Math.floor((t % 86400000) / 3600000),
    o = Math.floor((t % 3600000) / 60000),
    i = Math.round((t % 60000) / 1000);
  if (i === 60) (i = 0), o++;
  if (o === 60) (o = 0), r++;
  if (r === 24) (r = 0), n++;
  let u = e?.hideTrailingZeros;
  if (e?.mostSignificantOnly) {
    if (n > 0) return `${n}d`;
    if (r > 0) return `${r}h`;
    if (o > 0) return `${o}m`;
    return `${i}s`;
  }
  if (n > 0) {
    if (u && r === 0 && o === 0) return `${n}d`;
    if (u && o === 0) return `${n}d ${r}h`;
    return `${n}d ${r}h ${o}m`;
  }
  if (r > 0) {
    if (u && o === 0 && i === 0) return `${r}h`;
    if (u && i === 0) return `${r}h ${o}m`;
    return `${r}h ${o}m ${i}s`;
  }
  if (o > 0) {
    if (u && i === 0) return `${o}m`;
    return `${o}m ${i}s`;
  }
  return `${i}s`;
}
function lw(t) {
  let e = t >= 60000 ? Math.round(t / 60000) * 60000 : t;
  return Mn(e, { hideTrailingZeros: !0 });
}
function l1t(t) {
  let e = Math.max(0, Math.floor(t / 1000));
  if (e < 60) return `${e}s`;
  let n = Math.floor(e / 60);
  if (n < 60) return `${n}m${String(e % 60).padStart(2, "0")}s`;
  let r = Math.floor(n / 60);
  if (r < 24) return `${r}h${String(n % 60).padStart(2, "0")}m`;
  return `${Math.floor(r / 24)}d${String(r % 24).padStart(2, "0")}h`;
}
var l = { notation: "compact", maximumFractionDigits: 1, minimumFractionDigits: 1 },
  g = { notation: "compact", maximumFractionDigits: 1, minimumFractionDigits: 0 };
function Nu(t) {
  let e = typeof t === "number" ? t : Number.NaN,
    n = e >= 1000;
  return wAd("en-US", n ? l : g)
    .format(e)
    .toLowerCase();
}
function Fr(t) {
  return Nu(t).replace(".0", "");
}
function gJr(t, e = 4) {
  return `$${t > 0.5 ? S(t, 100).toFixed(2) : t.toFixed(e)}`;
}
function S(t, e) {
  return Math.round(t * e) / e;
}
var $Ma = "costs may be inaccurate due to usage of unknown models",
  UMa = "at your organization's configured rates";
function BMa(t) {
  return (
    `${Nu(t.inputTokens)} input, ${Nu(t.outputTokens)} output, ${Nu(t.cacheReadInputTokens)} cache read, ${Nu(t.cacheCreationInputTokens)} cache write` +
    (t.webSearchRequests > 0 ? `, ${Nu(t.webSearchRequests)} web search` : "")
  );
}
function Zne(t) {
  if (t < 20) return "< 20";
  return `~${Fr(Math.round(t / 10) * 10)}`;
}
function kue(t, e = {}) {
  let { style: n = "narrow", numeric: r = "always", maxUnit: o, now: i = new Date() } = e,
    u = t.getTime() - i.getTime(),
    a = Math.trunc(u / 1000),
    f = [
      { unit: "year", seconds: 31536000, shortUnit: "y" },
      { unit: "month", seconds: 2592000, shortUnit: "mo" },
      { unit: "week", seconds: 604800, shortUnit: "w" },
      { unit: "day", seconds: 86400, shortUnit: "d" },
      { unit: "hour", seconds: 3600, shortUnit: "h" },
      { unit: "minute", seconds: 60, shortUnit: "m" },
      { unit: "second", seconds: 1, shortUnit: "s" },
    ],
    d = o ? f.filter((c) => c.seconds <= 86400) : f;
  for (let { unit: c, seconds: h, shortUnit: s } of d)
    if (Math.abs(a) >= h) {
      let m = Math.trunc(a / h);
      if (n === "narrow") return a < 0 ? `${Math.abs(m)}${s} ago` : `in ${m}${s}`;
      return RBa("long", r).format(m, c);
    }
  if (n === "narrow") return a <= 0 ? "0s ago" : "in 0s";
  return RBa(n, "auto").format(0, "second");
}
function dw(t, e = {}) {
  let { now: n = new Date(), ...r } = e;
  if (t > n) return kue(t, { ...r, now: n });
  return kue(t, { ...r, numeric: "always", now: n });
}
function t9o(t) {
  let e =
      t.fileSize !== void 0 ? wn(t.fileSize) : `${t.messageCount} ${P(t.messageCount, "message")}`,
    n = [
      dw(t.modified, { style: "short" }),
      ...(t.isArchived ? ["archived"] : []),
      ...(t.sessionKind === "bg" ? ["bg"] : []),
      ...(t.gitBranch ? [t.gitBranch] : []),
      e,
    ];
  if (t.tag) n.push(`#${t.tag}`);
  if (t.agentSetting) n.push(`@${t.agentSetting}`);
  if (t.prNumber) n.push(t.prRepository ? `${t.prRepository}#${t.prNumber}` : `#${t.prNumber}`);
  return n.join(" \xB7 ");
}
function p(t, e) {
  if (e === void 0) return { minutes: t.getMinutes(), year: t.getFullYear() };
  let n = new Map(
    Cae("en-US", { timeZone: e, year: "numeric", minute: "numeric" })
      .formatToParts(t)
      .map((r) => [r.type, r.value]),
  );
  return { minutes: Number(n.get("minute")), year: Number(n.get("year")) };
}
function K$(t, e = !1, n = !0, r = !1, o) {
  if (!t) return;
  let i = new Date(t * 1000),
    u = new Date(),
    { minutes: a, year: f } = p(i, o),
    d = e || o !== void 0 ? ` (${o ?? _Ad()})` : "",
    c = (i.getTime() - u.getTime()) / 3600000;
  if (r || c > 24) {
    let s = {
      month: "short",
      day: "numeric",
      hour: n ? "numeric" : void 0,
      minute: !n || a === 0 ? void 0 : "2-digit",
      hour12: n ? !0 : void 0,
      timeZone: o,
    };
    if (f !== p(u, o).year) s.year = "numeric";
    return i.toLocaleString("en-US", s).replace(/[ \u202f]([AP]M)/i, (T, b) => b.toLowerCase()) + d;
  }
  return (
    i
      .toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: a === 0 ? void 0 : "2-digit",
        hour12: !0,
        timeZone: o,
      })
      .replace(/[ \u202f]([AP]M)/i, (s, m) => m.toLowerCase()) + d
  );
}
function eEe(t, e = !1, n = !0, r = !1) {
  let o = new Date(t);
  return `${K$(Math.floor(o.getTime() / 1000), e, n, r)}`;
}
function xon(t) {
  return Math.round(t * 1000) / 10;
}
function N7e(t) {
  return Math.min(xon(t), 100);
}
function Yw(t, e = "line") {
  if (t <= 0) return "";
  return `\u2026 +${t} ${P(t, e)}`;
}
function Pon(t) {
  let e = t * 100;
  if (e > 0 && e < 0.05) return "<0.1%";
  return `${e < 0.95 ? Number(e.toFixed(1)) : Math.round(e)}%`;
}
function qie(t, e) {
  if (t <= 0) return "";
  return e === void 0 ? `+${t} more` : `+${t} more ${P(t, e)}`;
}
function d1t(t) {
  return Math.max(1, Math.round(t / 1000));
}
export {
  sdt,
  Mn,
  lw,
  l1t,
  Nu,
  Fr,
  gJr,
  $Ma,
  UMa,
  BMa,
  Zne,
  kue,
  dw,
  t9o,
  K$,
  eEe,
  xon,
  N7e,
  Yw,
  Pon,
  qie,
  d1t,
};
