// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ci, bee, two } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ry, HX, id } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { _C } from "/$bunfs/root/chunk-hvd81yys.js";
import { nbi } from "/$bunfs/root/chunk-bkz6sk08.js";
import { PI } from "/$bunfs/root/chunk-12kyqsrb.js";
import { jRt } from "/$bunfs/root/chunk-6qfnf5xy.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
var SQe = (d, o, w) =>
  new Promise((u, l) => {
    let r = !1,
      n = null,
      c = o ? HX : ry;
    function s(t, f = ry) {
      return n !== null && !id(t, n, f);
    }
    function p(t) {
      if (s(t, c)) return !0;
      if (o && n !== null) n = Date.now();
      return !1;
    }
    (async () => {
      let {
        rerender: t,
        unmount: f,
        waitUntilExit: S,
      } = await bee(
        e(
          _C,
          {
            children: e(b, {
              settings: d,
              baseline: w,
              answerWindowMs: c,
              onAccept: (a) => {
                if (!p(a)) return !1;
                (r = !0), u("approved");
                let m = o ? two(process.stdout) : void 0;
                if (m && nbi(m)) return;
                if ((t(null), !o)) f();
              },
              onReject: (a) => {
                if (!s(a)) return !1;
                if (((r = !0), u("rejected"), t(null), !o)) f();
              },
            }),
          },
          "managed-settings-security",
        ),
        PI(!1),
      );
      if (((n = Date.now()), await S(), !r)) {
        let a = Error("Managed-settings consent dialog exited without an answer");
        i(a), l(a);
      }
    })().catch((t) => {
      i(t), l(t);
    });
  });
function b(d) {
  let c = v(12),
    { settings: o, baseline: w, answerWindowMs: u, onAccept: l, onReject: r } = d,
    n = Ci(),
    s;
  if (c[0] !== n || c[1] !== l) (s = () => l(n)), (c[0] = n), (c[1] = l), (c[2] = s);
  else s = c[2];
  let p;
  if (c[3] !== n || c[4] !== r) (p = () => r(n)), (c[3] = n), (c[4] = r), (c[5] = p);
  else p = c[5];
  let t;
  if (c[6] !== u || c[7] !== w || c[8] !== o || c[9] !== s || c[10] !== p)
    (t = e(jRt, {
      settings: o,
      baseline: w,
      reveal: "default",
      answerWindowMs: u,
      onAccept: s,
      onReject: p,
    })),
      (c[6] = u),
      (c[7] = w),
      (c[8] = o),
      (c[9] = s),
      (c[10] = p),
      (c[11] = t);
  else t = c[11];
  return t;
}
export { SQe };
