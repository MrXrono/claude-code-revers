// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { cEe, On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { Vx } from "/$bunfs/root/chunk-g3ctvadg.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var f = /cloudflare/i;
function Xve(e) {
  let t = e("request-id");
  if (typeof t === "string" && Vx(t.trim())) return "origin";
  let n = e("cf-ray"),
    r = e("server");
  if ((typeof n === "string" && n !== "") || (typeof r === "string" && f.test(r)))
    return "nonorigin_cf";
  return "nonorigin_other";
}
function rdt(e) {
  return e === "nonorigin_cf" || e === "nonorigin_other";
}
function pJr(e) {
  switch (e) {
    case "nonorigin_cf":
      return "a network edge refused the connection before it reached Anthropic's server (HTTP 403 \u2014 Anthropic's CDN enforcing a region or network policy, or a Cloudflare gateway on this network) rather than this session; this often follows a VPN or network change";
    case "nonorigin_other":
      return "the connection was refused before it reached Anthropic (HTTP 403) \u2014 usually a proxy, VPN or firewall on this network";
  }
}
var h = new W(() => ({ listener: void 0 }));
function GOe(e, t, n) {
  try {
    let { listener: r } = h.of(F().host);
    if (r !== void 0 && t !== void 0 && new Headers(t).get("authorization") === r.authorization)
      r.heard(e, n());
  } catch {}
}
function Oye() {
  return;
}
var s = se({ request: null, response: null, holder: null }, (e) => {
  if (e.request !== null) On.interceptors.request.eject(e.request), (e.request = null);
  if (e.response !== null) On.interceptors.response.eject(e.response), (e.response = null);
  e.holder = null;
});
function OMa(e, t) {
  if (s.request !== null) return;
  (s.holder = { report: e, sendable: t }),
    (s.request = On.interceptors.request.use((n) => {
      let r = d(n.headers.get("Authorization"), t, () => i(n));
      switch (r.send) {
        case "asItCame":
          break;
        case "held":
          n.headers.set("Authorization", r.value);
          break;
        case "none":
          n.headers.delete("Authorization");
          break;
      }
      return n;
    })),
    (s.response = On.interceptors.response.use(
      (n) => (c(n.status, n.config, e), n),
      (n) => {
        if (On.isAxiosError(n) && n.response) c(n.response.status, n.config, e);
        return Promise.reject(n);
      },
    ));
}
function d(e, t, n) {
  for (let r of u(e)) {
    let o = t(r);
    if (o === r) continue;
    return o !== null && typeof e === "string" && !e.includes(",") && n()
      ? { send: "held", value: `Bearer ${o}` }
      : { send: "none" };
  }
  return { send: "asItCame" };
}
function IMa(e, t) {
  let n = new Headers(e);
  if (s.holder !== null) {
    let r = d(n.get("Authorization"), s.holder.sendable, () => i({ url: t }));
    switch (r.send) {
      case "asItCame":
        break;
      case "held":
        n.set("Authorization", r.value);
        break;
      case "none":
        n.delete("Authorization");
        break;
    }
  }
  return (GOe("event_exporter", n, () => t), n);
}
function MMa(e, t, n) {
  if (s.holder !== null)
    p(
      e,
      () => i({ url: n }),
      () => t.get("Authorization"),
      s.holder.report,
    );
}
function Dlo(e) {
  return u(e)[0] ?? null;
}
function u(e) {
  if (Array.isArray(e)) return e.flatMap(u);
  if (typeof e !== "string") return [];
  let n = (e.includes(",") ? [e, ...e.split(",")] : [e]).flatMap((r) => {
    let o = /^\s*bearer\s+/i.exec(r);
    if (o === null) return [];
    let a = r.slice(o[0].length).trim();
    return a === "" ? [] : [a];
  });
  return C(n);
}
function i(e) {
  try {
    if (e === void 0) return !1;
    let t = l(On.getUri(e));
    return t !== null && [mn().BASE_API_URL, Oye()].some((n) => n !== void 0 && l(n) === t);
  } catch {
    return !1;
  }
}
function l(e) {
  try {
    let t = new URL(e);
    return t.protocol === "https:" || t.protocol === "http:" ? t.origin : null;
  } catch {
    return null;
  }
}
function c(e, t, n) {
  p(
    e,
    () => !t?.skipSessionsBearerReport && i(t),
    () => t?.headers?.get?.("Authorization"),
    n,
  );
}
function p(e, t, n, r) {
  try {
    if (e !== 401 || !t()) return;
    let o = Dlo(n());
    if (o !== null) r(o).catch(() => {});
  } catch {}
}
function qB(e) {
  let t = e?.headers;
  return t instanceof cEe && !t.has("Authorization");
}
function Jve(e) {
  return typeof e === "string" && /^[a-z0-9_]{1,64}$/.test(e);
}
export { Xve, rdt, pJr, Oye, GOe, OMa, IMa, MMa, Dlo, qB, Jve };
