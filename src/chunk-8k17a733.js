// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { createHash as h } from "crypto";
function qpa(r) {
  return (
    r.configErrorReason === "url_empty" || (!r.configError && "url" in r && r.url.trim() === "")
  );
}
var _ = "gzip, x-ccr-all-but-tool-lists;q=0";
function Bst(r) {
  let {
      scope: t,
      pluginSource: a,
      pluginPath: u,
      relayed: l,
      hostRegistered: p,
      pluginEndpointTemplated: f,
      pluginOfficialSourceVouched: i,
      heldForClaim: c,
      agentSource: g,
      declaredIn: C,
      readFrom: R,
      configError: E,
      configErrorReason: M,
      expandedFromEnv: b,
      configuredCommand: O,
      redialToRelearnRegistration: x,
      ...S
    } = r,
    e = S;
  if ((delete e.tools, s.CLAUDE_CODE_REMOTE)) delete e.orgMaxPermission;
  if (
    (delete e.discoveryCache,
    delete e.cachedInitResponse,
    delete e.cachedDiscoverResponse,
    delete e.discoverSupport,
    delete e.eligible,
    delete e.ineligibleReason,
    delete e.enterpriseManaged,
    e.type !== "claudeai-proxy")
  )
    delete e.displayName;
  if (Oe(e.headers)) {
    let d = Object.create(null);
    for (let [o, n] of Object.entries(e.headers))
      if (o.toLowerCase() !== "accept-encoding" || n !== _) d[o] = n;
    e.headers = d;
  }
  if (e.type === "stdio" || (e.type === void 0 && "command" in e))
    (e.type = "stdio"), (e.args = e.args ?? []);
  if (typeof e.url === "string") e.url = v4s(e.url);
  if (qpa(r)) e.unconfigured = !0;
  if (g !== void 0) e.agentSource = g;
  return y(e, (d, o) => {
    if (k(o)) {
      let n = Object.create(null);
      for (let m of Object.keys(o).sort()) n[m] = o[m];
      return n;
    }
    return o;
  });
}
function v4s(r) {
  try {
    new URL(r);
  } catch {
    return r;
  }
  let t = /^([^?#]*\?)([^#]*)(.*)$/s.exec(r);
  if (!t) return r;
  let [, a = "", u = "", l = ""] = t;
  return (
    a +
    u
      .split("&")
      .sort((p, f) => {
        let i = qe(p, "="),
          c = qe(f, "=");
        return i < c ? -1 : i > c ? 1 : 0;
      })
      .join("&") +
    l
  );
}
function h3(r) {
  return h("sha256").update(Bst(r)).digest("hex").slice(0, 16);
}
function Yr(r, t) {
  return `${r}-${h3(t)}`;
}
export { qpa, Bst, v4s, h3, Yr };
