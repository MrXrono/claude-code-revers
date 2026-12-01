// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sni, zve, kon, Kve } from "/$bunfs/root/chunk-zjnscmz0.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { cmo, sOd, lOd, o8, dOd, cOd, fmo } from "/$bunfs/root/chunk-j1694q4f.js";
function g5s(e, n) {
  return e.filter((o) => {
    let t = o8(o);
    if (t === void 0) return !0;
    if (n.has(t)) return !1;
    return (n.add(t), !0);
  });
}
function p(e) {
  if (e === void 0) return;
  let n = Sni(e) ?? { type: "unknown" };
  if (n.type !== "client_configured" || !k(e)) return n;
  if (kon(e.plugin_id)) return { ...n, plugin_id: e.plugin_id };
  return n.plugin_id_hash === void 0 && e.plugin_id === void 0 ? n : { ...n, plugin_id: zve };
}
function tFt(e) {
  return typeof e === "string" && /^msg_(?:staging_|local_)?[A-Za-z0-9]{1,64}$/.test(e);
}
var _ = 2147483648;
function m(e) {
  return e === "artifact" || e === "memory" || e === "session" ? e : void 0;
}
function w(e) {
  return e === "read" || e === "write" || e === "copy" ? e : void 0;
}
function fga(e) {
  if (!k(e)) return;
  if (e.response_id !== void 0)
    return tFt(e.response_id)
      ? {
          response_id: e.response_id,
          listed: Array.isArray(e.listed) ? e.listed.filter(tFt) : [],
          ...(Kve(e.mark_sent_by) && { mark_sent_by: e.mark_sent_by }),
        }
      : void 0;
  let n = {};
  if (typeof e.tool_name === "string") n.tool_name = e.tool_name;
  if (Kve(e.tool_use_id)) n.tool_use_id = e.tool_use_id;
  if (Kve(e.event_id)) n.event_id = e.event_id;
  if (n.tool_use_id === void 0 && n.event_id === void 0) return;
  if (n.tool_use_id !== void 0 && n.tool_name === void 0) n.tool_name = "";
  if (e.inner_call_index !== void 0) {
    if (
      typeof e.inner_call_index !== "number" ||
      !Number.isSafeInteger(e.inner_call_index) ||
      e.inner_call_index < 0 ||
      e.inner_call_index >= _
    )
      return;
    n.inner_call_index = e.inner_call_index;
  }
  if (e.no_message === !0) n.no_message = !0;
  if (e.implicit === !0) n.implicit = !0;
  if (e.carried === !0) n.carried = !0;
  let o = p(e.server);
  if (o !== void 0) n.server = o;
  if (Kve(e.mcp_tool_name)) n.mcp_tool_name = e.mcp_tool_name;
  let t = lOd(e.web);
  if (t !== void 0) n.web = t;
  if (e.plugin_id !== void 0) n.plugin_id = kon(e.plugin_id) ? e.plugin_id : zve;
  if ("source" in e && e.source !== void 0) {
    let d = e.source;
    if (!k(d) || !Kve(d.type) || !(Kve(d.id) || d.id === null)) return;
    n.source = { type: d.type, id: d.id };
  }
  if ("touched" in e && e.touched !== void 0) {
    let d = e.touched;
    if (!k(d)) return;
    let u = m(d.kind),
      f = w(d.action);
    if (
      u === void 0 ||
      f === void 0 ||
      !(Kve(d.id) || d.id === null) ||
      !(d.to === void 0 || Kve(d.to))
    )
      return;
    n.touched = { kind: u, id: d.id, action: f, ...(d.to !== void 0 && { to: d.to }) };
  }
  return n;
}
var jKr = 1;
function SQt(e, ...n) {
  for (let o of n) if (!e.incomplete?.includes(o)) e.incomplete = [...(e.incomplete ?? []), o];
}
function F(e) {
  if (!k(e)) return;
  let n = cOd.find((d) => d === e.type),
    o = dOd.find((d) => d === e.via);
  if (n === void 0 || o === void 0) return;
  let t = n === "unknown" ? (e.id === null ? null : void 0) : Kve(e.id) ? e.id : void 0;
  return t === void 0
    ? void 0
    : { type: n, id: t, via: o, ...(Kve(e.started) && { started: e.started }) };
}
function _td(e) {
  if (e.v !== jKr || !Array.isArray(e.sessions)) return { sessions: [], lost: !0 };
  let n = e.sessions.map(F);
  return { sessions: nke(n.flatMap((o) => o ?? [])), lost: n.some((o) => o === void 0) };
}
function nke(e) {
  let n = new Set();
  return e.filter((o) => {
    let t = fmo(o);
    if (n.has(t)) return !1;
    return (n.add(t), !0);
  });
}
function pga(e) {
  return k(e) && k(e.forkedFrom) && Kve(e.forkedFrom.sessionId) ? e.forkedFrom.sessionId : void 0;
}
function exn(e) {
  return k(e) && Kve(e.sessionId) ? e.sessionId : void 0;
}
function Ej(e, n) {
  return { type: "claude_code_session", id: e, via: n };
}
function y5s(e, n, o = []) {
  if (e.type === "data-flow-incomplete") {
    SQt(n, ...sOd(e.codes));
    return;
  }
  if (e.type !== "data-flow-records") return;
  if (e.v !== jKr) {
    SQt(n, cmo);
    return;
  }
  if (!Array.isArray(e.records)) {
    SQt(n, cmo);
    return;
  }
  let t = e.records.flatMap((r) => fga(r) ?? []);
  if (t.length < e.records.length) SQt(n, cmo);
  let d = n.records.splice(n.records.findLastIndex((r) => r.response_id === void 0) + 1),
    u = new Map(e.snapshot === !0 ? [] : d.map((r) => [r.response_id, r])),
    f = [],
    c = new Set();
  for (let r of t)
    if (r.response_id === void 0) f.push(r);
    else {
      let { listed: s, ...i } = r;
      s?.forEach((a) => {
        u.delete(a), c.add(a);
      }),
        u.set(r.response_id, i);
    }
  for (let r of c.size > 0 ? o : [])
    if (
      r.records.findLast(({ response_id: i }) => i === void 0 || c.has(i))?.response_id !== void 0
    )
      r.records = r.records.filter(({ response_id: i }) => !c.has(i));
  if (e.snapshot === !0) {
    n.records = [...g5s(f, new Set()), ...u.values()];
    return;
  }
  if (f.length === 0) {
    u.forEach((r) => n.records.push(r));
    return;
  }
  let l = new Map();
  n.records.forEach((r, s) => {
    let i = o8(r);
    if (i !== void 0) l.set(i, s);
  });
  for (let r of f) {
    let s = o8(r),
      i = s === void 0 ? void 0 : l.get(s),
      a = i === void 0 ? void 0 : n.records[i];
    if (i === void 0 || a === void 0) {
      if ((n.records.push(r), s !== void 0)) l.set(s, n.records.length - 1);
      continue;
    }
    if (a.carried === !0 && r.carried !== !0) {
      n.records[i] = r;
      continue;
    }
    if ((r.no_message === !0 && a.no_message !== !0) || r.web !== void 0)
      n.records[i] = {
        ...a,
        ...(r.no_message === !0 && { no_message: !0 }),
        ...(r.web !== void 0 && { web: r.web }),
      };
  }
  u.forEach((r) => n.records.push(r));
}
function _5s(e, n) {
  let o = e.get(n);
  if (o === void 0) (o = { records: [] }), e.set(n, o);
  return o;
}
function Std(e) {
  let n = { records: [] };
  return (
    y5s({ type: "data-flow-records", v: jKr, records: e.flatMap((o) => o.records) }, n),
    SQt(n, ...e.flatMap((o) => o.incomplete ?? [])),
    n
  );
}
export { g5s, tFt, fga, jKr, SQt, _td, nke, pga, exn, Ej, y5s, _5s, Std };
