// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { o, M, x, I, Fn, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { lO, GJo } from "/$bunfs/root/chunk-551rmmxf.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { Qu } from "/$bunfs/root/chunk-j1694q4f.js";
import { rE } from "/$bunfs/root/chunk-js1t4nw2.js";
import { m7 } from "/$bunfs/root/chunk-51v8sggp.js";
import { gRr, pnt, Be, t8n, _J, Mt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $5e } from "/$bunfs/root/chunk-hgve582x.js";
import { IC } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { Cpr } from "/$bunfs/root/chunk-bk76v699.js";
import { RY } from "/$bunfs/root/chunk-y9vcmgh7.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { xp } from "/$bunfs/root/chunk-b2bdezrg.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var sGn = f(() => Fn({ type: x("text"), text: o().min(1) }));
function oGn(t) {
  let e = GJo(t, 0, new Map()),
    n = lO(e);
  if (n !== void 0) throw new je(`message.data ${n}`);
  return e;
}
var Apr = (t) => (t.kind === "plugin" && "name" in t ? t.name : void 0);
function WCi(t, e) {
  let { message: n } = t,
    r = n.content.flatMap((l) => {
      let k = sGn().safeParse(l);
      return k.success ? [k.data.text] : [];
    }),
    s = n.content.find((l) => l.type !== "text");
  if (s !== void 0 || r.length !== n.content.length)
    return {
      reason: `a ${s?.type ?? "text"} block the conversation does not take from a plugin (a row a plugin appends carries text blocks)`,
    };
  let { name: m = "", data: u } = n,
    p = Apr(t.origin),
    i = p !== void 0 && RY(m) === p;
  if (!i && u !== void 0) return { reason: "data on a row its plugin did not name" };
  let d = i && { pluginRow: { plugin: p, name: m, ...(u !== void 0 && { data: oGn(u) }) } },
    c = n.type === "user" && n.isMeta === !0,
    h = i && r.length === 0;
  if (n.type === "system" || (c && h)) {
    let [l] = h ? [""] : r;
    return l !== void 0 && r.length <= 1
      ? { row: { ...Mt(l, "info"), uuid: e, ...d }, ...d }
      : { reason: "a notice that is not one text block" };
  }
  return c
    ? {
        row: Be({
          content: r.map((l) => ({ type: "text", text: l })),
          isMeta: !0,
          uuid: e,
          ...(p !== void 0 && { origin: { kind: "plugin", name: p } }),
        }),
        ...d,
      }
    : {
        reason:
          `a ${n.type} row` +
          (n.type === "user" ? " that is not isMeta" : "") +
          " (a plugin appends a user-role isMeta row or a system notice; a prompt is $.prompt.submit)",
      };
}
function GCi(t, e) {
  let n = t ?? "main";
  if (e) return `${n} is a conversation no plugin may shape`;
  if (t === void 0) return "this session keeps no conversation to append to";
  return `no running loop is ${t}`;
}
var Tpr = (t) => _J(t).messages.map((e) => ({ content: e.message.content }));
function rGn(t) {
  let { content: e } = t;
  return typeof e === "string" ? [e] : e.flatMap((r) => (r.type === "text" ? [r.text] : []));
}
function BCi(t) {
  let e = "content" in t ? t.content : void 0;
  return typeof e === "string" && e !== "" ? e : void 0;
}
function tpn(t) {
  switch (t.type) {
    case "user":
    case "assistant":
      return gRr(t.message.content);
    case "attachment": {
      let e = $5e(t);
      return e === void 0
        ? Tpr(t)
            .flatMap(rGn)
            .map((n) => ({ type: "text", text: n }))
        : gRr(e);
    }
    case "system": {
      let e = BCi(t);
      return e === void 0 ? [] : [{ type: "text", text: e }];
    }
  }
}
function Eys(t, e) {
  if ($5e(t) !== void 0) return { type: "user", role: "user", content: tpn(t) };
  let n = t.type === "attachment",
    r = t.type === "system",
    s = n ? t.attachment.type : r ? t.subtype : void 0,
    m = !Qu(t),
    u = t.type === "assistant" ? "assistant" : "user",
    p = "isMeta" in t && t.isMeta === !0,
    i = pnt(m7(t), e);
  return {
    type: t.type,
    ...(s !== void 0 && { name: s }),
    ...(m && { role: u }),
    ...(p && { isMeta: !0 }),
    content: tpn(t),
    ...(i && { name: i.name }),
    ...(i?.data !== void 0 && { data: i.data }),
  };
}
var jCi = (t, e) =>
  !t8n(t) &&
  e.length > 0 &&
  e.every(({ content: n }) => typeof n === "string" || n.every((r) => r.type === "text"));
