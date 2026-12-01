// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { lB } from "/$bunfs/root/chunk-xmnesbqk.js";
import { JBe } from "/$bunfs/root/chunk-k886b9y1.js";
import { hgn } from "/$bunfs/root/chunk-ytsfchm2.js";
import { readdir as m, statfs as u } from "fs/promises";
var f = "256m",
  l = 5000,
  a = new Map();
async function s(n) {
  return JBe.get((await u(n)).type) === "tmpfs";
}
function c(n) {
  let r = a.get(n);
  if (r === void 0)
    (r = hgn(
      `mountpoint -q '${n}' || mount -t tmpfs -o size=${f},mode=700,nosuid,nodev tmpfs '${n}'`,
      AbortSignal.timeout(l),
    ).finally(() => a.delete(n))),
      a.set(n, r);
  return r;
}
function _hr(n, r) {
  return g(n, r).catch((e) => Zo(e) ?? "unknown");
}
async function g(n, r) {
  if (!/^\/[A-Za-z0-9._/-]+$/.test(n)) return "odd_path";
  let e = await lB(n, r);
  if (typeof e === "string") return e;
  let i;
  try {
    if (((i = await s(e.at)), !i && (await m(e.at)).length > 0))
      t("A folder that gets a mount in memory holds files", { level: "warn" });
  } finally {
    await e.release();
  }
  if (!i) await c(n);
  let o = await lB(n, 0);
  if (typeof o === "string") return o;
  if (await s(o.at).catch(() => !1)) return o;
  return (await o.release(), "not_in_memory");
}
export { _hr };
