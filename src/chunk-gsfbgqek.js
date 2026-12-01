// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import { v0 } from "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-592bdwx6.js";
import "/$bunfs/root/chunk-97d0q4ja.js";
import "/$bunfs/root/chunk-f5webssj.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-7f9xb3r7.js";
import { Jd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-ttrycs6v.js";
import "/$bunfs/root/chunk-fec5znh0.js";
import "/$bunfs/root/chunk-k5vzsefg.js";
import { CV } from "/$bunfs/root/chunk-jrsqz6tb.js";
import "/$bunfs/root/chunk-h74qjyr6.js";
import "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import "/$bunfs/root/chunk-abt44fpx.js";
import "/$bunfs/root/chunk-n2z8bn4h.js";
import "/$bunfs/root/chunk-rb4mqfhk.js";
import "/$bunfs/root/chunk-0ctd58ej.js";
import "/$bunfs/root/chunk-y3ygk339.js";
import "/$bunfs/root/chunk-fzmgw72k.js";
import "/$bunfs/root/chunk-w4a9fxt3.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Y5e } from "/$bunfs/root/chunk-t2c5q3qa.js";
import "/$bunfs/root/chunk-yw50bzga.js";
import "/$bunfs/root/chunk-tnxbyfgh.js";
import "/$bunfs/root/chunk-r06tnnca.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-7jg200t7.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { lstat as p } from "fs/promises";
import { join as e } from "path";
var f = 262144,
  u = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
async function l(o) {
  try {
    return (await p(o)).isDirectory() && (E() !== "windows" || (await v0(o)).kind === "directory")
      ? "folder"
      : "other";
  } catch (t) {
    return dn(t) ? "absent" : "other";
  }
}
function m(o) {
  let t = tt(o, !1),
    r = typeof t === "object" && t !== null && "projectId" in t ? t.projectId : void 0;
  return typeof r === "string" && u.test(r) ? r.toLowerCase() : null;
}
async function d() {
  let o = fe(),
    t = lo(o) ?? o;
  for (let r of new Set([o, t])) {
    let i = e(r, ".design-sync"),
      n = await l(i);
    if (n === "other" || (n === "folder" && (await l(e(i, "artifact.json"))) !== "absent"))
      return null;
    if (n === "absent" && r !== t) continue;
    let s = e(i, "config.json"),
      c = n === "folder" ? await CV(s, f) : null;
    if (c === null && n === "folder" && (await l(s)) !== "absent") return null;
    let a = m(c ?? (await CV(e(r, "design-sync.config.json"), f)));
    return a === null ? null : { projectId: a, isAtGitRoot: r !== o };
  }
  return null;
}
async function N(o) {
  let t = await d();
  if (t === null) return null;
  let { ARTIFACT_SWITCH_OVER_MD: r } = await import("/$bunfs/root/chunk-x1xbc5hn.js");
  return Jd(r)
    .content.trimStart()
    .replaceAll("<project-id>", t.projectId)
    .replaceAll("<project-link>", `${mn().CLAUDE_AI_ORIGIN}/design/p/${t.projectId}`)
    .replaceAll("<closing-notice>", Y5e)
    .replaceAll("<calls-file>", `calls-${o}.md`)
    .replaceAll(
      "<sync-root>",
      t.isAtGitRoot
        ? "the repo's root (what `git rev-parse --show-toplevel` prints)"
        : "the folder this session is in",
    );
}
export { N as designSyncSwitchOverPrompt };
