// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { pF } from "/$bunfs/root/chunk-m9h4vw38.js";
import { KI } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { Ry } from "/$bunfs/root/chunk-nctk1ycw.js";
import { loe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { VLn } from "/$bunfs/root/chunk-y08vgvnd.js";
import { cK } from "/$bunfs/root/chunk-xwmvshwe.js";
import { Qga, ake } from "/$bunfs/root/chunk-2gj2hwj5.js";
import { WTr } from "/$bunfs/root/chunk-vsjqgcmr.js";
import { aIs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { mj } from "/$bunfs/root/chunk-8saqnzyy.js";
import { Hj, pg, Nze } from "/$bunfs/root/chunk-f933qxrf.js";
import { iH } from "/$bunfs/root/chunk-jt0q412w.js";
function twe(e) {
  let r = e.type === "sdk" && iH(e) && e.connectorId !== void 0 ? Hj(e.connectorId) : pg(e),
    t = e.type === void 0 || e.type === "stdio" || e.type === "sdk",
    n = null;
  try {
    n = t ? null : aIs(e);
  } catch (o) {
    i(H(o));
  }
  let p = n === null ? null : URL.parse(n);
  return {
    describedOrigin:
      p !== null && p.origin.startsWith(`${p.protocol}//`) && p.hostname.replace(/\.+$/, "") !== Qga
        ? p.origin
        : void 0,
    describedConnectorId: r,
  };
}
var l = 128,
  g = /^[a-z0-9._:-]+$/;
function m(e) {
  let r = e?.trim().toLowerCase();
  if (!r || r.length > l || !g.test(r)) return;
  return r;
}
function nIt(e, r) {
  if (r.type !== "http" || KI(e, r) !== "dynamic") return;
  let t = m(loe(r));
  if (t) return t;
  let n = VLn.peek(F())?.read?.();
  return m(n?.[e]);
}
var u = (e, r) => ({
  ...r,
  scope: e.config.scope,
  pluginSource: e.config.pluginSource,
  source: KI(e.name, e.config),
  displayName: WTr(e.config),
  pluginTelemetry: void 0,
  ...(e.config.pluginSource !== void 0 && { pluginTelemetry: cK(e.config.pluginSource, Ry()) }),
  serverIdStamp: nIt(e.name, e.config),
  sessionServiceServer: mj(e) || void 0,
  ...twe(e.config),
  ...(e.config.type !== "sdk" && ake(e)),
});
function nCe(e, r) {
  let t = Nze(e.name, e.config),
    n = r.map((o) => {
      if (o.mcpInfo === void 0) return o;
      let s =
        t && (pF() || o.ignoresWholeToolAllowRule?.({}) !== !0)
          ? {
              ...o,
              ignoresWholeToolAllowRule() {
                return !0;
              },
              suppressesAlwaysAllowRule() {
                return !0;
              },
              async checkPermissions(f, d) {
                let c = await o.checkPermissions(f, d);
                return c.behavior === "ask" || c.behavior === "passthrough"
                  ? { ...c, suggestions: [] }
                  : c;
              },
            }
          : o;
      return o.mcpInfo.scope === e.config.scope && o.mcpInfo.pluginSource === e.config.pluginSource
        ? s
        : { ...s, mcpInfo: u(e, o.mcpInfo) };
    });
  return n.every((o, s) => o === r[s]) ? r : n;
}
export { twe, nIt, nCe };
