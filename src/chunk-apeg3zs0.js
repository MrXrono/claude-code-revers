// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, ES } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Qyr } from "/$bunfs/root/chunk-x9f6978k.js";
import { aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { isAbsolute as a } from "path";
function Jyr(r, s, c, n) {
  if ((aA(), E() === "windows" || !a(r))) return;
  let o, e;
  try {
    if (n) (e = process.cwd()), ES(n);
    process.execve(r, s, Qyr(c)),
      t(`execve(${r}) returned \u2014 handing back to the caller`, { level: "warn" });
  } catch (i) {
    (o = H(i)),
      t(`execReplaceProcess: ${d(i)} \u2014 handing the error back to the caller`, {
        level: "warn",
      });
  } finally {
    if (e !== void 0)
      try {
        ES(e);
      } catch {}
  }
  return o;
}
export { Jyr };
