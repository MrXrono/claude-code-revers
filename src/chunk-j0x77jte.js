// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zNi } from "/$bunfs/root/chunk-n8aeyxmv.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $e, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Vp, e3 } from "/$bunfs/root/chunk-nmxv13n0.js";
import { vhn, $4e } from "/$bunfs/root/chunk-qcygsq9p.js";
async function $Ni(t) {
  try {
    let e = await (t.listProjects ?? vhn)(t.signal, t.credentials);
    return (c("continue_in_projects_list"), { kind: "listed", listing: e });
  } catch (e) {
    if ($e(e)) throw e;
    m("continue_in_projects_list", e instanceof Vp ? e.telemetryCode : "request_failed");
    let n = Xt(e instanceof Vp ? e.detail : d(e), 120).replace(/\.+$/, "");
    return e instanceof Vp && !e3(e)
      ? { kind: "refused", detail: n }
      : { kind: "failed", detail: n };
  }
}
async function Bwr(t) {
  let e = await $Ni(t);
  if (e.kind === "refused") return { kind: "refused", message: e.detail };
  let n = e.kind === "listed" ? e.listing.createRefusal : void 0,
    i = n?.reason === $4e ? n.message : void 0;
  if (
    i !== void 0 &&
    e.kind === "listed" &&
    e.listing.projects.length === 0 &&
    !e.listing.truncated
  )
    return { kind: "refused", message: i };
  let r =
      e.kind === "listed"
        ? {
            sends: t.sends,
            newProjectName: t.newProjectName,
            projects: e.listing.projects,
            truncated: e.listing.truncated,
          }
        : {
            sends: t.sends,
            newProjectName: t.newProjectName,
            projects: [],
            truncated: !1,
            listError: e.detail,
          },
    s = await t.requestDialog(zNi, r, { signal: t.signal });
  switch (
    (t.signal.throwIfAborted(),
    l("tengu_continue_in_projects_target", {
      choice: p(s.choice),
      projects_listed: r.projects.length,
      list_failed: r.listError !== void 0,
    }),
    s.choice)
  ) {
    case "new":
      return i === void 0 ? { kind: "new" } : { kind: "new_refused", message: i };
    case "cancel":
      return { kind: "cancelled" };
    case "existing": {
      let o = r.projects.find((a) => a.id === s.projectId);
      return o === void 0
        ? { kind: "cancelled" }
        : { kind: "existing", project: { id: o.id, name: o.name } };
    }
  }
}
export { $Ni, Bwr };
