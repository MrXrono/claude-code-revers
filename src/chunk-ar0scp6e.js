// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { KD, ME } from "/$bunfs/root/chunk-j1694q4f.js";
import { BS } from "/$bunfs/root/chunk-0y35wvft.js";
import { rs, Yt, ST } from "/$bunfs/root/chunk-0pz3wppe.js";
import { pfe } from "/$bunfs/root/chunk-16pxay6h.js";
import { Um, ge, vd } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Th, PB, Ah } from "/$bunfs/root/chunk-gtkb116k.js";
import { P7s, pro } from "/$bunfs/root/chunk-kbbmkpst.js";
import { rgt, y3i, RMr, DP, RC, $k, iy } from "/$bunfs/root/chunk-80fdvzwc.js";
var g = RMr.filter((e) => e !== "userSettings"),
  i = { projectSettings: ".claude/settings.json", localSettings: ".claude/settings.local.json" },
  a = ".mcp.json",
  d = "tengu_declarative_kitten",
  m = "tengu_encapsulated_magpie";
function u() {
  return ME() && S(m, !0);
}
function f() {
  return `${BS()} (local-scope MCP servers for this project)`;
}
function Xjn() {
  return $k("project", { expandVars: !1, evenIfTurnedOff: S(d, !0) });
}
function xKt(e) {
  if (P7s()) return !1;
  if (pro()) return !0;
  let t = ST.filter((n) => !Yt(n)).map((n) => i[n]);
  if (!Yt("projectSettings")) t.push(a);
  let o = u();
  if (o) t.push(a, f());
  return (e ?? (o ? Ucr() : Jjn())).some((n) => !t.includes(n));
}
function Jjn(e = Ucr()) {
  let t = [...e];
  if (p("project")) t.push(a);
  if (p("local")) t.push(f());
  return t;
}
function l(e, t) {
  if (PB()) return !1;
  let o = t?.extraKnownMarketplaces ?? {};
  return Object.entries(e?.extraKnownMarketplaces ?? {}).some(([r, n]) => {
    if (Object.hasOwn(o, r)) return !1;
    let s = n.source;
    if (s.source === "url")
      return !!s.headersHelper && /^https:\/\//i.test(s.url) && Ah(s) && !_(r, s.url);
    if (s.source === "settings")
      return (
        Ah(s) &&
        !E(r) &&
        s.plugins.some(
          (c) =>
            !!c.headersHelper &&
            typeof c.source === "object" &&
            c.source.source === "archive" &&
            !Th(`${c.name}@${r}`),
        )
      );
    return !1;
  });
}
function _(e, t) {
  let o = rs();
  if (g.some((r) => o.includes(r) && Object.hasOwn(ge(r)?.extraKnownMarketplaces ?? {}, e)))
    return !0;
  return y3i({ source: "url", url: t }, e) !== void 0;
}
function E(e) {
  return Object.hasOwn(DP(), e);
}
function p(e) {
  if ((ME() && !u()) || iy()) return !1;
  let { servers: t } = e === "project" ? Xjn() : $k(e, { expandVars: !1 });
  return Object.entries(t).some(
    ([o, r]) =>
      "headersHelper" in r &&
      !!r.headersHelper &&
      !(e === "project" && rgt(o) === "rejected") &&
      (pfe(r.url) || RC(o, r)),
  );
}
function Ucr() {
  if (KD()) return [];
  let e = [];
  if (!Um() && l(vd("projectSettings"), ge("localSettings"))) e.push(i.projectSettings);
  if (l(vd("localSettings"))) e.push(i.localSettings);
  return e;
}
export { Xjn, xKt, Jjn, Ucr };
