// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wln } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { We, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { o, ce, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { xd, bdt, PEt, xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Vn, of, Win } from "/$bunfs/root/chunk-km97xqf9.js";
import { H1t } from "/$bunfs/root/chunk-bbcnyp22.js";
import { S, Vt, qMn, UL, eO } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Fge } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { KI } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { ake } from "/$bunfs/root/chunk-2gj2hwj5.js";
import { zx } from "/$bunfs/root/chunk-3az1ma9k.js";
import { KTn } from "/$bunfs/root/chunk-zp3wmh4t.js";
import { V1r, FTn } from "/$bunfs/root/chunk-2bmszkt7.js";
import { pg } from "/$bunfs/root/chunk-f933qxrf.js";
import { oce, Yjo, Xjo, AGr } from "/$bunfs/root/chunk-dwywp4xr.js";
import { KHt } from "/$bunfs/root/chunk-5thebamf.js";
import { Waa, eAn } from "/$bunfs/root/chunk-se706vzb.js";
import { iH } from "/$bunfs/root/chunk-jt0q412w.js";
import { yk } from "/$bunfs/root/chunk-efszt7ay.js";
import { cTe } from "/$bunfs/root/chunk-n6wq2tta.js";
class g {
  loaderSide = null;
  register(e) {
    this.loaderSide = e;
  }
}
var y = new g();
function V6l(e) {
  y.register(e);
}
function p1r() {
  let e = y.loaderSide;
  if (!e)
    throw Error(
      "MCP skill builders not registered \u2014 loadSkillsDir.ts has not been evaluated yet",
    );
  return e;
}
import { isAbsolute as C } from "path";
var sHe = (e, r, n) => ({
    frontmatterAsWritten: e,
    ...(n !== void 0 && { frontmatterProblem: n }),
    ...(r !== void 0 && C(r) && { path: r }),
  }),
  q6l = (e) => ({ frontmatterAsWritten: {}, frontmatterProblem: e });
function TTn(e, r) {
  let n = { copies: new Map(), hasCollided: !1 },
    { frontmatterAsWritten: s, asWrittenProblem: c } = e,
    l,
    d;
  try {
    (l = b(s, n)), (d = c && m(c));
  } catch {
    return sHe({}, r, "could not be scrubbed");
  }
  return n.hasCollided ? sHe({}, r, "has two keys that read the same once scrubbed") : sHe(l, r, d);
}
var m = (e) => eAn(wln(e).replace(/[\u2028\u2029]/g, ""));
function k(e, r) {
  if (typeof e === "string") return m(e);
  if (typeof e !== "object" || e === null) return e;
  let n = r.copies.get(e);
  if (n !== void 0) return n;
  if (!Array.isArray(e)) return b(e, r);
  let s = [];
  r.copies.set(e, s);
  for (let c of e) s.push(k(c, r));
  return s;
}
function b(e, r) {
  let n = {};
  r.copies.set(e, n);
  for (let [s, c] of Object.entries(e)) {
    let l = m(s);
    (r.hasCollided ||= Object.hasOwn(n, l)),
      Object.defineProperty(n, l, {
        value: k(c, r),
        enumerable: !0,
        writable: !0,
        configurable: !0,
      });
  }
  return n;
}
var v = new Map([
    ["/v1/design/mcp", "1537e6f4-1590-5ce6-82db-7db8b963e346"],
    [PEt, bdt],
    ["/v1/claude/test/mcp", "dbe91a49-efd5-52c4-b7b8-79dccffe42c5"],
  ]),
  P = new Map([["https://platform.claude.com/docs/mcp", "b9b3f5f5-35c9-4e39-8913-eeeb74714ffa"]]);
