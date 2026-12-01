// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, x, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var FNd = '<wake reason="external-event"';
function A4l(e) {
  return e.startsWith(FNd);
}
var S = /^[a-z0-9-]{1,32}$/,
  w = /^[a-z0-9_.-]{1,64}$/,
  b = 2048,
  E = /([a-z][a-z-]*)="([^"\s]{0,256})"/g,
  P = new Set(["reason", "current-time"]),
  j = new Set(["source", "kind", "from", "trust", "untrusted-keys"]),
  K = f(() => Te(o(), ce()));
function g(e) {
  return e.trim() === "";
}
function N3e(e) {
  if (!A4l(e)) return null;
  let n = e.indexOf(">");
  if (n === -1 || n > b) return null;
  let r = e.slice(5, n);
  if (!g(r.replace(E, " "))) return null;
  for (let i of r.matchAll(E)) if (!P.has(L(i, 1))) return null;
  let t = e.indexOf("<event ", n + 1);
  if (t === -1 || !g(e.slice(n + 1, t))) return null;
  let s = e.indexOf(">", t);
  if (s === -1 || s - t > b) return null;
  let m = e.indexOf("</event>", s + 1);
  if (m === -1) return null;
  let T = m + 8,
    k = e.indexOf("</wake>", T);
  if (k === -1 || !g(e.slice(T, k))) return null;
  if (!g(e.slice(k + 7))) return null;
  let l = new Map(),
    h = e.slice(t + 6, s);
  if (!g(h.replace(E, " "))) return null;
  for (let i of h.matchAll(E)) {
    if (!j.has(L(i, 1))) return null;
    let R = L(i, 1);
    if (!l.has(R)) l.set(R, L(i, 2));
  }
  let _ = l.get("source"),
    p = l.get("kind");
  if (_ === void 0 || p === void 0 || !S.test(_) || !w.test(p)) return null;
  let d = e.slice(s + 1, m),
    v = d.indexOf("<!--");
  if (v !== -1) {
    if (!g(d.slice(0, v))) return null;
    let i = d.indexOf("-->", v + 4);
    if (i === -1) return null;
    d = d.slice(i + 3);
  }
  let z = O(d);
  if (z === null) return null;
  let A = l.get("from"),
    W = (l.get("untrusted-keys") ?? "").split(",").filter((i) => i !== "");
  return { source: _, kind: p, ...(A !== void 0 && { from: A }), data: z, untrustedKeys: W };
}
var y = /^[^"'<>&\s]{0,256}$/,
  N = /^[^"'<>&\s,]{1,256}$/,
  C = f(() =>
    u({
      reason: x("external-event"),
      current_time: o().regex(y),
      event: u({
        source: o().regex(S),
        kind: o().regex(w),
        from: o().regex(y),
        trust: o().regex(y),
        untrusted_keys: I(o().regex(N))
          .refine((e) => e.join(",").length <= 256)
          .optional(),
        guidance: o()
          .refine((e) => !e.includes("--") && !e.includes("</event>"))
          .optional(),
        data: o(),
      }),
    }),
  );
function HVd(e, n) {
  if (!A4l(e)) return null;
  let r = C().safeParse(n);
  if (!r.success) {
    if (D().safeParse(n).success) a("ccr_external_event_record", "malformed_record");
    return N3e(e);
  }
  let { event: t } = r.data;
  if (U(r.data) !== e) return (a("ccr_external_event_record", "text_mismatch"), N3e(e));
  let s = O(t.data);
  if (s === null) return (a("ccr_external_event_record", "malformed_record"), N3e(e));
  return (
    c("ccr_external_event_record"),
    { source: t.source, kind: t.kind, from: t.from, data: s, untrustedKeys: t.untrusted_keys ?? [] }
  );
}
var D = f(() => u({ reason: x("external-event") }));
function U({ current_time: e, event: n }) {
  let r =
      n.untrusted_keys === void 0 || n.untrusted_keys.length === 0
        ? ""
        : ` untrusted-keys="${n.untrusted_keys.join(",")}"`,
    t =
      n.guidance === void 0 || n.guidance === ""
        ? ""
        : `    <!-- ${n.guidance} -->
`,
    s = n.data.replaceAll("<", "\\u003c").replaceAll(">", "\\u003e").replaceAll("&", "\\u0026");
  return (
    `<wake reason="external-event" current-time="${e}">
  <event source="${n.source}" kind="${n.kind}" from="${n.from}" trust="${n.trust}"${r}>
` +
    t +
    `    ${s}
  </event>
</wake>`
  );
}
function O(e) {
  let n = e.trim();
  if (!n.startsWith("{")) return null;
  let r;
  try {
    r = te(n);
  } catch {
    return null;
  }
  if (typeof r !== "object" || r === null || Array.isArray(r)) return null;
  let t = K().safeParse(r);
  return t.success ? t.data : null;
}
function K0t(e) {
  return e.source === "session-inbox" && e.kind === "message.received";
}
function dTn(e) {
  return e?.kind === "task-notification" && e.subkind === "session-inbox";
}
function m7t(e) {
  return K0t(e) && e.from === "rc_owner" && e.data.sender_kind === "rc_owner";
}
function bBo(e, n) {
  if (!dTn(e)) return;
  let r = N3e(n),
    t = r !== null && m7t(r) ? r.data.file_id : void 0;
  return typeof t === "string" ? t : void 0;
}
export { FNd, A4l, N3e, HVd, K0t, dTn, m7t, bBo };
