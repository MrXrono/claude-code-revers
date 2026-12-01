// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { rh } from "/$bunfs/root/chunk-66b6a81r.js";
import { Op } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { L0e, iB } from "/$bunfs/root/chunk-axthnxg7.js";
import { Wu } from "/$bunfs/root/chunk-4m23xpy1.js";
import { yee, CI, za } from "/$bunfs/root/chunk-xyd3tbp7.js";
import { RDs, V0o, aRe } from "/$bunfs/root/chunk-80fdvzwc.js";
import { iv } from "/$bunfs/root/chunk-tg9z95jr.js";
import { Bcn } from "/$bunfs/root/chunk-x37cytcc.js";
import { jcn, Wcn } from "/$bunfs/root/chunk-eqb1v6vz.js";
import { gBe } from "/$bunfs/root/chunk-kpp4b33m.js";
import { Gcn, Mk } from "/$bunfs/root/chunk-tevctak3.js";
import { c2 } from "/$bunfs/root/chunk-8r71m8ay.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { f4t } from "/$bunfs/root/chunk-br7fsq18.js";
import { xq } from "/$bunfs/root/chunk-v90q7x56.js";
import { fn, Se, D, Or, oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { gg } from "/$bunfs/root/chunk-8t269xcn.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var h = {};
yo(h, { PILL_INDENT_COLUMNS: () => y, ToolProgressHint: () => P, default: () => h });
V();
V();
var y_o = fn(!1);
V();
var f = "ctrl+b",
  C = "ctrl+x ctrl+b",
  S = new Set([f, C].map((t) => iB(L0e(t))));
function j(t) {
  for (let o of t) {
    if (o.context !== "Task") continue;
    let i = iB(o.chord);
    if (o.action === "task:background") {
      if (!S.has(i)) return !0;
    } else if (o.action === null && S.has(i)) return !0;
  }
  return !1;
}
function __o({ handler: t, isActive: o }) {
  let i = c2(),
    c = Wu("task:background", "Task", f),
    m = oc(),
    a = m?.bindings,
    s = oe(() => (a ? j(a) : !1), [a]),
    l = Or(t),
    u = !(i && !s);
  D(() => {
    if (!m || !o) return;
    return m.registerHandler({
      action: "task:background",
      context: "Task",
      handler: () => l(),
      singleKey: u,
    });
  }, [m, o, u]);
  let d = s ? c : C,
    b =
      c === ""
        ? ""
        : f4t()
          ? d
              .split(" ")
              .map((p) => (p === f ? `${f} ${f}` : p))
              .join(" ")
          : d;
  return { cohesionFixes: i, gateOnShortcut: b, resolvedShortcut: c };
}
var y = 5;
function H(s) {
  return s.props.hint === ""
    ? null
    : e(g, { paddingLeft: y, children: e(n, { dimColor: !0, children: s.props.hint }) });
}
var P = (t) => {
  let c = v(4),
    { toolUseId: o, hint: i } = t,
    m,
    a;
  if (c[0] !== i || c[1] !== o)
    (m = () => ({ requestId: o, props: { tool_use_id: o, kind: "background_hint", hint: i } })),
      (a = [o, i]),
      (c[0] = i),
      (c[1] = o),
      (c[2] = m),
      (c[3] = a);
  else (m = c[2]), (a = c[3]);
  return za.useRenderHook(za.useRenderInput("ToolProgress", m, a), H);
};
var O = 2,
  T = 160;
function Zus(t) {
  let a = v(13),
    { toolUseId: o, keyOnly: i } = t,
    c = i === void 0 ? !1 : i,
    m = iv(),
    s;
  if (a[0] !== m)
    (s = () => {
      aRe(m);
    }),
      (a[0] = m),
      (a[1] = s);
  else s = a[1];
  let l = s,
    u;
  if (a[2] !== l) (u = { handler: l, isActive: !0 }), (a[2] = l), (a[3] = u);
  else u = a[3];
  let { cohesionFixes: d, gateOnShortcut: b } = __o(u),
    p = Wu("task:background", "Task", "ctrl+b"),
    M = Se(y_o) || d,
    U;
  if (a[4] !== p || a[5] !== b || a[6] !== M)
    (U = M ? b : f4t() && p === "ctrl+b" ? "ctrl+b ctrl+b (twice)" : p),
      (a[4] = p),
      (a[5] = b),
      (a[6] = M),
      (a[7] = U);
  else U = a[7];
  let x = U;
  if (c) {
    return null;
  }
  if (gg() || (d && x === "")) {
    return null;
  }
  let F;
  if (a[8] !== x)
    (F = rh({ chord: x, action: "run in background", parens: !0, format: { keyCase: "lower" } })),
      (a[8] = x),
      (a[9] = F);
  else F = a[9];
  let k = F;
  if (k === "") {
    return null;
  }
  let A;
  if (a[10] !== k || a[11] !== o)
    (A = e(h.ToolProgressHint, { toolUseId: o, hint: k })), (a[10] = k), (a[11] = o), (a[12] = A);
  else A = a[12];
  return A;
}
function rjd(t, { verbose: o, theme: i }) {
  let { command: c } = t;
  if (!c) return null;
  if (!o) {
    let m = c.split(`
`);
    if (Op()) {
      let l = RDs(c);
      if (l) return l.length > T ? l.slice(0, T) + "\u2026" : l;
    }
    let a = m.length > O,
      s = c.length > T;
    if (a || s) {
      let l = c;
      if (a)
        l = m.slice(0, O).join(`
`);
      if (l.length > T) l = l.slice(0, T);
      return r(n, { children: [l.trim(), "\u2026"] });
    }
  }
  return c;
}
function sjd(t, { verbose: o, tools: i, terminalSize: c, inProgressToolCallCount: m }) {
  let a = t.at(-1);
  if (!a || !a.data) return Wcn();
  let s = a.data;
  return e(gBe, {
    fullOutput: s.fullOutput,
    output: s.output,
    elapsedTimeSeconds: s.elapsedTimeSeconds,
    totalLines: s.totalLines,
    totalBytes: s.totalBytes,
    timeoutMs: s.timeoutMs,
    verbose: o,
  });
}
function ijd() {
  return jcn();
}
function ajd(t, o, { verbose: i, theme: c, tools: m, style: a, input: s }) {
  let u = o.at(-1)?.data?.timeoutMs,
    d =
      typeof s === "object" && s !== null && "command" in s && typeof s.command === "string"
        ? s.command
        : void 0;
  return e(Bcn, { content: t, verbose: i, timeoutMs: u, style: a, command: d });
}
function ljd(t, { verbose: o, progressMessagesForMessage: i, tools: c }) {
  return e(Mk, { result: t, verbose: o });
}
function djd(t, { columns: o }) {
  if (t.isImage) return !1;
  return (
    xq(t.stdout, o) ||
    xq(typeof t.stderr === "string" ? Gcn(t.stderr).trim().replace(V0o, "") : t.stderr, o)
  );
}
export { y_o, __o, Zus, rjd, sjd, ijd, ajd, ljd, djd };
