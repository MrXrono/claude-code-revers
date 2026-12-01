// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qo } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { L_e, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { wm } from "/$bunfs/root/chunk-j1694q4f.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { RTe, D_e, Van } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { HW, Cu, bS, Ier } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { m1, GIe, PVe, Ofo, fZo, Gin, srs } from "/$bunfs/root/chunk-km97xqf9.js";
import { jl, Bi, Uz } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Jx, Pct, hV } from "/$bunfs/root/chunk-92yg74mg.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Y = 262144,
  Z = 32,
  q = 10,
  Q = 500,
  B = [
    ["allowedProviders"],
    ["availableModels"],
    ["availableModelsMatch"],
    ["enforceAvailableModels"],
    ["allowManagedPermissionRulesOnly"],
    ["sandbox", "filesystem", "allowManagedReadPathsOnly"],
    ["sandbox", "network", "allowManagedDomainsOnly"],
    ["sandbox", "enabled"],
    ["sandbox", "credentials"],
    ["allowedMarketplaces"],
    ["strictKnownMarketplaces"],
    ["skipWebFetchPreflight"],
  ],
  ee = /^(?!\s*[\\/]{2})(?=.*\S)[^\u0000-\u001f\u007f-\u009f\u2028\u2029]{1,4096}$/,
  F = [
    ["disabledMcpjsonServers"],
    ["sandbox", "filesystem", "denyRead"],
    ["sandbox", "filesystem", "denyWrite"],
    ["sandbox", "network", "deniedDomains"],
  ],
  ne = new Set([
    "CLAUDE_CODE_DISABLE_AGENT_VIEW",
    "CLAUDE_CODE_DISABLE_ARTIFACT",
    "CLAUDE_CODE_DISABLE_BACKGROUND_TASKS",
    "CLAUDE_CODE_DISABLE_BUNDLED_SKILLS",
    "CLAUDE_CODE_DISABLE_CRON",
    "CLAUDE_CODE_DISABLE_FAST_MODE",
    "CLAUDE_CODE_DISABLE_FEEDBACK_SURVEY",
    "CLAUDE_CODE_DISABLE_WORKFLOWS",
    "DISABLE_BUG_COMMAND",
    "DISABLE_FEEDBACK_COMMAND",
  ]),
  te = new Set([
    "CLAUDE_CODE_ENABLE_TELEMETRY",
    "OTEL_LOG_ASSISTANT_RESPONSES",
    "OTEL_LOG_TOOL_CONTENT",
    "OTEL_LOG_TOOL_DETAILS",
    "OTEL_LOG_USER_PROMPTS",
    "OTEL_RESOURCE_INCLUDE_HOST",
  ]),
  se = new Set([
    "BASH_DEFAULT_TIMEOUT_MS",
    "BASH_MAX_OUTPUT_LENGTH",
    "BASH_MAX_TIMEOUT_MS",
    "CLAUDE_CODE_MAX_OUTPUT_TOKENS",
    "MAX_MCP_OUTPUT_TOKENS",
    "MAX_THINKING_TOKENS",
    "MCP_TIMEOUT",
    "MCP_TOOL_TIMEOUT",
  ]),
  H = /^\d{1,9}$/,
  oe =
    /[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b-\u200f\u2028-\u202e\u2060-\u2069\ud800-\udfff\ufeff\u{e0000}-\u{e007f}]/gu,
  R = [
    ["strictPluginOnlyCustomization"],
    ["permissions", "deny"],
    ["permissions", "ask"],
    ["blockedMarketplaces"],
    ["deniedMcpServers"],
    ["deniedModels"],
    ...F,
  ];
