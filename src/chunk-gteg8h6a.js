// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { c_, mi, J1 } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var t = "--inherit-permission-mode";
function d(e) {
  return e === t || e.startsWith(`${t}=`);
}
class f {
  mode;
}
var c = new W(() => new f());
function p() {
  return c.of(F().host);
}
function Wil({ inheritPermissionModeCli: e, resolvedMode: n, storageV5: r }) {
  if (!e) return;
  (p().mode = n), J1("--permission-mode", [t], n, void 0, r).catch((o) => i(o));
}
async function Gil(e) {
  let n = p(),
    r = n.mode;
  if (r === void 0) return;
  let o = s.CLAUDE_JOB_DIR;
  if (!o || s.CLAUDE_CODE_SESSION_KIND !== "bg") {
    n.mode = void 0;
    return;
  }
  let a = await mi(o, e);
  if (!a?.respawnFlags) return;
  if (!a.respawnFlags.some(d)) {
    n.mode = void 0;
    return;
  }
  await J1("--permission-mode", [t], r, void 0, e, void 0, (u) => u.some(d)), c_(o);
  let m = await mi(o, e);
  if (m?.respawnFlags && !m.respawnFlags.some(d)) n.mode = void 0;
}
export { Wil, Gil };
