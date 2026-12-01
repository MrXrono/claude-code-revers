// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { iin, pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { Lf, Xx, OZ, Q7, YTt, lR, T_ } from "/$bunfs/root/chunk-dp4gr656.js";
import { Am, Tu } from "/$bunfs/root/chunk-amve48s7.js";
var BTn = "next";
function _se(t, n, o) {
  let s = !1,
    r;
  return (
    n.update(t, (e) => {
      if (((r = e), e.notified)) return e;
      if (((s = !0), o?.skipStampIfRunning && e.status === "running")) return e;
      return { ...e, notified: !0 };
    }),
    { claimed: s, task: r }
  );
}
var Ohe = new RegExp(
    `^<${Lf}>\\n<${Xx}>([^<]+)</${Xx}>` +
      [OZ, Q7, YTt].map((t) => `(?:\\n<${t}>[^<]*</${t}>)?`).join("") +
      `\\n<${lR}>`,
  ),
  g =
    "It is being resumed automatically from its saved transcript, which may lack its last steps. It reports back to you in a notification when it is done, so do not start its task again unless the user asks for that.";
function V5l(t) {
  let n = t.indexOf(`</${T_}>`);
  return n >= 0 && t.slice(0, n).endsWith(g);
}
function ca({
  taskId: t,
  toolUseId: n,
  taskType: o,
  outputFile: s,
  status: r,
  summary: e,
  summaryLead: l,
  body: u,
  trailing: f,
}) {
  let m = [
      [Xx, t],
      [OZ, n],
      [Q7, o],
      [YTt, s],
      [lR, r],
      [T_, e],
    ],
    a = `<${Lf}>`;
  for (let [i, T] of m)
    if (T)
      a += `
${i === T_ ? (l ?? "") : ""}<${i}>${T}</${i}>`;
  let c = (f ?? "").replaceAll(new RegExp(`<(?=${iin(Lf, !0)}\\b)`, "gi"), "&lt;"),
    d = `${a}${u ?? ""}`,
    p = Tu(
      Am.filter((i) => d.includes(pn(i))),
      d,
    ).trimEnd();
  return `${a}${
    p &&
    `
${p}`
  }${u ?? ""}
</${Lf}>${c}`;
}
export { BTn, _se, Ohe, V5l, ca };
