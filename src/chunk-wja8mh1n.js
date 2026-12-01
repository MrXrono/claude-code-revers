// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Dy } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Nt } from "/$bunfs/root/chunk-mqdb1wcd.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
function Qus() {
  return e(Nt, { oneRow: !0, children: "Fetching\u2026" });
}
function b1n(l) {
  let p = v(7),
    { bytes: o, status: t } = l,
    u;
  if (p[0] !== o) (u = wn(o)), (p[0] = o), (p[1] = u);
  else u = p[1];
  let a;
  if (p[2] !== u) (a = e(n, { bold: !0, children: u })), (p[2] = u), (p[3] = a);
  else a = p[3];
  const s = t !== void 0 && ` (${t})`;
  let m;
  if (p[4] !== a || p[5] !== s)
    (m = r(Nt, { tone: "plain", oneRow: !0, children: ["Received ", a, s] })),
      (p[4] = a),
      (p[5] = s),
      (p[6] = m);
  else m = p[6];
  return m;
}
function zJa(l) {
  let o = Oe(l) ? l.code : void 0;
  return typeof o !== "number" || (o >= 200 && o < 300);
}
function KJa({ bytes: l, code: o, codeText: t, result: p }, u, { verbose: a }) {
  let s = e(b1n, { bytes: l, status: `${o} ${t}` });
  if (a) return r(ee, { compact: !0, children: [s, e(n, { children: p })] });
  return s;
}
function Mqe(l) {
  let a = v(8),
    { name: o, url: t, iconColor: p } = l,
    u = p === void 0 ? "claude" : p,
    s;
  if (a[0] !== u) (s = e(n, { color: u, children: Dy })), (a[0] = u), (a[1] = s);
  else s = a[1];
  let m;
  if (a[2] !== o || a[3] !== t)
    (m = t ? e(Rn, { url: t, fallback: o === t ? void 0 : `${o} (${t})`, children: o }) : o),
      (a[2] = o),
      (a[3] = t),
      (a[4] = m);
  else m = a[4];
  let d;
  if (a[5] !== s || a[6] !== m)
    (d = r(n, { children: [s, " ", m] })), (a[5] = s), (a[6] = m), (a[7] = d);
  else d = a[7];
  return d;
}
export { Qus, b1n, zJa, KJa, Mqe };
