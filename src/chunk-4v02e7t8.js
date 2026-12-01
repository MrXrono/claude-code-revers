// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { f9 } from "/$bunfs/root/chunk-jx17vkaz.js";
import { Dtn, dUt, a2e } from "/$bunfs/root/chunk-4ev3dmtb.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { dw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { dd } from "/$bunfs/root/chunk-789n3rpq.js";
var Ftl = 30000,
  Zoe = "bridge-failed",
  lfn = "disabled after repeated failures \xB7 restart to retry",
  Wvi = "Remote Control not started here";
function $tl(e, { crossSessionMessaging: t }, r = new Date()) {
  let n =
    e.startedAt > 0 && e.startedAt <= r.getTime()
      ? ` (started ${dw(new Date(e.startedAt), { now: r })})`
      : "";
  return `${Wvi} \xB7 another Claude Code on this machine${n} already has Remote Control for this conversation${t ? ", so this terminal can't see your sessions on other machines and they can't reach it" : ""} \xB7 run /remote-control to move it to this terminal`;
}
var Gvi = 150;
function CKt() {
  let e = new Date(),
    t = String(e.getHours()).padStart(2, "0"),
    r = String(e.getMinutes()).padStart(2, "0"),
    n = String(e.getSeconds()).padStart(2, "0");
  return `${t}:${r}:${n}`;
}
function xcr(e, t) {
  return `${f9(void 0, t)}/code?environment=${e}`;
}
function zvi(e, t) {
  let r = t + 20;
  return t + 10 - (e % r);
}
function zjn(e, t) {
  let r = ie(e),
    n = t - 1,
    i = t + 1;
  if (n >= r || i < 0) return { before: e, shimmer: "", after: "" };
  let g = Math.max(0, n),
    s = 0,
    c = "",
    a = "",
    u = "";
  for (let { segment: o } of dd().segment(e)) {
    let l = ie(o);
    if (s + l <= g) c += o;
    else if (s > i) u += o;
    else a += o;
    s += l;
  }
  return { before: c, shimmer: a, after: u };
}
var m = { label: "/rc failed", color: "error" },
  d = { label: "/rc reconnecting", color: "warning" },
  f = { label: "/rc active", color: "success" },
  p = { label: "/rc connecting\u2026", color: "warning" };
function Yqe({ error: e, connected: t, sessionActive: r, reconnecting: n }) {
  if (e) return m;
  if (n) return d;
  if (r || t) return f;
  return p;
}
function Iwo(e) {
  return `Code anywhere with the Claude mobile app or ${e}`;
}
var Utl = "Or ask Claude to work in this folder from your projects on claude.ai";
function Mwo(e) {
  return `Continue coding in the Claude mobile app or ${e}`;
}
var Kvi = "Run /remote-control to retry";
function Dwo(e) {
  return (
    e === Dtn ||
    e === dUt ||
    e === a2e ||
    e?.includes("/login") === !0 ||
    e?.includes("/remote-control") === !0 ||
    e?.includes("restart") === !0 ||
    e?.includes("policy") === !0 ||
    e?.includes("update") === !0
  );
}
function Btl(e, t) {
  return `\x1B]8;;${t}\x07${e}\x1B]8;;\x07`;
}
export { Ftl, Zoe, lfn, Wvi, $tl, Gvi, CKt, xcr, zvi, zjn, Yqe, Iwo, Utl, Mwo, Kvi, Dwo, Btl };
