// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lr } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ua } from "/$bunfs/root/chunk-8e8ebty4.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ys, In, uh } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ec, py } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Uo, arn } from "/$bunfs/root/chunk-we8hdwty.js";
import { Ev, tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { PN, o4, Vbe } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { Jp } from "/$bunfs/root/chunk-s0722ngg.js";
import { wbo } from "/$bunfs/root/chunk-94whxr88.js";
import { Mid, Did, Lid } from "/$bunfs/root/chunk-wevvc4bk.js";
import { eJt, LGe } from "/$bunfs/root/chunk-2ak4x2h9.js";
import { xea } from "/$bunfs/root/chunk-nmxv13n0.js";
import { stat as c } from "fs/promises";
import { dirname as d, isAbsolute as p, resolve as v } from "path";
var g = "tengu_woolly_blanket",
  w = ["zdr", "ldr", "hipaa"];
function m() {
  return w.some(Uo) || arn() !== null;
}
function f() {
  return PN() && !gt() && !o4() && !m();
}
function h() {
  let e = In(g, !1);
  return e.value === !0 && uh(e.source);
}
async function Yur() {
  return (await ys().catch(() => null), h() && (await y()));
}
async function y() {
  if (!f()) return !1;
  if ((await Jp(), tl("allow_remote_sessions") === "cache_miss")) await Vbe();
  return !R();
}
var _ = 1e4;
async function l(e) {
  let o = d(e);
  if (o === e) return;
  return (await c(o).then(
    (t) => t.isDirectory(),
    () => !1,
  ))
    ? o
    : l(o);
}
async function A(e, o) {
  if (!p(e) || eJt(e) || Ua(e, o) || e.split(/[\\/]/).includes(".."))
    return { verdict: "undetermined", folder: e, doubt: "unreachable" };
  let t = await LGe(e, o);
  if (t.verdict !== "local" || t.spelling !== v(e))
    return {
      verdict: "undetermined",
      folder: e,
      doubt: t.verdict === "unreadable" ? "unreadable" : "unreachable",
    };
  let i = await c(e).then(
    (n) => (n.isDirectory() ? "folder" : "gone"),
    (n) => (["ENOENT", "ENOTDIR"].includes(b(n) ?? "") ? "gone" : "unreadable"),
  );
  if (i === "unreadable") return { verdict: "undetermined", folder: e, doubt: "unreadable" };
  if (i === "gone") {
    let n = await l(e),
      s = n === void 0 ? void 0 : u(n);
    return s === void 0 || s.verdict === "elsewhere"
      ? { verdict: "undetermined", folder: e, doubt: "gone" }
      : { ...s, folder: e };
  }
  let r = u(e);
  if (r.verdict !== "elsewhere") return r;
  return (await wbo(e, { alsoOnMacos: !0 }))
    ? { verdict: "monorepo", folder: e }
    : { verdict: "elsewhere" };
}
function u(e) {
  let o = py(e),
    t = Ec();
  t.monorepoVerdictByDir.delete(e),
    (o === null ? a(e) : [o, ...a(e)]).forEach((n) => {
      t.rootByPath.delete(n),
        t.canonicalRootByRoot.delete(n),
        t.remoteSlugByRoot.delete(n),
        t.monorepoRuledOutByRoot.delete(n);
    });
  let r = Mid(e);
  if (r !== "elsewhere")
    return r === "monorepo"
      ? { verdict: r, folder: e }
      : { verdict: r, folder: e, doubt: "unreadable" };
  return o === null || (Lid(o) && !xea([e, o]).some(Did))
    ? { verdict: "elsewhere" }
    : { verdict: "undetermined", folder: e, doubt: "not_ruled_out" };
}
function a(e) {
  let o = d(e);
  return o === e ? [e] : [e, ...a(o)];
}
async function NTi(e) {
  return (
    (await ue(A(e, lr() ?? e), _)) ?? { verdict: "undetermined", folder: e, doubt: "too_slow" }
  );
}
function R() {
  return tl("allow_remote_sessions") !== null || Ev() || m();
}
export { Yur, NTi };
