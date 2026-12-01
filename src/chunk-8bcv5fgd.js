// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke, KD, Wut } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { M_, Las, GH, GTe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { eDn, mT, Tao } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { zo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { bfe } from "/$bunfs/root/chunk-h74qjyr6.js";
import { iA } from "/$bunfs/root/chunk-fec5znh0.js";
import { homedir as c } from "os";
import { isAbsolute as a, resolve as l } from "path";
function D4t(e) {
  try {
    if (!(E() === "windows" ? /^(?:[A-Za-z]:[\\/]|[\\/]{2}[^\\/])/.test(e) : a(e)))
      return { verdict: "untrusted", cwd: e, unresolvable: !0 };
    let r = M_(e);
    if (r === null) return { verdict: "untrusted", cwd: e, unresolvable: !0 };
    if (s.CLAUDE_CODE_SANDBOXED) return { verdict: "sandboxed", cwd: r };
    if (mT(r)) return { verdict: "persisted", cwd: r };
    let n;
    for (let o of new Set([l(e), ke()])) {
      if (bfe(o) === bfe(r) || (iA(o, r) && Las(o) !== o)) continue;
      if (!GH(o, r)) continue;
      let u = Tao(o);
      if (u === null || !GTe(u, r)) continue;
      if (n === void 0) n = eDn(r);
      if (n === null || (n.rootOnly ? GH(n.root, u) : GTe(n.root, u)))
        return { verdict: "persisted", cwd: o };
    }
    if (KD() && Wut() && GH(c(), r)) return { verdict: "session", cwd: r };
    return { verdict: "untrusted", cwd: r, unresolvable: !1 };
  } catch (i) {
    return (
      t(`bg: workspace trust check threw \u2014 ${d(i)}`, { level: "warn" }),
      { verdict: "untrusted", cwd: e, unresolvable: !1 }
    );
  }
}
function RAs(e) {
  let i = zo(e.cwd);
  if (e.unresolvable) return `Workspace not trusted. ${i} could not be resolved on disk.`;
  return GH(e.cwd, c())
    ? "Workspace not trusted. The home directory is trusted one session at a time \u2014 start this from an interactive terminal there, or from a project directory."
    : `Workspace not trusted. Run \`claude\` in ${i} once and accept the trust prompt, then retry.`;
}
export { D4t, RAs };
