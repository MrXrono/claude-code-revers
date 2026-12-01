// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hpe, bu } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Se, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var r = () => () => {};
function lpe(n) {
  let { focusManager: e } = Se(bu);
  return Pt(
    e?.subscribe ?? r,
    () => {
      let t = n.current,
        o = e?.activeElement;
      if (!t || !o) return !1;
      return hpe(o, t);
    },
    () => !1,
  );
}
export { lpe };
