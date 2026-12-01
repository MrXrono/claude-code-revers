// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { ene } from "/$bunfs/root/chunk-qeqysmdn.js";
import { wAn, bAn, PG } from "/$bunfs/root/chunk-mhwf42g5.js";
import { ok, uB } from "/$bunfs/root/chunk-5tf0d7k1.js";
import { ayn, QTl, rGi, sGi, iGi, kqn } from "/$bunfs/root/chunk-xcx32k8n.js";
import { sYe } from "/$bunfs/root/chunk-z53ayxs7.js";
import { fB, dXt } from "/$bunfs/root/chunk-ffap63rg.js";
import { Jq, i$ } from "/$bunfs/root/chunk-cm7q9ne9.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
class x {
  #e = new Map();
  #n = new Map();
  #t = new Map();
  #o = new Map();
  note(e, n, o = [], a = [], s = []) {
    if (n.length === 0 && a.length === 0 && s.length === 0) return;
    for (let [i, u] of [
      [this.#e, n],
      [this.#n, a],
      [this.#t, s],
      [this.#o, o],
    ]) {
      let w = i.get(e) ?? new Set();
      for (let r of u) w.add(r);
      i.set(e, w);
    }
  }
  listed(e) {
    return [...(this.#o.get(e) ?? [])];
  }
  shown(e) {
    return [...(this.#e.get(e) ?? [])];
  }
  lists(e) {
    return [...(this.#n.get(e) ?? [])];
  }
  objects(e) {
    return [...(this.#t.get(e) ?? [])];
  }
  tools() {
    return [...this.#e.keys()];
  }
  get any() {
    return this.#e.size > 0;
  }
}
var R = new Ue(() => new x());
var N = new W(() => ({ value: !1 })),
  D = new W(() => ({ value: !1 }));
function VTl(e, n, o, a = [], s = []) {
  let i;
  try {
    i = F();
  } catch {
    return (
      t("[connector upload] no session in reach, so no path form is shown for this tool"), !1
    );
  }
  if (n.length > 0 || a.length > 0 || s.length > 0) (nr(N).value = !0), tGi();
  return (R.of(i).note(e, n, V(o), a, s), !0);
}
function tGi() {
  nr(D).value = !0;
}
function nGi() {
  return nr(D).value;
}
function qTl(e) {
  let n = v();
  return n === void 0 || n === b ? [] : n.listed(e);
}
function $Rs(e) {
  let n = v();
  return C([
    ...(n === void 0 || n === b ? [] : n.tools()),
    ...(e === void 0 ? [] : T(e).tools.keys()),
  ]);
}
var M = se({ said: !1 }, (e) => {
  e.said = !1;
});
function _(e, n, { text: o, lists: a, objects: s }) {
  let i = e.get(n),
    u = {
      text: new Set([...(i?.text ?? []), ...o]),
      lists: new Set([...(i?.lists ?? []), ...a]),
      objects: new Set([...(i?.objects ?? []), ...s]),
    };
  if (u.text.size > 0 || u.lists.size > 0 || u.objects.size > 0) e.set(n, u);
}
var E = new WeakMap(),
  O = new WeakSet(),
  H = new WeakMap(),
  K = /^\s*\[(?:[\s[\],{}\d.eE+-]|null|true|false)*["']/,
  L = /^[^"']*(?:"[^"]*(?:$|"\s*(?:[,:}]|\]\s*(?:$|[,\]])))|'[^']*'\s*(?:,|\]\s*(?:$|[,\]])))/,
  B = /^[^"'\]]*(?:"[^"]*"|'[^']*')\s*(?:$|["'])/;
function U(e) {
  if (!e.trimStart().startsWith("[")) return !1;
  try {
    return Array.isArray(te(e)) && e.includes('"');
  } catch {
    return K.test(e) && (L.test(e) || B.test(e));
  }
}
function bqn(e, n, o, a, s, i = () => []) {
  let u = v();
  if (u === b) return { asked: "out_of_reach" };
  let w = T(a),
    r = w.unreadable,
    l = r
      ? Object.keys(n)
      : e === void 0
        ? []
        : C([...(u?.shown(e) ?? []), ...(w.tools.get(e)?.text ?? [])]),
    d = r || e === void 0 ? [] : C([...(u?.lists(e) ?? []), ...(w.tools.get(e)?.lists ?? [])]),
    h = r || e === void 0 ? [] : C([...(u?.objects(e) ?? []), ...(w.tools.get(e)?.objects ?? [])]);
  if (l.length === 0 && d.length === 0 && h.length === 0)
    return r ? { asked: "unknown", text: [], inObjects: [] } : { asked: "nothing" };
  let f = o(),
    g = i(),
    p = (c) => (Object.hasOwn(n, c) ? n[c] : void 0),
    m = C([...l, ...d]).filter(
      (c) =>
        !f.includes(c) &&
        (!r || I(s, c)) &&
        kqn(g.includes(c) ? QTl(p(c)) : p(c), (j) => l.includes(c) || j !== p(c) || U(j), {
          intoObjects: !0,
        }),
    ),
    k = h.filter((c) => !f.includes(c) && !g.includes(c) && ayn(p(c))),
    y = l.length + d.length > 0 && Object.keys(n).some((c) => !I(s, c));
  return {
    asked: r ? "unknown" : "named",
    text: C([...m, ...k]),
    inObjects: m.filter((c) => !kqn(p(c), () => !0)),
    ...(m.length === 0 && k.length > 0 && !y && { onlyPathObjects: !0 }),
    ...(y && { unlisted: !0 }),
  };
}
function I(e, n) {
  try {
    let o = Oe(e) ? e.properties : void 0;
    return Oe(o) && Object.hasOwn(o, n);
  } catch {
    return !1;
  }
}
function V(e) {
  try {
    let n = Oe(e) ? e.properties : void 0;
    return Oe(n) ? Object.getOwnPropertyNames(n) : [];
  } catch {
    return [];
  }
}
function YTl(e) {
  return {
    error: `No file was sent and ${e} was not called. The program that runs Claude Code made this call outside this session, so Claude Code could not reach the session's note of the connector arguments it asked you to fill with file paths. That note may be the only record of them, so rather than risk sending a file's path to a connector as plain text, Claude Code refuses every connector call made this way, whatever its arguments. The connector is not at fault, and neither is this call: changing it makes no difference. Calling again may or may not work; that depends on the program. Tell the user that the fault is in that program.`,
    code: "path_note_out_of_reach",
  };
}
function XTl(e, n) {
  return {
    error: Array.isArray(n)
      ? `No file was sent and ${e} was not called. Claude Code could not read the tool definitions saved in this conversation, so it cannot tell which connector arguments it asked you to fill with file paths. While that is so, it refuses connector calls that have text in an argument, even inside a list or object, and calls that have an argument ${e} does not list. The one exception is a local file's path in an argument for which Claude Code, or the app that runs it, sends the file. The connector is not at fault. Tell the user that starting a new conversation avoids this.`
      : `No file was sent and ${e} was not called. Claude Code was given this call without the conversation's messages, so it could not read the tool definitions saved in this conversation and cannot tell which connector arguments it asked you to fill with file paths. While that is so, it refuses connector calls that have text in an argument, even inside a list or object, and calls that have an argument ${e} does not list. The one exception is a local file's path in an argument for which Claude Code, or the app that runs it, sends the file. The connector is not at fault, and a new conversation will not help. Tell the user that the fault is in Claude Code or in the program that runs Claude Code.`,
    code: "path_record_unreadable",
  };
}
function oGi(e) {
  let n = v();
  if (n === b) return !0;
  let o = T(e);
  return (n?.any ?? !1) || o.unreadable || o.tools.size > 0;
}
var b = Symbol("the note of path forms is out of reach");
function v() {
  try {
    return R.peek(F());
  } catch (e) {
    if (nr(N).value)
      return (
        t(`[connector upload] this session's note of path forms is out of reach: ${i$(e)}`, {
          level: "warn",
        }),
        b
      );
    return;
  }
}
function T(e) {
  let n = new Map();
  if (!Array.isArray(e)) {
    let s = P();
    if (!M.said)
      (M.said = !0),
        t(
          s
            ? "[connector upload] a tool call had no messages list, so the tool definitions this conversation saved could not be read for it; while uploads are on, a call with no list is refused if it holds text outside the arguments the upload fills"
            : "[connector upload] a tool call had no messages list; uploads are off in this session, so no call is refused for that: it was checked only against the path forms this session showed",
        );
    return { tools: n, unreadable: s };
  }
  let o = z(n, e);
  if (o.length === 0) return { tools: n, unreadable: !1 };
  let a = P();
  if (!O.has(e))
    O.add(e),
      t(
        a
          ? "[connector upload] reading the tool definitions saved in this conversation threw, so in this conversation connector calls with text outside the arguments the upload fills are refused; a new conversation avoids this"
          : "[connector upload] reading the tool definitions saved in this conversation threw; uploads are off in this session, so no call is refused for that: a call that is checked is judged by the definitions that could be read and the path forms this session showed",
      ),
      Jq(
        new A(
          `MCP connector upload: reading the tool definitions saved in this conversation threw (${i$(o[0])})`,
          "MCP connector upload: reading the tool definitions saved in this conversation threw",
        ),
        o[0],
      );
  return { tools: n, unreadable: a };
}
function z(e, n) {
  let o = [],
    a = !1;
  try {
    let i = E.get(n),
      u = i !== void 0 && i.length === n.length && i.last === n.at(-1) ? i.rows : new WeakMap();
    for (let r of n) {
      let l;
      try {
        if (!S(r)) continue;
        let { attachment: d } = r,
          h = u.get(r);
        if (h !== void 0 && h.attachment === d) {
          if (((l = h.asks), h.damage !== void 0)) o.push(h.damage);
        } else {
          let f = [],
            g = G(r, f);
          if (g.length === 0 && f.length === 0) continue;
          let p = new Map();
          l = p;
          for (let [m, k] of g) {
            let y = Oe(k) ? k.input_schema : void 0;
            _(p, m, { text: rGi(y), lists: sGi(y), objects: iGi(y) });
          }
          u.set(r, { attachment: d, asks: p, ...(f.length > 0 && { damage: f[0] }) }), o.push(...f);
        }
      } catch (d) {
        (a = !0), o.push(d);
      }
      if (l === void 0) continue;
      for (let [d, h] of l) _(e, d, h);
    }
    if (!a) E.set(n, { length: n.length, last: n.at(-1), rows: u });
    let w = [];
    for (let r of n)
      try {
        if (S(r)) {
          let { attachment: f, uuid: g } = r,
            p = f.type === "deferred_tools_delta" ? f.surfacedNames : void 0,
            m = Array.isArray(p) ? p : [];
          for (let k of m) if (typeof k === "string") w.push({ toolUseId: g, toolName: k });
          continue;
        }
        let l = Oe(r) && r.type === "user" ? r.message : void 0,
          d = typeof l === "object" && l !== null && "content" in l ? l.content : void 0,
          h = Array.isArray(d) ? d : [];
        for (let f of h)
          if (bAn(f) && typeof f.tool_use_id === "string") {
            for (let g of f.content)
              if (wAn(g)) w.push({ toolUseId: f.tool_use_id, toolName: g.tool_name });
          }
      } catch (l) {
        o.push(l);
      }
    for (let r of w) {
      let l = PG().get(r),
        d = l?.kind === "sent" ? l.entry.schema : void 0;
      if (!Oe(d) || typeof d.name !== "string") continue;
      _(e, d.name, {
        text: rGi(d.input_schema),
        lists: sGi(d.input_schema),
        objects: iGi(d.input_schema),
      });
    }
  } catch (i) {
    o.push(i);
  }
  let s = H.get(n);
  if (s !== void 0) {
    for (let [i, u] of s.asks) _(e, i, u);
    o.push(...s.thrown);
  }
  return o;
}
function X(e) {
  let n = new Map(),
    o = z(n, e);
  return n.size === 0 && o.length === 0 ? void 0 : { asks: n, thrown: o.slice(0, 1) };
}
function JTl(e) {
  let n = X(e);
  if (n === void 0) return;
  let o = Object.freeze([]);
  return (H.set(o, n), O.add(o), o);
}
function P() {
  let e = ene() ? !0 : !1;
  return !fB() && !e && q(dXt());
}
function q(e) {
  return e === "unreadable" ? nGi() : e;
}
function G(e, n) {
  if (!S(e)) return [];
  switch (e.attachment.type) {
    case "prompt_snapshot": {
      let o = ok([e]);
      if (o === void 0) throw Error("a saved prompt_snapshot row does not read as one");
      return [...o.toolEntries];
    }
    case "deferred_tools_record": {
      let { entries: o } = uB([e]),
        a = e.attachment.entries;
      if (
        !Array.isArray(a) ||
        a.some((s) => !Oe(s) || typeof s.name !== "string" || !o.has(s.name))
      )
        n.push(Error("a saved deferred_tools_record row does not read as one"));
      return [...o];
    }
    case "deferred_tools_delta":
      return [...sYe([e]).values()].flatMap((o) => [...o].map(([a, { definition: s }]) => [a, s]));
    default:
      return [];
  }
}
function S(e) {
  return Oe(e) && e.type === "attachment" && Oe(e.attachment);
}
export { VTl, tGi, nGi, qTl, $Rs, bqn, YTl, XTl, oGi, JTl };
