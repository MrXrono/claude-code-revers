// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { I } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { CV, ox } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { eii } from "/$bunfs/root/chunk-y3ygk339.js";
import { jzt } from "/$bunfs/root/chunk-e9cqfgfq.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { unlink as u } from "fs/promises";
import { join as c } from "path";
var a = 64,
  p = 16384,
  Rhi = 2000,
  xhi = f(() => I(jzt()).max(a)),
  m = new W(() => ({ file: void 0, runs: [], settled: Promise.resolve() }));
function IYa(r, o, e) {
  if (o !== "tool-container" || !Tn() || s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE === "self_hosted")
    return;
  let n = m.of(r);
  n.settled = (async () => {
    let i = e ?? c(eii(), "tool-container-runs.json"),
      l = await CV(i, p);
    (n.runs = xhi().safeParse(tt(l, !1)).data ?? []), (n.file = i);
  })().catch((i) => {
    t(`mcp serve: could not read the list of runs on disk, so none is kept: ${d(i)}`, {
      level: "error",
    });
  });
}
function MYa(r, o) {
  let e = m.of(r);
  return (
    (e.settled = e.settled.then(async () => {
      if (e.file === void 0) return;
      e.runs = [...e.runs, o].slice(-a);
      try {
        await ox(e.file, y(e.runs), { mode: 384 });
      } catch (n) {
        t(`mcp serve: could not write the list of runs on disk: ${d(n)}`, { level: "error" }),
          await u(e.file).catch(() => {});
      }
    })),
    e.settled
  );
}
async function DYa(r) {
  let o = m.of(r);
  return (await ue(
    o.settled.then(() => !0),
    Rhi,
  )) && o.file !== void 0
    ? o.runs
    : void 0;
}
export { Rhi, xhi, IYa, MYa, DYa };
