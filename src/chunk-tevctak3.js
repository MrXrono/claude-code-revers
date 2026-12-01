// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { u1 } from "/$bunfs/root/chunk-dp4gr656.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, Ro } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Nc } from "/$bunfs/root/chunk-d5nfvkaf.js";
import { no } from "/$bunfs/root/chunk-djkba0fa.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ha, Fyt } from "/$bunfs/root/chunk-93t1y333.js";
import { Osa } from "/$bunfs/root/chunk-c4ns743c.js";
import { gxn, mit } from "/$bunfs/root/chunk-1vf0th0c.js";
function Gcn(p) {
  return p.replace(/<sandbox_violations>[\s\S]*?<\/sandbox_violations>/g, "");
}
function R(p) {
  let t = p
    .flatMap((o) => {
      if (!mit(o)) return [];
      let u = rd(o.text);
      return [Fyt(u) ?? u];
    })
    .join(`
`);
  return t.trim() === "" ? void 0 : t;
}
function Mk(p) {
  let a = v(33),
    { result: t, verbose: o, verbatim: u, calledTool: g } = p,
    L = u === void 0 ? !1 : u,
    T,
    h,
    y,
    w,
    k,
    I,
    P,
    W;
  if (a[0] !== g || a[1] !== t || a[2] !== L || a[3] !== o) {
    let i;
    let j = Array.isArray(t);
    let l;
    if (a[12] !== j || a[13] !== t)
      (l = typeof t === "string" ? t : j ? R(t) : void 0), (a[12] = j), (a[13] = t), (a[14] = l);
    else l = a[14];
    let f = l;
    let M = L || j;
    if (f === void 0) i = "Tool execution failed";
    else {
      let H = (M ? rd(f) : Gcn(rd(ha(f, "tool_use_error") ?? f)).replace(/<\/?error>/g, "")).trim();
      let x = o ? H : u1(H).rest;
      if (!o && !M && x.startsWith("InputValidationError: ")) i = "Invalid tool parameters";
      else if (!o && !M && g !== void 0 && Osa(Fyt(f.trim()) ?? f.trim(), g))
        i = "Tool wasn\u2019t available yet. Claude can retry.";
      else if (x.startsWith("Error: ") || x.startsWith("Cancelled: ")) i = x;
      else i = `Error: ${x}`;
    }
    k =
      It(
        i,
        `
`,
      ) +
      1 -
      gxn;
    w = no;
    y = ee;
    W = !0;
    h = n;
    P = "error";
    T = Ro;
    I = o
      ? i
      : i
          .split(`
`)
          .slice(0, gxn)
          .join(`
`);
    (a[0] = g),
      (a[1] = t),
      (a[2] = L),
      (a[3] = o),
      (a[4] = T),
      (a[5] = h),
      (a[6] = y),
      (a[7] = w),
      (a[8] = k),
      (a[9] = I),
      (a[10] = P),
      (a[11] = W);
  } else
    (T = a[4]),
      (h = a[5]),
      (y = a[6]),
      (w = a[7]),
      (k = a[8]),
      (I = a[9]),
      (P = a[10]),
      (W = a[11]);
  let l;
  if (a[15] !== T || a[16] !== I)
    (l = e(T, { children: I })), (a[15] = T), (a[16] = I), (a[17] = l);
  else l = a[17];
  let S;
  if (a[18] !== h || a[19] !== P || a[20] !== l)
    (S = e(h, { color: P, children: l })), (a[18] = h), (a[19] = P), (a[20] = l), (a[21] = S);
  else S = a[21];
  let V;
  if (a[22] !== k || a[23] !== o)
    (V = !o && e(Nc, { count: k, expandable: !0 })), (a[22] = k), (a[23] = o), (a[24] = V);
  else V = a[24];
  let B;
  if (a[25] !== y || a[26] !== W || a[27] !== S || a[28] !== V)
    (B = r(y, { compact: W, children: [S, V] })),
      (a[25] = y),
      (a[26] = W),
      (a[27] = S),
      (a[28] = V),
      (a[29] = B);
  else B = a[29];
  let J;
  if (a[30] !== w || a[31] !== B)
    (J = e(w, { children: B })), (a[30] = w), (a[31] = B), (a[32] = J);
  else J = a[32];
  return J;
}
export { Gcn, Mk };
