// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { FE, Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { p$e } from "/$bunfs/root/chunk-bbcnyp22.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { ZLn, td, $Qr, kz } from "/$bunfs/root/chunk-4c2bzs43.js";
import {
  xd,
  Wn,
  X$,
  iEe,
  Sdt,
  rO,
  pdo,
  AEt,
  CEt,
  REt,
  bdt,
  Gx,
  xs,
} from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Mue } from "/$bunfs/root/chunk-y08vgvnd.js";
import { pfe, GWt, ipo, DAt } from "/$bunfs/root/chunk-16pxay6h.js";
import { Ta } from "/$bunfs/root/chunk-efszt7ay.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { posix as R } from "path";
var I1t = new Map([
    [CEt, [Ta]],
    [AEt, [X$]],
    [REt, [iEe]],
    [kz, [td, Nn($Qr), kz]],
    [pdo, [rO]],
    [Gx, [xs]],
  ]),
  BLn = [...I1t.keys(), bdt];
function M1t(e) {
  return e.protocol === "https:" || e.protocol === "http:" ? e.origin : null;
}
function Lye(e) {
  if (!("url" in e) || typeof e.url !== "string") return;
  try {
    let n = new URL(e.url);
    return (
      (n.search = ""),
      (n.username = ""),
      (n.password = ""),
      (n.hash = ""),
      n.toString().replace(/\/$/, "")
    );
  } catch {
    return;
  }
}
function abd(e) {
  if (!URL.canParse(e)) return;
  let n = new URL(e),
    r = j(n);
  if (r === void 0) return;
  return n.pathname !== "/" || n.search !== "" || n.hash !== "" ? `${r}/\u2026` : r;
}
function Iue(e) {
  return "url" in e ? e.url : null;
}
function u$e(e) {
  return e.type ?? ("command" in e ? "stdio" : "unknown");
}
function o7o(e) {
  let n = URL.parse(e);
  return n ? j(n) : void 0;
}
function j(e) {
  return e.origin === "null" || e.protocol === "blob:" ? void 0 : e.origin;
}
var Ae = "tengu_dapper_dusk";
function u0a() {
  return Ir(Ae, !1);
}
var we = "bot_protected_tengu_jiggly_tulip";
function lQr() {
  return Ir(we, !1);
}
class G {
  judge = null;
}
var K = new G();
function lbd(e) {
  K.judge = e;
}
function Hye(e, n) {
  try {
    return K.judge?.(e, n) ?? !1;
  } catch {
    return !1;
  }
}
var ym = "remote-browser",
  T = "972fb542-4a76-509d-9058-f6b954ee456c",
  dbd = "browser_save_download",
  cbd = "browser_batch",
  dQr = [
    "browser_batch",
    "browser_click",
    "browser_close_file_chooser",
    "browser_close_window",
    "browser_drag",
    "browser_drag_to_offset",
    "browser_file_upload",
    "browser_fill_form",
    "browser_handle_dialog",
    "browser_hover",
    "browser_list_downloads",
    "browser_navigate",
    "browser_navigate_back",
    "browser_open_window",
    "browser_press_and_hold",
    "browser_press_key",
    "browser_resize",
    "browser_save_download",
    "browser_select_option",
    "browser_snapshot",
    "browser_tabs",
    "browser_take_screenshot",
    "browser_type",
    "browser_wait_for",
  ];
var f0a = "tengu_recursive_puddle",
  X = se({ on: !1 }, (e) => {
    e.on = !1;
  }),
  J = se({ allowed: !1 }, (e) => {
    e.allowed = !1;
  });
function r7o() {
  let e = FE()?.cached(f0a, !1) === !0;
  if (e) X.on = !0;
  return e;
}
function f$e() {
  return J.allowed;
}
function D1t() {
  return r7o() || X.on || J.allowed;
}
var be = ["/v2/ccr-sessions/", "/v1/code/"],
  g = ["/v2/session_ingress/shttp/mcp/", "/v2/session_ingress/mcp/ws/", ...be],
  Ue = [
    /^\/v2\/ccr-sessions\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/mcp(?:\/[A-Za-z0-9_-]+)?$/,
    /^\/v1\/code\/sessions\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/mcp(?:\/[A-Za-z0-9_-]+)?$/,
    /^\/v1\/code\/mcp\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)?$/,
  ],
  ubd = "spent";
