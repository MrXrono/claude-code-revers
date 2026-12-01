// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Ep } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { constants as r } from "fs";
import { open as f } from "fs/promises";
import { join as s } from "path";
var c = "tengu_enchanted_island",
  O = 1040;
function EUi() {
  return E() !== "windows" && process.getuid?.() !== 0 && S(c, !0);
}
async function sbl() {
  let e = La();
  if (e === null || !EUi()) return;
  for (let n of [Ep(), s(e, "plans"), s(e, "debug")])
    try {
      let o = await f(n, r.O_RDONLY | r.O_DIRECTORY | r.O_NOFOLLOW | r.O_NONBLOCK | Ho);
      try {
        let { mode: i, uid: m } = await o.stat();
        if ((i & 7) !== 0 && m === process.getuid?.()) {
          let a = (i & O) !== 0;
          await o.chmod(i & 4095 & ~(a ? 7 : 63));
        }
      } finally {
        await o.close();
      }
    } catch (o) {
      if (!q(o)) t(`Did not change the permissions of ${n}: ${d(o)}`);
    }
}
export { EUi, sbl };
