// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { gI, Pa } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { cwe } from "/$bunfs/root/chunk-qcterhrz.js";
import { Qyr } from "/$bunfs/root/chunk-x9f6978k.js";
import { G$t } from "/$bunfs/root/chunk-e2x4a3q7.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import { link as _, mkdir as h, stat as f, unlink as C, writeFile as P } from "fs/promises";
import { join as a, sep as g } from "path";
import { open as d } from "fs/promises";
var m = 25;
async function u(o) {
  let t = await d(o, "r");
  try {
    let n = Buffer.alloc(32);
    await t.read(n, 0, n.length, 0);
    let r = Buffer.alloc(n.readUInt32LE(20));
    await t.read(r, 0, r.length, n.length);
    for (let e = 0; e < r.length; e += r.readUInt32LE(e + 4)) {
      if (r.readUInt32LE(e) !== m) continue;
      let p = r.readUInt32LE(e + 64);
      for (let c = 0; c < p; c++) {
        let i = e + 72 + c * 80;
        if (r.toString("latin1", i, i + 16) !== "__info_plist\x00\x00\x00\x00") continue;
        let l = Buffer.alloc(Number(r.readBigUInt64LE(i + 40)));
        return (await t.read(l, 0, l.length, r.readUInt32LE(i + 48)), l);
      }
    }
    return null;
  } finally {
    await t.close();
  }
}
async function x() {
  if (!_wo()) return null;
  if (cwe(process.execPath) !== void 0) return null;
  let o = a(cvi(), "Contents", "MacOS"),
    t = a(o, "claude");
  try {
    let n = await u(process.execPath);
    if (n === null) return null;
    let r = (await f(process.execPath)).ino;
    await h(o, { recursive: !0 }), await P(a(o, "..", "Info.plist"), n);
    try {
      if ((await f(t)).ino === r) return t;
    } catch {}
    let e = gI(t);
    await _(process.execPath, e);
    try {
      await Pa(e, t);
    } finally {
      await C(e).catch(() => {});
    }
    return t;
  } catch {
    return null;
  }
}
async function pel() {
  if (E() !== "macos") return;
  if (s.CLAUDE_BG_TCC_DISCLAIMED) {
    s.unset("CLAUDE_BG_TCC_DISCLAIMED");
    return;
  }
  let t =
      (s.CLAUDE_PTY_HOST_NO_STABLE_PATH === "1" || s.CLAUDE_CODE_DISABLE_BG_STABLE_PATH
        ? null
        : await x()) ?? process.execPath,
    r = [...(rg() ? [t] : [t, process.argv[1]]), ...process.argv.slice(2)],
    e = Qyr(process.env);
  (e.CLAUDE_BG_TCC_DISCLAIMED = "1"), delete e.CLAUDE_PTY_HOST_NO_STABLE_PATH;
  try {
    process.execve(t, r, e, { macDisclaimResponsibility: !0 });
  } catch {}
}
function cvi() {
  return a(G$t(), "claude", "ClaudeCode.app");
}
function _wo() {
  return process.execPath.startsWith(a(G$t(), "claude", "versions") + g);
}
export { pel, cvi, _wo };
