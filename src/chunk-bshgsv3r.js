// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { XSd } from "/$bunfs/root/chunk-d939eqp9.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { readlinkSync as e } from "fs";
import { hostname as u } from "os";
class o {
  pidSpace = null;
  pidDomain = void 0;
  uidsCollapse = null;
}
var i1t = se(new o(), (t) => {
  t.pidDomain = void 0;
});
function bue() {
  if (i1t.pidSpace === null) {
    let t = "";
    try {
      t = e("/proc/self/ns/pid");
    } catch {
      t = "";
    }
    i1t.pidSpace = `${u()}${t === "" ? "" : "#" + t}`;
  }
  return i1t.pidSpace;
}
function YB() {
  return (
    (i1t.pidDomain ??= (async () => XSd(E()))().catch((t) => {
      throw ((i1t.pidDomain = void 0), t);
    })),
    i1t.pidDomain
  );
}
import { timingSafeEqual as f } from "crypto";
import { readFile as a } from "fs/promises";
async function ZDn(t) {
  try {
    let n = te(await a(t, "utf8"));
    if (n === null || typeof n !== "object") return;
    let i = {};
    if ("rvAuth" in n && typeof n.rvAuth === "string") i.rvAuth = n.rvAuth;
    if ("ptyAuth" in n && typeof n.ptyAuth === "string") i.ptyAuth = n.ptyAuth;
    if ("claimAuth" in n && typeof n.claimAuth === "string") i.claimAuth = n.claimAuth;
    return i;
  } catch {
    return;
  }
}
function KK(t, n) {
  if (typeof t !== "string" || !n || t.length === 0) return !1;
  let i = Buffer.from(t),
    r = Buffer.from(n);
  if (i.length !== r.length) return !1;
  return f(i, r);
}
export { i1t, bue, YB, ZDn, KK };
