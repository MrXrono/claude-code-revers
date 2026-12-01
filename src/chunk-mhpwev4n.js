// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { eR, tEt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Xo, Yd, m0 } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Oye } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { pu } from "/$bunfs/root/chunk-dkyakv15.js";
import { HI } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { _c } from "/$bunfs/root/chunk-qg8922hf.js";
import { Uw, kNo } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { Yp } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { P0o } from "/$bunfs/root/chunk-80fdvzwc.js";
import { tht } from "/$bunfs/root/chunk-456tf0t2.js";
var h = ["default", "reset", "none", "gray", "grey"],
  A = 5000;
async function Azd(i, e, r) {
  return (i(await uAs(r, e), { display: "system" }), null);
}
async function uAs(i, e) {
  if (pu())
    return "Cannot set color: This session is a teammate. Teammate colors are assigned by the team leader.";
  let r = i?.trim() ?? "",
    o = r === "" ? eR[Math.floor(Math.random() * eR.length)] : r.toLowerCase(),
    n = h.includes(o);
  if (!n && !eR.includes(o)) {
    let t = eR.join(", ");
    return `"${o}" isn't an available color. Options: ${t}, default`;
  }
  let S = B(),
    C = Yp(),
    d = n ? "default" : o,
    f = n ? void 0 : o,
    u = m0("sessionRecord");
  if (!u) await P0o(S, d, C, e.storageV5);
  e.setAppState((t) => tht(t, { color: f }));
  let m = n ? "Session color reset to default" : `Session color set to: ${o}`;
  if (u) {
    l("tengu_agent_color_set", {});
    let t = Xo()?.sessionId;
    if (!t || !Yd() || gt())
      return `${m} on this screen only: this terminal can't save it to the cloud session.`;
    let { updateSessionColorTag: v } = await import("/$bunfs/root/chunk-3ddbfq28.js"),
      s = (await ue(v(t, d, eR, e.credentials), A)) ?? { code: "timeout" };
    if (s.code === "saved") return (c("cloud_session_color"), m);
    a("cloud_session_color", s.code);
    let p = `${m} on this screen only. It couldn't be saved to the cloud session, so it may not show elsewhere or after you leave.`;
    if (s.code === "no_access") return `${p} ${s.refusal}`;
    return s.code === "timeout" || s.code === "request_failed" || /^http_(429|5\d\d)$/.test(s.code)
      ? `${p} Run /color ${d} to try again.`
      : p;
  }
  let g = e.getAppState(),
    y = g.agent ? g.agentDefinitions.activeAgents.find((t) => t.agentType === g.agent) : void 0;
  return (
    kNo(Uw(), tEt({ userOverride: f, agentDefinitionColor: y?.color }), e.storageV5),
    O(d, e.credentials),
    m
  );
}
function O(i, e) {
  let r = _c()?.bridgeSessionId;
  if (!r) return;
  let o = HI();
  import("/$bunfs/root/chunk-6h5x19jn.js").then(({ updateBridgeSessionColorTag: n }) =>
    n(r, i, eR, { baseUrl: Oye(), getAccessToken: o ? () => o : void 0, credentials: e }).catch(
      () => {},
    ),
  );
}
export { Azd, uAs };
