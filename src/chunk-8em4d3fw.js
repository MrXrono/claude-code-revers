// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gui, van } from "/$bunfs/root/chunk-2nagfqm8.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function UHn(r, o = "aborted") {
  let { reason: t } = r;
  return t instanceof Error ? t.message : t === void 0 ? o : String(t);
}
var $Ud = (r) => `the answer is not plain data: ${r}`;
class je extends Error {
  name = "HooksError";
  telemetryMessage = "function hooks error (message not reported: it may contain plugin details)";
  thrownName;
}
function aQo(r, o) {
  if (!k(r) || ArrayBuffer.isView(r))
    throw new je(
      `${o}: next() takes the event's argument: next(e) passes it on, next({ ...e, x }) rewrites it`,
    );
  return r;
}
function sns(r) {
  if (!(r instanceof Error)) return;
  let o = r.cause;
  return typeof o === "string" ? o : void 0;
}
var Ali = (r) =>
  typeof r === "object" &&
  r !== null &&
  "aborted" in r &&
  typeof r.addEventListener === "function" &&
  typeof r.removeEventListener === "function";
class x extends RangeError {}
var c = "failed in the session's process",
  g = new WeakMap();
function lQo(r, o) {
  return (g.set(r, o), r);
}
var H = new Set([
    "user-cancel",
    "remote-cancel",
    "shutdown",
    "interrupt",
    "turn-abort",
    "background",
    "refusal-fallback-edit",
    "recovery-timeout",
    "permission-stop",
    "ask-withdrawn-by-asker",
    "call-cut-by-plugin",
    "server-fallback-tombstone",
    "subagent-park",
    "repl-script-over",
    "repl-ask-declined",
    "workflow-abort",
    "user-skip",
    "user-retry",
    "stalled",
    "detached-ceiling",
    "end_conversation",
  ]),
  S = (r) => (H.has(r) ? r : "aborted");
function pBa(r) {
  if (!(r instanceof Error)) return c;
  let o = g.get(r);
  if (o !== void 0) return o;
  if (r instanceof je || r instanceof x) return r.message;
  if (r.name === "TimeoutError" || b(r) === "ETIMEDOUT") return "timed out";
  return $e(r) ? S(r.message) : c;
}
var dQo = ({ reason: r }) => (typeof r === "string" ? S(r) : pBa(r)),
  Vsn = (r, o) => lQo(new je(r + d(o)), r + pBa(o)),
  YTd = (r, o) => (r instanceof je && r !== o.reason ? lQo(r, c) : r);
var Muo = (r) => `next() argument is not plain data: ${r}`;
var mBa = "WebAssembly does not run here: not on the hosted server, nor in a test file's own hooks";
var Cli = (r, o) => `${r}: arguments are not plain data: ${o}`;
class AIe extends je {}
var XTd = (r) => r.reason instanceof AIe;
var hBa = (r, o) => (o === !0 ? new AIe(r) : new je(r));
var Rli = (r) => (r.reason instanceof AIe ? { isSettled: !0 } : {});
var UUd = (r) => (r instanceof AIe ? new je(r.message) : r);
var a = new WeakMap();
function ins(r, o) {
  if (typeof r === "object" && r !== null) a.set(r, o);
  return r;
}
var gBa = (r) => (typeof r === "object" && r !== null ? a.get(r) : void 0);
class xli extends je {
  asked;
  constructor(r, o) {
    super(r);
    this.asked = o;
  }
}
var m = new WeakSet();
var Pli = (r) => typeof r === "object" && r !== null && m.has(r);
function ans(r) {
  if (typeof r === "object" && r !== null) m.add(r);
  return r;
}
function y() {
  let r = new WeakMap();
  return {
    mark(o, t) {
      if (typeof o === "object" && o !== null && t !== void 0) r.set(o, t);
      return o;
    },
    of(o) {
      return typeof o === "object" && o !== null ? r.get(o) : void 0;
    },
  };
}
var l = y();
var BHn = (r, o) => l.mark(r, o);
var que = (r) => new je(`${r}: its environment was unloaded`);
var lns = (r, o, t) => ({ plugin: r, op: o, message: t });
function BUd(r, o) {
  let t = que(r);
  return BHn(t, lns(r, o, t.message));
}
var dns = (r) => l.of(r);
var O = `/** @jsxRuntime classic */
/** @jsx h */
/** @jsxFrag Fragment */
`;
var jHn = (r) => gui[van.find((o) => r.endsWith(o)) ?? ""] ?? "js";
function u(r) {
  let o = typeof r === "object" && r ? r : {},
    t = "errors" in o ? o.errors : void 0;
  return Array.isArray(t) ? t : [o];
}
function w(r, o) {
  let t = typeof r === "object" && r !== null,
    s = t && "message" in r ? String(r.message) : "",
    e = t && "position" in r ? r.position : void 0;
  if (
    !(
      typeof e === "object" &&
      e !== null &&
      "line" in e &&
      typeof e.line === "number" &&
      "column" in e
    )
  )
    return s;
  return `${s} (line ${Number(e.line) - o}, column ${String(e.column)})`;
}
var T = (r, o) =>
  u(r)
    .map((t) => w(t, o))
    .filter((t) => t !== "")
    .join("; ") || String(r);
var sr = 'Cannot use a "use strict" directive in a function with',
  ir = 12,
  pr = 4;
function A(r, o) {
  let t = Buffer.from(r),
    s = !1;
  for (let e of u(o)) {
    let p = typeof e === "object" && e !== null,
      f = p && "message" in e ? String(e.message) : "",
      i = p && "position" in e ? e.position : void 0,
      n = typeof i === "object" && i !== null && "offset" in i ? Number(i.offset) : -1,
      R = n + ir;
    if (f.startsWith(sr) && n >= 0 && /^(["'])use strict\1$/.test(t.toString("latin1", n, R)))
      t.write("_", n + pr), (s = !0);
  }
  return s ? t.toString() : void 0;
}
var ar = 4,
  j = new Map();
function NTt(r, o) {
  let t = jHn(r),
    s = t === "js",
    e = t === "ts" ? "" : O;
  if (s) return o;
  let p = `${e}${o}`;
  for (let f = 1; ; f++)
    try {
      let i = { loader: t, macro: !1 },
        n = j.get(t) ?? new Bun.Transpiler(i);
      return (j.set(t, n), n.transformSync(p));
    } catch (i) {
      let n = f < ar ? A(p, i) : void 0;
      if (n === void 0)
        throw new je(
          T(
            i,
            It(
              e,
              `
`,
            ),
          ),
        );
      p = n;
    }
}
var qsn = (r) => van.some((o) => r.endsWith(o));
var Ysn = 32;
var Xsn = 1048576;
var uVe = 8388608;
var xXe = (r) => r.endsWith(".wasm");
export {
  UHn,
  $Ud,
  je,
  aQo,
  sns,
  Ali,
  lQo,
  pBa,
  dQo,
  Vsn,
  YTd,
  Muo,
  mBa,
  Cli,
  AIe,
  XTd,
  hBa,
  Rli,
  UUd,
  ins,
  gBa,
  xli,
  Pli,
  ans,
  BHn,
  que,
  lns,
  BUd,
  dns,
  jHn,
  NTt,
  qsn,
  Ysn,
  Xsn,
  uVe,
  xXe,
};
