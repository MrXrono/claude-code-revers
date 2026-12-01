// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Hr } from "/$bunfs/root/chunk-damdrea3.js";
import { A, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { ki } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { O_, bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { mkdir as a } from "fs/promises";
import { join as d } from "path";
async function $ft(e, r, n = "create") {
  if (ae() && r !== void 0 && Hr(e)) {
    let o = await (n === "create" ? r.ensureScope(c(e)) : r.ensureScope(c(e), { parent: n }));
    if (!o.ok) {
      let m = O_(o.error);
      throw Object.assign(
        new A(`job folder not made (${bn(o.error)})`, "job folder not made"),
        m !== void 0 ? { code: m } : {},
      );
    }
    return;
  }
  let i = d(ki(e), "tmp");
  await (n === "create"
    ? a(i, { recursive: !0 })
    : a(i).catch((o) => {
        if (b(o) !== "EEXIST") throw o;
      }));
}
function c(e) {
  return { namespace: "job", jobId: e, relPath: ["tmp"] };
}
import { freemem as f } from "os";
function Lwi() {
  let e = S("tengu_bg_low_mem_mb", 1024) * 1024 * 1024;
  if (e <= 0) return { lowMem: !1, level: void 0 };
  if (E() !== "macos") return { lowMem: f() < e, level: void 0 };
  let r = s();
  return { lowMem: r !== void 0 && r >= l, level: r };
}
function xQe() {
  return Lwi().lowMem;
}
var u = { normal: 1, warning: 2, critical: 4 },
  l = u.critical;
function s() {
  try {
    let e = Bun.ant.memoryPressureLevel();
    return e === null ? void 0 : u[e];
  } catch (e) {
    t(`bg low-mem: memoryPressureLevel failed: ${e instanceof Error ? e.message : String(e)}`, {
      level: "warn",
    });
    return;
  }
}
function Hwi() {
  return S("tengu_bg_attach_upgrade", !0);
}
export { $ft, Lwi, xQe, Hwi };
