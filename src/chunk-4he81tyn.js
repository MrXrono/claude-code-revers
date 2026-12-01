// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Js } from "/$bunfs/root/chunk-jcvt2azr.js";
import { X0i } from "/$bunfs/root/chunk-h9c4jtrm.js";
import { E2n } from "/$bunfs/root/chunk-nmgw3w6w.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { qYe } from "/$bunfs/root/chunk-y5anenxk.js";
import { hNr } from "/$bunfs/root/chunk-sdkgkeqm.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var d = 80;
function p(t) {
  let e = hNr(t.toolName, t.toolInput, d);
  return e === "" ? {} : { description: e };
}
var n = se(new Map(), (t) => t.clear());
function Y0i(t) {
  if (t === void 0 || !qYe() || !E2n()) return;
  let e = { state: "holding", held: new Map() };
  return {
    awaitReceipt() {
      n.set(t, e);
    },
    tick(s) {
      if (s.type !== "progress" || e.state === "ended") return;
      try {
        let r = X0i({
          toolUseID: s.toolUseID,
          parentToolUseID: s.parentToolUseID ?? t,
          data: s.data,
          withheldInput: p(s.data),
        });
        if (r === void 0) return;
        if (e.state === "released") Js(r);
        else e.held.set(r.tool_use_id, r);
      } catch (r) {
        i(r);
      }
    },
    ended(s, r) {
      if (e.state === "ended") return;
      let o = e.state === "released";
      if (((e.state = "ended"), e.held.clear(), !o)) return;
      n.delete(t), (e.sentEnd = !0), a(t, s, r);
    },
    lost() {
      if (e.sentEnd === !0) (e.sentEnd = void 0), a(t, void 0, [], !0);
    },
  };
}
function ezd(t) {
  if (n.size === 0 || t.type !== "user" || !Array.isArray(t.message.content)) return;
  try {
    for (let e of t.message.content) {
      if (e.type !== "tool_result") continue;
      let s = n.get(e.tool_use_id);
      if (s?.state === "ended") {
        n.delete(e.tool_use_id), a(e.tool_use_id, void 0, []);
        continue;
      }
      if (s?.state !== "holding") continue;
      s.state = "released";
      for (let r of s.held.values()) Js(r);
      s.held.clear();
    }
  } catch (e) {
    i(e);
  }
}
function a(t, e, s, r = !1) {
  try {
    Js({
      type: "tool_progress",
      tool_use_id: t,
      tool_name: fr,
      parent_tool_use_id: null,
      elapsed_time_seconds: 0,
      script_ended: !0,
      ...(r && { settle_lost: !0 }),
      final_tool_use_ids: (e ?? []).flatMap((o) =>
        o.type === "assistant" && Array.isArray(o.message.content)
          ? o.message.content.flatMap((l) => (l.type === "tool_use" ? [l.id] : []))
          : [],
      ),
      detached_tool_use_ids: [...s],
    });
  } catch (o) {
    i(o);
  }
}
export { Y0i, ezd };
