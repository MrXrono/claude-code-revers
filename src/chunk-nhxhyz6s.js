// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Xo, Yd } from "/$bunfs/root/chunk-3e8h0aht.js";
import { da, Hoe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { wd } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { $Yt } from "/$bunfs/root/chunk-hewyrh8x.js";
import { _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
function FRt(o) {
  return Yd() && !o;
}
async function yBn(o, e) {
  let t = Xo();
  if (!t) return !1;
  return $Yt("cloud_workflow_stop", () =>
    t.sendControlRequest({ subtype: "stop_task", task_id: o }),
  ).then(
    () => !0,
    (r) => {
      let n = da(d(r), { maxCodeUnits: Hoe });
      return (
        e({
          key: "cloud-workflow-stop",
          kind: "feedback",
          text: `Couldn't stop the workflow: ${n}`,
          color: "error",
          priority: "immediate",
        }),
        !1
      );
    },
  );
}
V();
function gBn(o) {
  let [e, t] = _(Date.now);
  return (wd(() => t(Date.now()), o), e);
}
export { gBn, FRt, yBn };
