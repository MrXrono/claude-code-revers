// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, x, u, Fn, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ylo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, Tl } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { gir, Ocs, Ygo } from "/$bunfs/root/chunk-0dxe3r5y.js";
import { wK } from "/$bunfs/root/chunk-217f8hwb.js";
var y = 3,
  g = f(() =>
    jo("type", [ylo(), u({ type: x("control_response"), response: Fn({ request_id: o() }) })]),
  );
function bgi(c) {
  let p = c.payload;
  if (c.source !== "worker" || p.type !== "control_request") return;
  let r = Ocs(p, "can_use_tool");
  try {
    return r === null ? void 0 : Tl(r);
  } catch {
    return;
  }
}
function kgi(c, p, r) {
  let n = new Map(),
    m = new Set();
  for (let i of c) {
    let e = bgi(i);
    if (e !== void 0 && p(e)) {
      if (!n.has(e.request_id) && !m.has(e.request_id)) n.set(e.request_id, e);
      continue;
    }
    if (i.source === "worker" && i.payload.type === "result") {
      r?.(n.values());
      continue;
    }
    let s = g().safeParse(i.payload).data;
    if (s === void 0) continue;
    let l =
        s.type === "control_cancel_request"
          ? i.source === "worker"
          : !Ygo(s.response, n.get(s.response.request_id)?.request.tool_name),
      _ = s.type === "control_cancel_request" ? s.request_id : s.response.request_id;
    if (l && n.delete(_)) m.add(_);
  }
  return [...n.values()].slice(-gir);
}
async function x8a(c, p) {
  let r = c.map((e) => (Oe(e) ? wK(e) : void 0)),
    n = new Set(r);
  n.delete(void 0);
  let m = [];
  try {
    let e;
    for (let s = 0; n.size > 0 && s < y; s += 1) {
      let l = await p(e);
      if (l === null || (l.droppedRows ?? 0) > 0) break;
      m.unshift(...l.events);
      for (let _ of l.events) {
        let q = _.payload;
        if (q.type === "control_request" && _.source === "worker") n.delete(String(q.request_id));
      }
      if (l.firstId === null) break;
      e = l.firstId;
    }
  } catch (e) {
    t(`[openPermissionRequests] stored events not read: ${d(e)}`);
  }
  if (n.size > 0) a("remote_permission_seed_adoption", "requests_not_read");
  let i = kgi(m, (e) => r.includes(e.request_id));
  for (let { request: e } of i)
    delete e.server_policy_ask_only, delete e.plan_floor_ask_only, delete e.ask_only_false_cause;
  return { requests: i, isAll: r.length > 0 && r.every((e) => i.some((s) => s.request_id === e)) };
}
export { bgi, kgi, x8a };
