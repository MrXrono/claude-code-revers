// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { t, te, wO } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { wc } from "/$bunfs/root/chunk-txv8ydw0.js";
import { constants as l } from "fs";
import { lstat as u, open as f } from "fs/promises";
import { join as g } from "path";
async function j3e(s, i, n) {
  if (K()) return { state: "absent" };
  let o = g(wc(), s),
    a = n === "plugin catalog cache" ? "Plugin catalog cache" : `Plugin directory ${n}`;
  try {
    if (Lr === 0 && (await u(o)).isSymbolicLink())
      return (
        t(`${a} is a symbolic link; ignoring it`, { level: "warn" }),
        { state: "unusable", readFailed: !1 }
      );
    await using e = await f(o, l.O_RDONLY | Lr | Ho);
    if (!(await e.stat()).isFile())
      return (
        t(`${a} is not a file; ignoring it`, { level: "warn" }),
        { state: "unusable", readFailed: !1 }
      );
    let r = await wO(e, i + 1, "file");
    if (r.length > i)
      return (
        t(`${a} is too large; ignoring it`, { level: "warn" }),
        { state: "unusable", readFailed: !1 }
      );
    return { state: "read", json: te(r.toString("utf-8")) };
  } catch (e) {
    if (q(e)) return { state: "absent" };
    let r = b(e);
    if (r === "ELOOP" || r === "EMLINK")
      return (
        t(`${a} is a symbolic link; ignoring it`, { level: "warn" }),
        { state: "unusable", readFailed: !1 }
      );
    return (
      t(`${a} could not be read: ${d(e)}`),
      { state: "unusable", readFailed: !(e instanceof SyntaxError) }
    );
  }
}
export { j3e };
