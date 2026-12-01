// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { NW } from "/$bunfs/root/chunk-43ad939j.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { zTe } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { $o } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ac } from "/$bunfs/root/chunk-c0s22hs4.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { tn, uD } from "/$bunfs/root/chunk-n8pccja5.js";
import { IB } from "/$bunfs/root/chunk-swy8w906.js";
import { IN } from "/$bunfs/root/chunk-5b82hs6r.js";
import { Nl } from "/$bunfs/root/chunk-vwpy417g.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var KJt = {
  skill: "skill_tool",
  mcp: "mcp_tool",
  evalRegistered: "eval_registered",
  dynamic: "dynamic_tool",
  unreadable: "unreadable_tool",
};
function Wg(e) {
  try {
    if (e.name.startsWith(IB)) return KJt.skill;
    let r = String($o(e.name));
    if (r !== e.name) return r;
    if (e.mcpInfo !== void 0) return KJt.mcp;
    if (e.name.startsWith("eval_registered__")) return KJt.evalRegistered;
    if (e.uiTableKey !== void 0 || e.name.includes("__")) return KJt.dynamic;
    return e.name;
  } catch {
    return KJt.unreadable;
  }
}
var E = [...Object.values(KJt), Ee, ac, Nl, st, xe, Bt, IN, nl];
function s6s(e) {
  let r = Wg(e);
  return E.find((d) => d === r) ?? "other_tool";
}
var b = new W(() => new Set());
function y(e, r) {
  return `${e}_${r}`;
}
var B = /_(\d+)$/;
function WYe(e) {
  let r = B.exec(e);
  return r ? e.slice(0, -r[0].length) : void 0;
}
function O(e, r, d) {
  let l = tn(r, e.name);
  if (l === void 0 || !uD(l)) return null;
  let u = (p) => (
    a("batch_tools", p, { tool_name: $o(l.name), isMcp: !1 }),
    [
      {
        type: "tool_use",
        id: y(e.id, 0),
        name: l.name,
        input: e.input,
        ...(e.caller !== void 0 && { caller: e.caller }),
      },
    ]
  );
  try {
    let p = l.inputSchema.safeParse(e.input);
    if (!p.success) return { synthetics: u("parse_failed"), decomposed: !1 };
    let { v1Tool: n, entries: o } = l.perEntryHookInputs(p.data);
    if (o.length === 0) return { synthetics: u("zero_entries"), decomposed: !1 };
    return {
      decomposed: !0,
      synthetics: o.map((s, m) => {
        let h = s;
        try {
          h = d(n, s);
        } catch (f) {
          if (f instanceof Error && f.name === "ZodError") {
            let T = f instanceof NW ? C(f.issues.map((g) => g.code)).join(",") : "unknown";
            t(
              `Normalizing a batch entry's input for tool=${Wg(n)} was rejected: issues ${T}; the error text (${f.message.length} characters) is not logged`,
              { level: "error" },
            );
          } else
            i(
              Error(
                `Normalizing a batch entry's input for tool=${s6s(n)} failed: ${zTe(f)} was thrown; its text is not logged`,
              ),
            );
        }
        return {
          type: "tool_use",
          id: y(e.id, m),
          name: n.name,
          input: h,
          ...(e.caller !== void 0 && { caller: e.caller }),
        };
      }),
    };
  } catch {
    return { synthetics: u("per_entry_threw"), decomposed: !1 };
  }
}
function L2r(e) {
  let r;
  for (let d of e) if (uD(d)) (r ??= new Set()), r.add(d.underlyingV1ToolName);
  if (r === void 0) return e;
  return e.filter((d) => !r.has(d.name));
}
function azo(e, r, d) {
  let l,
    u = [];
  for (let [p, n] of e.entries()) {
    if (n.type !== "tool_use") {
      l?.push(n);
      continue;
    }
    let o = O(n, r, d);
    if (o === null) {
      l?.push(n);
      continue;
    }
    if (((l ??= e.slice(0, p)), l.push(...o.synthetics), o.decomposed))
      u.push({ id: n.id, name: n.name }), c("batch_tools", { tool_name: $o(n.name), isMcp: !1 });
  }
  return { content: l ?? e, batchToolUses: u };
}
function Ded(e, r, d) {
  if (r === void 0 || r.length === 0) return e;
  let l = new Map();
  for (let o of r) if (!l.has(o.id)) l.set(o.id, o);
  let u = new Map();
  for (let o of l.values()) {
    let s = tn(d, o.name);
    if (s === void 0 || !uD(s)) continue;
    let m = [],
      h;
    for (let f of e) if (f.type === "tool_use" && WYe(f.id) === o.id) (h ??= f), m.push(f.input);
    try {
      u.set(o.id, {
        type: "tool_use",
        id: o.id,
        name: o.name,
        input: s.reassemble(m),
        ...(h?.caller !== void 0 && { caller: h.caller }),
      });
    } catch {
      let f = b.of(F().host);
      if (!f.has(o.id))
        f.add(o.id), a("batch_tools", "reassemble_threw", { tool_name: $o(o.name), isMcp: !1 });
    }
  }
  let p = new Set(),
    n = [];
  for (let o of e) {
    if (o.type === "tool_use") {
      let s = WYe(o.id);
      if (s !== void 0 && u.has(s)) {
        if (!p.has(s)) p.add(s), n.push(na(u, s));
        continue;
      }
    }
    n.push(o);
  }
  return n;
}
function Led(e, r) {
  let d = !1;
  for (let n of e) {
    if (n.type !== "user") continue;
    let { content: o } = n.message;
    if (!Array.isArray(o)) continue;
    for (let s of o) if (s.type === "tool_result" && WYe(s.tool_use_id) !== void 0) d = !0;
  }
  if (!d) return e;
  let l = new Map();
  for (let n of e) {
    if (n.type !== "assistant") continue;
    for (let o of n.message.content) if (o.type === "tool_use") l.set(o.id, o);
  }
  let u = new Map();
  for (let n of e) {
    if (n.type !== "user" || !Array.isArray(n.message.content)) continue;
    for (let o of n.message.content) {
      if (o.type !== "tool_result") continue;
      let s = WYe(o.tool_use_id);
      if (s === void 0 || !l.has(s)) continue;
      let m = u.get(s);
      if (m === void 0) (m = new Map()), u.set(s, m);
      if (!m.has(o.tool_use_id)) m.set(o.tool_use_id, o);
    }
  }
  if (u.size === 0) return e;
  let p = new Set();
  return e.flatMap((n) => {
    if (n.type !== "user" || !Array.isArray(n.message.content)) return [n];
    let o = !1,
      s = [];
    for (let m of n.message.content) {
      if (m.type !== "tool_result") {
        s.push(m);
        continue;
      }
      let h = WYe(m.tool_use_id),
        f = h !== void 0 ? u.get(h) : void 0;
      if (h === void 0 || f === void 0) {
        s.push(m);
        continue;
      }
      if (((o = !0), p.has(h))) continue;
      p.add(h);
      let T = na(l, h),
        g = tn(r, T.name),
        _ = g !== void 0 && uD(g) ? g : void 0;
      s.push(x(_, h, R(_, T.input, h, f)));
    }
    if (!o) return [n];
    if (s.length === 0) return [];
    return [{ ...n, message: { ...n.message, content: s } }];
  });
}
function R(e, r, d, l) {
  let u;
  if (e !== void 0)
    try {
      let n = e.inputSchema.safeParse(r);
      if (n.success) u = e.perEntryHookInputs(n.data).entries;
    } catch {}
  let p = u?.length ?? 0;
  for (let n of l.keys()) {
    let o = B.exec(n);
    if (o) p = Math.max(p, Number(o[1]) + 1);
  }
  if (p > 1000) p = u?.length ?? l.size;
  return Array.from({ length: p }, (n, o) => {
    let s = l.get(y(d, o));
    return s !== void 0 ? { input: u?.[o], result: s } : { input: u?.[o], error: "no result" };
  });
}
function x(e, r, d) {
  let l = [],
    u = "",
    p = !1,
    n = (s) => {
      if (s.length > 0)
        u =
          u === ""
            ? s
            : `${u}
${s}`;
    },
    o = () => {
      if (u !== "") l.push({ type: "text", text: u }), (u = "");
    };
  for (let [s, m] of d.entries()) {
    let h = m.result === void 0 || m.result.is_error === !0;
    if (h) p = !0;
    if ((n(`--- entry ${s + 1}${h ? " (error)" : ""} ---`), m.result !== void 0)) {
      let f = m.result.content;
      if (typeof f === "string") n(f);
      else if (Array.isArray(f))
        for (let T of f)
          if (T.type === "text") n(T.text);
          else o(), l.push(T);
    } else n(`[entry ${s + 1} error: ${m.error ?? "no result"}]`);
  }
  if (d.length === 1 && e !== void 0)
    n(
      `<system-reminder>Tip: ${e.name} accepts multiple entries in one call (\`${e.entryFieldName}: [{...}, {...}]\`). Batching related operations into a single call is faster than issuing them as separate or parallel calls. No action needed for this result.</system-reminder>`,
    );
  return (
    o(),
    {
      type: "tool_result",
      tool_use_id: r,
      content: l.length === 1 && l[0]?.type === "text" ? l[0].text : l,
      ...(p && { is_error: !0 }),
    }
  );
}
var k = new Map();
function qst(e) {
  return k.get(e);
}
function H2r(e) {
  return e
    .map(qst)
    .filter((r) => r !== void 0)
    .filter((r) => r.isEnabled());
}
function Hed(e, r) {
  return r.find((d) => d.underlyingV1ToolName === e)?.name ?? e;
}
function GYe(e) {
  for (let [r, d] of k) if (d.name === e) return r;
  return;
}
export { KJt, Wg, s6s, WYe, L2r, azo, Ded, Led, qst, H2r, Hed, GYe };
