// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { kF } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { VQ, ja, QP, qQ, UMn, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { wa } from "/$bunfs/root/chunk-km97xqf9.js";
import { Aw } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { coe, ID, KL } from "/$bunfs/root/chunk-tgngjq0q.js";
import { K3e } from "/$bunfs/root/chunk-hahse2p4.js";
import { g2i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { v4t } from "/$bunfs/root/chunk-wzys7dmp.js";
import { vet } from "/$bunfs/root/chunk-bqj1zmbg.js";
import { VC } from "/$bunfs/root/chunk-t3j4zcrq.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var m = se({}, (s) => {
  s.release = void 0;
});
function g() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
}
function ago(s = () => kF() ?? []) {
  m.release?.();
  let o = v4t.provide("complete", {
    pins: {
      server: (n, r, e) => e.server,
      template: (n, r, e) => e.template,
      argument: (n, r, e) => e.argument,
      resolved: (n, r, e) => e.resolved,
    },
    async run({ server: n, template: r, argument: e, resolved: a = {} }) {
      let p = s().find((u) => u.name === n && wa(u));
      if (!p)
        return { isOk: !1, failure: { kind: "closed", message: "No such server is available" } };
      let { completeResourceTemplate: h, ensureConnectedClient: v } = g(),
        f;
      try {
        f = await v(p, { context: "MCP template completion" });
      } catch (u) {
        return { isOk: !1, failure: { kind: "unreachable", message: d(u) } };
      }
      return { isOk: !0, value: await h(f, r, e.name, e.value, a) };
    },
  });
  m.release = o;
  let l = v4t.provide("disconnect", {
    pins: { server: (n, r, e) => e.server, connection: (n, r, e) => e.connection },
    run({ server: n, connection: r }) {
      let e = s().find(
        (a) => a.name === n && a.type === "connected" && (r === void 0 || vet(a) === r),
      );
      if (!e) return;
      return (K3e(e, void 0), g().clearServerCache(e.name, e.config));
    },
  });
  return (
    (m.release = () => {
      o(), l();
    }),
    o
  );
}
async function eyi(s) {
  try {
    if (!ID() || VQ() || Aw() || !S("tengu_memoized_newt", !0)) return null;
    let o = await qQ(s);
    if (!ja() || !QP() || !VC()) return null;
    let l = KL();
    if (l?.createdBy === coe.created_by) return null;
    return { reason: o ? "login_ended" : "no_login", organization: g2i(l) };
  } catch (o) {
    return (
      t(`Could not tell whether an Anthropic profile is billed: ${d(o)}`, { level: "error" }), null
    );
  }
}
function i9a(s, o) {
  let l = !1;
  async function n() {
    let r = await eyi(o);
    if (l || r?.reason !== "login_ended") return;
    l = !0;
    try {
      zb(`Warning: the claude.ai login on this machine has ended. This run uses the sign-in from ant auth login instead, and its usage is billed to ${r.organization}. Run claude auth login to sign in again. To keep using the sign-in from ant auth login without this warning, run claude auth logout. That removes the ended login and the other credentials Claude Code has saved, such as MCP server logins and plugin secrets.
`),
        c("auth_profile_billing_notice", { reason: w("login_ended") });
    } catch (e) {
      i(e);
    }
  }
  n(), UMn(s, () => void n());
}
export { ago, eyi, i9a };
