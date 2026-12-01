// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { IC, oB } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Bx } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Tu, yn } from "/$bunfs/root/chunk-amve48s7.js";
import { KG } from "/$bunfs/root/chunk-n8pccja5.js";
import { lxe, fHe } from "/$bunfs/root/chunk-7s1xw8vh.js";
import { L2s, Yaa, jNd, WNd, D3l } from "/$bunfs/root/chunk-1hxkea6t.js";
import { NA } from "/$bunfs/root/chunk-2rwddpb1.js";
import { xMs, vqi, $xr, iwn, zt, zNl, KNl, x9i, Pnt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { wp } from "/$bunfs/root/chunk-ggpha375.js";
import { y9, b1r, Lia } from "/$bunfs/root/chunk-n78ecyxc.js";
import { $5e } from "/$bunfs/root/chunk-hgve582x.js";
import { wx } from "/$bunfs/root/chunk-g2q6t19a.js";
import { OWe } from "/$bunfs/root/chunk-z9eszr5k.js";
import { yEe } from "/$bunfs/root/chunk-0j6686rc.js";
import { $2n } from "/$bunfs/root/chunk-zh1836pe.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var zCi = {};
yo(zCi, { default: () => zCi, rowsAnswered: () => Ays, silenceRepeats: () => Cys });
function P(e, o) {
  let n = yEe(e, "text", o);
  return n === void 0 ? "a hook" : `${n.plugin} (${n.tier})`;
}
function b(e, o) {
  let n = e.text;
  if (n === null) return { kind: "left-out" };
  return n === o ? { kind: "engine" } : { kind: "rewritten", text: n };
}
function Tys(e) {
  switch (e.type) {
    case "hook_additional_context":
      return e.hookName === "prompt.submit" ||
        e.hookName === "prompt.mention" ||
        e.hookName === "tool.call"
        ? { kind: "plugin", event: e.hookName }
        : { kind: "hook", event: e.hookEvent };
    case "hook_blocking_error":
    case "hook_stopped_continuation":
    case "hook_success":
    case "hook_non_blocking_error":
    case "hook_error_during_execution":
    case "hook_system_message":
    case "hook_cancelled":
    case "hook_permission_decision":
    case "hook_deferred_tool":
    case "async_hook_response":
      return { kind: "hook", event: e.hookEvent };
    default:
      return { kind: "engine" };
  }
}
var v = (e, o, n) => ({ text: o, origin: Tys(e), ...(n !== void 0 && { agentId: n }) });
function S(e, o, n) {
  let { attachment: s } = e,
    m = v(s, o, n),
    u = { type: s.type, ...m };
  switch (s.type) {
    case "plan_mode": {
      let { reminderType: c, planFilePath: r, planExists: p } = s;
      return (c === "full" || c === "sparse") && typeof r === "string" && typeof p === "boolean"
        ? { type: s.type, ...m, detail: { reminder: c, planFilePath: r, hasPlan: p } }
        : u;
    }
    case "plan_mode_reentry": {
      let { planFilePath: c } = s;
      return typeof c === "string" ? { type: s.type, ...m, detail: { planFilePath: c } } : u;
    }
    case "plan_mode_exit": {
      let { planFilePath: c, planExists: r } = s;
      return typeof c === "string" && typeof r === "boolean"
        ? { type: s.type, ...m, detail: { planFilePath: c, hasPlan: r } }
        : u;
    }
    default:
      return { type: s.type, ...m };
  }
}
function T(e, o) {
  return e.kind === "left-out"
    ? `left it out (${o.length} characters)`
    : `rewrote it (${o.length} -> ${e.text.length} characters)`;
}
async function E(e) {
  let { message: o, text: n, bottom: s, agentId: m } = e,
    u = o.attachment.type,
    c = [];
  try {
    let r = await iwn({
        signal: s.signal,
        origin: s.origin,
        trace: (y) => {
          c = y;
        },
      }).prompt.attachment(S(o, n, m)),
      p = b(r, n);
    if (p.kind !== "engine") t(`prompt.attachment ${u}: ${P(c, r.text)} ` + T(p, n));
    if (p.kind !== "rewritten") return p;
    let l = yn().attachmentMarkerLeads,
      h = l.get(o.uuid) ?? Tu([...KG()], p.text);
    return (l.set(o.uuid, h), p.text.startsWith(h) ? p : { ...p, text: h + p.text });
  } catch (r) {
    if ($e(r) || s.signal.aborted) throw r;
    return (
      t(
        `prompt.attachment ${u}: the dispatch failed, the text stands as the engine rendered it: ${d(r)}`,
        { level: "error" },
      ),
      { kind: "engine" }
    );
  }
}
async function H(e, o, n) {
  let s = new Map(),
    m = [],
    u = OWe("prompt.attachment"),
    c = $xr(e.filter((r) => !$2n(r)));
  for (let r of e) {
    if (r.type !== "attachment") continue;
    let p = fHe(r.uuid),
      l = (f) => s.set(r.uuid, f);
    if (p !== void 0) {
      l(p);
      continue;
    }
    let h = jNd(r.uuid);
    if (h !== void 0) {
      m.push(
        h.then(l).catch(() => {
          return;
        }),
      );
      continue;
    }
    let y = Pnt(r),
      A = $5e(r) !== void 0 && NA(),
      a = $2n(r) ? c.get(r.uuid)?.askedOf : r.textRewritten?.askedOf,
      w =
        Array.isArray(a) &&
        !lxe.asksStored() &&
        oB("prompt.attachment", { type: r.attachment.type }, o.origin).every((f) => a.includes(f));
    if (
      !(
        y !== null &&
        !w &&
        r.attachment.type !== "plugin_note" &&
        !A &&
        Mi("prompt.attachment", { type: r.attachment.type }, u)
      )
    ) {
      D3l(r.uuid, { kind: "engine" });
      continue;
    }
    let x = E({ message: r, text: y, bottom: o, agentId: n });
    m.push(
      WNd(
        r.uuid,
        x.then((f) => (f.kind === "engine" ? f : { ...f, about: y })),
      ).then(async () => l(await x)),
    );
  }
  return (await Promise.all(m), s);
}
function iGn(e, o) {
  let n =
    (e.type === "assistant" && o.type === "assistant") || (e.type === "user" && o.type === "user");
  if (e === o) return e;
  let s = Object.getOwnPropertyDescriptors(o);
  if (n && "message" in e && "message" in o)
    (e.message.content = o.message.content), Reflect.deleteProperty(s, "message");
  for (let m of Reflect.ownKeys(e)) if (!Object.hasOwn(o, m)) Reflect.deleteProperty(e, m);
  return (Object.defineProperties(e, s), Bx(e), e);
}
import { isDeepStrictEqual as j } from "util";
function B({ attachment: e }) {
  return e.type !== "cowork_memory_context" && e.type !== "account_memory_recall";
}
var z = new Set([
  "type",
  "filename",
  "savedCopyFraming",
  "toolUseID",
  "toolName",
  "hookEvent",
  "accountMemoryBatch",
]);
function D({ attachment: e }) {
  return io(Lia(e), (o, n) => z.has(n));
}
function O(e) {
  return (
    e.type === "attachment" &&
    e.attachment?.type === "queued_command" &&
    e.attachment.renderedByBatchHead === !0
  );
}
function _(e) {
  return e.type === "attachment" && e.attachment?.type === "queued_command" && !O(e);
}
function W(e, o) {
  let n = e.textRewritten,
    s = o.rendersLive ? n?.rendered : e.rendered;
  return (
    n !== void 0 &&
    n.leftOut === o.leftOut &&
    n.keepsText === o.keepsText &&
    j(n.askedOf, o.askedOf) &&
    (o.leftOut === !0 || j(s, o.rendered))
  );
}
async function Ays(e, o, n, s) {
  let m = wp(e),
    u = new Map();
  for (let { attachment: a } of m)
    if (!u.has(a.type)) u.set(a.type, oB("prompt.attachment", { type: a.type }, o.origin));
  let c = L2s(),
    r = await H(e, o, n),
    p = Yaa(c) === void 0,
    l = x9i(s === void 0 ? e : [...s, ...e]),
    h = $xr(e),
    y = [],
    A = s?.findLast(_);
  for (let a of m) {
    let { attachment: w, uuid: g } = a;
    A = _(a) ? a : A;
    let f =
      O(a) && A?.textRewritten !== void 0 && a.textRewritten === void 0
        ? { kind: "left-out" }
        : r.get(g);
    if (f === void 0 || f.kind === "engine" || !xMs(a)) continue;
    if (zNl(a)) continue;
    let k = {
      type: "attachment_answer",
      rowUuid: g,
      row: D(a),
      ...KNl(a, f, l.has(g)),
      askedOf: u.get(w.type) ?? [],
    };
    if (!W(a, k)) {
      let M = Pnt(a) ?? void 0;
      if (f.about !== void 0 && f.about !== M) continue;
      for (let R of new Set([a, wx(a)])) iGn(R, vqi(R, k, M));
    }
    if (s === void 0) {
      if (B(a) && !IC(h.get(g), k)) y.push(zt(k));
    } else if (!p) D3l(g, { kind: "engine" });
  }
  return { answers: r, records: y };
}
function Cys(e, o) {
  try {
    for (let n of e) if (n.type === "attachment" && y9(n)) iGn(n, b1r(n, o()));
  } catch {
    i(Error("prompt.attachment: the check for a repeat threw"));
  }
}
export { Tys, iGn, Ays, Cys, zCi };
