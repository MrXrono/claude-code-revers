// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Au } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { qfs, Llr, Yfs, Xfs, Jfs, BQa, hbi } from "/$bunfs/root/chunk-gbnxb276.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { IU } from "/$bunfs/root/chunk-7f6bn42b.js";
import { A0 } from "/$bunfs/root/chunk-86cxz710.js";
import { Gfs, zfs } from "/$bunfs/root/chunk-srnqkc56.js";
import { Z_o } from "/$bunfs/root/chunk-ykj0w2mt.js";
import { Fs } from "/$bunfs/root/chunk-nyxc7e5v.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function Plr(d) {
  return d.remoteBootstrap?.wake === !1
    ? BQa(d.cloudSessionSync, d.cloudMessageHeld !== void 0, d.remoteBootstrap.filesWarning)
    : void 0;
}
function Olr(d) {
  let o = d.remoteBootstrap;
  return (
    o !== null &&
    (o.hasStructuredSteps || o.seededFor !== null) &&
    !o.dismissed &&
    ((!o.terminal && !Z_o(o)) || (!o.hasClosed && Plr(d)?.status === "running"))
  );
}
function Y_o(d) {
  let o = Plr(d);
  return o !== void 0 && o.status !== "completed" && Olr(d);
}
function Z(ee) {
  return ee.cloudSessionSync;
}
function z(l) {
  return l !== void 0 && e(n, { dimColor: !0, wrap: "wrap", children: l }, l);
}
function N1n(d) {
  let s = v(20),
    { message: o, addMargin: a } = d,
    { columns: t } = Ke(),
    i;
  if (s[0] !== o.url) (i = (c) => c.remoteSessionUrl === o.url), (s[0] = o.url), (s[1] = i);
  else i = s[1];
  let j = Q(i),
    m = Q(Z),
    f = Q(Y_o),
    h = Se(IU) && f && m !== void 0 ? { ...m, projectFiles: void 0 } : m,
    [y, l] = A0(h);
  if (!j) {
    return null;
  }
  let w = o.entry !== "create",
    A;
  if (s[2] !== o.entry || s[3] !== l)
    (A = o.entry === "move" || l === void 0 ? l : hbi(l)), (s[2] = o.entry), (s[3] = l), (s[4] = A);
  else A = s[4];
  let C = A,
    S;
  if (s[5] !== a || s[6] !== t || s[7] !== w || s[8] !== o.entry || s[9] !== o.url)
    (S =
      w &&
      r(g, {
        flexDirection: "row",
        marginTop: a ? 1 : 0,
        children: [
          e(g, { minWidth: 2, children: e(n, { "aria-hidden": !0, dimColor: !0, children: Au }) }),
          e(g, {
            width: t - 2,
            children: r(n, {
              dimColor: !0,
              wrap: "wrap",
              children: [Gfs[o.entry], zfs, e(Rn, { url: o.url, children: o.url })],
            }),
          }),
        ],
      })),
      (s[5] = a),
      (s[6] = t),
      (s[7] = w),
      (s[8] = o.entry),
      (s[9] = o.url),
      (s[10] = S);
  else S = s[10];
  let T;
  if (s[11] !== a || s[12] !== w || s[13] !== l || s[14] !== C)
    (T =
      l !== void 0 &&
      C !== void 0 &&
      r(g, {
        flexDirection: "column",
        marginTop: a && !w ? 1 : 0,
        paddingLeft: 2,
        children: [e(n, { dimColor: !0, children: qfs }), e(Ilr, { rows: l, shown: C })],
      })),
      (s[11] = a),
      (s[12] = w),
      (s[13] = l),
      (s[14] = C),
      (s[15] = T);
  else T = s[15];
  let U;
  if (s[16] !== y || s[17] !== S || s[18] !== T)
    (U = r(g, { ref: y, flexDirection: "column", width: "100%", children: [S, T] })),
      (s[16] = y),
      (s[17] = S),
      (s[18] = T),
      (s[19] = U);
  else U = s[19];
  return U;
}
var _ = ["projectFiles", "settings", "plugins", "localTools"];
function Ilr(d) {
  let s = v(14),
    { rows: o, shown: a } = d,
    t = a === void 0 ? o : a,
    i;
  if (s[0] !== t)
    (i = _.map((c) => {
      let j = t[c];
      return j !== void 0 && e(M, { label: Llr[c], row: j }, c);
    })),
      (s[0] = t),
      (s[1] = i);
  else i = s[1];
  let m;
  if (s[2] !== o || s[3] !== t.whileClosed)
    (m = t.whileClosed && Xfs(o)), (s[2] = o), (s[3] = t.whileClosed), (s[4] = m);
  else m = s[4];
  let f;
  if (s[5] !== o || s[6] !== t.repositoryTrust)
    (f = t.repositoryTrust && Jfs(o)), (s[5] = o), (s[6] = t.repositoryTrust), (s[7] = f);
  else f = s[7];
  let h;
  if (s[8] !== m || s[9] !== f) (h = [m, f].map(z)), (s[8] = m), (s[9] = f), (s[10] = h);
  else h = s[10];
  let y;
  if (s[11] !== i || s[12] !== h)
    (y = r(g, { flexDirection: "column", children: [i, h] })),
      (s[11] = i),
      (s[12] = h),
      (s[13] = y);
  else y = s[13];
  return y;
}
function M(d) {
  let t = v(15),
    { label: o, row: a } = d;
  switch (a.mark) {
    case "synced": {
      let s;
      if (t[0] === R) (s = e(Sn, { status: "success", withSpace: !0 })), (t[0] = s);
      else s = t[0];
      let i;
      if (t[1] !== a.note)
        (i = a.note !== void 0 && e(Fs, { children: a.note })), (t[1] = a.note), (t[2] = i);
      else i = t[2];
      let c;
      if (t[3] !== o || t[4] !== i)
        (c = r(n, { dimColor: !0, children: [s, o, i, null] })), (t[3] = o), (t[4] = i), (t[5] = c);
      else c = t[5];
      return c;
    }
    case "pending": {
      let s;
      if (t[6] === R) (s = e(Sn, { status: "loading", withSpace: !0 })), (t[6] = s);
      else s = t[6];
      let i;
      if (t[7] !== o) (i = r(n, { dimColor: !0, children: [s, o, null] })), (t[7] = o), (t[8] = i);
      else i = t[8];
      return i;
    }
    case "not_synced": {
      let s;
      if (t[9] === R) (s = e(n, { "aria-label": "not synced:", children: Yfs })), (t[9] = s);
      else s = t[9];
      let i;
      if (t[10] !== a.words)
        (i = r(n, { dimColor: !0, children: [" \u2014 ", a.words] })),
          (t[10] = a.words),
          (t[11] = i);
      else i = t[11];
      let c;
      if (t[12] !== o || t[13] !== i)
        (c = r(n, { dimColor: !0, wrap: "wrap", children: [s, " ", o, i] })),
          (t[12] = o),
          (t[13] = i),
          (t[14] = c);
      else c = t[14];
      return c;
    }
  }
}
export { Plr, Olr, Y_o, N1n, Ilr };