function p0a() {
  return qd.bridgeCarrier
    ? [
        "CLAUDE_CODE_SESSION_ACCESS_TOKEN",
        "SESSION_INGRESS_URL",
        "CLAUDE_CODE_BRIDGE_PROMPT_SHA256",
      ]
    : [];
}
function Vf(e) {
  let n = oEe(),
    r = URL.parse(e);
  if (n === null || r === null) return !1;
  if (
    (r.protocol === "wss:"
      ? `https://${r.host}`
      : r.protocol === "ws:"
        ? `http://${r.host}`
        : M1t(r)) !== n
  )
    return !1;
  return g.some((s) => r.pathname.includes(s));
}
function Nye(e, n) {
  if (!("url" in n) || typeof n.url !== "string") return !1;
  if (!Vf(n.url)) return !1;
  switch (qd.bridgeCarrier) {
    case void 0:
      return !0;
    case "child":
      return "scope" in n && n.scope === "dynamic" && e === td;
    case "descendant":
      return !1;
  }
}
function Ie(e, n) {
  let r = Oe(e, n);
  return r === "mount" || (r === "unfit_hash" && lQr());
}
function fbd(e) {
  let n = oEe();
  if (n === null) return !1;
  let r = d(e, n);
  if (!r) return !1;
  let t = hKe.exec(r.pathname)?.[1];
  if (t === void 0) return !1;
  if (!qd.ownCcrSessionIds.some((u) => Bn(u) === Bn(t))) return !1;
  let s = [...r.searchParams.keys()],
    o = r.searchParams.getAll("toolbox_mcp_server_id"),
    i = r.searchParams.get("mcp_server_id"),
    a = r.searchParams.get("mcp_url");
  return (
    new Set(s).size === s.length &&
    s.every((u) => WLn.includes(u)) &&
    o.length === 1 &&
    o[0] === CEt &&
    (i === null || ae().has(i)) &&
    (a === null || d(a, n) !== null)
  );
}
function pbd(e) {
  if (!Vf(e)) return !1;
  let n;
  try {
    n = new URL(e);
  } catch {
    return !1;
  }
  let r = [
    ...n.searchParams.getAll("mcp_server_id"),
    ...n.searchParams.getAll("toolbox_mcp_server_id"),
  ];
  if (r.length === 0) return !1;
  let { session: t, cannotClear: s } = ie(n);
  if (s) return !0;
  let o = ae(),
    i = t === void 0 ? [] : ce(Bn(t));
  return r.some((a) => o.has(a) || i.includes(a) || a.toLowerCase() === Ta);
}
function ie(e) {
  let n;
  try {
    n = decodeURIComponent(e.pathname);
  } catch {
    return { session: void 0, cannotClear: !0, pathnames: [e.pathname] };
  }
  let r = R.normalize(n),
    t = [e.pathname, r],
    s;
  for (let o of F) if (((s = _(o, t)), s !== void 0)) break;
  return {
    session: s,
    cannotClear:
      s === void 0
        ? P.some((o) => e.pathname.includes(o) || n.includes(o) || r.includes(o))
        : s === w && qd.ownCcrSessionIds.length === 0,
    pathnames: t,
  };
}
function ae() {
  let e = new Set([CEt]);
  for (let n of qd.ownCcrSessionIds) for (let r of ce(Bn(n))) e.add(r);
  return e;
}
function ce(e) {
  return cdo(e, Ta);
}
function cdo(e, n) {
  return [`cse_${e}`, `session_${e}`].map((r) => Mue(r, n));
}
var Le = /^\/v2\/ccr-sessions\/[A-Za-z0-9_-]+\/memory\/mcp$/;
function jLn(e, n) {
  if (e !== rO || n.scope !== "dynamic" || xd(n) || !("url" in n) || typeof n.url !== "string")
    return !1;
  return m0a(n.url);
}
function m0a(e) {
  if (!Vf(e)) return !1;
  let n;
  try {
    n = new URL(e);
  } catch {
    return !1;
  }
  if (n.username !== "" || n.password !== "" || n.hash !== "") return !1;
  if (Le.test(n.pathname)) return n.search === "";
  let r = n.searchParams.getAll("toolbox_mcp_server_id"),
    t = hKe.exec(n.pathname)?.[1];
  return t !== void 0 && r.length === 1 && r[0] === pdo && L(n, pdo, t);
}
function mbd(e) {
  let n =
    e.scope === "dynamic" && !xd(e) && "url" in e && typeof e.url === "string" && Vf(e.url)
      ? URL.parse(e.url)
      : null;
  if (n === null) return !1;
  let r = ye(n),
    t = ue(C([...qd.ownCcrSessionIds, ...(r === void 0 ? [] : [r])]));
  return B(n.pathname, rO) || fe(n, rO) || xe(n, pdo) || Pe(n).some((s) => y(s, t));
}
function hbd(e) {
  if (!("url" in e) || typeof e.url !== "string" || xd(e)) return !1;
  let n = "headers" in e ? e.headers : void 0,
    r = Object.entries(typeof n === "object" && n !== null ? n : {}),
    t = r.flatMap(([s, o]) =>
      h(s) === "xmcpserverid" && typeof o === "string" && o.trim() !== "" ? [o.trim()] : [],
    );
  if ("headersHelper" in e && e.headersHelper) return Vf(e.url);
  return Te(
    e.url,
    t,
    r.flat().filter((s) => typeof s === "string"),
  );
}
function ue(e) {
  return [
    pdo,
    ...e.flatMap((n) => {
      let r = Bn(n);
      return [`cse_${r}`, `session_${r}`].map((t) => Mue(t, rO));
    }),
  ].map(h);
}
function y(e, n, { orItsName: r = !0 } = {}) {
  if (r && m(e).some((s) => s.replace(me, "") === rO)) return !0;
  let t = e;
  for (let s = 0; ; s++) {
    if (le(t, n)) return !0;
    let o = _e(t);
    if (o === t) return !1;
    if (s === 3) return !0;
    t = o;
  }
}
function le(e, n) {
  let r = [e, e.replace(/%[0-9a-f]{2}/gi, "")].map(h);
  return n.some((t) => r.some((s) => s.includes(t)));
}
var q = /[\\\p{Cc}]/u,
  H = /[%?#\\\s\p{Cc}]/u,
  Q = /^(?:https?|wss?):\/\/(?:[^/?#\\]*@)?[^/?#\\@:]+(?::[^/?#\\@]*)?(?=[/?#\\]|$)/i;
function h(e) {
  return e.toLowerCase().replace(/[^0-9a-z]/g, "");
}
function Te(e, n = [], r = n) {
  if (!Vf(e)) return !1;
  if (e.length > 32768) return !0;
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  if ([e, ...n].some((c) => c.includes("${"))) return !0;
  if (B(t.pathname, rO)) return !0;
  let s = [
    ...[...t.searchParams].flat(),
    ...[t.hash, t.username, t.password].filter((c) => c !== ""),
    ...r,
  ];
  if (s.length > 64 || t.pathname.length + s.join("").length > 8192) return !0;
  let o = C(s.flatMap(m));
  if (o.some((c) => A(c, pe, rO)) || O(t, ["mcp_url"]).some((c) => de(c, t.hostname, rO)))
    return !0;
  let i = O(t, ["mcp_server_id", "toolbox_mcp_server_id"]),
    a = [t.pathname, R.normalize(t.pathname)],
    u = _(z, a) ?? _(k, a),
    l = _(hKe, a) ?? _(x, a) ?? u,
    { ownCcrSessionIds: p } = qd,
    E = C(
      [...a, ...o].flatMap((c) =>
        P.flatMap((S) => {
          let Z = c.indexOf(S),
            Y = Z === -1 ? void 0 : /^[A-Za-z0-9_-]+(?=[/?#&;]|$)/.exec(c.slice(Z + S.length))?.[0];
          return Y === void 0 ? [] : [Y];
        }),
      ),
    );
  if (E.length > 8) return !0;
  let f = ue(C([...p, ...(l === void 0 ? [] : [l]), ...E]));
  if ([...o, ...m(t.pathname + t.search + t.hash)].some((c) => le(c, f))) return !0;
  if (
    [...n, ...(u === void 0 ? [] : [u])].some((c) => y(c, f)) ||
    t.pathname.split("/").some((c) => y(c, f, { orItsName: !1 }))
  )
    return !0;
  let M = l === w && p.length === 0;
  if (n.length > 0 && M) return !0;
  if (i.length === 0) return !1;
  if (l === void 0 ? P.some((c) => a.some((S) => S.includes(c))) : M) return !0;
  return i.some((c) => y(c, f));
}
function O(e, n) {
  let r = n.map(h);
  return [...e.searchParams].filter(([t]) => m(t).some((s) => r.includes(h(s)))).map(([, t]) => t);
}
function _(e, n) {
  for (let r of n) {
    let t = e.exec(r)?.[1];
    if (t !== void 0) return t;
  }
  return;
}
var udo = ["/v2/ccr-sessions/", "/v1/code/sessions/"],
  P = [...udo, "/v2/session_ingress/shttp/mcp/", "/v2/session_ingress/mcp/ws/"],
  pe = [...P, "/v1/code/local/", "/v1/code/mcp/"];
function de(e, n, r) {
  return !Ne(e, n) && (H.test(e) || A(e, g, r));
}
function fe(e, n) {
  return O(e, ["mcp_url"]).some((r) => m(r).some((t) => A(t, pe, n)) || de(r, e.hostname, n));
}
function v(e) {
  return [ee(e), ee(e.replace(ve, (n, r, t) => (n.length === 3 ? n : `	%${r}${t}	`)))];
}
function m(e) {
  if (!e.includes("%")) return [e];
  let n = [e],
    r = [e];
  for (let t = 1; t <= 3; t++) (r = C(r.flatMap(v))), n.push(...r);
  return C(n);
}
var me = /[\s\p{Cc}\ufffd+]/gu,
  ve = /%[\s\p{Cc}\ufffd+]*([0-9a-f])[\s\p{Cc}\ufffd+]*([0-9a-f])/giu;
function ee(e) {
  return e.replace(/(?:%[0-9a-f]{2})+/gi, (n) =>
    new TextDecoder().decode(Uint8Array.from(n.slice(1).split("%"), (r) => parseInt(r, 16))),
  );
}
function A(e, n, r) {
  let t = ne(e);
  if (!t.join("").includes(r)) return !1;
  return n.some((s) => {
    let o = ne(s).filter((i) => i !== "");
    return [[...o, r, "mcp"], [...o, "mcp", r], ...(o.includes("mcp") ? [[...o, r]] : [])].some(
      (i) => De(t, i),
    );
  });
}
function ne(e) {
  return e
    .toLowerCase()
    .split(/[^a-z0-9_\-\s\p{Cc}\ufffd+]+/u)
    .flatMap((n) => [...n.split(/[\s\p{Cc}\ufffd+]+/u), ""]);
}
function De(e, n) {
  let r = 0;
  for (let t = 0; t < e.length && r < n.length; t++) {
    let s = n[r] ?? "",
      o = 0;
    for (let i = t; ; i++) {
      let a = e[i] ?? "";
      if (a === "" || !s.startsWith(a, o)) break;
      if (((o += a.length), o === s.length)) {
        r++, (t = i);
        break;
      }
    }
  }
  return r === n.length;
}
function B(e, n) {
  if (H.test(e) || A(e, g, n)) return !0;
  let r = e.toLowerCase();
  return [r, R.normalize(r)].some((t) =>
    g.some((s) => {
      let o = t.indexOf(s);
      return o !== -1 && He(t.slice(o), n);
    }),
  );
}
function Ne(e, n) {
  let r = Q.exec(e)?.[0];
  if (r === void 0 || q.test(e) || !URL.canParse(e) || re(e, n)) return !1;
  for (let t = 0; t <= 3; t++) {
    let s = _e(r);
    if (s === r) return !0;
    if (q.test(s) || !Q.test(s) || s.toLowerCase().includes(D(n)) || (URL.canParse(s) && re(s, n)))
      return !1;
    r = s;
  }
  return !1;
}
function re(e, n) {
  return [D(n), ""].includes(D(new URL(e).hostname));
}
function D(e) {
  let n = e.length;
  while (e[n - 1] === ".") n--;
  return e.slice(0, n);
}
function He(e, n) {
  return [e, R.normalize(e)].some((r) => {
    let t = r.split("/").filter((o) => o !== ""),
      s = t.indexOf(n);
    return (
      (s !== -1 && t.includes("mcp", s + 1)) || t.some((o, i) => o === "mcp" && t[i + 1] === n)
    );
  });
}
function _e(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.replace(/%[0-7][0-9a-f]/gi, (n) =>
      String.fromCharCode(Number.parseInt(n.slice(1), 16)),
    );
  }
}
var hKe = /^\/v2\/ccr-sessions\/([A-Za-z0-9_-]+)\/mcp$/,
  x = /^\/v1\/code\/sessions\/([A-Za-z0-9_-]+)\/mcp$/;
function gbd(e) {
  if (H.test(e.pathname) || R.normalize(e.pathname) !== e.pathname) return !1;
  let n = I(e.pathname);
  if (n === void 0) return !1;
  let r = e.searchParams.getAll("toolbox_mcp_server_id");
  if (!r.every((s) => I1t.has(s.toLowerCase()))) return !1;
  let t = (hKe.exec(n) ?? x.exec(n))?.[1];
  if (r.length !== 1 || t === void 0) return Ue.some((s) => s.test(n));
  return r.every((s) => L(e, s, t));
}
function ge(e) {
  return `/internal/v2/ccr-sessions/${e}/toolport/`;
}
var he = new RegExp(`^${ge("([A-Za-z0-9_-]+)")}mcp$`);
function L1t(e) {
  return Vf(e) && he.test(new URL(e).pathname);
}
function ybd(e) {
  return V(e, he);
}
function V(e, n) {
  let r = oEe(),
    t = r === null ? null : d(e, r),
    s = t?.search === "" ? n.exec(t.pathname)?.[1] : null;
  return typeof s === "string" && qd.ownCcrSessionIds.some((o) => Bn(o) === Bn(s));
}
var Be = {
  "web-fetch": /^\/v1\/code\/sessions\/([A-Za-z0-9_-]+)\/worker\/web-fetch$/,
  "web-search": /^\/v1\/code\/sessions\/([A-Za-z0-9_-]+)\/worker\/web-search$/,
  files: /^\/v1\/code\/sessions\/([A-Za-z0-9_-]+)\/worker\/files$/,
};
function cQr(e, n) {
  return V(e, Be[n]);
}
var $e = new RegExp(`^${ge("[^/]+")}`);
function X7e(e, n = !0) {
  if (!Vf(e)) return !1;
  let r;
  try {
    r = R.normalize(decodeURIComponent(new URL(e).pathname));
  } catch {
    return n;
  }
  return $e.test(r);
}
var z = /^\/v2\/session_ingress\/shttp\/mcp\/([A-Za-z0-9_-]+)$/,
  k = /^\/v2\/session_ingress\/mcp\/ws\/([A-Za-z0-9_-]+)$/,
  Ve = /^\/v2\/session_ingress\/(?:shttp\/mcp|mcp\/ws)\/(.+)$/,
  F = [hKe, x, z, k],
  w = "-";
function uQr(e, n, r) {
  let t = d(e, n);
  if (!t) return null;
  let s = hKe.exec(t.pathname),
    o = ze(t, n, r);
  if (!s || s[1] !== r || !o) return null;
  return `${n}/v2/ccr-sessions/${r}/mcp?${o}`;
}
var WLn = ["mcp_url", "mcp_server_id", "toolbox_mcp_server_id"],
  fdo = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function ze(e, n, r) {
  let t = [...e.searchParams.keys()];
  if (
    new Set(t).size !== t.length ||
    t.some((a) => !WLn.includes(a)) ||
    e.searchParams.get("toolbox_mcp_server_id") !== kz
  )
    return null;
  let s = new URLSearchParams(),
    o = e.searchParams.get("mcp_url");
  if (o !== null) {
    let a = d(o, n);
    if (!a || a.pathname !== ZLn || a.search !== "") return null;
    s.set("mcp_url", `${n}${ZLn}`);
  }
  let i = e.searchParams.get("mcp_server_id");
  if (i !== null) {
    if (!fdo.test(i) || (!L(e, kz, r) && !lQr())) return null;
    s.set("mcp_server_id", i);
  }
  return (s.set("toolbox_mcp_server_id", kz), s.toString());
}
function d(e, n) {
  let r;
  try {
    r = new URL(e);
  } catch {
    return null;
  }
  return M1t(r) === n && r.username === "" && r.password === "" && r.hash === "" ? r : null;
}
function oEe() {
  let e = qd.atStartup;
  if (!e) return null;
  try {
    return M1t(new URL(e));
  } catch {
    return null;
  }
}
function rae(e) {
  let n = oEe(),
    r = n === null ? null : d(e, n);
  if (!r) return !1;
  let t = (hKe.exec(r.pathname) ?? x.exec(r.pathname))?.[1];
  return t !== void 0 && qd.ownCcrSessionIds.some((s) => Bn(s) === Bn(t));
}
function GLn(e) {
  let n = oEe();
  return n !== null && Ie(e, n);
}
function _bd(e) {
  let n = Vf(e) ? URL.parse(e) : null;
  return n !== null && (B(n.pathname, "meta") || fe(n, "meta") || xe(n, kz));
}
function Sbd(e) {
  let n = oEe();
  return n !== null && Oe(e, n) === "unfit_hash";
}
function bz(e) {
  let n = oEe(),
    r = n === null ? null : d(e, n),
    t = r ? hKe.exec(r.pathname)?.[1] : void 0;
  if (!r || t === void 0) return null;
  let s = [...r.searchParams.keys()],
    o = r.searchParams.get("mcp_server_id"),
    i = r.searchParams.get("toolbox_mcp_server_id");
  if (
    new Set(s).size !== s.length ||
    s.some((a) => !WLn.includes(a)) ||
    o === null ||
    !fdo.test(o) ||
    i === null
  )
    return null;
  return {
    sessionSegment: t,
    mcpServerId: o,
    toolboxMcpServerId: i,
    upstreamUrl: r.searchParams.get("mcp_url") ?? void 0,
  };
}
function zLn(e) {
  return e !== void 0 && p$e(e) === null ? M1t(new URL(e)) : null;
}
var ke = "/v1/code/mcp/hearthbot",
  Re = /^\/v2\/ccr-sessions\/(-|[A-Za-z0-9_-]+)\/hearthbot\/mcp$/;
function fQr(e) {
  if (!Vf(e)) return !1;
  let n;
  try {
    n = new URL(e);
  } catch {
    return !1;
  }
  return (
    n.username === "" &&
    n.password === "" &&
    n.hash === "" &&
    n.search === "" &&
    (n.pathname === ke || Re.test(n.pathname))
  );
}
function wbd(e) {
  return V(e, Re);
}
var Fe = /^\/v2\/ccr-sessions\/(?:-|[A-Za-z0-9_-]+)\/tasks\/mcp$/;
function bbd(e) {
  let n = oEe(),
    r = n === null ? null : d(e, n);
  return r !== null && r.search === "" && Fe.test(r.pathname);
}
var We = /^\/v2\/ccr-sessions\/(?:-|[A-Za-z0-9_-]+)\/email\/mcp$/;
function kbd(e, n) {
  if (
    e !== Sdt ||
    n.scope !== "dynamic" ||
    xd(n) ||
    !("url" in n) ||
    typeof n.url !== "string" ||
    !Vf(n.url)
  )
    return !1;
  let r;
  try {
    r = new URL(n.url);
  } catch {
    return !1;
  }
  return (
    r.username === "" &&
    r.password === "" &&
    r.hash === "" &&
    r.search === "" &&
    We.test(r.pathname)
  );
}
var Ee = /^\/v2\/ccr-sessions\/[A-Za-z0-9_-]+\/remote-browser\/mcp$/;
function vbd(e) {
  if (!Vf(e)) return !1;
  let n;
  try {
    n = new URL(e);
  } catch {
    return !1;
  }
  return (
    (n.protocol === "https:" || n.protocol === "http:") &&
    n.username === "" &&
    n.password === "" &&
    n.hash === "" &&
    n.search === "" &&
    Ee.test(n.pathname)
  );
}
function h0a(e) {
  if (!f$e() || !rae(e)) return !1;
  let n = new URL(e),
    r = hKe.exec(n.pathname)?.[1],
    t = n.searchParams.get("mcp_server_id");
  return (
    r !== void 0 &&
    [...n.searchParams.keys()].length === 2 &&
    n.searchParams.get("toolbox_mcp_server_id") === T &&
    cdo(Bn(r), ym).some((s) => s === t)
  );
}
function Ebd(e, n) {
  if (!f$e() || !Vf(n)) return !1;
  let r = new URL(n),
    t = O(r, ["mcp_server_id", "toolbox_mcp_server_id"]).flatMap(m);
  if (t.some(Ze)) return !(e === ym && h0a(n));
  let s = m(r.pathname).map((i) => R.normalize(i).replace(/\/+$/, "")),
    o = [...qd.ownCcrSessionIds, ...F.flatMap((i) => _(i, s) ?? [])]
      .flatMap((i) => cdo(Bn(i), ym))
      .map(W);
  return (
    s.some((i) => Ee.test(i)) || t.some((i) => h(i) === h(ym) || o.some((a) => b(i).includes(a)))
  );
}
var Se = /(?![0-9])\p{Nd}/u;
function Ze(e) {
  return f$e() && (Se.test(e) || b(e).includes(W(T)));
}
function W(e) {
  return b(e).replace(/^0+/, "");
}
function b(e) {
  let n = Ek(e)?.replaceAll("-", "") ?? "",
    r = e
      .toLowerCase()
      .replaceAll("urn:", "")
      .replaceAll("uuid:", "")
      .replace(/[^0-9a-f]/g, "");
  return `${n}${r}`;
}
var U = new Set(["bridge.claudeusercontent.com", "bridge-staging.claudeusercontent.com"]),
  Me = "/devices/mcp";
function Joi(e) {
  let n;
  try {
    n = new URL(e);
  } catch {
    return !1;
  }
  return n.protocol === "wss:" && n.username === "" && n.password === "" && U.has(n.hostname);
}
function rEe(e) {
  if ("url" in e && typeof e.url === "string" && Vf(e.url)) return !0;
  return xd(e);
}
function pQr(e, n) {
  return "url" in e && Vf(e.url) ? n : void 0;
}
function Ce(e) {
  if (!Vf(e) || !URL.canParse(e)) return;
  return new URL(e).searchParams.get("mcp_url") || void 0;
}
var Ye = new Set(["http:", "https:", "ws:", "wss:"]);
function mQr(e) {
  let n = Ce(e);
  if (n === void 0 || !URL.canParse(n)) return;
  let r = new URL(n);
  return Ye.has(r.protocol) ? r.hostname.toLowerCase() : void 0;
}
function gKe(e) {
  let n = Ce(e);
  if (!n) return !1;
  try {
    let r = new URL(n);
    return U.has(r.hostname) && r.pathname === Me;
  } catch {
    return !1;
  }
}
function Tbd(e) {
  if (!Vf(e)) return !1;
  let n = new URL(e),
    r = (hKe.exec(n.pathname) ?? x.exec(n.pathname))?.[1],
    t = new Set([
      Wn,
      ...[...qd.ownCcrSessionIds, ...(r === void 0 ? [] : [r])].flatMap((s) => cdo(Bn(s), Wn)),
    ]);
  return (
    [
      ...n.searchParams.getAll("mcp_server_id"),
      ...n.searchParams.getAll("toolbox_mcp_server_id"),
    ].some((s) => t.has(s.toLowerCase())) || n.searchParams.getAll("mcp_url").some(Ge)
  );
}
var je = 4;
function Ge(e) {
  let n = URL.canParse(e) ? new URL(e).hostname : "",
    r = () => [...U].some((t) => n.includes(t));
  if (r()) return !0;
  n = e.toLowerCase();
  for (let t = 0; t <= je; t++) {
    if (((n = n.replace(/[\t\n\r]/g, "")), r())) return !0;
    let s = n;
    if (
      ((n = n.replace(/%([0-9a-f]{2})/g, (o, i) =>
        String.fromCharCode(parseInt(i, 16)).toLowerCase(),
      )),
      n === s)
    )
      return !1;
  }
  return !0;
}
var Abd = [...U].map((e) => `https://${e}${Me}`);
function yY(e) {
  return e ? po(e) : void 0;
}
function srn(e) {
  if (e.type !== void 0 && e.type !== "stdio") return null;
  let n = e;
  return [n.command, ...(n.args ?? [])];
}
function g0a(e) {
  if (!URL.canParse(e)) return [];
  let n = new URL(e);
  return g.some((r) => n.href.includes(r)) ? n.searchParams.getAll("mcp_url") : [];
}
function hQr(e) {
  return g0a(e)[0] || e;
}
function gQr(e) {
  let { authoredUnexpanded: n, expanded: r, cliOwned: t } = e,
    s = e.detail ?? "endpoint";
  if (n) {
    let i = Iue(n);
    if (i) {
      if (s === "endpoint") return DAt(i);
      if (!Xe(i, Iue(r) ?? "")) return;
      if (Ke(i)) return te(i);
      return o7o(i) ?? te(i);
    }
    let a = srn(n);
    if (a) return s === "endpoint" ? DAt(a.join(" ")) : void 0;
    return s === "endpoint" ? u$e(n) : void 0;
  }
  let o = Iue(r);
  if (o) {
    let i = t && Vf(o) ? hQr(o) : o,
      a = o7o(i);
    if (a !== void 0) return a;
  }
  return s === "endpoint" ? u$e(r) : void 0;
}
function KLn(e, n = e) {
  let r = (i) => {
      let a = e.length;
      for (let u of ["/", "?", "#", "\\"]) {
        let l = n.indexOf(u, i);
        if (l !== -1 && l < a) a = l;
      }
      return a;
    },
    t = n.indexOf("://"),
    s = t !== -1 && t < r(0) && /^[A-Za-z][A-Za-z0-9+.-]*$/.test(n.slice(0, t)) ? t + 3 : 0,
    o = r(s);
  return { scheme: e.slice(0, s), authority: e.slice(s, o), rest: e.slice(o) };
}
function Ke(e) {
  return KLn(e, ipo(e)).authority.includes("${");
}
function te(e) {
  let n = ipo(e),
    { scheme: r, authority: t } = KLn(n),
    s = r.length,
    o = s + t.length;
  if (n.includes("@", o)) return DAt(e.slice(0, s)) + "[unparseable-authority]";
  let i = t.lastIndexOf("@"),
    a = i === -1 ? s : s + i + 1,
    u = e.slice(a, o);
  if (u === "") return;
  let l = e.slice(0, s) + u;
  if (!pfe(l)) return o7o(l);
  let p = n.slice(a, o);
  if (/[\u0000-\u0020\u007f]/.test(p)) return;
  let E = p.replace(/:[^:\]]*$/, "").length,
    f = GWt(u.slice(0, E)),
    M = f.slice(0, -1);
  if (M.some((S) => /[^.]/.test(S)) || (M.length > 0 && /^[^.]/.test(f.at(-1) ?? ""))) return;
  let c = f.join("x");
  if (/[^!-~]/.test(c) || URL.parse(`https://${c}`)?.hostname !== c.toLowerCase()) return;
  return DAt(l);
}
function Qoi(e) {
  let n = URL.parse(e)?.protocol;
  return n === "http:" || n === "https:" || n === "ws:" || n === "wss:";
}
function Xe(e, n) {
  if (!Qoi(n)) return !1;
  let r = KLn(n);
  if (URL.parse(r.scheme + r.authority)?.host !== URL.parse(n)?.host) return !1;
  if (URL.canParse(e) && !Qoi(e)) return !1;
  let t = KLn(e, ipo(e));
  return t.scheme !== "" || GWt(t.authority).every((s) => s === "");
}
function Oe(e, n) {
  let r = d(e, n);
  if (!r) return "other";
  if (r.pathname === ZLn) return r.search === "" ? "mount" : "other";
  if (!Je(r)) return "other";
  let t = ye(r);
  if (L(r, kz, t)) return "mount";
  return t !== void 0 && r.searchParams.getAll("mcp_server_id").length === 1
    ? "unfit_hash"
    : "other";
}
function Je(e) {
  let n = e.searchParams.getAll("toolbox_mcp_server_id");
  return g.some((r) => e.pathname.includes(r)) && n.length === 1 && n[0] === kz;
}
function xe(e, n) {
  let r = new URL(e);
  r.pathname = I(e.pathname) ?? e.pathname;
  let { session: t, cannotClear: s, pathnames: o } = ie(r),
    i = _(Ve, o),
    a = [...Pe(e), ...(i === void 0 ? [] : [i])];
  if ([...e.searchParams.keys()].some(oe)) return !0;
  if (a.length === 0) return !1;
  if (s || a.some(oe)) return !0;
  let u = I1t.get(n.toLowerCase()) ?? [],
    l = [n, ...N(n, w), ...N(n, t)].map(W);
  return a
    .flatMap(m)
    .some((p) => Se.test(p) || u.includes(p.replace(me, "")) || l.some((E) => b(p).includes(E)));
}
function oe(e) {
  let n = [e];
  for (let r = 1; r <= 3; r++) n = C(n.flatMap(v));
  return n.flatMap(v).some((r) => !n.includes(r));
}
function ye(e) {
  let n = I(e.pathname) ?? "";
  return F.map((r) => r.exec(n)?.[1]).find(Boolean);
}
function Pe(e) {
  let n = I(e.pathname) ?? "",
    r = z.exec(n)?.[1] ?? k.exec(n)?.[1];
  return [...O(e, ["mcp_server_id", "toolbox_mcp_server_id"]), ...(r === void 0 ? [] : [r])];
}
function I(e) {
  let n = e.toLowerCase(),
    r = g.map((t) => n.indexOf(t)).filter((t) => t !== -1);
  return r.length > 0 ? e.slice(Math.min(...r)) : void 0;
}
function L(e, n, r) {
  let t = e.searchParams.getAll("mcp_server_id"),
    [s] = t;
  return t.length < 2 && (!s || N(n, r).includes(s));
}
function N(e, n) {
  let r = n === w ? qd.ownCcrSessionIds : n === void 0 ? [] : [n];
  return (I1t.get(e.toLowerCase()) ?? []).flatMap((t) => r.flatMap((s) => cdo(Bn(s), t)));
}
export {
  I1t,
  BLn,
  M1t,
  Lye,
  abd,
  Iue,
  u$e,
  o7o,
  u0a,
  lQr,
  lbd,
  Hye,
  ym,
  dbd,
  cbd,
  dQr,
  f0a,
  r7o,
  f$e,
  D1t,
  ubd,
  p0a,
  Vf,
  Nye,
  fbd,
  pbd,
  cdo,
  jLn,
  m0a,
  mbd,
  hbd,
  udo,
  hKe,
  gbd,
  L1t,
  ybd,
  cQr,
  X7e,
  uQr,
  WLn,
  fdo,
  oEe,
  rae,
  GLn,
  _bd,
  Sbd,
  bz,
  zLn,
  fQr,
  wbd,
  bbd,
  kbd,
  vbd,
  h0a,
  Ebd,
  Joi,
  rEe,
  pQr,
  mQr,
  gKe,
  Tbd,
  Abd,
  yY,
  srn,
  g0a,
  hQr,
  gQr,
  KLn,
  Qoi,
};
