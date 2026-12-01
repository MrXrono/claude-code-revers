// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { vm } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { dUe } from "/$bunfs/root/chunk-km97xqf9.js";
import { _1 } from "/$bunfs/root/chunk-wc38jjpd.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { fY, Hu } from "/$bunfs/root/chunk-c06abttg.js";
import { ivd } from "/$bunfs/root/chunk-aaeye8h9.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { rH } from "/$bunfs/root/chunk-gtkb116k.js";
import { jce } from "/$bunfs/root/chunk-tn1atrfe.js";
import { xRo, qkr } from "/$bunfs/root/chunk-y599fsff.js";
import { GJ } from "/$bunfs/root/chunk-ny8905g4.js";
import { z_n, _je, INs, aYn, zM, Z3i, iy, tWe } from "/$bunfs/root/chunk-80fdvzwc.js";
import { kj } from "/$bunfs/root/chunk-gqybr0da.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { isIP as m } from "net";
import { hostname as d } from "os";
async function tSi(e) {
  return ucn(e) && (await nSi(e));
}
function ucn(e) {
  return (
    _je(e) &&
    e.errorCode !== void 0 &&
    (e.config.type === "claudeai-proxy"
      ? i(z_n(e.config))
      : (e.config.type === "http" || e.config.type === "sse") && i(e.config.url)) &&
    !ivd() &&
    S("tengu_smooth_lark", !0) === !0
  );
}
async function nSi(e) {
  try {
    return (await p(e)) && (await a(e, fY));
  } catch (r) {
    return (s(r), !0);
  }
}
async function car(e) {
  try {
    return (await a(e, y)) && (await a(e, fY)) && (await p(e)) && ucn(e);
  } catch (r) {
    return (s(r), !1);
  }
}
async function p(e) {
  try {
    let r = await f(e);
    return r?.scope === e.config.scope && l(e.name, r) === l(e.name, e.config);
  } catch (r) {
    return (s(r), !1);
  }
}
function l(e, r) {
  return Yr(e, { ...r, ...INs(r) });
}
async function f({ name: e, config: r }) {
  let { scope: n, pluginSource: o } = r;
  switch (n) {
    case "claudeai":
      return tWe() ? null : r;
    case "dynamic":
      if (iy()) return null;
      if (o === void 0) return rH() ? null : r;
      return aYn(e, r) || jce("skills", { source: "plugin", plugin: o }) || (dUe(r) && GJ())
        ? null
        : Z3i(e);
    default:
      return zM(e);
  }
}
async function y() {
  let e = await Vo().readAsyncStrict?.(void 0, {
    inaccessibleAs: "failureIfTransient",
    unreadableFileAs: "failure",
    unparsableEntryAs: "failure",
  });
  if (e === _i) throw Object.assign(Error("It could not be read"), { code: "READ_FAILED" });
  return e?.mcpOAuth;
}
function s(e) {
  t(`[mcp] A reconnect could not read the credential store or the server's entry: ${vm(e)}`, {
    level: "warn",
  });
}
async function a({ name: e, config: r }, n) {
  if (r.type !== "http" && r.type !== "sse") return !0;
  if (r.oauth?.xaa) return !1;
  let o = (await n())?.[Hu(e, r)];
  if (!o) return !0;
  let c = o.discoveryState,
    u = c?.authorizationServerMetadata;
  return (
    !kj() &&
    !r.oauth?.authServerMetadataUrl &&
    i(c?.authorizationServerUrl) &&
    (u === void 0 || i(u.token_endpoint))
  );
}
function i(e) {
  let r = typeof e === "string" ? URL.parse(e) : null;
  if (r?.protocol !== "https:") return !1;
  let n = r.hostname.replace(/\.+$/, "");
  return m(n.replace(/^\[|\]$/g, "")) === 0 && !_1(n) && !xRo(n) && !qkr(qe(n, "."), d());
}
export { tSi, ucn, nSi, car };
