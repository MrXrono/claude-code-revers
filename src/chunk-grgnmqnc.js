// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pe, zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { W6t } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Xit } from "/$bunfs/root/chunk-b0q19c5q.js";
function TWn(e, o) {
  {
    let r = pe() || e.replMode === !0;
    if (!r && e.sdkUrlWorker === !0 && e.replMode === void 0)
      try {
        r = e.messages.some(
          (t) =>
            t.type === "assistant" &&
            Array.isArray(t.message?.content) &&
            t.message.content.some((d) => d.type === "tool_use" && hs(d.name)),
        );
      } catch {
        r = !0;
      }
    if (r) {
      let t = import.meta.require("/$bunfs/root/chunk-4f1985xt.js");
      return t.planCodeModeFromSession(e, o);
    }
  }
  return { pin: void 0, switched: !1 };
}
function AWn(e) {
  return (o, r) => {
    if (!pe() && o.replMode === !0)
      Xit(TWn({ replMode: !0, messages: [], source: e, sessionId: r }, () => {}));
  };
}
function gbo(e) {
  if ((Xit(e), pe())) {
    let o = import.meta.require("/$bunfs/root/chunk-4f1985xt.js");
    o.applyCodeModePlan(e);
  }
}
function ybo(e, o) {
  let r = TWn(e, o);
  return (gbo(r), r);
}
function Ape(e = !1) {
  if (pe()) {
    let o = import.meta.require("/$bunfs/root/chunk-4f1985xt.js");
    o.recordCodeMode(e);
  }
}
function mol() {
  {
    let e = import.meta.require("/$bunfs/root/chunk-4f1985xt.js");
    e.recordCodeMode(!0);
  }
}
function hol() {
  if (zs()) {
    let e = import.meta.require("/$bunfs/root/chunk-4f1985xt.js");
    return e.cloudMoveRefusal();
  }
  return;
}
function _bo(e) {
  if (pe()) return W6t(e);
  return "file";
}
export { TWn, AWn, gbo, ybo, Ape, mol, hol, _bo };
