// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function u() {
  let r = ze(),
    e = new Map(),
    o = 0;
  return {
    emit(i, s) {
      if (o === 0) {
        e.set(i, s);
        return;
      }
      r.emit(i, s);
    },
    subscribe(i) {
      o++;
      let s = [...e];
      e.clear();
      for (let [g, l] of s) i(g, l);
      let c = r.subscribe(i),
        n = !0;
      return () => {
        if (n) (n = !1), o--, c();
      };
    },
  };
}
var Zds = new Ue(u),
  sBn = "device-mcp-not-now";
function Ysr(r) {
  return (e, o) => {
    t(`[remote-tools] ${e}: ${o}`), Zds.of(r).emit(e, o);
  };
}
export { Zds, sBn, Ysr };
