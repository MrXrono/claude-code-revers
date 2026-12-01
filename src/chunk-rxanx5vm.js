// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gso } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { El } from "/$bunfs/root/chunk-16659z4r.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { Nm } from "/$bunfs/root/chunk-d7efc7v9.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { kC, FDo, Be, Gre } from "/$bunfs/root/chunk-80fdvzwc.js";
import { oL } from "/$bunfs/root/chunk-zh1836pe.js";
import { KX, dAo, kSr, cAo, V0i } from "/$bunfs/root/chunk-y44nw810.js";
import { f4e } from "/$bunfs/root/chunk-peye9enx.js";
import { z0i } from "/$bunfs/root/chunk-sssfjq7s.js";
import { XBe } from "/$bunfs/root/chunk-xne6fhfg.js";
import { ixi } from "/$bunfs/root/chunk-ymzd9n62.js";
import { Pqt } from "/$bunfs/root/chunk-bnbkcq8h.js";
import { qmn, O4e, bSr } from "/$bunfs/root/chunk-n3qhbays.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { yT } from "/$bunfs/root/chunk-ya42mwdb.js";
import { randomUUID as R } from "crypto";
var W = 300,
  P = "local_script",
  I = ["is_virtual", "hidden_tool_use_ids", "detached_tool_use_ids", "withheld_script_tool_use_id"],
  q = ["parent_tool_use_id", "agent_id", "subagent_type", "task_description"],
  X = ["user_message_uuid", "user_message_uuids", "supersedes"],
  K = "A hook withheld this call's result.",
  Y = 300,
  O = new WeakSet();
