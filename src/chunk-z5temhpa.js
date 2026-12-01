// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function zpo(e) {
  let t;
  for (let n in e)
    if (n.startsWith("_PROTO_")) {
      if (t === void 0) t = { ...e };
      delete t[n];
    }
  return t ?? e;
}
var u = 1000;
function c() {
  return { eventQueue: [], sink: null, droppedEventCount: 0 };
}
function r(e, t) {
  if (e.eventQueue.length >= u) e.eventQueue.shift(), e.droppedEventCount++;
  e.eventQueue.push(t);
}
class s {
  state = c();
}
var v = new W(() => new s());
function i() {
  return nr(v);
}
function T2a(e) {
  let t = i().state;
  if (t.sink !== null) return !1;
  if (((t.sink = e), t.eventQueue.length > 0)) {
    let n = t.eventQueue;
    (t.eventQueue = []),
      queueMicrotask(() => {
        for (let o of n)
          if (o.async) e.logEventAsync(o.eventName, o.metadata);
          else e.logEvent(o.eventName, o.metadata);
      });
  }
  return !0;
}
function A2a() {
  try {
    return i().state.sink?.keepsWholeEvents?.() ?? !0;
  } catch {
    return !0;
  }
}
function l(e, t) {
  let n = i().state;
  if (n.sink === null) {
    r(n, { eventName: e, metadata: t, async: !1 });
    return;
  }
  n.sink.logEvent(e, t);
}
async function dl(e, t) {
  let n = i().state;
  if (n.sink === null) {
    r(n, { eventName: e, metadata: t, async: !0 });
    return;
  }
  await n.sink.logEventAsync(e, t);
}
var a;
function C2a(e, t) {
  let n = a;
  a = e;
  try {
    t();
  } finally {
    a = n;
  }
}
function R2a() {
  return a;
}
export { zpo, T2a, A2a, l, dl, C2a, R2a };
