// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { P, Xa, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { HWt } from "/$bunfs/root/chunk-m9h4vw38.js";
import { RQr, JLn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { s7o, xbd } from "/$bunfs/root/chunk-y08vgvnd.js";
import { Yrs, Xrs, YWt, Jrs } from "/$bunfs/root/chunk-9vsf23pf.js";
import { _z, hY, Yie, XB, Hon, kJr, vJr, Kf, Q4, _Da, Uon } from "/$bunfs/root/chunk-146dcaqz.js";
import { xg, m4, aE, cPe } from "/$bunfs/root/chunk-brp3xhtz.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { o, x, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { $Z, Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Ewa = 128,
  Twa = 32,
  _e = /^[A-Za-z0-9_.-]{1,128}$/,
  z = 64,
  Te = "\u2800\uD834\uDD59\uD80D\uDC41\uD80D\uDC42\uFFFC",
  U = `${Te}\\p{Cf}\\p{Default_Ignorable_Code_Point}`,
  ve = "\u2026\u22EF\uFE19",
  we = hY.source.replace(/\{2,\}$/, ""),
  Ee = `(?!${we})(?:${Yrs.source})|${Xrs.source}`,
  ue = new RegExp(`^(?:[<>\\\\${ve}]|[${U}]|[^ \\P{Z}]|\\p{C})$`, "u");
function le(e) {
  let n = Array.from(e).length - 1,
    t = "";
  return (r, s) => {
    let i = r === " " && (s === 0 || s === n || t === " ");
    return ((t = r), i);
  };
}
var Pe = new RegExp(`^(?!"|${_z.source})(?:${Ee})$`, "u");
function je(e) {
  let n = le(e),
    t = -1;
  return (r) => (t++, n(r, t) || ue.test(r) || Pe.test(r));
}
var Ie = /^[\p{L}\p{M}\p{N}\p{P}\p{S}\p{Cf} ]+$/u,
  Ke = new RegExp(`^(?![${U}])[\\p{L}\\p{N}\\p{P}\\p{S}](?:.*[^ ${U}\\p{M}])?\\p{M}*$`, "su"),
  He = /\p{Bidi_Control}/u,
  ze = new RegExp(`\\p{M}(?:[${U}]*\\p{M}){8}`, "u"),
  me = new RegExp(`[ ${U}\\p{Mn}\\p{Me}\\p{Variation_Selector}]`, "gu"),
  q =
    ":\u02D0\u02D1\u02F8\u0589\u05C3\u0703\u0704\u0705\u0706\u0707\u0708\u0709\u0903\u0983\u0A03\u0A83\u0B03\u0C03\u0C83\u0D03\u0D83\u0F7F\u1038\u1361\u1365\u1366\u16EC\u17C7\u1803\u1804\u1809\u1B04\u1B82\u205A\u205D\u205E\u2236\u2237\u2806\u2982\u2D42\u2D53\u2D57\uA4FD\uA6F4\uA789\uA881\uA983\uAAF5\uFE13\uFE30\uFE55\uFF1A\uD804\uDC02\uD804\uDC82\uD804\uDD82\uD804\uDF03\uD805\uDC45\uD805\uDCC1\uD805\uDDBE\uD805\uDE3E\uD805\uDEAC\uD806\uDC38\uD806\uDDDF\uD806\uDE39\uD806\uDE97\uD807\uDC3E\uD807\uDD96\uD807\uDF03\uD801\uDF81\uD801\uDF82",
  We = new RegExp(`^host[${q}]`, "iu"),
  Se = "\u05C3\u0703\u0704\u0705\u0706\u0707\u0708\u0709",
  Ge = new RegExp(`^host.*[${Se}]`, "iu"),
  Be = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFE\u{10800}-\u{10FFF}\u{1E800}-\u{1EFFF}]/u,
  Ve = new RegExp(`(?:^|[^a-z])host[${q}]|[${q}]host(?:$|[^a-z])`, "iu"),
  Ye = new RegExp(`^[^\\p{L}]*[${q}]host(?:$|[^a-z])`, "iu"),
  Qe = /[\u0600-\u0605\u06DD\u070F\u0890\u0891\u08E2]/u,
  Ze = new RegExp(`(?![${Se}])[${q}]`, "gu"),
  ae = new RegExp(`["<>\\\\\`${U}${ve}]|${_z.source}|${hY.source}|${Ee}`, "gu"),
  Je = new RegExp(
    `(?<=${we}|${ae.source})\\p{M}+|${YWt.source}|${Jrs.source}\\p{M}*|[^ \\P{Z}]|[\\p{C}\\p{Cn}]|${ae.source}`,
    "gu",
  );
