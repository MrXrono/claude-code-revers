// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-8q86f8bc.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import { tee } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-97d0q4ja.js";
import "/$bunfs/root/chunk-f5webssj.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import { Dt, BD } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Nde } from "/$bunfs/root/chunk-6537py46.js";
import { Oj, X9, BA } from "/$bunfs/root/chunk-yw50bzga.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import "/$bunfs/root/chunk-tnxbyfgh.js";
import { kfe, yF, aut } from "/$bunfs/root/chunk-7jg200t7.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { open as s } from "fs/promises";
var m = 10485760,
  u = 4;
async function O(r, o) {
  try {
    let t = Dt(o);
    if (Nde(t) || BD(t)) return "not_recordable";
    return await f.readAndRecord(r, t);
  } catch (t) {
    let n = b(t);
    return n === "ENOENT" || n === "EISDIR" || kfe(t) || yF(t) ? "not_recordable" : "read_failed";
  }
}
function c() {
  return Hl(u, p);
}
var f = se({ readAndRecord: c() }, (r) => {
  r.readAndRecord = c();
});
async function p(r, o) {
  await using t = await s(o, tee());
  let n = Math.floor((await t.stat()).mtimeMs),
    e = r.get(o);
  if (e !== void 0 && !(e.contentFromTranscript && e.limit === void 0 && Oj(e) && e.timestamp < n))
    return "kept_existing";
  let i = await aut(t, o, m);
  if (i.content.slice(0, 4096).includes("\x00")) return "not_recordable";
  let a = BA(i.content);
  if (e !== void 0 && !X9(e, a.trim())) return "kept_existing";
  let d = r.get(o);
  if (d !== void 0 && d !== e) return "kept_existing";
  return (
    r.set(o, {
      content: a,
      timestamp: n,
      offset: void 0,
      limit: void 0,
      contentNotInModelContext: !0,
    }),
    "recorded"
  );
}
export { O as recordStagedOutputAsRead };