function tdo(n, i, r = Y) {
  if (n === void 0 || n === null) return { settings: i, notApplied: { names: [], more: 0 } };
  if (!k(n) || Pct(n, Z) || (Number.isFinite(r) && Buffer.byteLength(y(n)) > r))
    return { settings: i, notApplied: { names: [], more: 0, unreadable: !0 } };
  let f = Gin(n),
    u = new Set([...Object.keys(f ?? {}), ...HW().map(({ path: e }) => e[0])]),
    A = V(io(n, (e, t) => u.has(t)));
  for (let e of B) if (d(A, e) !== void 0) bS(A, e, void 0);
  let E = hV(A, "claudeCode.settings").settings ?? {},
    c = Jx({}, f, Gin(E), W);
  for (let e of R) if (wm(d(c, e), []) && !wm(d(n, e), [])) bS(c, e, void 0);
  srs(c);
  for (let e of B) bS(c, e, void 0);
  if (Array.isArray(n.companyAnnouncements)) {
    let e = n.companyAnnouncements
      .filter((t) => typeof t === "string")
      .map((t) => [...t.replace(/[\t\n\r]+/g, " ").replace(oe, "")].slice(0, Q).join(""))
      .filter((t) => t.trim() !== "")
      .slice(0, q);
    if (e.length > 0) c.companyAnnouncements = e;
  }
  if (n.includeCoAuthoredBy === !1) c.includeCoAuthoredBy = !1;
  for (let e of ["commit", "pr"])
    if (n.attribution === !1 || Cu(n, ["attribution", e]) === "") bS(c, ["attribution", e], "");
  let S = hV(c, "claudeCode.settings"),
    a = {};
  for (let e of T(c)) {
    let t = d(S.settings, e);
    if (Object.hasOwn(PVe().shape, e[0]) && K(d(c, e), t)) bS(a, e, t);
  }
  for (let e of HW()) {
    let { path: t } = e,
      o = d(a, t),
      l = t.join(".");
    if (
      o !== void 0 &&
      !Array.isArray(o) &&
      !(
        Ier(e, o) &&
        (o === d(n, t) ||
          o === d(E, t) ||
          (l === "allowManagedHooksOnly" && n.disableAllHooks === !0) ||
          (l === "attribution.sessionUrl" && n.attribution === !1))
      )
    )
      bS(a, t, void 0);
  }
  for (let e of [E, a]) {
    let t = e.strictPluginOnlyCustomization;
    if (t !== void 0) {
      let o = C(t === !0 ? GIe : Array.isArray(t) ? t : []).filter((l) => l !== "agents");
      if (o.length > 0) e.strictPluginOnlyCustomization = o;
      else delete e.strictPluginOnlyCustomization;
    }
  }
  for (let e of F) {
    let t = d(a, e),
      o = Array.isArray(t)
        ? t.filter((l) => typeof l === "string" && ee.test(l) && !Qo(l.trim()))
        : [];
    if (Array.isArray(t) && o.length < t.length) bS(a, e, o.length > 0 ? o : void 0);
  }
  if (Cu(a, ["sandbox", "filesystem"]) !== void 0) bS(a, ["sandbox", "filesystem", "disabled"], !1);
  if ((a.allowedMcpServers ?? i.allowedMcpServers) === void 0) delete a.allowManagedMcpServersOnly;
  let _ = {};
  for (let [e, t] of Object.entries(k(n.env) ? n.env : {})) {
    let o = typeof t === "number" || typeof t === "boolean" ? String(t) : t;
    if (
      typeof o === "string" &&
      e === e.toUpperCase() &&
      (Van(e, o) ||
        (((ne.has(e) && Le(o)) || (te.has(e) && ui(o)) || (se.has(e) && H.test(o))) &&
          D_e(e, o) &&
          !RTe(e)))
    )
      _[e] = H.test(o) ? o : Le(o) ? "1" : "0";
  }
  if (Object.keys(_).length > 0) a.env = _;
  let m = ie(a, i),
    { $schema: b, env: O, ...p } = n;
  for (let [e, t] of Object.entries(p))
    if (
      (e === "disableAllHooks" && t === !0 && a.allowManagedHooksOnly) ||
      (e === "attribution" && t === !1)
    )
      delete p[e];
  let { env: U = {}, ...G } = a,
    v = M(p, a, PVe()),
    J = M(G, m, PVe()),
    I = k(O)
      ? Object.keys(O).filter((e) => !Object.hasOwn(U, e) || U[e] !== m.env?.[e])
      : O === void 0
        ? []
        : [""],
    z = new Set(L_e(s)),
    w = I.filter(
      (e) => /^[A-Z][A-Z0-9_]{0,63}$/.test(e) && (RTe(e) || D_e(e, "1") || D_e(e, "0") || z.has(e)),
    ).map((e) => `env.${e}`),
    X = T(n).map((e) => e.join(".")),
    h = Uz(
      C(
        T(a).flatMap((e) => {
          let t = d(a, e);
          if (!wm(t, d(E, e)) || !wm(t, d(m, e))) return [];
          let o = n,
            l = 0;
          while (l < e.length && k(o) && Object.hasOwn(o, L(e, l))) o = o[e[l++]];
          if (
            (l === e.length && K(o, t)) ||
            (e[0] === "attribution" && o === !1) ||
            (e[0] === "strictPluginOnlyCustomization" && o === !0)
          )
            return [];
          let P = !1;
          if (l === e.length && l > 1) {
            let g = PVe();
            for (let j of e) {
              let N = g && fZo(g);
              g = N && Object.hasOwn(N.shape, j) ? N.shape[j] : void 0;
            }
            P = wm(g?.safeParse(o).data, o);
          }
          return [(l === 0 ? e : e.slice(0, P ? -1 : l)).join(".")];
        }),
      ),
      (e) => X.findIndex((t) => t === e || t.startsWith(`${e}.`)),
    );
  return {
    settings: m,
    notApplied: {
      names: [...x(C([...v.names, ...J.names])), ...w].filter((e) => !h.includes(e)),
      more: v.more + I.length - w.length,
      ...(h.length > 0 && { atStrictest: x(h) }),
    },
  };
}
function ie(n, i) {
  let r = Jx({}, n, i, W);
  for (let f of R) {
    let [u, A] = [Cu(n, f), Cu(i, f)];
    if (Array.isArray(u) && Array.isArray(A)) bS(r, f, Bi([...A, ...u], D));
  }
  return r;
}
function T(n, i = 0) {
  return k(n) && i < 3
    ? Object.entries(n).flatMap(([r, f]) => T(f, i + 1).map((u) => [r, ...u]))
    : [[]];
}
function d(n, i) {
  let r = n;
  for (let f of i) {
    if (!k(r) || !Object.hasOwn(r, f)) return;
    r = r[f];
  }
  return r;
}
function K(n, i) {
  return Array.isArray(n) && Array.isArray(i) ? i.length > 0 || n.length === 0 : wm(n, i);
}
function D(n) {
  return y(m1(n));
}
function M(n, i, r, f = []) {
  let u = { names: [], more: 0 };
  for (let [A, E] of Object.entries(n)) {
    let c = [...f, A],
      S = d(i, c);
    if (Array.isArray(S) && Array.isArray(E) && R.some((O) => wm(O, c))) {
      let O = new Set(S.map(D));
      if (E.every((p) => O.has(D(p)))) continue;
    } else if (wm(S, E)) continue;
    if (!Object.hasOwn(r.shape, A)) {
      u.more++;
      continue;
    }
    let a = c.join("."),
      _ = k(E) && Ofo(a) ? E : void 0,
      m = _ && fZo(r.shape[A]);
    if (_ === void 0 || m === void 0) {
      u.names.push(a);
      continue;
    }
    let b = M(_, i, m, c);
    u.names.push(...b.names), (u.more += b.more);
  }
  return u;
}
function x(n) {
  return jl(n, (i) => !i.includes(".")).flat();
}
function V(n) {
  return Object.fromEntries(
    Object.entries(n)
      .filter(([, i]) => i !== null)
      .map(([i, r]) => [i, k(r) ? V(r) : r]),
  );
}
function W(n, i) {
  return Array.isArray(i) ? i : void 0;
}
export { tdo };
