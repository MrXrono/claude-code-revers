// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gl, gs } from "/$bunfs/root/chunk-mn7esqyv.js";
import { et, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { OSo, upe } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { Iso, wie } from "/$bunfs/root/chunk-x38cttzz.js";
import { bh } from "/$bunfs/root/chunk-e02svrb3.js";
import { vun } from "/$bunfs/root/chunk-kc3rdbky.js";
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { IF } from "/$bunfs/root/chunk-jt3m1t4f.js";
import { iB, cbe } from "/$bunfs/root/chunk-axthnxg7.js";
import { Je, d2 } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { gw, M1 } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { $y } from "/$bunfs/root/chunk-3kgkzb0v.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ww, Se, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var ze = {
  "select:accept": "Enter",
  "select:cancel": "Esc",
  "select:previous": "\u2191",
  "select:next": "\u2193",
};
function s2(a, t = !1) {
  let s = et(),
    p = oc()?.bindings,
    f = ze[a];
  if (t || s || !p) return f;
  let E = cbe(a, "Select", p).map(iB);
  return E.includes(f) ? f : (E.at(-1) ?? "");
}
function te(a) {
  let t = wie(a);
  return t === null ? void 0 : String(t);
}
function z(a) {
  switch (a?.type) {
    case "workflow-agent": {
      let t = te(a.workflowName);
      return t !== void 0 ? `from the "${t}" workflow` : "from a workflow";
    }
    case "subagent": {
      let t = te(a.agentName);
      return t !== void 0 ? `from the ${t} agent` : "from a subagent";
    }
    case "remote-agent":
      return "from a remote cloud agent";
    case "plugin": {
      let t = te(a.pluginName);
      return t === void 0 ? "from a plugin" : `from the ${t} plugin`;
    }
  }
  return;
}
function Z1n(a, t, s) {
  let p = z(t);
  return ie(a) + (p === void 0 ? 0 : 1 + ie(`\xB7 ${p}`)) <= s;
}
function zMe(a) {
  let l = v(25),
    { title: t, subtitle: s, color: p, requestSource: f, srPrefix: E, aside: b } = a,
    P = p === void 0 ? "permission" : p,
    A;
  if (l[0] !== f) (A = z(f)), (l[0] = f), (l[1] = A);
  else A = l[1];
  let q = A;
  const H = E !== void 0 ? `${E} ${t}` : void 0;
  let i;
  if (l[2] !== P || l[3] !== H || l[4] !== t)
    (i = e(n, { "aria-label": H, bold: !0, color: P, children: t })),
      (l[2] = P),
      (l[3] = H),
      (l[4] = t),
      (l[5] = i);
  else i = l[5];
  let x;
  if (l[6] !== q)
    (x = q !== void 0 && r(n, { children: [e(n, { dimColor: !0, children: "\xB7 " }), q] })),
      (l[6] = q),
      (l[7] = x);
  else x = l[7];
  let d;
  if (l[8] !== i || l[9] !== x)
    (d = r($y, { children: [i, x] })), (l[8] = i), (l[9] = x), (l[10] = d);
  else d = l[10];
  let C = d,
    M;
  if (l[11] !== b || l[12] !== f || l[13] !== t)
    (M = b !== void 0 && Z1n(t, f, b.rowColumns - 1 - ie(b.text))),
      (l[11] = b),
      (l[12] = f),
      (l[13] = t),
      (l[14] = M);
  else M = l[14];
  let w = M;
  const h = w ? 1 : void 0;
  let T;
  if (l[15] !== b || l[16] !== w || l[17] !== C)
    (T = w
      ? r(g, {
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 1,
          children: [C, e(n, { dimColor: !0, children: b.text })],
        })
      : C),
      (l[15] = b),
      (l[16] = w),
      (l[17] = C),
      (l[18] = T);
  else T = l[18];
  let u;
  if (l[19] !== s)
    (u =
      s != null &&
      (typeof s === "string" ? e(n, { dimColor: !0, wrap: "truncate-start", children: s }) : s)),
      (l[19] = s),
      (l[20] = u);
  else u = l[20];
  let B;
  if (l[21] !== u || l[22] !== h || l[23] !== T)
    (B = r(g, { flexDirection: "column", flexGrow: h, children: [T, u] })),
      (l[21] = u),
      (l[22] = h),
      (l[23] = T),
      (l[24] = B);
  else B = l[24];
  return B;
}
function lt() {
  return !1;
}
var ye = { keyCase: "lower" },
  Ce = "Permission Required:";
