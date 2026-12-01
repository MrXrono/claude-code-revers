// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nXr } from "/$bunfs/root/chunk-jcvt2azr.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { yp, mi, ou, MA } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { bj } from "/$bunfs/root/chunk-v9vxhre9.js";
async function sqt(r, o) {
  if (!bj() && !(await nXr(r))) return;
  try {
    let e = await mi(r, o);
    if (!e || !ou(e) || e.state === "stopped" || MA(e)) return;
    await yp(r, { ...e, state: "stopped", updatedAt: new Date().toISOString() }, o);
  } catch (e) {
    t(`stop not recorded on the job's row: ${d(e)}`, { level: "error" });
  }
}
export { sqt };