function Jzs(e) {
  let r = e.type === "http" ? URL.parse(e.url) : null;
  if (r === null || r.href !== `https://${r.hostname}${r.pathname}`) return;
  return H1t(r.hostname) ? v.get(r.pathname) : P.get(r.href);
}
function bx(e, r = "") {
  try {
    let { name: n, config: s } = e,
      c = xd(s);
    return (
      FTn({
        serverName: n,
        toolName: r,
        addressRegistryId: Jzs(s),
        serverVouch: V1r(e),
        scope: s.scope,
        source: KI(n, s),
        serverType: s.type ?? "stdio",
        serverId: pg(s),
        ...ake(e),
        pluginSource: s.pluginSource,
        servedForPlugin: KTn(s),
        ...(c && { cliOwned: !0 }),
        ...(qMn(e, r) && { accountMemoryServer: !0 }),
        ...(((c && n === xs) || eO(s)) && { artifactsServer: !0 }),
        ...(yk(n) && UL(s) && { hostedChromeServer: !0 }),
        ...(s.type === "sdk" && iH(s) && { dataFlowServerGiven: s.dataFlowServer }),
        ...("url" in s && zx(s.url) && { anthropicAddress: !0 }),
      }) ?? { type: "unknown" }
    );
  } catch (n) {
    return (i(n), { type: "unknown" });
  }
}
var p = "tengu_official_plugin_prompt_overrides",
  _ = f(() =>
    u({
      server_instructions: o().optional(),
      server_instructions_by_server: Te(o(), o()).optional(),
      tools: Te(o(), o()).optional(),
      search_hints: Te(o(), o()).optional(),
      param_descriptions: Te(o(), Te(o(), o())).optional(),
      prompts: Te(o(), o()).optional(),
      skills: Te(o(), o()).optional(),
    }),
  ),
  w = f(() => Te(o(), ce()));
function EJn(e) {
  if (!e.pluginSource) return;
  let { name: r, marketplace: n } = Vn(e.pluginSource);
  if (!of(n) && !Win(r, n)) return;
  return h(r, S(p, {}));
}
function Y6l(e) {
  if (
    e.type !== "prompt" ||
    e.serverAttribution?.pluginId === void 0 ||
    !Fge(e.serverAttribution.pluginId) ||
    !We()
  )
    return;
  let r = e.pluginInfo?.marketplaceKind;
  if (r !== "anthropic_catalog" && r !== "other_catalog") return;
  return O(h(e.serverAttribution.pluginId, Vt(p, {}))?.skills?.[e.name]);
}
function O(e) {
  return Waa(e)?.trim() || void 0;
}
function h(e, r) {
  let n = w().safeParse(r);
  if (!n.success) {
    t(`${p}: GB payload is not an object; ignoring`, { level: "error" });
    return;
  }
  let s = n.data[e];
  if (s === void 0) return;
  let c = _().safeParse(s);
  if (!c.success) {
    t(`${p}: entry for '${e}' failed schema (${c.error.issues[0]?.message}); using baked-in text`, {
      level: "error",
    });
    return;
  }
  let l = c.data;
  if (Object.keys(l).length === 0) return;
  return {
    ...l,
    server_instructions_by_server: a(l.server_instructions_by_server),
    tools: a(l.tools),
    search_hints: a(l.search_hints),
    param_descriptions: a(l.param_descriptions),
    prompts: a(l.prompts),
    skills: a(l.skills),
  };
}
function a(e) {
  if (e === void 0) return;
  let r = Object.create(null);
  return Object.assign(r, e);
}
function X6l(e, r) {
  if (!e) return;
  let n = e.server_instructions_by_server;
  if (n) {
    let s = cTe(r),
      c = s && n[s.serverName];
    if (c !== void 0) return c;
  }
  return e.server_instructions;
}
function J6l(e, r) {
  if (!r || !e.properties) return e;
  let n = { ...e.properties },
    s = !1;
  for (let [c, l] of Object.entries(r)) {
    let d = n[c];
    if (d !== null && typeof d === "object") (n[c] = { ...d, description: l }), (s = !0);
  }
  if (!s) return e;
  return { ...e, properties: n };
}
async function m1r(e, r, n) {
  let s = r.isolationLatch,
    c = Ct();
  if (c.connectorDownloadsInReach() === "found" || c.connectorDataFromEarlierDownload()) AGr(s);
  if (s !== void 0 && s.current !== "connectors" && oce()) {
    let l = Yjo(e, r, s, n);
    if (l !== null && l !== "connectors") return Xjo(e, r, n, await KHt(Ct()));
  }
  return Xjo(e, r, n);
}
async function e1o(e) {
  let r = e.isolationLatch;
  if (r !== void 0 && r.current !== "connectors" && oce()) return KHt(Ct());
  return;
}
export { V6l, p1r, sHe, q6l, TTn, Jzs, bx, EJn, Y6l, X6l, J6l, m1r, e1o };
