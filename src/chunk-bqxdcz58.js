// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { UOe } from "/$bunfs/root/chunk-amve48s7.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { HG } from "/$bunfs/root/chunk-h3xamas4.js";
import { wp } from "/$bunfs/root/chunk-ggpha375.js";
import { bOd } from "/$bunfs/root/chunk-b2bdezrg.js";
function CJt(t) {
  if (!Zn()) return !1;
  let { attachment: e } = t;
  if (e.type === "repl_mcp_servers") return !1;
  return (
    e.type !== "queued_command" &&
    e.type !== "poll_events" &&
    e.type !== "plugin_note" &&
    UOe(e).length === 0
  );
}
var Gzr = "claude/";
function RJt(t, e, r, o) {
  return { method: "project_read", path: t, ...(e !== void 0 && { version: e }), ...r, ...o };
}
function Mpa(t) {
  return { method: "project_read", path: t };
}
function zzr({ docId: t, read: e, textWithdrawn: r }) {
  return { input: y(Mpa(t)), result: r === !0 ? bOd : y(e) };
}
var EGo = "tengu_spicy_origami";
function jGe(t) {
  if (wp(t, "project_doc_reads").length === 0) return { messages: t, count: 0 };
  let e = new Map(),
    r,
    o = 0;
  for (let a = t.length - 1; a >= 0; a--) {
    let n = t[a];
    if (
      n.type !== "attachment" ||
      n.attachment.type !== "project_doc_reads" ||
      (e.size === 0 && n.attachment.changed !== !0)
    )
      continue;
    let c = [...(HG(n.attachment) ?? [])],
      u = o;
    for (let d = c.length - 1; d >= 0; d--) {
      let { docId: s, read: i } = c[d],
        p = e.get(s);
      if (i.changed === "removed") e.set(s, i);
      else if (p !== void 0 && i.content !== "")
        (c[d] = { docId: s, read: p, textWithdrawn: !0 }), o++;
    }
    if (o > u) (r ??= [...t]), (r[a] = { ...n, attachment: { ...n.attachment, reads: c } });
  }
  return r !== void 0 && Vt(EGo, !1) ? { messages: r, count: o } : { messages: t, count: 0 };
}
export { CJt, Gzr, RJt, Mpa, zzr, EGo, jGe };
