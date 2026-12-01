// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var n = se({ handed: void 0, isLowered: !1 }, (e) => {
  (e.handed = void 0), (e.isLowered = !1);
});
function Kka(e) {
  e.set(e.scale), (n.handed = e);
}
function Vka() {
  return n.handed?.scale;
}
function qka(e) {
  let { handed: d } = n;
  if (d === void 0 || d.scale === 1 || n.isLowered) return e();
  d.set(1), (n.isLowered = !0);
  try {
    return e();
  } finally {
    (n.isLowered = !1), d.set(d.scale);
  }
}
export { Kka, Vka, qka };
