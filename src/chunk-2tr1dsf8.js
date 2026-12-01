// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { jie } from "/$bunfs/root/chunk-jcvt2azr.js";
import { BWe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Sge, uPe, pne, md } from "/$bunfs/root/chunk-2jxdsqfy.js";
import { _hn } from "/$bunfs/root/chunk-sqdfr8gs.js";
import { Pit, wze } from "/$bunfs/root/chunk-dmg4e60f.js";
function i() {
  if (qd.isSelfHostedRunnerChild) return jie;
  if (Pit() === void 0 && !md()) return null;
  return import.meta.require("/$bunfs/root/chunk-e3h86rd5.js").isArtifactsMcpLaptopEntry;
}
function s(e) {
  let t = Pit();
  return t !== void 0 && e(t.config) ? t : void 0;
}
function d(e) {
  let t = s(e);
  if (t === void 0 || wze(t)) return !1;
  return t.type === "connected" || t.type === "cached";
}
function y() {
  return (
    import.meta.require("/$bunfs/root/chunk-vc88fav1.js").artifactToolWithholdingGate() !== null
  );
}
function p(e) {
  let t = e.flatMap((n) => (n.mcpInfo?.serverName === xs ? [n.mcpInfo.toolName] : []));
  return !pne() || md() || (t.includes(Sge) && t.includes(uPe));
}
function Tmr(e, t = !1) {
  let n = i();
  if (n === null) return [...e];
  let r = () => e.filter((l) => l.mcpInfo?.serverName !== xs),
    o = s(n);
  if (o !== void 0 && (wze(o) || y())) return r();
  if (p(e) || !d(n)) return [...e];
  let f = r();
  return (f.length < e.length, f);
}
function A(e, t) {
  if (!md()) {
    let n = i();
    if (n === null || !t.some((o) => o.mcpInfo?.serverName === xs) || !p(t) || !d(n)) return [...e];
    let r = le();
    (r.builtInArtifactHiddenForMcp = !0),
      (r.autoReact.enabledMemo = !1),
      c("artifact_mcp_swap"),
      _hn(r.live),
      T(),
      import.meta.require("/$bunfs/root/chunk-9r6gmtkb.js");
  }
  return _(e);
}
function Mll(e, t) {
  let n = A(e, t);
  if (md()) return ((le().resumedOnArtifactsMcpTools = !1), n);
  return zko(n);
}
function m() {
  let e = i(),
    t = e === null ? void 0 : s(e);
  if (t === void 0) return !1;
  let n = le();
  if (!n.resumedOnArtifactsMcpTools) return !1;
  if (t.type !== "pending") return ((n.resumedOnArtifactsMcpTools = !1), !1);
  if (!n.resumeHoldLogged) (n.resumeHoldLogged = !0), c("artifact_mcp_resume_hold");
  return !0;
}
var g = 300000;
async function Amr() {
  let e = Date.now() + g;
  while (!md() && m() && Date.now() < e) await G(100);
}
function Dll() {
  if (!md()) return;
  let e = i();
  if (e === null) return;
  let t = s(e);
  if (t !== void 0 && wze(t)) a("artifact_mcp_swap", "entry_not_served");
  else
    switch (t?.type) {
      case void 0:
        a("artifact_mcp_swap", "entry_gone");
        break;
      case "failed":
        a("artifact_mcp_swap", "entry_failed");
        break;
      case "needs-auth":
        a("artifact_mcp_swap", "entry_needs_auth");
        break;
      case "connected":
      case "cached":
      case "pending":
      case "disabled":
        return;
      default:
        return;
    }
  let n = le();
  (n.builtInArtifactHiddenForMcp = !1),
    (n.autoReact.optIn = !1),
    (n.autoReact.wakeEnabledMemo = !1),
    _hn(n.live);
  for (let r of [...n.wakes.takenFrom.keys()])
    import("/$bunfs/root/chunk-6n9m118w.js").then((o) => o.handBackTakenOverSlug(r));
  T();
}
function T() {
  import.meta.require("/$bunfs/root/chunk-dd99r4n4.js").clearCommandMemoizationCaches();
}
function zko(e) {
  return md() || m() ? _(e) : [...e];
}
function uxi(e) {
  if (BWe(e)) return !0;
  let t = import.meta.require("/$bunfs/root/chunk-s3rdc9qw.js").APPIFACT_REPL_TOOL_NAME;
  return t !== void 0 && e.mcpInfo === void 0 && e.name === t;
}
function _(e) {
  return e.filter((t) => !uxi(t));
}
export { Tmr, Mll, Amr, Dll, zko, uxi };
