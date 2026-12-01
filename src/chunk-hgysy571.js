// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { eo, Nun } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { fn, be, Se, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function m(o, e, n) {
  return o.isWindowActivation || d(e, n);
}
var RI = fn(null),
  Iun = fn(null),
  Xps = fn(null);
function kki(o) {
  let e = Se(Xps),
    [n = !1, s] = (o && e) || [],
    [r, u] = _(n);
  function c(i) {
    u(i), s?.(i);
  }
  return [r, c, () => s?.(!1)];
}
function Hk() {
  let o = eo(),
    [e] = _(() => o.now()),
    n = Se(RI),
    s = Se(Iun);
  return be(
    (r, u, c) => {
      let i = s?.(r, c === !0);
      if (n !== null || i === "target") return (n?.(), r.dropAsStray(), !0);
      let a = o.now();
      if (!m(r, e, a)) {
        let p = i === "promptInWait";
        if (i === void 0 || (p && c === void 0)) return !1;
        if ((u?.(p), i === "prompt")) r.dropAsStray();
        return !c;
      }
      let f = r.isWindowActivation ? w("window_activation") : w("mount_settle");
      return (
        t(
          `Select: dropped stray click (${r.isWindowActivation ? "window-activation click" : `${a - e}ms after mount`})`,
        ),
        l("tengu_select_stray_click_dropped", { reason: f }),
        r.dropAsStray(),
        !0
      );
    },
    [o, e, n, s],
  );
}
function yjn() {
  let o = eo(),
    [e] = _(() => o.now()),
    n = Se(RI) !== null;
  return be(() => n || d(e, o.now()), [o, e, n]);
}
function d(o, e) {
  return e - o < Nun;
}
export { RI, Iun, Xps, kki, Hk, yjn };
