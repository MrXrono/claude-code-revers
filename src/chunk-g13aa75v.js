// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { f1 } from "/$bunfs/root/chunk-dp4gr656.js";
import { zT, on } from "/$bunfs/root/chunk-jcvt2azr.js";
import { T4, MPe } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { xL, iat } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Gyr, QEo, b4e } from "/$bunfs/root/chunk-8tr3wk8m.js";
async function OGd(r, t) {
  let e = r.trim(),
    o = t.getAppState(),
    a = on(o.mainLoopModelForSession ?? o.mainLoopModel ?? zT());
  if (f1.includes(e)) return { type: "text", value: Gyr() };
  if (e === "current" || e === "status") {
    let { message: s } = QEo(xL(t), a, o.ultracode);
    return { type: "text", value: s };
  }
  if (!e)
    return {
      type: "text",
      value: `Usage: /effort <${MPe(a).join("|")}|auto${T4(a) ? "|ultracode [on|off]" : ""}>`,
    };
  return { type: "text", value: await zbs(e, t, "noninteractive") };
}
async function zbs(r, t, e) {
  return (
    await b4e(
      r,
      { effort: xL(t), ultracode: iat(t), route: e },
      t.setAppState,
      !t.options.isNonInteractiveSession,
      t.storageV5,
    )
  ).message;
}
export { OGd, zbs };
