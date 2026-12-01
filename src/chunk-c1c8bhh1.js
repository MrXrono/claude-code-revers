// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { EQ } from "/$bunfs/root/chunk-s65x7fs6.js";
import { _at } from "/$bunfs/root/chunk-nctk1ycw.js";
import { M9 } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { nWo } from "/$bunfs/root/chunk-4g4070vf.js";
import { bd } from "/$bunfs/root/chunk-mkmtpesx.js";
function n() {
  try {
    return M9() && nWo();
  } catch (r) {
    return (i(H(r)), !0);
  }
}
function cq(r) {
  try {
    let o = Z(),
      e = o.hookRegistrationEpoch !== r.epoch || o.loadedModules !== r.modules;
    return r.wasUnknown || n() || (e && EQ() && nWo());
  } catch (o) {
    return (i(H(o)), !0);
  }
}
function g4t({ isRunReached: r }) {
  try {
    return (
      n() ||
      Z().loadedModules.some(
        (o) =>
          !bd(o) &&
          _at(o.args.pluginStorageId) &&
          (o.hooks("prompt.submit") || (!r && o.hooks("command.run"))),
      )
    );
  } catch (o) {
    return (i(H(o)), !0);
  }
}
function w5() {
  let r = Z();
  return { wasUnknown: n(), epoch: r.hookRegistrationEpoch, modules: r.loadedModules };
}
export { cq, g4t, w5 };