async function uko(t, e) {
  let r = e?.isHookable === !0 ? e : void 0,
    s = ct(t.uuid),
    m = GCi(t.agentId, e !== void 0),
    p =
      s !== null && r !== void 0
        ? WCi(t, s)
        : { reason: s === null ? "a uuid the engine did not mint" : m };
  if (r === void 0 || "reason" in p) {
    let c = "reason" in p ? p.reason : m;
    throw new je(`$.session.append: refused: ${c}`);
  }
  let { row: i, pluginRow: d } = p;
  if (i.type === "user") {
    let c = Apr(t.origin);
    r.notes.add([
      {
        rowUuid: i.uuid,
        ...(c !== void 0 && { plugin: c }),
        content: rE(i.message.content),
        ...(d && { pluginRow: d }),
      },
    ]),
      Cpr(r);
  } else (r.keepArrived ?? r.keep)([i]), r.arrived([i]);
  return { message: { ...Eys(i), ...(d && hn(d, "plugin")) }, uuid: i.uuid };
}
var vpr = new Set(["text", "image", "document"]);
function Zfn(t) {
  let e = new Map();
  return t.map((n) => {
    if (vpr.has(n.type)) return;
    if (n.type === "tool_use" && typeof n.id === "string") return `tool_use:${n.id}`;
    let r = n.tool_use_id;
    if (n.type === "tool_result" && typeof r === "string") return `tool_result:${r}`;
    let s = e.get(n.type) ?? 0;
    return (e.set(n.type, s + 1), `${n.type}#${s}`);
  });
}
var LCi = f(() => Fn({ type: o() }));
var sVt = (t) =>
  Array.isArray(t)
    ? t.flatMap((e) => {
        let n = LCi().safeParse(e);
        return n.success ? [n.data] : [];
      })
    : [];
var uPt = (t, e) =>
  e.flatMap((n) => {
    let r = n.kind === "text" ? n.text : t[n.index];
    return r === void 0 ? [] : [r];
  });
function epn(t, e) {
  if (e === void 0 || typeof e === "string") return e ?? t;
  let n = Array.isArray(t) ? t : [],
    r = new Set();
  return e.flatMap((s) => {
    let m = n.findIndex((i, d) => !r.has(d) && IC(i, s)),
      u = n[m],
      p = sGn().safeParse(s);
    if (u !== void 0) return (r.add(m), [u]);
    return p.success ? [{ type: "text", text: p.data.text }] : [];
  });
}
var HCi = new Set(["thinking", "redacted_thinking", "tool_result"]);
function NCi(t, e, n) {
  let r = e.findIndex((m, u) => !n.has(u) && vpr.has(m.type) && IC(m, t));
  if (r !== -1) return (n.add(r), { kind: "raised", index: r });
  let s = sGn().safeParse(t);
  return s.success ? { kind: "text", text: s.data.text } : void 0;
}
var Epr = "^";
var FCi = (t, e, n) => ({
  kind: "tool-result",
  index: t,
  ...(e !== void 0 && { content: e }),
  isError: n,
});
var $Ci = f(() =>
  Fn({
    type: x("tool_result"),
    content: pt([o(), I(Fn({ type: o() }))]).optional(),
    is_error: M().optional(),
  }),
);
function UCi(t, e, n) {
  let r = $Ci().safeParse(e);
  return r.success ? FCi(t, r.data.content, r.data.is_error ?? n) : { kind: "raised", index: t };
}
function cko(t, e) {
  if (t.length === 0) return [];
  let n = Zfn(t),
    r = new Set(n.filter((a) => a !== void 0)),
    s = n.filter((a, y) => a !== void 0 && t[y]?.type === "tool_result"),
    m = Zfn(e),
    u = U(e, (a) => a.type === "tool_result" && typeof a.tool_use_id !== "string") === s.length,
    p = new Map(),
    i = new Map(),
    d = new Set(),
    c = Epr,
    h = 0;
  e.forEach((a, y) => {
    let T = a.type === "tool_result" && typeof a.tool_use_id !== "string",
      g = T ? (u ? s[h++] : void 0) : m[y];
    if (g === void 0 && !T) {
      let O = NCi(a, t, d),
        C = p.get(c) ?? [];
      if (O !== void 0) p.set(c, [...C, O]);
      return;
    }
    if (g === void 0 || !r.has(g)) return;
    if (((c = g), a.type === "tool_result")) i.set(g, a);
  });
  let l = t.findIndex((a) => !HCi.has(a.type)),
    k = l === -1 ? t.length : l,
    A = [];
  if (
    (t.forEach((a, y) => {
      if (y === k) A.push(...(p.get(Epr) ?? []));
      let T = n[y];
      if (T === void 0) return;
      let g = i.get(T);
      A.push(
        g === void 0 ? { kind: "raised", index: y } : UCi(y, g, a.is_error === !0),
        ...(p.get(T) ?? []),
      );
    }),
    k === t.length)
  )
    A.push(...(p.get(Epr) ?? []));
  return A.length > 0 ? A : [{ kind: "text", text: xp }];
}
import { randomUUID as it } from "crypto";
var fko = ({ message: t, agentId: e }, n) => ({
  message: {
    type: t.type,
    ...(t.type === "user" && { role: "user", isMeta: !0 }),
    content: t.content,
    ...(RY(t.name) === n && { name: t.name, ...(t.data !== void 0 && { data: oGn(t.data) }) }),
  },
  door: "note",
  origin: { kind: "plugin", name: n },
  uuid: it(),
  ...(e !== void 0 && { agentId: e }),
});
export {
  oGn,
  LCi,
  sVt,
  uPt,
  rGn,
  vpr,
  Zfn,
  HCi,
  sGn,
  NCi,
  Epr,
  FCi,
  $Ci,
  UCi,
  cko,
  epn,
  Tpr,
  BCi,
  tpn,
  jCi,
  Eys,
  Apr,
  WCi,
  GCi,
  uko,
  fko,
};
