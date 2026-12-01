// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { cwe } from "/$bunfs/root/chunk-qcterhrz.js";
import { Ycd } from "/$bunfs/root/chunk-e2x4a3q7.js";
import { unlinkSync as s } from "fs";
import { mkdir as c } from "fs/promises";
import { join as i } from "path";
function Wzi() {
  return i(Ycd(), "claude", "locks");
}
function _It() {
  return !ui(void 0);
}
async function KAr() {
  let r = cwe(process.execPath);
  if (r === void 0 || !_It()) return;
  try {
    let o = Wzi(),
      e = i(o, `${r}@${process.pid}.lock`),
      n = { pid: process.pid, version: r, execPath: process.execPath, acquiredAt: Date.now() };
    await c(o, { recursive: !0 }),
      await Po(e, y(n, null, 2)),
      process.on("exit", () => {
        try {
          s(e);
        } catch {}
      });
  } catch (o) {
    t(
      `Could not write this process's version lock, so a later update may delete the app bundle it runs from: ${d(o)}`,
      { level: "warn" },
    );
  }
}
export { Wzi, _It, KAr };
