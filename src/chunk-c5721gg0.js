// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Mos } from "/$bunfs/root/chunk-km97xqf9.js";
import { zdr } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { L_, bee } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { de, e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, St, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
import { PassThrough as c } from "stream";
function p() {}
var Ixt = fn(!1),
  nKt = fn(void 0);
function qV(r) {
  let i = v(5),
    { children: t } = r,
    { exit: n } = L_(),
    a,
    o;
  if (i[0] !== n)
    (a = () => {
      let m = setTimeout(n, 0);
      return () => clearTimeout(m);
    }),
      (o = [n]),
      (i[0] = n),
      (i[1] = a),
      (i[2] = o);
  else (a = i[1]), (o = i[2]);
  St(a, o);
  let s;
  if (i[3] !== t) (s = e(de, { children: t })), (i[3] = t), (i[4] = s);
  else s = i[4];
  return s;
}
async function a2(r, t) {
  r.render(e(qV, { children: t })), await r.waitUntilExit();
}
async function oKt(r, t) {
  let n = {
      columns: Mos(t).columns,
      signal: t.signal ?? new AbortController().signal,
      pending: [],
      answers: new Map(),
    },
    i = e(nKt, { value: n, children: r });
  for (;;) {
    let a = await f(i, t),
      o = await Promise.all(n.pending.splice(0));
    if (n.signal.aborted) throw new Ie();
    if (o.length === 0) return a;
  }
}
async function kdr(r, t) {
  let n = await oKt(r, t);
  return ar(n);
}
async function f(r, { columns: t, storageV5: n }) {
  let i = "",
    a = !1,
    o = new c();
  if (t !== void 0) o.columns = t;
  return (
    o.on("data", (s) => {
      if (a) return;
      (a = !0), (i = s.toString());
    }),
    await (
      await bee(
        e(qV, {
          children: e(Ixt.Provider, { value: !0, children: e(zdr, { value: p, children: r }) }),
        }),
        { stdout: o, stdin: new c(), patchConsole: !1 },
        { storageV5: n },
      )
    ).waitUntilExit(),
    i
  );
}
export { Ixt, nKt, qV, a2, oKt, kdr };
