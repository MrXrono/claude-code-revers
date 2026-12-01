// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, wO } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { createHash as g, randomBytes as m, timingSafeEqual as p } from "crypto";
import { constants as i } from "fs";
import { open as l, unlink as w } from "fs/promises";
import { dirname as d, join as y } from "path";
function s(r) {
  return y(d(r), "relay-caller-secret");
}
function Rid() {
  return m(32).toString("hex");
}
async function xid(r, e, o) {
  let a = s(r);
  try {
    await a9s(r);
    await using n = await l(a, "wx", 384);
    if ((await n.writeFile(`${e}:${o}`, "utf8"), ((await n.stat()).mode & 63) !== 0))
      throw Error("other accounts can read the file");
    return !0;
  } catch (n) {
    return (
      t(
        `[agent-proxy] could not write the relay's caller secret for this account alone (${b(n) ?? (n instanceof Error ? n.message : "unknown")})`,
        { level: "warn" },
      ),
      await a9s(r).catch(() => {}),
      !1
    );
  }
}
async function Pid(r, e) {
  let [o, a] = (await u(r)).split(":");
  return o === String(e) ? a : void 0;
}
var h = 128;
async function u(r) {
  try {
    await using e = await l(s(r), i.O_RDONLY | i.O_NOFOLLOW | i.O_NONBLOCK);
    return (await e.stat()).isFile() ? (await wO(e, h, "file")).toString() : "";
  } catch (e) {
    if (b(e) !== "ENOENT")
      t(`[agent-proxy] could not read the relay's caller secret (${b(e) ?? "unreadable"})`, {
        level: "warn",
      });
    return "";
  }
}
async function a9s(r, e) {
  if (e !== void 0 && (await u(r)).split(":")[1] !== e) return;
  try {
    await w(s(r));
  } catch (o) {
    if (b(o) !== "ENOENT") throw o;
  }
}
var w6r = "agent-proxy relay";
function Oid(r) {
  return `Basic ${Buffer.from(`gh:${r}`).toString("base64")}`;
}
function Iid(r, e) {
  let o = /^proxy-authorization:[ \t]*basic[ \t]+(\S+)[ \t]*$/im.exec(r)?.[1],
    a = Buffer.from(o ?? "", "base64").toString("utf8"),
    n = a.indexOf(":"),
    f = n === -1 ? "" : a.slice(n + 1);
  return p(c(f), c(e)) && e !== "";
}
function c(r) {
  return g("sha256").update(r).digest();
}
export { Rid, xid, Pid, a9s, w6r, Oid, Iid };