function NWd(t) {
  return O.has(t);
}
function _(t) {
  return typeof t === "object" && t !== null;
}
function w(t) {
  let e = _(t.message) ? t.message.content : void 0;
  return Array.isArray(e) ? e.filter(_) : [];
}
function E(t, e) {
  return { ...t, message: { ...t.message, content: e } };
}
function S(t) {
  if (!I.some((s) => s in t)) return t;
  let e = { ...t };
  for (let s of I) delete e[s];
  return e;
}
function C(t, e) {
  return {
    ...Be({
      content: [{ type: "tool_result", tool_use_id: t, content: e, is_error: !0 }],
      isVirtual: !0,
    }),
    uuid: O4e(t, "result"),
  };
}
class ppn {
  #i;
  #y = new WeakSet();
  #t = new Set();
  #s = new Set();
  #n = new Map();
  #l = new Set();
  #r = new Set();
  #o = new Map();
  #c = new Map();
  #_ = new Set();
  #h = new Set();
  #p = () => [];
  #w = !1;
  #S = new Set();
  #a = {};
  #f = !1;
  #e;
  #A = !1;
  #E = new Set();
  #v = new Set();
  #g = "[]";
  get attached() {
    return this.#i !== void 0;
  }
  attach(t, e, s) {
    this.#p = s;
    let n = t.outbound.enqueue.bind(t.outbound),
      a = t.write.bind(t);
    (this.#i = (u) => {
      this.#y.add(u), n(u);
    }),
      (t.outbound.enqueue = (u) => this.#d([u]));
    let d = new WeakSet(),
      o = t.writeAfterInit.bind(t);
    (t.writeAfterInit = (u) => {
      d.add(u), o(u);
    }),
      (t.write = async (u) => {
        if (this.#y.has(u)) return a(u);
        if (e && !t.outbound.ended && !d.has(u) && (u.type === "assistant" || u.type === "user"))
          return this.#d([u], !0);
        for (let p of this.#k(u)) await a(p);
      });
  }
  async open(t, e, s, n = () => {}, a = !1, d) {
    let o = e !== void 0;
    if ((this.#E.add(t), a)) return;
    if (d !== void 0) this.#t.add(t);
    else if (!this.#o.has(t) && !(o && this.#S.has(e))) {
      let r = new AbortController();
      this.#c.set(t, () => r.abort()), await G(W, r.signal), this.#c.delete(t);
    }
    let u = this.#o.get(t);
    if (u === void 0 && o) {
      this.#S.add(e);
      return;
    }
    let p = new Map(),
      l = new Map();
    this.#_.add(t);
    let U = 0,
      k,
      L = () => {
        (k ??= setInterval(
          (r, g) => {
            if (gso() || jt()) return;
            for (let [c, { toolName: h, startedAt: f }] of g) {
              let m = Date.now() - f;
              if (m >= FDo / 2)
                r({
                  type: "tool_progress",
                  tool_use_id: `${c}-heartbeat-${U++}`,
                  tool_name: h,
                  parent_tool_use_id: c,
                  elapsed_time_seconds: Math.floor(m / 1000),
                  heartbeat: !0,
                  session_id: B(),
                  uuid: R(),
                });
            }
          },
          FDo,
          (r) => this.#m(r),
          p,
        )),
          k.unref?.();
      },
      D = Object.fromEntries(q.flatMap((r) => (u?.[r] === void 0 ? [] : [[r, u[r]]]))),
      F = (r, g, c, h) => {
        this.#d(this.#p());
        for (let f of oL(c, s())) {
          let { tool_use_result: m, ...v } = x(S(f), g, h);
          l.set(c.uuid, w(v));
          let A = h === void 0 || h.call.phase === "error",
            N = {
              type: "tool_result",
              tool_use_id: r,
              content: `This call ${A ? "failed or was stopped" : "finished"}. Its result was not saved.`,
              is_error: A,
            };
          if (r === d?.toolUseID) this.#l.delete(r), d.answered(N);
          if (!this.#r.has(t)) n(c.uuid, N);
          let j = this.#n.get(r);
          if (j !== void 0) j.result = { ...c, hostContent: w(v) };
          (this.#f ||= !o && h?.call.phase === "error"),
            this.#m({ ...v, ...((!o || typeof m === "string") && { tool_use_result: m }), ...D });
        }
      },
      b = !1;
    return {
      shown: l,
      started: (r, g) =>
        T(() => {
          if (r === d?.toolUseID) {
            let h = O4e(r, "use");
            if (!b && !l.has(h)) {
              this.#s.add(r), l.set(h, []);
              let { toolName: f } = d;
              p.set(r, { toolName: f, startedAt: Date.now() }), L();
            }
            return;
          }
          if (this.#s.has(r) || this.#t.has(r)) return;
          let c = b || this.#r.has(t) ? void 0 : g();
          if (c === void 0) {
            this.#t.add(r);
            return;
          }
          for (let h of oL(c.row, s())) {
            let f = w(h).map((A) => ({ ...A, input: c.input })),
              m = String(f[0]?.name);
            if (KX(m)) {
              this.#t.add(r);
              return;
            }
            if ((this.#s.add(r), l.set(c.row.uuid, f), f[0] !== void 0)) n(c.row.uuid, f[0]);
            if (!o) this.#n.set(r, { call: { ...c.row, ranByToolUseId: t, hostContent: f } });
            if ((p.set(r, { toolName: m, startedAt: Date.now() }), !o)) L();
            let v = o ? [] : this.#b(f[0], u?.message);
            this.#m({
              ...S(E(h, f)),
              ...(!o && this.#T()),
              ...(u !== void 0 && {
                message: { ...u.message, content: f },
                ...(u.request_id !== void 0 && { request_id: u.request_id }),
              }),
              ...D,
            }),
              v.forEach((A) => this.#u(A));
          }
        }),
      ended: (r, g) =>
        T(() => {
          let c = p.get(r)?.toolName,
            h = c === void 0 ? void 0 : g();
          if (c !== void 0 && h !== void 0)
            if ((p.delete(r), this.#r.has(t))) F(r, c, C(r, K));
            else F(r, c, h.row, h);
        }),
      parked: (r) => {
        p.delete(r), this.#l.add(r);
      },
      subagentTurn: (r) =>
        T(() => {
          if (this.#r.has(t)) return;
          let g = Gre({
            toolUseID: r.toolUseID,
            parentToolUseID: r.parentToolUseID ?? r.toolUseID,
            data: r.data,
          });
          this.#d(this.#p()), this.#d(oL(g, s()), !0);
        }),
      close: (r) =>
        T(() => {
          (b = !0), clearInterval(k), this.#_.delete(t), this.#o.delete(t);
          for (let [g, { toolName: c }] of p) F(g, c, C(g, r));
          p.clear();
        }),
    };
  }
  withhold(t) {
    this.#r.add(t);
    for (let [e, { call: s }] of this.#n) if (s.ranByToolUseId === t) this.#n.delete(e);
  }
  rowsNotSaved(t) {
    return [...this.#n].flatMap(([e, { call: s, result: n }]) =>
      t.has(s.ranByToolUseId ?? "") ? [s, n ?? C(e, yT)] : [],
    );
  }
  #d(t, e = !1) {
    for (let s of t)
      for (let n of this.#k(s)) {
        if (e) O.add(n);
        this.#i?.(n);
      }
  }
  #m(t) {
    O.add(t), this.#i?.(t);
  }
  #T() {
    let t = this.#a;
    return ((this.#a = {}), t);
  }
  #u(t) {
    this.#i?.({
      type: "stream_event",
      event: t,
      parent_tool_use_id: null,
      session_id: B(),
      uuid: R(),
    });
  }
  #b(t, e) {
    if (!this.#A || t === void 0) return [];
    let s = { input_tokens: 0, output_tokens: 0 },
      n = _(e) && e.id === this.#e?.messageId ? this.#e : void 0;
    if (n === void 0 && this.#e !== void 0) return [];
    let a = n === void 0 ? 0 : n.next++;
    if (n === void 0)
      this.#u({
        type: "message_start",
        message: { ...(_(e) && e), content: [], stop_reason: null, usage: s },
      });
    return (
      this.#u({ type: "content_block_start", index: a, content_block: { ...t, input: {} } }),
      this.#u({
        type: "content_block_delta",
        index: a,
        delta: { type: "input_json_delta", partial_json: y(t.input) },
      }),
      [
        { type: "content_block_stop", index: a },
        ...(n === void 0
          ? [
              {
                type: "message_delta",
                delta: { stop_reason: "tool_use", stop_sequence: null },
                usage: s,
              },
              { type: "message_stop" },
            ]
          : []),
      ]
    );
  }
  #k(t) {
    let e = t;
    try {
      switch (e.type) {
        case "assistant":
          return this.#C(e);
        case "user":
          return this.#M(e);
        case "stream_event":
          return this.#R(e);
        case "tool_progress":
          return this.#B(e);
        case "tool_use_summary":
          return this.#O(e);
        case "system":
          return this.#L(e);
        case "control_response":
          return [J(e)];
        case "result":
          if (((this.#a = {}), (this.#e = void 0), Array.isArray(e.permission_denials))) {
            for (let s of e.permission_denials)
              if (_(s) && KX(s.tool_name)) (s.tool_input = kSr(s.tool_input)), (s.tool_name = Ee);
          }
          return [e];
        default:
          return [e];
      }
    } catch (s) {
      return (i(s), [e]);
    }
  }
  #C(t) {
    let e = w(t),
      s = e.filter((o) => {
        if (o.type !== "tool_use" || typeof o.id !== "string") return !0;
        if (t.is_virtual === !0 && this.#s.has(o.id)) return (this.#n.delete(o.id), !1);
        if (KX(o.name)) {
          if ((this.#t.add(o.id), o.name !== Tr && t.is_virtual !== !0))
            (this.#f &&= Boolean(t.parent_tool_use_id)),
              this.#o.set(o.id, t),
              this.#c.get(o.id)?.();
        }
        if (t.is_virtual !== !0 && !KX(o.name)) this.#t.delete(o.id);
        if (this.#t.has(o.id)) return !1;
        if (t.is_virtual !== !0) this.#h.add(o.id);
        return !0;
      }),
      n = !t.parent_tool_use_id;
    if (s.length === e.length) {
      let o = S(t);
      return n && Object.keys(this.#a).length > 0 ? [{ ...this.#T(), ...o }] : [o];
    }
    if (s.length === 0) {
      for (let o of n ? X : []) if (t[o] !== void 0) this.#a[o] = t[o];
      return [];
    }
    let { tool_use_meta: a, ...d } = E(t, s);
    return [S(d)];
  }
  #M(t) {
    let e = Array.isArray(t.hidden_tool_use_ids) ? t.hidden_tool_use_ids : [],
      s = w(t),
      n = s.filter((l) => l.type === "tool_result"),
      a = n.filter(
        ({ tool_use_id: l }) =>
          typeof l === "string" &&
          (this.#t.has(l) ||
            (e.includes(l) && !this.#h.has(l)) ||
            (t.is_virtual === !0 && this.#s.has(l) && !this.#l.delete(l))),
      ),
      d = a.find((l) => !this.#E.has(l.tool_use_id) && Q(t, l)),
      o =
        d === void 0
          ? []
          : [
              ...this.#F(String(d.tool_use_id)),
              {
                ...S(E(t, [{ ...d, content: cAo(String(d.content)) }])),
                tool_use_result: cAo(String(t.tool_use_result)),
              },
            ];
    for (let { tool_use_id: l } of a)
      if (
        typeof l === "string" &&
        !this.#_.has(l) &&
        !(_(t.tool_use_result) && t.tool_use_result.asyncDispatched === !0)
      )
        this.#o.delete(l);
    if (a.length === 0)
      return (n.forEach(({ tool_use_id: l }) => this.#h.delete(String(l))), [H(S(t))]);
    if (a.length === n.length)
      return d !== void 0 && this.#s.has(String(d.tool_use_id)) ? o : Z(t, a, this.#f);
    let { tool_use_result: u, ...p } = E(
      t,
      s.filter((l) => !a.includes(l)),
    );
    return [S(p)];
  }
  #F(t) {
    let e = this.#o.get(t),
      s = e && w(e).find((o) => o.id === t);
    if (e === void 0 || this.#s.has(t)) return [];
    this.#s.add(t);
    let {
      tool_use_meta: n,
      wire_tool_inputs: a,
      ...d
    } = E(e, [{ type: "tool_use", id: t, name: Ee, input: kSr(s?.input) }]);
    return [d];
  }
  #R(t) {
    let e = t.event;
    if (!_(e) || t.parent_tool_use_id !== null) return [t];
    if (((this.#A = !0), e.type === "message_start"))
      this.#e = { messageId: _(e.message) ? e.message.id : void 0, shownIndex: new Map(), next: 0 };
    else if (e.type === "message_stop") this.#e = void 0;
    if (this.#e === void 0 || e.index === void 0) return [t];
    let { shownIndex: s } = this.#e;
    if (e.type === "content_block_start") {
      let a = e.content_block;
      s.set(e.index, _(a) && a.type === "tool_use" && KX(a.name) ? void 0 : this.#e.next++);
    }
    if (!s.has(e.index)) return [t];
    let n = s.get(e.index);
    return n === void 0 ? [] : [n === e.index ? t : { ...t, event: { ...e, index: n } }];
  }
  #B(t) {
    return "inner_call" in t || "repl_call" in t || KX(t.tool_name) ? [] : [t];
  }
  #O(t) {
    let e = t.preceding_tool_use_ids;
    return Array.isArray(e) && e.some((s) => this.#t.has(s)) ? [] : [t];
  }
  #L(t) {
    switch (t.subtype) {
      case "init":
        return Array.isArray(t.tools)
          ? [{ ...t, tools: tt(t.tools), ...(El() && t.tools.some(hs) && { code_mode: !0 }) }]
          : [t];
      case "permission_denied": {
        let e = String(t.tool_use_id);
        return [
          ...this.#F(e),
          this.#t.has(e) || KX(t.tool_name)
            ? {
                ...t,
                tool_name: KX(t.tool_name) ? Ee : t.tool_name,
                message: cAo(String(t.message)),
              }
            : t,
        ];
      }
      case "hook_started":
      case "hook_progress":
      case "hook_response":
        return KX(String(t.hook_name).split(":").at(-1)) ? [] : [t];
      case "task_started":
        if (t.task_type === P) return (this.#v.add(t.task_id), []);
        return [t];
      case "task_progress": {
        let { last_tool_name: e, ...s } = t;
        return [KX(e) ? s : t];
      }
      case "task_updated":
      case "task_notification":
        return this.#v.has(t.task_id) ? [] : [t];
      case "background_tasks_changed": {
        if (!Array.isArray(t.tasks)) return [t];
        let e = t.tasks.filter((d) => !(_(d) && d.task_type === P)),
          s = e.length < t.tasks.length,
          n = s || this.#w,
          a = this.#g;
        return ((this.#w = s), (this.#g = y(e)), n && a === this.#g ? [] : [{ ...t, tasks: e }]);
      }
      default:
        return [t];
    }
  }
}
var M = 1e5;
function z(t, e, s) {
  let n = s?.call;
  if (n?.declined === !0) return Nm;
  if (t === XBe || t === f4e) return s?.stopped === !0 ? Nm : qmn;
  let a = `Permission denied for ${e}: `;
  if (t.startsWith(a)) return t.slice(a.length);
  return n !== void 0 &&
    n.executed === void 0 &&
    n.toolDenialKind === void 0 &&
    n.permissionDecision === void 0 &&
    !s?.stopped
    ? `<tool_use_error>${t}</tool_use_error>`
    : t;
}
function V({ call: t, tool: e, row: s, mcpResult: n }) {
  let { result: a } = t;
  if (t.servedText !== void 0 || t.phase !== "complete") return;
  let d = Pqt(s.toolUseResultStripped ? a : s.toolUseResult, M, M);
  if (d.chars + d.values > M) return;
  if (e.isMcp === !0) {
    if (n === void 0) return;
    let { data: u, structuredContent: p } = n;
    return { content: u, result: p === void 0 ? u : { content: u, structuredContent: p } };
  }
  let { content: o } = e.mapToolResultToToolResultBlockParam(a, t.toolUseId);
  return Array.isArray(o) ? { content: o, result: a } : void 0;
}
function x(t, e, s) {
  let n = s && V(s),
    a = w(t).map((o) =>
      o.type !== "tool_result" || typeof o.content !== "string"
        ? o
        : o.is_error === !0
          ? { ...o, content: z(o.content, e, s) }
          : { ...o, content: n?.content ?? (o.content || `(${e} completed with no output)`) },
    ),
    d = a.find((o) => o.is_error === !0);
  return H({
    ...E(t, a),
    ...(n !== void 0 && { tool_use_result: n.result }),
    ...(d !== void 0 && { tool_use_result: bSr(String(d.content)) }),
  });
}
function txi(t, e) {
  return [...oL(t.row, e)].flatMap((s) =>
    s.type === "user" ? w(x(z0i(s, t.row, e), t.tool.name, t)) : [],
  );
}
function H(t) {
  let { message: e, tool_use_result: s } = t,
    n = _(s) && Array.isArray(s.toolsUsed);
  if (!n && t.isSynthetic !== !0) return t;
  return {
    ...t,
    ...(_(e) && { message: { ...e, content: n ? dAo(e.content) : V0i(e.content) } }),
    ...(_(s) &&
      Array.isArray(s.toolsUsed) && {
        tool_use_result: { ...s, toolsUsed: s.toolsUsed.filter((a) => !KX(a)) },
      }),
  };
}
function J(t) {
  let e = _(t.response) ? t.response.response : void 0,
    s = _(e) ? e.messageBreakdown : void 0;
  if (!_(s)) return t;
  for (let n of ["toolCallsByType", "attachmentsByType"]) {
    let a = s[n];
    if (Array.isArray(a))
      s[n] = a.filter((d) => !(_(d) && (KX(d.name) || d.name === "poll_events")));
  }
  return t;
}
function Q(t, e) {
  return (
    e.is_error === !0 &&
    t.is_virtual !== !0 &&
    !_(t.tool_use_result) &&
    typeof e.content === "string" &&
    !e.content.startsWith(Nm)
  );
}
function Z(t, e, s) {
  let n = e.find((o) => o.is_error === !0),
    a = t.tool_use_result;
  if (
    n === void 0 ||
    s ||
    !String(n.tool_use_id).startsWith(ixi) ||
    (_(a) && a.stoppedBy !== void 0)
  )
    return [];
  let d = ne(String(n.content), Y);
  return [
    {
      type: "system",
      subtype: "informational",
      level: "warning",
      content: d.split(/\W+/).some(KX)
        ? "Code that Claude ran was stopped before it finished."
        : `Code that Claude ran failed with this error: ${d}`,
      uuid: R(),
      session_id: t.session_id,
    },
  ];
}
function T(t) {
  try {
    t();
  } catch (e) {
    i(e);
  }
}
function tt(t) {
  let e = kC() && t.includes(Ee);
  return t.filter((s) => !KX(s) && !(e && (s === sr || s === vo)));
}
export { NWd, ppn, txi };