function Ol(a) {
  let u = v(46),
    {
      title: t,
      subtitle: s,
      color: p,
      titleColor: f,
      innerPaddingX: E,
      hasPanelInset: b,
      requestSource: P,
      titleRight: l,
      srPrefix: A,
      marginTop: q,
      hideBorder: H,
      frame: i,
      children: x,
    } = a,
    d = p === void 0 ? "permission" : p,
    C = E === void 0 ? 1 : E,
    M = b === void 0 ? !1 : b,
    w = A === void 0 ? Ce : A,
    h = q === void 0 ? 1 : q,
    T = H === void 0 ? !1 : H,
    B;
  if (u[0] !== x) (B = e(vun.Provider, { value: !0, children: x })), (u[0] = x), (u[1] = B);
  else B = u[1];
  let L = B,
    o = OSo(),
    K = Se(bh),
    U;
  if (u[2] !== K) (U = K ?? { rows: 0, columns: 0 }), (u[2] = K), (u[3] = U);
  else U = u[3];
  let { columns: k } = gs(U),
    G = gl(),
    [I] = _(lt),
    j = i !== void 0 || I,
    c = M && !G && Z1n(t, P, k - 2 * gw - (o === null ? 0 : 1 + ie(o))) ? gw : 1,
    m = M && !j ? c : C;
  if (j) {
    let S;
    if (
      u[4] !== o ||
      u[5] !== L ||
      u[6] !== d ||
      u[7] !== k ||
      u[8] !== i ||
      u[9] !== m ||
      u[10] !== G ||
      u[11] !== h ||
      u[12] !== P ||
      u[13] !== w ||
      u[14] !== s ||
      u[15] !== t ||
      u[16] !== l
    )
      (S = e(ge, {
        title: t,
        subtitle: s,
        color: d,
        requestSource: P,
        titleRight: l,
        askPosition: o,
        columns: k,
        insideModal: G,
        srPrefix: w,
        innerPaddingX: m,
        marginTop: h,
        frame: i,
        children: L,
      })),
        (u[4] = o),
        (u[5] = L),
        (u[6] = d),
        (u[7] = k),
        (u[8] = i),
        (u[9] = m),
        (u[10] = G),
        (u[11] = h),
        (u[12] = P),
        (u[13] = w),
        (u[14] = s),
        (u[15] = t),
        (u[16] = l),
        (u[17] = S);
    else S = u[17];
    return S;
  }
  const S = !T,
    X = w ?? void 0;
  let D;
  if (u[18] !== o || u[19] !== k || u[20] !== c || u[21] !== l)
    (D = l === void 0 && o !== null ? { text: o, rowColumns: k - 2 * c } : void 0),
      (u[18] = o),
      (u[19] = k),
      (u[20] = c),
      (u[21] = l),
      (u[22] = D);
  else D = u[22];
  let F;
  if (u[23] !== P || u[24] !== s || u[25] !== X || u[26] !== D || u[27] !== t || u[28] !== f)
    (F = e(zMe, { title: t, subtitle: s, color: f, requestSource: P, srPrefix: X, aside: D })),
      (u[23] = P),
      (u[24] = s),
      (u[25] = X),
      (u[26] = D),
      (u[27] = t),
      (u[28] = f),
      (u[29] = F);
  else F = u[29];
  let N;
  if (u[30] !== F || u[31] !== l)
    (N = r(g, { justifyContent: "space-between", children: [F, l] })),
      (u[30] = F),
      (u[31] = l),
      (u[32] = N);
  else N = u[32];
  let O;
  if (u[33] !== c || u[34] !== N)
    (O = e(g, { paddingX: c, flexDirection: "column", children: N })),
      (u[33] = c),
      (u[34] = N),
      (u[35] = O);
  else O = u[35];
  let ee;
  if (u[36] !== L || u[37] !== m)
    (ee = e(g, { flexDirection: "column", paddingX: m, children: L })),
      (u[36] = L),
      (u[37] = m),
      (u[38] = ee);
  else ee = u[38];
  let Ie;
  if (u[39] === R) (Ie = e(upe, {})), (u[39] = Ie);
  else Ie = u[39];
  let je;
  if (u[40] !== d || u[41] !== h || u[42] !== O || u[43] !== ee || u[44] !== S)
    (je = r(g, {
      flexDirection: "column",
      borderStyle: "round",
      borderColor: d,
      borderTop: S,
      borderLeft: !1,
      borderRight: !1,
      borderBottom: !1,
      marginTop: h,
      children: [O, ee, Ie],
    })),
      (u[40] = d),
      (u[41] = h),
      (u[42] = O),
      (u[43] = ee),
      (u[44] = S),
      (u[45] = je);
  else je = u[45];
  return je;
}
function ge(a) {
  let o = v(47),
    {
      title: t,
      subtitle: s,
      color: p,
      requestSource: f,
      titleRight: E,
      askPosition: b,
      columns: P,
      insideModal: l,
      srPrefix: A,
      innerPaddingX: q,
      marginTop: H,
      frame: i,
      children: x,
    } = a,
    d = i?.titleSuffix === void 0 ? "" : Iso(i.titleSuffix.replace(/\s+/g, " ").trim()),
    C = z(f),
    M = et(),
    w = s2("select:cancel"),
    h = Se(bh),
    T = Math.max(1, i === void 0 ? P - 2 : P - 2 * (l ? M1 : gw)),
    u = ie(t) + (d === "" ? 0 : 3 + ie(d)) + (C === void 0 ? 0 : 3 + ie(C)),
    B = E ?? (b !== null && u + 2 + ie(b) <= T ? b : void 0);
  const L = A === null ? void 0 : `${A} ${t}`;
  let K;
  if (o[0] !== L || o[1] !== t)
    (K = e(n, { "aria-label": L, children: t })), (o[0] = L), (o[1] = t), (o[2] = K);
  else K = o[2];
  let U;
  if (o[3] !== C || o[4] !== d)
    (U =
      d === "" && C === void 0
        ? void 0
        : r(de, {
            children: [
              d !== "" && r(n, { dimColor: !0, children: [" \xB7 ", d] }),
              C !== void 0 && r(n, { dimColor: !0, children: [" \xB7 ", C] }),
            ],
          })),
      (o[3] = C),
      (o[4] = d),
      (o[5] = U);
  else U = o[5];
  let k;
  if (o[6] !== s)
    (k =
      typeof s === "string"
        ? e(n, { dimColor: !0, wrap: "truncate-start", children: s })
        : (s ?? void 0)),
      (o[6] = s),
      (o[7] = k);
  else k = o[7];
  let G;
  if (o[8] !== p || o[9] !== K || o[10] !== U || o[11] !== k || o[12] !== B)
    (G = { title: K, titleSuffix: U, subtitle: k, isSubtitleDimmed: !1, titleEnd: B, color: p }),
      (o[8] = p),
      (o[9] = K),
      (o[10] = U),
      (o[11] = k),
      (o[12] = B),
      (o[13] = G);
  else G = o[13];
  let I = G;
  if (i === void 0) {
    const j = H === 0 && !l ? -1 : 0;
    let c;
    if (o[14] !== x || o[15] !== q)
      (c = e(g, { flexDirection: "column", marginTop: -1, marginX: -1, paddingX: q, children: x })),
        (o[14] = x),
        (o[15] = q),
        (o[16] = c);
    else c = o[16];
    let m;
    if (o[17] !== c || o[18] !== I)
      (m = e(d2, { ...I, insetX: 1, children: c })), (o[17] = c), (o[18] = I), (o[19] = m);
    else m = o[19];
    let S;
    if (o[20] === R) (S = e(upe, {})), (o[20] = S);
    else S = o[20];
    let X;
    if (o[21] !== j || o[22] !== m)
      (X = r(g, { flexDirection: "column", marginTop: j, children: [m, S] })),
        (o[21] = j),
        (o[22] = m),
        (o[23] = X);
    else X = o[23];
    return X;
  }
  const j = i.onCancel,
    c = i.showHintLine === !1;
  let m;
  if (
    o[24] !== w ||
    o[25] !== i.hints ||
    o[26] !== i.notice ||
    o[27] !== i.showPermissionsHint ||
    o[28] !== M
  )
    (m =
      M && i.notice !== void 0
        ? e(n, { color: "warning", children: i.notice })
        : r(ft, {
            children: [
              i.notice !== void 0 && e(n, { color: "warning", children: i.notice }, "notice"),
              e(Ae, { chord: w, action: "cancel", terse: !0, format: ye }, "cancel"),
              i.showPermissionsHint !== !1 && e(n, { children: "/permissions" }, "permissions"),
              ww.toArray(i.hints),
            ],
          })),
      (o[24] = w),
      (o[25] = i.hints),
      (o[26] = i.notice),
      (o[27] = i.showPermissionsHint),
      (o[28] = M),
      (o[29] = m);
  else m = o[29];
  let S;
  if (o[30] !== T || o[31] !== h)
    (S = h === null ? null : { rows: h.rows, columns: T }), (o[30] = T), (o[31] = h), (o[32] = S);
  else S = o[32];
  const X = T - P;
  let D;
  if (o[33] !== x) (D = e(g, { flexDirection: "column", children: x })), (o[33] = x), (o[34] = D);
  else D = o[34];
  let F;
  if (o[35] !== X || o[36] !== D)
    (F = e(IF, { count: X, children: D })), (o[35] = X), (o[36] = D), (o[37] = F);
  else F = o[37];
  let N;
  if (o[38] !== F || o[39] !== S)
    (N = e(bh.Provider, { value: S, children: F })), (o[38] = F), (o[39] = S), (o[40] = N);
  else N = o[40];
  let O;
  if (o[41] !== i.onCancel || o[42] !== N || o[43] !== c || o[44] !== m || o[45] !== I)
    (O = e(Je, {
      ...I,
      onCancel: j,
      isCancelActive: !1,
      truncateInputGuide: !0,
      hideInputGuide: c,
      inputGuide: m,
      children: N,
    })),
      (o[41] = i.onCancel),
      (o[42] = N),
      (o[43] = c),
      (o[44] = m),
      (o[45] = I),
      (o[46] = O);
  else O = o[46];
  return O;
}
export { s2, Z1n, zMe, Ol };
