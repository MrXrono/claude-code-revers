// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { gZ } from "/$bunfs/root/chunk-nygg6d2r.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { OK, S, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { WDn } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { $Ge } from "/$bunfs/root/chunk-jkjjspyn.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { PN, OYe, Ufa } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { iE, _c, vce } from "/$bunfs/root/chunk-qg8922hf.js";
import { jqs } from "/$bunfs/root/chunk-6gsfse17.js";
import { d8 } from "/$bunfs/root/chunk-8pj5kvyv.js";
var d = 20,
  l = new Set(["refused", "unresolved", "unreachable", "proxyRefused", "certificate"]),
  p = f(() => u({ chats: I(ce()).default([]) })),
  _ = f(() => u({ session_id: o().refine(WDn), name: o() }));
async function n(t) {
  if (
    vce()?.live !== !0 ||
    !yl() ||
    gt() ||
    !S("tengu_lucky_lemur", !1) ||
    !PN() ||
    OYe() ||
    Ufa() !== null
  )
    return;
  let r = _c() ?? iE();
  if (r) return r.callPairedRoute?.(t);
  if (!OK()) return;
  let e = {
      ...jqs,
      auth: "session-jwt",
      host: "ccr-session",
      headers: { "anthropic-version": "2023-06-01" },
      maxRedirects: 0,
      signal: AbortSignal.timeout(jqs.timeout),
    },
    i = t.body === void 0 ? await Qt.get(t.path, e) : await Qt.post(t.path, t.body, e);
  return i.ok ? i : void 0;
}
async function rKd() {
  try {
    let t = S("tengu_tranquil_diffie", !0) ? await n({ path: "/worker/paired-chats" }) : void 0;
    if (t === void 0) return [];
    let r = p().safeParse(t.data);
    if (t.status !== 200 || !r.success) return (a("paired_chats_list", "not_listed"), []);
    return (
      c("paired_chats_list"),
      r.data.chats
        .flatMap((e) => _().safeParse(e).data ?? [])
        .slice(0, d)
        .map((e) => ({ id: d8(e.session_id), name: $Ge(e.name) }))
    );
  } catch {
    return (m("paired_chats_list", "no_answer"), []);
  }
}
async function tzi(t, r) {
  try {
    let e = await n({ path: "/worker/paired-messages", body: { to_session_id: t, event: r } });
    if (e === void 0) return "not_tried";
    let { delivered: i, paired: s } = Object(e.data);
    if (e.status === 200 && i === !0) return (c("paired_chat_send"), "delivered");
    if ((e.status === 413 || e.status === 429) && s === !0)
      return (a("paired_chat_send", "refused"), e);
    if (e.status < 500 && e.status !== 408) return "not_taken";
  } catch (e) {
    if (l.has(gZ(b(e)))) return "not_taken";
  }
  return (a("paired_chat_send", "no_answer"), "no_answer");
}
export { rKd, tzi };
