// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import { o, STe, T, j, I, Te, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import { JEe } from "/$bunfs/root/chunk-km97xqf9.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { lstat as y, readdir as O, unlink as P } from "fs/promises";
import { posix as p } from "path";
var a = /^prompt-[A-Za-z0-9._-]{1,200}-[0-9a-f]{8}\.txt$/,
  x = 1000,
  h = f(() => Ne({ session_folder: STe(), keep: I(o().regex(a)).max(x) })),
  w = f(() => u({ status: j(["ok", "sad", "nothing_done"]), counts: Te(o(), T()).optional() }));
async function A(c, m, _) {
  let { session_folder: d, keep: l } = h().parse(c),
    E = new Set(l),
    t = { removed_count: 0, kept_count: 0, failed_count: 0 },
    n;
  try {
    n = await _(p.join(JEe, d), { asWritten: !0 });
  } catch (e) {
    return b(e) === "ENOENT"
      ? { summary: "nothing_done", output: { status: "nothing_done" } }
      : { summary: "sad", output: { status: "sad" } };
  }
  await using s = n;
  for (let e of await O(s.path)) {
    if ((m.throwIfAborted(), !a.test(e))) continue;
    if (E.has(e)) {
      t.kept_count++;
      continue;
    }
    try {
      let r = p.join(s.path, e);
      if (!(await y(r)).isFile()) {
        t.failed_count++;
        continue;
      }
      await P(r), t.removed_count++;
    } catch (r) {
      if (b(r) !== "ENOENT") t.failed_count++;
    }
  }
  let i = t.failed_count > 0 ? "sad" : "ok";
  return { summary: i, output: { status: i, counts: t } };
}
export { A as removePromptFilesExceptHere };
