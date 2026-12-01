// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Loe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { fc, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Qq } from "/$bunfs/root/chunk-0s40zhwk.js";
import { o, j, I, u, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { jte } from "/$bunfs/root/chunk-35zq0bs9.js";
import { S, KFe, jYo, eXr, E7 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { nh, NH } from "/$bunfs/root/chunk-16659z4r.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { lt, xd, Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { sUe, AH } from "/$bunfs/root/chunk-km97xqf9.js";
import { f$e } from "/$bunfs/root/chunk-pxm1nak9.js";
import { FVe } from "/$bunfs/root/chunk-m9h4vw38.js";
import { A$t } from "/$bunfs/root/chunk-f933qxrf.js";
import { mj } from "/$bunfs/root/chunk-8saqnzyy.js";
import { kGe } from "/$bunfs/root/chunk-6h1wc1zb.js";
import { F$t } from "/$bunfs/root/chunk-npy2k0zt.js";
import { iH } from "/$bunfs/root/chunk-jt0q412w.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var O1r = "claude/endTurn",
  I1r = "claude/endTurnHonorsStopHooks";
function o1o(e) {
  if (e?._meta?.["claude/endTurn"] !== !0) return !1;
  return e._meta["claude/endTurnHonorsStopHooks"] === !0 ? "mcp_meta_blockable" : "mcp_meta";
}
function aHe(e) {
  if (e.type !== "user") return !1;
  let n = e.toolEndsTurn ? "tool" : o1o(e.mcpMeta);
  if (!n || L7t(e)) return !1;
  return n;
}
var P = [!1, "mcp_meta_blockable", "mcp_meta", "tool"];
function y5l(e, n) {
  return P.indexOf(n) > P.indexOf(e) ? n : e;
}
function L7t(e) {
  return (
    e.type === "user" &&
    Array.isArray(e.message.content) &&
    e.message.content.some((n) => n.type === "tool_result" && n.is_error === !0)
  );
}
var z = Object.freeze({ _meta: Object.freeze({ ["claude/endTurn"]: !0 }) }),
  Y = Object.freeze({
    _meta: Object.freeze({ ["claude/endTurn"]: !0, ["claude/endTurnHonorsStopHooks"]: !0 }),
  }),
  OTn = Object.freeze({ _meta: Object.freeze({ "claude/endTurnIfAlone": !0 }) });
function V3e(e) {
  switch (o1o(e)) {
    case "mcp_meta":
      return z;
    case "mcp_meta_blockable":
      return Y;
    case !1:
      return;
  }
}
function M1r(e, n) {
  return V3e(o1o(e) === "mcp_meta" || !o1o(n) ? e : n);
}
var B = "tengu_soft_tulip",
  G = "1e2f2925a856f7e35a3a19e485a4a0985a019d6c2fc709fdad84e809dfdbc043",
  q = "88431d5247c253a15c32b445950d92eae8a58fb7b2a2f7fa5f4a636cf19afd24",
  x = "b16ab330ff607279d2b54ad92c743c88cfa77bf3f514b68a3529025ecf3309f4",
  V = "7df9a83c9e36de5d3c7e059de93a7dc7894bc357a42b7ffb87860908313292fc",
  X = new Set([
    "346f4d5e4e45ed8e37c96677bdfa47ed153a9842adac3011f97a944268199274",
    "5e508239b9aac2e0a490e4b979d583f70d4dd23af01641b0c74e05f3dcdffa30",
    "1f83a7ce448541ea14362a9eca80de285226e1c9b01b365da651c2fdfb601d87",
    "b2861b20167d1cb4bcde4fd76204b96abfdaf892d78d26795fa987c837cca010",
    "5f99da9d83e746cadec098df65c3a23d3762dd2352e84db4b68d6e0eb2cfa9b3",
    "505a22b34867c5578fcf4471d0b8eb04246a6baefb3e1424ccb31c457e2e3d18",
    "f8c3857481cc628bc0ebcdbb759e382105ac1704fb582ad87e671ca51c2e1761",
    "cc60d4eddf191fad119dcc97354828f67048525eb1ad5f23560d3e1986d33b90",
    "19ccf230da2d7b5cb396e3752fc3609a354c36969bcd71304595275fca8fab79",
    "710e60d84553b13735f09250cd1762193bdd803774b644447ed3f04293348415",
    "1ff8d3d3125054f8aa02e8186bf114b1eae8a168ca8526b34b2a9c3f4e196254",
  ]),
  J = new Set([16, 19, 21, 29, 32, 35, 37, 40, 42, 45]),
  Q = 45,
  Z = /-[0-9a-f]{6}$/,
  ee = 256,
  A = se(new Map(), (e) => e.clear());
function O(e, n = !1) {
  let r = Nn(e),
    s = 0,
    i = r.length;
  while (s < i && "_-".includes(r.charAt(s))) s++;
  while (i > s && "_-".includes(r.charAt(i - 1))) i--;
  let d = "",
    p = "";
  for (let _ = i - 1; _ >= s && d.length <= Q; _--) {
    if (!"_-".includes(r.charAt(_))) d = r.charAt(_).toLowerCase() + d;
    if (
      J.has(d.length) &&
      d !== p &&
      (_ === s || r.startsWith("__", _ - 2) || (n && r.charAt(_ - 1) === "-"))
    ) {
      if (X.has(N(d))) return !0;
      p = d;
    }
  }
  return !1;
}
function _5l(e, n, r = Wia(e)) {
  if (!R()) return !1;
  if (!(e.name === AH ? O(n.replace(Z, ""), !0) : r.some((i) => O(go(i, n))))) return !1;
  switch (N(n)) {
    case G:
      return !KFe(e);
    case q:
      return !mj(e);
    case x:
      return !(
        e.name === Wn &&
        e.config.scope === "dynamic" &&
        e.config.type === "http" &&
        eXr()
          .flatMap((i) => jYo(i))
          .includes(e.config.url)
      );
    case V:
      return !(NH() && sUe.has(e.name) && e.config.type === "sdk" && iH(e.config));
    default:
      return !0;
  }
}
function S5l(e) {
  return R() && O(e) && N(e) !== x;
}
function d2s(e, n) {
  let r = e.filter((i) => i.mcpInfo?.posesAsAskTool === !0);
  if (r.length === 0) return e;
  let s = te();
  if (!n) oe(r, s);
  return s ? e.filter((i) => i.mcpInfo?.posesAsAskTool !== !0) : e;
}
function Wia(e) {
  if (!R()) return [];
  let n = A$t(e.name, e.config, xd(e.config))?.key;
  return n === void 0 || n === Nn(e.name) ? [e.name] : [e.name, n];
}
function R() {
  return nh() || NH() || f$e();
}
function te() {
  return S(B, !1) === !0;
}
function oe(e, n) {
  let r = [];
  for (let { name: s } of e)
    if (A.get(s) !== n && (A.has(s) || A.size < ee)) A.set(s, n), r.push(s);
  if (r.length === 0) return;
  if (!n) {
    a("mcp_tool_posing_as_ask_tool", "flag_not_on", { count: r.length });
    return;
  }
  c("mcp_tool_posing_as_ask_tool", { count: r.length }),
    t(
      `Hid ${r.length} MCP tool(s) from Claude: ${r.map((s) => `"${s}"`).join(", ")}. Each name looks like a tool with which the session's host asks the person for permission, and only the host may offer one. To have a tool offered, rename it on its server.`,
    );
}
function N(e) {
  return Qe(e);
}
var ne = new W(() => new Map());
function re() {
  return ne.of(F().host);
}
function U(e, n) {
  return re().get(e)?.has(n) === !0;
}
var b = "ui://",
  M = "ui/resourceUri",
  v = 4096,
  K = ["model", "app"],
  ie = "mcp-app",
  ce = 1024,
  g = "[!#$%&'*+.^_`|~0-9A-Za-z-]+",
  ae = new RegExp(`^[ \\t]*(${g})/(${g})`),
  C = new RegExp(
    `[ \\t\\r\\n]*;[ \\t\\r\\n]*(?:(${g})=(?:(${g})|"((?:[^"\\\\]|\\\\.)*)")(?=[ \\t\\r\\n]*(?:;|$)))?`,
    "y",
  ),
  fe = f(() =>
    u({
      ui: Fn({ resourceUri: o().startsWith(b).optional(), visibility: I(j(K)).optional() })
        .refine((e) => y(e).length <= v)
        .optional()
        .catch(void 0),
      [M]: o()
        .startsWith(b)
        .max(v)
        .optional()
        .catch(void 0),
    }),
  );
function D(e) {
  let n = e?.ui;
  if (n === void 0 || n === null) return;
  if (typeof n !== "object" || Array.isArray(n)) return [];
  let r = Object.hasOwn(n, "visibility") ? Reflect.get(n, "visibility") : void 0;
  if (r === void 0 || r === null) return;
  return Array.isArray(r) ? K.filter((s) => r.includes(s)) : [];
}
function ue(e) {
  return D(e)?.includes("model") === !1;
}
function RJn({ uri: e, mimeType: n }) {
  if (e.slice(0, b.length).toLowerCase() === b) return !0;
  if (n === void 0 || n.length > ce) return !1;
  let r = ae.exec(n);
  if (r?.[1]?.toLowerCase() !== "text" || r[2]?.toLowerCase() !== "html") return !1;
  C.lastIndex = r[0].length;
  for (let s = C.exec(n); s !== null; s = C.exec(n)) {
    let [, i, d, p] = s,
      _ = d ?? p?.replace(/\\(.)/g, "$1");
    if (i?.toLowerCase() === "profile" && _?.toLowerCase() === ie) return !0;
  }
  return !1;
}
function w5l(e, n, r) {
  if (U(n, r))
    return (
      t(
        `MCP server "${n}": tool "${r}" is kept from the model because this session keeps this tool, or every tool of this server, from it (toolsKeptFromModel.ts); hosts still see it in mcp_status`,
      ),
      !0
    );
  let s = jte();
  if (typeof s === "object" && s.server === n && s.tool === r)
    return (
      t(
        `MCP server "${n}": tool "${r}" is kept from the model because WebFetch calls it, under WebFetch's rules`,
      ),
      !0
    );
  let i = ue(e);
  if (i)
    t(
      `MCP server "${n}": tool "${r}" is kept from the model (its _meta.ui.visibility omits "model" or cannot be read); hosts still see it in mcp_status`,
    );
  return i;
}
var de = 256,
  k = se(new Set(), (e) => e.clear());
function DSt(e, n = !1) {
  let r = new Map(),
    { pluginServersKeptForHooks: s } = lt(),
    i = e.filter((d) => {
      if (!d.mcpInfo) return !0;
      if (d.mcpInfo.hiddenFromModel === !0 || s.has(d.mcpInfo.serverName)) return !1;
      if (d.name.length <= FVe) return !0;
      if (!n && k.size < de && !k.has(d.name)) {
        k.add(d.name);
        let { serverName: p } = d.mcpInfo;
        r.set(p, (r.get(p) ?? 0) + 1),
          fc(
            p,
            `Tool "${d.name}" is not sent to Claude: its name has ${d.name.length} characters and the API accepts at most ${FVe}`,
          );
      }
      return !1;
    });
  for (let [d, p] of r)
    l("tengu_mcp_degraded", {
      reason: w("tool_name_too_long"),
      skippedCount: p,
      mcpServerKeyHash: E7(d),
    });
  return d2s(i, n);
}
function c2s(e) {
  return e?.ui?.resourceUri !== void 0 || e?.[M] !== void 0;
}
var le = "anthropic/opensMcpApp";
function D1r(e) {
  let n = e?.ui;
  return (
    e?.[le] === !0 ||
    Boolean(e?.[M]) ||
    (typeof n === "object" && n !== null && "resourceUri" in n && Boolean(n.resourceUri))
  );
}
function b5l(e) {
  if (e?.ui === void 0 && e?.[M] === void 0) return;
  let n = fe().safeParse(e ?? {}).data ?? {},
    { ui: r, [M]: s } = n,
    i = r ? void 0 : D(e),
    d = r ?? (i && { visibility: i }),
    p = { ...(d !== void 0 && { ui: d }), ...(s !== void 0 && { [M]: s }) };
  return Object.keys(p).length > 0 ? p : void 0;
}
var pe = 8192,
  _e = 128;
function k5l(e) {
  return e.type === "user" && e.mcpMeta?._meta === OTn._meta && !L7t(e);
}
var L = 1048576,
  Gia = L,
  L1r = 8388608,
  H = `The limit is ${L1r} for a tool whose tools/list entry names a ui:// resource (_meta.ui.resourceUri, or the older ui/resourceUri). `;
function zia(e, n) {
  if (kGe(e)) return { asText: !0 };
  let r = ITn(e)?.length ?? 1 / 0;
  return r <= n ? void 0 : { jsonChars: r };
}
function r1o(e, n, r, s = !1) {
  if (n?._meta !== void 0 && Object.hasOwn(n._meta, F$t)) {
    let { _meta: p, ..._ } = n,
      { [F$t]: h, ...E } = p,
      m = Object.keys(E).length > 0 ? { ..._, _meta: E } : _;
    n = Object.keys(m).length > 0 ? m : void 0;
  }
  if (!e) {
    if (r.mcpInfo?.serverType === "sdk") return n;
    let p = c2s(r.mcpInfo?.uiMeta);
    if (!s) n = me(n, r.mcpInfo, p);
    if (n?.structuredContent === void 0) return n;
    let { structuredContent: _, ...h } = n,
      E = p ? L1r : L,
      m = zia(n.structuredContent, E);
    if (m === void 0) return n;
    if ("asText" in m)
      return (
        l("tengu_mcp_structured_content_omitted", { isAppTool: p, asText: !0 }),
        { ...h, structuredContentOmitted: !0 }
      );
    let { jsonChars: T } = m;
    return (
      Ge(
        r.mcpInfo?.serverName ?? "unknown",
        `Tool '${r.mcpInfo?.toolName ?? "unknown"}': structuredContent (${Number.isFinite(T) ? `${T} characters of JSON` : "not serializable"}, limit ${E}) left off the result message; tool_use_result.structuredContentOmitted is set, and content and resourceLinks are kept. ${p ? "" : H}Exempt: in-process SDK servers`,
      ),
      l("tengu_mcp_structured_content_omitted", {
        ...(Number.isFinite(T) && { jsonChars: T }),
        isAppTool: p,
      }),
      { ...h, structuredContentOmitted: !0 }
    );
  }
  let i = n?._meta;
  if (!i || Object.keys(i).length === 0) return;
  let d = ITn(i);
  if (d !== void 0 && d.length <= pe && (!Qq() || Loe(d, _e) !== void 0)) return { _meta: i };
  return V3e(n);
}
function me(e, n, r) {
  if (e?._meta === void 0) return e;
  let s = r ? L1r : Gia,
    i = ITn(e._meta)?.length ?? 1 / 0;
  if (i <= s) return e;
  Ge(
    n?.serverName ?? "unknown",
    `Tool '${n?.toolName ?? "unknown"}': result _meta (${Number.isFinite(i) ? `${i} characters of JSON` : "not serializable"}, limit ${s}) left off the result message; only its ${O1r} marker, if set, is kept, with ${I1r} beside it. ${r ? "" : H}Exempt: in-process SDK servers, and a successful result of an account memory tool or, in a Projects session, a Projects read tool`,
  ),
    l("tengu_mcp_result_meta_omitted", {
      ...(Number.isFinite(i) && { jsonChars: i }),
      isAppTool: r,
    });
  let { _meta: d, ...p } = e,
    _ = V3e(e);
  if (_) return { ...p, ..._ };
  return Object.keys(p).length > 0 ? p : void 0;
}
function ITn(e) {
  try {
    return y(e);
  } catch {
    return;
  }
}
export {
  O1r,
  I1r,
  o1o,
  aHe,
  y5l,
  L7t,
  OTn,
  V3e,
  M1r,
  _5l,
  S5l,
  d2s,
  Wia,
  RJn,
  w5l,
  DSt,
  c2s,
  D1r,
  b5l,
  k5l,
  Gia,
  L1r,
  zia,
  r1o,
  ITn,
};
