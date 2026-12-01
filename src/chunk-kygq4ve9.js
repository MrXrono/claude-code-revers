// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { jt, al } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { cNs, Bwn, d_ } from "/$bunfs/root/chunk-80fdvzwc.js";
import { BX } from "/$bunfs/root/chunk-2hywz19x.js";
import { i_s } from "/$bunfs/root/chunk-rpcr0ygr.js";
import { Efn } from "/$bunfs/root/chunk-pwr1sb9e.js";
import { U3 } from "/$bunfs/root/chunk-hbh2z188.js";
async function PTi(e, o, a, { mayLoad: n = Efn, ...s } = {}) {
  try {
    if (!(await i_s(e, o, a, s))) return !1;
    let r = await n();
    if (jt()) return al();
    if (r) {
      if (!ao().builtinPluginsInitialized) BX(), d_("built-ins registered ahead of a vcs raise");
      await cNs(o, a);
    }
    return r;
  } catch (r) {
    return (t(`mods not loaded ahead of ${e}: ${d(r)}`, { level: "warn" }), !1);
  }
}
async function Xjd(e, o) {
  d_("moved into a mod's working copy"), await U3(() => Bwn(e, o)).catch(i);
}
export { PTi, Xjd };
