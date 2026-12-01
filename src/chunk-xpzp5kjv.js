// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Co } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { ye, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { wdt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { xP } from "/$bunfs/root/chunk-e0n1bdaq.js";
import { yse } from "/$bunfs/root/chunk-z8b2tem7.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { swa } from "/$bunfs/root/chunk-6n4d71ge.js";
import { Y, CB, dy } from "/$bunfs/root/chunk-t7bdwc06.js";
import { oPe } from "/$bunfs/root/chunk-f69knbxf.js";
import { ABo, Esa, CBo } from "/$bunfs/root/chunk-bnb4aewh.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function O() {
  return S("tengu_breezy_acorn", !0);
}
var b = new Ue(() => ({}));
var W = () => import.meta.require("/$bunfs/root/chunk-9tw20hcp.js"),
  uvr = { arm: null },
  P = f(() =>
    u({ created: u({ verdict: x("allow"), minted: o() }), frame: u({ slug: o().regex($r) }) }),
  );
function Nbl(n) {
  let p = [...CBo(n)].at(-1);
  if (p === void 0 || !Esa(p)) return null;
  let r = P().safeParse(tt(Co(p), !1));
  if (!r.success) return null;
  let { created: e, frame: _ } = r.data;
  return _.slug === e.minted.slice(e.minted.lastIndexOf("/") + 1) ? _.slug : null;
}
function Bzd(n) {
  if (n.mcpInfo !== void 0) n.mcpInfo = { ...n.mcpInfo, docsConnector: !0 };
  if (n.mcpInfo?.toolName !== wdt) return;
  let p = n.call;
  if (!s.CLAUDE_CODE_REMOTE) {
    if ((ye() && !Ts()) || n.mcpInfo.scope !== "claudeai") return;
    n.call = async (r, e, _, w, g, T) => {
      let { accountEpoch: E, conversationEpoch: A } = le(),
        d = await p.call(n, r, e, _, w, g, T);
      try {
        if (!k(r.container) || !k(r.container.create)) return d;
        let l = le(),
          t = Nbl(d.data);
        if (t === null) a("artifact_docs_create_open", "no_doc_in_answer");
        else if (l.accountEpoch === E && l.conversationEpoch === A) W()?.openCreatedDoc(e, t);
        else a("artifact_docs_create_open", "scope_changed");
      } catch (l) {
        m("artifact_docs_create_open", "threw"), i(l);
      }
      return d;
    };
    return;
  }
  n.call = async (r, e, _, w, g, T) => {
    let { accountEpoch: E, conversationEpoch: A } = le(),
      d =
        ABo(n, r, e) &&
        !CB(e) &&
        Y(e).mode === "plan" &&
        k(r.container) &&
        k(r.container.create) &&
        typeof r.container.create.name === "string"
          ? { id: void 0, title: r.container.create.name }
          : void 0;
    if (d !== void 0)
      e.setToolPermissionContext((t) =>
        t.mode === "plan" && t.planDoc === void 0 ? { ...t, planDoc: d } : t,
      );
    let l = await p.call(n, r, e, _, w, g, T).catch((t) => {
      if (d !== void 0) a("plan_doc", "not_created");
      throw t;
    });
    try {
      if (!k(r.container) || !("create" in r.container)) return l;
      let t = le(),
        C = Nbl(l.data);
      if (d !== void 0 && C === null) a("plan_doc", "not_created");
      if (C === null || t.accountEpoch !== E || t.conversationEpoch !== A) return l;
      if (d !== void 0)
        e.setToolPermissionContext((h) =>
          h.planDoc === d ? { ...h, planDoc: { ...d, id: C } } : h,
        ),
          c("plan_doc");
      if (!O()) return (a("artifact_docs_create_wake", "flag_off"), l);
      let D = We() ? b.peek(e.session)?.watch : void 0;
      if (D !== void 0 && yse(e.options.tools))
        return (
          D(e, e.options.tools, Y(dy(e)), C).catch((h) => {
            m("artifact_docs_create_wake", "threw"), i(h);
          }),
          l
        );
      if (!swa()) return (a("artifact_docs_create_wake", "artifact_tool_off"), l);
      if (uvr.arm === null) oPe.loadWriters?.();
      if (!xP()) return (a("artifact_docs_create_wake", "comments_off"), l);
      let y = uvr.arm?.(e, C);
      if (y) c("artifact_docs_create_wake");
      else a("artifact_docs_create_wake", y === void 0 ? "no_wake_arm" : "not_armed");
    } catch (t) {
      m("artifact_docs_create_wake", "threw"), i(t);
    }
    return l;
  };
}
export { uvr, Nbl, Bzd };