function Xe(e) {
  let n = e.normalize("NFD"),
    t = Be.test(n),
    r = n.replace(me, "");
  return he(r, t) || he(r.replace(Ze, ":").normalize("NFKC").replace(me, ""), t);
}
function he(e, n) {
  return We.test(e) || Ge.test(e) || (n && Ve.test(e)) || Ye.test(e);
}
function Q(e) {
  return e === '"' || e === "\\"
    ? `\\${e}`
    : e
        .split("")
        .map((n) => `\\u${n.charCodeAt(0).toString(16).padStart(4, "0")}`)
        .join("");
}
function Kqr(e) {
  return (
    Array.from(e).length <= z &&
    !e.startsWith(" ") &&
    !e.endsWith(" ") &&
    Ie.test(e) &&
    Ke.test(e) &&
    !He.test(e) &&
    !Qe.test(e) &&
    !ze.test(e) &&
    !Xe(e) &&
    !e.startsWith($Z) &&
    !e.startsWith("mcp__") &&
    ct(e) === null
  );
}
function Mb(e, n) {
  if (typeof e === "string" && Kqr(e)) return Kf(e.replace(ae, Q));
  let t = n?.max ?? z,
    r = e,
    s = !1;
  if (typeof e === "string") ({ text: r, cut: s } = xe(e, je(e), t));
  let i = Kf(Q4(zC(r, { ...n, max: t }).replace(/`/g, "'"))?.replace(/^\p{M}+/u, Q) ?? "?");
  return s ? `${i}\u2026` : i;
}
function pPn(e, n = z) {
  let t = Xa(e, n).replace(Je, Q),
    r = le(t),
    s = -1;
  return Kf(
    Array.from(t)
      .map((i) => (r(i, ++s) ? Q(i) : i))
      .join(""),
  );
}
function fZt(e) {
  return e.declarable !== !1 && Kqr(e.server);
}
var en = ["name", "connector", "id", "display_name"];
function V() {
  return { ok: !1, unresolved: [], internal: [], malformed: [], oversized: [], serverCount: null };
}
function Rce(e) {
  return e !== null && typeof e === "object" && !Array.isArray(e);
}
function Vqr(e) {
  return Ae(e, "rules");
}
function Awa(e) {
  return Ae(e, "scopes");
}
function Cwa(e) {
  return e.every((n) => typeof n === "string" && /^[a-z][a-z0-9_-]{0,31}$/.test(n));
}
function Rwa(e) {
  if (!Rce(e)) return !1;
  let { scopes: n, ...t } = e;
  return Object.keys(t).length === 0 && (n === void 0 || (Array.isArray(n) && Cwa(n)));
}
function Ae(e, n) {
  if (!Rce(e)) return;
  let t = e[n];
  return Array.isArray(t) ? t : void 0;
}
var OYs = /^(?:[A-Za-z0-9_.~:@+-]+|\{self\})(?:\/(?:[A-Za-z0-9_.~:@+-]+|\{self\}))*$/,
  IYs = new Set(["view", "interact", "admin", "owner", "self"]);
function xwa(e) {
  if (!Rce(e)) return !1;
  let { rules: n, wake: t, ...r } = e;
  return (
    Object.keys(r).length === 0 &&
    (n === void 0 || (Array.isArray(n) && Pwa(n))) &&
    (t === void 0 || (Array.isArray(t) && t.every((s) => typeof s === "string" && OYs.test(s))))
  );
}
function Pwa(e) {
  return e.every((n) => {
    if (!Rce(n)) return !1;
    let { path: t, read: r, write: s, ...i } = n;
    return (
      Object.keys(i).length === 0 &&
      typeof t === "string" &&
      (t === "" || OYs.test(t)) &&
      (r === void 0 || (typeof r === "string" && IYs.has(r))) &&
      (s === void 0 || (typeof s === "string" && IYs.has(s)))
    );
  });
}
function W(e) {
  try {
    return Rce(e) ? e : void 0;
  } catch {
    return null;
  }
}
function ke(e) {
  return Array.isArray(e) && e.every((n) => typeof n === "string");
}
function nn(e) {
  return ke(e) ? e : null;
}
function ie(e) {
  return [...e].filter((n) => _e.test(n));
}
function X(e) {
  return ct(e) === null ? e : e.toLowerCase();
}
function Owa(e, n, t, r = {}) {
  let s = e.mcp;
  if (s === void 0) return { ok: !0, caps: e, warnings: [], servers: [], renamed: [] };
  let i = Rce(s) ? s.servers : !1;
  if (i === !1 || (i != null && !Array.isArray(i)))
    return { ...V(), malformed: [{ kind: "not_object" }] };
  if (Rce(s) && s.dynamic !== void 0 && typeof s.dynamic !== "boolean")
    return { ...V(), malformed: [{ kind: "dynamic_not_boolean" }] };
  if (i == null || i.length === 0) {
    if (Rce(s) && bno(s))
      return {
        ok: !0,
        caps: { ...e, mcp: { ...s, servers: [] } },
        warnings: [],
        servers: [],
        renamed: [],
      };
    return { ...V(), malformed: [{ kind: "no_servers" }] };
  }
  let l = new Map(n.map((g) => [X(g.toolPrefix), g])),
    c = new Map(n.map((g) => [g.server, g])),
    d = [],
    m = [],
    a = [],
    b = [],
    y = new Map(),
    A = new Map(),
    k = [],
    T = [];
  for (let [g, h] of i.entries()) {
    let _ = Z(h),
      p = _?.startsWith("host:") ? `host:${HWt(_.slice(5))}` : _;
    if (p === void 0) {
      let v = h !== null && typeof h === "object" ? (en.find((M) => M in h) ?? null) : null;
      a.push({ kind: "entry_shape", index: g, wrongKey: v });
      continue;
    }
    let w = l.get(X(HWt(p))),
      j = Rce(h) ? h.tools : void 0,
      O = nn(j);
    if (j === void 0 || O?.length === 0) {
      let v = w ?? c.get(p);
      a.push({
        kind: "no_tools",
        server: p,
        display: w !== void 0 && fZt(w) ? w.server : null,
        available: ie(v?.toolNames ?? []),
      });
    } else if (O === null) a.push({ kind: "tools_shape", server: p });
    let F = pZt(p),
      J = F === void 0 ? void 0 : l.get(X(F)),
      G = F === void 0 ? null : s7o(F),
      R = null,
      ge = c.get(p);
    if (w !== void 0) {
      if (!fZt(w)) a.push({ kind: "undeclarable_name", server: p, name: w.server });
      else if (ct(p) !== null) a.push({ kind: "known_id", server: p, display: w.server });
      else if (((R = w.server), p !== w.server)) y.set(p, w.server);
    } else if (ge !== void 0)
      if (fZt(ge)) R = p;
      else a.push({ kind: "undeclarable_name", server: p, name: p });
    else if (p.startsWith($Z)) d.push(p);
    else if (p.startsWith("mcp__")) {
      let v = l.get(X(qe(p.slice(5), "__")));
      a.push({ kind: "tool_name", server: p, display: v !== void 0 && fZt(v) ? v.server : null });
    } else if (ct(p) !== null) a.push({ kind: "opaque_id", server: p });
    else if (J !== void 0)
      a.push(
        fZt(J)
          ? { kind: "connector_as_host", server: p, display: J.server }
          : { kind: "undeclarable_name", server: p, name: J.server },
      );
    else if (F !== void 0 && ct(F) !== null) a.push({ kind: "opaque_id", server: p });
    else if (F !== void 0 && r.hostServers === !1) a.push({ kind: "host_unavailable", server: p });
    else if (G !== null) {
      let v = (S) => JLn(S, G) || JLn(qe(`${Nn(S)}__`, "__"), G) || JLn(Ce(S), G),
        M = t.find(v) ?? n.find((S) => v(S.server))?.server;
      if (M === void 0) R = `host:${G}`;
      else a.push({ kind: "local_server_as_first_party", server: p, local: M });
    } else if (xbd(F ?? "")) m.push(p);
    else {
      R = p;
      let v = F === void 0 ? tn(p, n) : void 0;
      if (v !== void 0 && !A.has(p)) A.set(p, v);
    }
    if (R !== null && _ !== p && !y.has(p)) y.set(_ ?? p, R);
    if (R !== null && O !== null && O.length > 0 && Rce(h)) {
      let v = new Set(n.flatMap((S) => (S.server === R && fZt(S) ? (S.toolNames ?? []) : []))),
        M = O;
      if (v.size > 0) {
        M = O.map((D) => {
          if (v.has(D)) return D;
          let B = [...v].filter((Me) => Nn(Me) === D);
          if (B.length !== 1 || B[0] === void 0 || !_e.test(B[0])) return D;
          return (k.push([D, B[0]]), B[0]);
        });
        let S = C(M.filter((D) => !v.has(D)));
        if (S.length > 0 && S.length === C(M).length) {
          a.push({
            kind: "unknown_tools",
            server: p,
            display: p === R ? null : R,
            unknown: S,
            available: ie(v),
          });
          continue;
        }
        if (S.length > 0) T.push({ server: R, unknown: S, known: ie(v) });
      }
      b.push({ ...h, server: R, tools: M });
    }
  }
  if (d.length > 0 || m.length > 0 || a.length > 0)
    return { ...V(), unresolved: d, internal: m, malformed: a };
  let E = [],
    H = new Map();
  for (let g of b) {
    let h = H.get(g.server);
    if (h === void 0) H.set(g.server, { idx: E.length, from: 1 }), E.push(g);
    else {
      h.from++;
      let _ = E[h.idx];
      E[h.idx] = { ..._, tools: C([..._.tools, ...g.tools]) };
    }
  }
  let N = [];
  if (y.size > 0) {
    let g = p4([...y], 8, ([h, _]) => `"${zC(h)}" \u2192 "${Mb(_)}"`).join(", ");
    N.push(
      `resolved ${P(y.size, "a connector name", "connector names")} to the display ${P(y.size, "name")} viewers match \u2014 ${g}; the page must pass exactly ${y.size === 1 ? "that name" : "those names"} to callTool(\u2026) / watchTool(\u2026).`,
    );
  }
  if (A.size > 0) {
    let g = p4([...A], 8, ([h, _]) => `"${Mb(h)}" (closest here: "${Mb(_)}")`).join(", ");
    N.push(
      `no connector in this session is named ${g} \u2014 if the closest name is the one you meant, declare it with exactly that spelling; viewers' connectors are matched by name (ignoring at most letter case and separators), so a name none of them carries works for no viewer.`,
    );
  }
  if (k.length > 0) {
    let g = C(k.map(([h, _]) => `"${Mb(h)}" \u2192 "${Mb(_)}"`));
    N.push(
      `rewrote mcp tool ${P(g.length, "name")} to the upstream ${P(g.length, "spelling")} viewers call \u2014 ${p4(g, 8, (h) => h).join(", ")}; the page must pass exactly ${g.length === 1 ? "that name" : "those names"} to callTool(\u2026) / watchTool(\u2026).`,
    );
  }
  for (let { server: g, unknown: h, known: _ } of T) {
    let p = p4(h, 8, (O) => `"${Mb(O)}"`).join(", "),
      w = h.length === 1 ? "it" : "them",
      j = _.length === 0 ? "" : ` (its tools here: ${p4(_, 12, (O) => `"${Mb(O)}"`).join(", ")})`;
    N.push(
      `connector "${Mb(g)}" has no ${P(h.length, "tool")} named ${p} in this session${j}, so the page's calls to ${w} fail for any viewer whose "${Mb(g)}" lacks ${w} too \u2014 "tools" takes the connector's own top-level tool names; if ${w === "it" ? "that name is" : "those names are"} wrong, fix "tools" and publish again.`,
    );
  }
  let oe = [];
  for (let [g, h] of H) {
    let _ = L(E, h.idx).tools.length,
      p = s7o(pZt(g) ?? "") !== null;
    if (h.from > 1 && !p) {
      let w = Mb(g),
        j = _no(g);
      N.push(
        `${h.from} manifest entries resolve to ${j} "${w}" and were merged into one (${_} ${P(_, "tool")}). A viewer with more than one ${j} named "${w}" gets server_ambiguous on every call until the duplicates are renamed or removed.`,
      );
    }
    if (_ > Ewa) oe.push({ server: g, toolCount: _ });
  }
  let pe = E.length > Twa ? E.length : null;
  if (oe.length > 0 || pe !== null) return { ...V(), oversized: oe, serverCount: pe };
  return {
    ok: !0,
    caps: { ...e, mcp: { ...s, servers: E } },
    warnings: N,
    servers: E.map((g) => g.server),
    renamed: [...y],
  };
}
function Iwa(e, n, t = 8) {
  let r = new Set(n),
    s = new Set(),
    i = [],
    l = /\.(?:callTool|watchTool)\(\s*(?:'([^'\\\n]{1,200})'|"([^"\\\n]{1,200})")\s*,/g;
  for (let c of e)
    for (let d of c.matchAll(l)) {
      let m = d[1] ?? d[2];
      if (r.has(m) || s.has(m)) continue;
      if ((s.add(m), i.push(m), i.length >= t)) return i;
    }
  return i;
}
function ee(e) {
  return e
    .toLowerCase()
    .replace(/[\s\p{Pd}\p{Pc}]+/gu, " ")
    .trim();
}
function tn(e, n) {
  let t = n.filter(fZt),
    r = ee(e);
  if (t.some((a) => ee(a.server) === r)) return;
  let s = (a) => a.replace(/[^\p{L}\p{N}]/gu, ""),
    i = (a) => a.split(/[^\p{L}\p{N}]+/u).filter((b) => b.length >= 3),
    l = s(r);
  if (l.length < 3) return;
  let c = t.find((a) => s(ee(a.server)) === l);
  if (c !== void 0) return c.server;
  let d = i(r),
    m;
  for (let a of t) {
    let b = i(ee(a.server)),
      [y, A] = b.length <= d.length ? [b, d] : [d, b];
    if (y.length > 0 && y.every((k) => A.includes(k)) && (m === void 0 || y.length > m.shared))
      m = { server: a.server, shared: y.length };
  }
  return m?.server;
}
function srd(e, n) {
  return n.filter(([t]) =>
    e.some((r) => [`'${t}'`, `"${t}"`, `\`${t}\``].some((s) => r.includes(s))),
  );
}
function ird(e) {
  let n = e.mcp;
  if (!Le(n)) return [];
  return n.servers.map(Z).filter((t) => t !== void 0 && t.startsWith($Z));
}
function ard(e, n, t) {
  let r = e.mcp,
    s = bno(r) ? [gn] : [];
  if (!Le(r)) return s;
  let i = C(r.servers.map(Z).filter((c) => c !== void 0)),
    l = (c) => t.has(c) && !RQr.has(c) && !n.some((d) => d.toolPrefix === c);
  return i
    .filter((c) => {
      let d = pZt(c);
      if (d !== void 0) {
        let m = s7o(d);
        return m === null ? !l(d) : ![...t].some((a) => s7o(a) === m && l(a));
      }
      return !t.has(c) && !l(Ce(c)) && !n.some((m) => m.server === c && t.has(m.toolPrefix));
    })
    .map((c) => {
      let d = Mb(c);
      return `This page declares ${_no(c)} "${d}" but no successful call to it was observed in this session, so the page is published against an unobserved interface. Check the page's argument names against each tool's input schema if this session has the tool. The result fields the page reads stay unverified unless you can safely make one real call; otherwise tell the user the page's "${d}" integration is unverified.`;
    })
    .concat(s);
}
function Ce(e) {
  return Nn(e).replace(/_+/g, "_").replace(/^_|_$/g, "").slice(0, 64).replace(/_+$/, "");
}
function Z(e) {
  let n = De(e) ? e.server : void 0;
  return typeof n === "string" ? n : void 0;
}
function fne(e) {
  return ce(e) && Object.keys(e).length > 0;
}
function ce(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
function ne(e) {
  let n = sn(e);
  return ce(n) ? n : e;
}
function K(e, n, t) {
  Object.defineProperty(e, n, { value: t, enumerable: !0, writable: !0, configurable: !0 });
}
function Mwa(e, n) {
  let t = ne(e ?? {}),
    r = ne(n ?? {}),
    s = { ...t },
    i = !1,
    l = !1;
  for (let [c, d] of Object.entries(r))
    if (Object.hasOwn(t, c)) l ||= !re(t[c], d);
    else K(s, c, d), (i = !0);
  return { capabilities: i ? s : e, widened: i, conflict: l };
}
var mPn = "0.0.0";
class Re {
  served = void 0;
}
var de = new Ue(() => new Re());
function qqr(e, n) {
  de.of(e).served = n;
}
function lrd(e) {
  return de.peek(e)?.served;
}
function drd(e) {
  de.of(e).served = void 0;
}
var Yqr = "host";
function Xqr(e, n, t) {
  let r = e.features;
  return r !== void 0 && Object.hasOwn(r, n) && Object.hasOwn(r[n] ?? {}, t);
}
var Oe = /^host:([A-Za-z0-9_-]{1,64})$/;
function pZt(e) {
  return Oe.exec(e)?.[1];
}
function _no(e) {
  return pZt(e) === void 0 ? "connector" : "local server";
}
var Dwa = "CLAUDE_ARTIFACT_HOST_GRANT",
  rn = f(() => u({ v: x(1), servers: I(u({ server: o().regex(Oe), tools: I(o()) })) }));
function Sno(e) {
  if (e === void 0) return { kind: "absent" };
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return { kind: "unreadable" };
  }
  let t = rn().safeParse(n);
  if (!t.success) return { kind: "unreadable" };
  let r = new Map();
  for (let s of t.data.servers) {
    let i = r.get(s.server) ?? new Set();
    for (let l of s.tools) i.add(l);
    r.set(s.server, i);
  }
  return { kind: "granted", tools: r };
}
function Y(e) {
  return e.flatMap((n) => {
    let t = Z(n);
    return t === void 0 ? [] : [t];
  });
}
function MYs(e, n) {
  let t = e.mcp;
  if (!Rce(t) || !Array.isArray(t.servers)) return { ok: !0, caps: e, dropped: [], servers: [] };
  let r = t.servers;
  if (n.kind === "absent") return { ok: !0, caps: e, dropped: [], servers: Y(r) };
  let s = C(Y(r).filter((c) => pZt(c) !== void 0));
  if (s.length === 0) return { ok: !0, caps: e, dropped: [], servers: Y(r) };
  if (n.kind === "unreadable") return { ok: !1, refused: s };
  let i = [],
    l = [];
  for (let c of r) {
    let d = Z(c);
    if (d === void 0 || pZt(d) === void 0) {
      l.push(c);
      continue;
    }
    let m = n.tools.get(d);
    if (m === void 0 || !Rce(c)) {
      i.push({ server: d, tool: null });
      continue;
    }
    let a = c.tools;
    if (!ke(a)) {
      i.push({ server: d, tool: null });
      continue;
    }
    let b = a.filter((y) => m.has(y));
    for (let y of a) if (!m.has(y)) i.push({ server: d, tool: y });
    if (b.length > 0) l.push({ ...c, tools: b });
  }
  if (i.length === 0) return { ok: !0, caps: e, dropped: i, servers: Y(r) };
  if (l.length === 0) {
    let { mcp: c, ...d } = e;
    return { ok: !0, caps: d, dropped: i, servers: [] };
  }
  return { ok: !0, caps: { ...e, mcp: { ...t, servers: l } }, dropped: i, servers: Y(l) };
}
var Tke = /^(0|[1-9]\d{0,3})\.(0|[1-9]\d{0,4})\.(0|[1-9]\d{0,5})$/;
function crd(e, n) {
  if (!Tke.test(e) || !Tke.test(n)) return !1;
  let t = e.split(".").map(Number),
    r = n.split(".").map(Number);
  for (let s = 0; s < 3; s++) if (t[s] !== r[s]) return t[s] > r[s];
  return !1;
}
var _ge = /^[a-z][a-z0-9]{0,23}$/;
function dQ(e) {
  return typeof e === "string" && e !== mPn && Tke.test(e) ? e : null;
}
function urd(e, n) {
  if (n.version === mPn) return [];
  let t = new Set(n.capabilities);
  return Object.keys(e).filter((r) => !t.has(r));
}
var cQ = "artifact",
  Ake = "self";
function te(e) {
  let n = aE(e);
  if (n === xg) return;
  if (n !== void 0) {
    let t = n.map((r) => te(r));
    return t.includes(void 0) ? void 0 : `[${t.join(",")}]`;
  }
  if (e !== null && typeof e === "object") {
    let t = e,
      r = Object.keys(t)
        .sort()
        .map((s) => {
          let i = te(t[s]);
          return i === void 0 ? void 0 : `${JSON.stringify(s)}:${i}`;
        });
    return r.includes(void 0) ? void 0 : `{${r.join(",")}}`;
  }
  return JSON.stringify(e) ?? "null";
}
function re(e, n) {
  let t = te(e);
  return t !== void 0 && t === te(n);
}
function Lwa(e) {
  if (!Object.hasOwn(e, cQ)) return e;
  if (Object.hasOwn(e, Ake)) {
    if (!re(e[cQ], e[Ake])) return e;
    let t = {};
    for (let [r, s] of Object.entries(e)) if (r !== cQ) K(t, r, s);
    return t;
  }
  let n = {};
  for (let [t, r] of Object.entries(e)) K(n, t === cQ ? Ake : t, r);
  return n;
}
function sn(e) {
  if (e === null || typeof e !== "object" || Array.isArray(e)) return e;
  let n = e;
  if (!Object.hasOwn(n, Ake)) return e;
  if (Object.hasOwn(n, cQ) && !re(n[cQ], n[Ake])) return e;
  let t = {};
  for (let [r, s] of Object.entries(n)) {
    if (r === Ake) {
      if (!Object.hasOwn(n, cQ)) K(t, cQ, s);
      continue;
    }
    K(t, r, s);
  }
  return t;
}
function frd(e, n) {
  let t = Object.hasOwn(e, cQ),
    r = Object.hasOwn(e, Ake);
  if ((!t && !r) || n.version === mPn) return { caps: e };
  let s = new Set(n.capabilities),
    i = s.has(cQ) ? cQ : s.has(Ake) ? Ake : null;
  if (i === null) return { caps: e };
  if (t && r) {
    if (!re(e[cQ], e[Ake]))
      return {
        errMsg:
          "capabilities declares both `artifact` and `self` \u2014 two " +
          "spellings of the same capability \u2014 with different configs. " +
          "Declare it once (canonically `artifact: {}`).",
      };
  }
  let l = {};
  for (let [c, d] of Object.entries(e)) {
    if (c === cQ || c === Ake) {
      if (!Object.hasOwn(l, i)) K(l, i, d);
      continue;
    }
    K(l, c, d);
  }
  return { caps: l };
}
function UFt(e) {
  return "capabilities" in e ? e.capabilities : void 0;
}
var se = new Set([cQ, Ake, "downloads", "comments", "room", "db", "assets", "user"]);
function DYs(e) {
  return fe(e, se);
}
var on = new Set(["downloads", "room", "db", "assets", "user"]);
function LYs(e) {
  return (
    e !== null &&
    DYs(e) &&
    fe(e, on) &&
    Object.entries(e).every(([n, t]) => {
      if (t === !0) return !0;
      if (!Rce(t)) return !1;
      switch (n) {
        case "db":
          return !("wake" in t) && xwa(t);
        case "user":
          return Rwa(t) && (Awa(t) ?? []).every((r) => r === "profile");
        default:
          return Object.keys(t).length === 0;
      }
    })
  );
}
var $e = new Set([...se, "mcp", "flags"]);
function Hwa(e) {
  return fe(e, $e);
}
function prd(e) {
  return e.every((n) => $e.has(n));
}
function fe(e, n) {
  return e == null || (ce(e) && Object.keys(e).every((t) => n.has(t)));
}
var an = new RegExp(`^${_z.source}$`, "u");
function un(e) {
  return (
    _Da.test(e) &&
    !/^[\p{P}\p{M}]$/u.test(e) &&
    !an.test(e) &&
    !Hon(e.codePointAt(0) ?? 0) &&
    !ue.test(e)
  );
}
function ln(e) {
  let n = Array.from(e).slice(0, z + 1),
    t = n.length,
    r = n.map(un),
    s = n.map((a, b) => r[b] || /^\p{M}$/u.test(a) || Hon(a.codePointAt(0) ?? 0)),
    i = n.map((a, b) => !r[b] && /^[\p{L}\p{N}]$/u.test(a)),
    l = Array(t).fill(!1),
    c = Array(t).fill(!1),
    d = !1;
  for (let a = 0; a < t; a++) (l[a] = d), (d = i[a] || (s[a] && d));
  d = !1;
  for (let a = t - 1; a >= 0; a--) (c[a] = d), (d = i[a] || (s[a] && d));
  let m = new Set();
  for (let a = 0; a < t; a++) if (r[a] && l[a] && c[a]) m.add(a);
  return m;
}
function cn(e) {
  let n = ln(e),
    t = le(e),
    r = "none",
    s = -1;
  return (i) => {
    s++;
    let l = i.codePointAt(0) ?? 0;
    if (t(i, s)) return ((r = "none"), !0);
    if (n.has(s)) return ((r = "none"), !0);
    if (Hon(l)) {
      let c = vJr(l, r);
      return ((r = c.after), !c.rides);
    }
    if (ue.test(i)) return ((r = "none"), !0);
    return ((r = kJr(i)), !1);
  };
}
function xe(e, n, t) {
  let r = [],
    s = 0;
  for (let i of e) {
    let l = n(i) ? Q(i) : i,
      c = l === i ? 1 : l.length;
    if (s + c > t) return { text: r.join(""), cut: !0 };
    r.push(l), (s += c);
  }
  return { text: r.join(""), cut: !1 };
}
function dn(e) {
  let n = e,
    t = !1;
  if (typeof e === "string") ({ text: n, cut: t } = xe(e, cn(e), z));
  let r = Uon((Q4(zC(n, { max: z })) ?? "?").replace(/[;,(){}]/g, " ")).trim() || "?";
  return t ? `${r}\u2026` : r;
}
function HYs(e) {
  if (!e) return "";
  let n = [],
    t = [],
    r;
  for (let [a, b] of Object.entries(e)) {
    let y = a === "mcp" ? Fe(b) : void 0,
      A = a === "mcp" && bno(b);
    if (y === xg) (r = A ? `${wno} + ${m4}` : m4), n.unshift("mcp");
    else if (y !== void 0 && y.length > 0) {
      let k = p4(y, 8, (T) => {
        let E = W(T),
          H = E === null ? xg : aE(E?.tools),
          N = be(H) ?? 0;
        return `${dn(E?.server)}[${H === xg ? "?" : N} ${P(N, "tool")}]`;
      }).join(", ");
      (r = A ? `${wno} + ${k}` : k), n.unshift("mcp");
    } else if (A) (r = wno), n.unshift("mcp");
    else if (se.has(a)) {
      let k = W(b),
        T = k === null ? xg : aE(k?.rules),
        E = be(T);
      t.push(T === void 0 ? a : `${a}[${T === xg ? "?" : E} ${P(E ?? 0, "rule")}]`);
    } else n.push(_ge.test(a) ? a : Ne);
  }
  let s = n.length + t.length;
  if (s === 0) return "";
  let i = [...n, ...t.slice(0, Math.max(0, 8 - n.length))],
    l = s > 8 ? `[${s} total]; ` : "",
    c = l + i.join("; ");
  if (r !== void 0) {
    let a = i.slice(1).join("; "),
      b = a === "" ? "" : "; ",
      y = Math.max(16, 400 - Array.from(l + a + b).length - 6),
      A = Array.from(r),
      k = A.length > y ? A.slice(0, y).join("") + "\u2026" : r;
    c = `${l}mcp: ${k}${b}${a}`;
  }
  let d = Array.from(c);
  return ` (${d.length > 400 ? d.slice(0, 400).join("") + "\u2026" : d.join("")})`;
}
function mrd(e, n) {
  let t = ne(e ?? {}),
    r = Object.keys(ne(n ?? {})).filter((l) => !Object.hasOwn(t, l)),
    s = (l) => (l === "mcp" ? 0 : se.has(l) ? 2 : 1),
    i = r.sort((l, c) => s(l) - s(c)).map((l) => (_ge.test(l) ? l : Ne));
  if (!r.includes("mcp")) {
    if (bno(n?.mcp) && !bno(e?.mcp)) i.unshift(pn);
    else if (mn(e?.mcp, n?.mcp)) i.unshift(fn);
  }
  return i;
}
var Ne = "invalid-name",
  fn = "mcp (more servers or tools)",
  wno = "any connector the viewer approves",
  pn = `mcp (${wno})`,
  gn =
    "This page's connector declaration is dynamic: beyond any servers it lists, the page can ask each viewer for any connector by name at call time, and the viewer approves each at first use. Connectors and tools the page calls without listing them were not checked against this session. Tell the user which connectors and tools the page calls, and that those integrations are unverified unless one real call was made.";
function bno(e) {
  return W(e)?.dynamic === !0;
}
function mn(e, n) {
  if (n === void 0) return !1;
  let t = ye(n);
  if (t === void 0) return !0;
  let r = new Map();
  for (let s of ye(e) ?? []) {
    let i = W(s),
      l = i?.server;
    if (typeof l === "string") r.set(l, new Set(cPe(i?.tools) ?? []));
  }
  return t.some((s) => {
    let i = W(s),
      l = i?.server,
      c = typeof l === "string" ? r.get(l) : void 0,
      d = cPe(i?.tools);
    return c === void 0 || d === void 0 || d.some((m) => !c.has(m));
  });
}
function Fe(e) {
  let n = W(e);
  return n === null ? xg : n === void 0 ? void 0 : aE(n.servers);
}
function ye(e) {
  let n = Fe(e);
  return n === xg ? void 0 : n;
}
function be(e) {
  return e === void 0 || e === xg ? void 0 : e.length;
}
function p4(e, n, t) {
  if (e.length <= n) return e.map(t);
  return [`[${e.length} total]`, ...e.slice(0, n).map(t)];
}
function Le(e) {
  return (
    e != null &&
    typeof e === "object" &&
    "servers" in e &&
    Array.isArray(e.servers) &&
    e.servers.length > 0
  );
}
function zC(e, n) {
  if (typeof e !== "string") return "?";
  let t = n?.max ?? 64,
    r = Array.from(e.slice(0, 2 * t), (s) => (XB(s.codePointAt(0) ?? 0) ? " " : s))
      .slice(0, t)
      .join("")
      .replace(Yie, " ")
      .replace(/\s+/g, " ");
  return r.trim() === "" ? "?" : r;
}
function oVo(e, n) {
  let t = zC(e, { max: n }).replace(Yie, " ").trim();
  return t !== "" && t !== "?" ? t : void 0;
}
export {
  Ewa,
  Twa,
  Kqr,
  Mb,
  pPn,
  fZt,
  Rce,
  Vqr,
  Awa,
  Cwa,
  Rwa,
  OYs,
  IYs,
  xwa,
  Pwa,
  Owa,
  Iwa,
  srd,
  ird,
  ard,
  fne,
  Mwa,
  mPn,
  qqr,
  lrd,
  drd,
  Yqr,
  Xqr,
  pZt,
  _no,
  Dwa,
  Sno,
  MYs,
  Tke,
  crd,
  _ge,
  dQ,
  urd,
  cQ,
  Ake,
  Lwa,
  frd,
  UFt,
  DYs,
  LYs,
  Hwa,
  prd,
  HYs,
  mrd,
  wno,
  bno,
  p4,
  zC,
  oVo,
};
