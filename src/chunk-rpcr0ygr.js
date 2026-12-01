// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lF } from "/$bunfs/root/chunk-551rmmxf.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { jH, bX } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ICn } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { ri } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { hee, Kfe, dor, uor } from "/$bunfs/root/chunk-4ja1j94k.js";
import { DA } from "/$bunfs/root/chunk-wwrqj8m6.js";
import { EQ } from "/$bunfs/root/chunk-s65x7fs6.js";
import { bTn } from "/$bunfs/root/chunk-ny8905g4.js";
import { T8t, mFo } from "/$bunfs/root/chunk-t3atjfcq.js";
import { Uxs, uLs, f3i, W3t, d_ } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ANo } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { UPt, dG } from "/$bunfs/root/chunk-gvtrz5rj.js";
function u(e = ri()) {
  return e && !s.CLAUDE_CODE_SYNC_PLUGIN_INSTALL && EQ() && DA();
}
async function i_s(e, o, a, { isTrusted: r, isPreview: i } = {}) {
  try {
    if (!u(r)) return !1;
    let l = !1,
      f = void 0;
    return (
      await Promise.allSettled(
        (await f3i(o, a, i)).map((n) => ICn(n.modulePath, n.path, n.name, f)),
      )
    ).some((n) =>
      n.status === "fulfilled"
        ? n.value.scan.hooks.some((m) => m.startsWith("vcs.") && lF(m, e))
        : l,
    );
  } catch (l) {
    return (t(`mods not scanned for ${e}: ${d(l)}`, { level: "warn" }), !1);
  }
}
async function a_s(e, o) {
  return e.length > 0 || W3t() || bTn() || (await Uxs(o)).length > 0;
}
async function AWd(e, o, a) {
  let r = uLs(e);
  if (e[0] === "ssh" || Kfe(uor, r) !== -1 || ANo(dor(r)) || !1 || !u()) return !1;
  if (hee("--plugin-url", r).length > 0) return !0;
  let i = dG(hee("--plugin-dir", r), hee("--plugin-dir-no-mcp", r), UPt());
  if ((bX(hee("--add-dir", r)), !(await a_s(i, o)))) return !1;
  jH(i);
  try {
    return await i_s("vcs.isolate", o, a);
  } finally {
    jH([]), d_("tmux router: listed ahead of the root program"), await mFo(T8t);
  }
}
export { i_s, a_s, AWd };
