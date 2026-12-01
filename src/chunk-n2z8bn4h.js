// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import * as l from "fs";
import { delimiter as u, dirname as m, isAbsolute as S, resolve as g } from "path";
var o = se({ notMapRoots: new Set(), passingFailures: new Map(), reported: new Set() }, (e) => {
  e.notMapRoots.clear(), e.passingFailures.clear(), e.reported.clear();
});
function u6(e) {
  return s.CLAUDE_CODE_AUTOMOUNT_ROOTS?.split(u).some((r) => S(r) && g(r) === e) === !0 || f6(e);
}
function f6(e) {
  let r = E();
  if ((r !== "linux" && r !== "wsl") || e === "/" || m(e) !== "/") return !1;
  if (o.notMapRoots.has(e)) return !1;
  try {
    if (l.statfsSync(e).type === A) {
      if ((o.passingFailures.delete(e), !o.reported.has(e)))
        o.reported.add(e), c("autofs_map_root");
      return !0;
    }
  } catch (p) {
    let n = b(p),
      i = n === void 0 ? p instanceof TypeError : T.has(n),
      f = (o.passingFailures.get(e) ?? 0) + 1;
    if (!i && f < M)
      return (
        o.passingFailures.set(e, f),
        t(`autofs map root check: statfs of ${e} failed (${n ?? "no code"}); asked again once`),
        !1
      );
    if (!i) a("autofs_map_root", "statfs_failed");
  }
  return (o.notMapRoots.add(e), !1);
}
var T = new Set(["ENOENT", "ENOTDIR", "EACCES", "EPERM", "ENOSYS", "ENOTSUP", "EOPNOTSUPP"]),
  M = 2,
  A = 391;
export { u6, f6 };
