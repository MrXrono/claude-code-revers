// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _X } from "/$bunfs/root/chunk-j1694q4f.js";
import { QMe } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Ght, aL, VF, Mt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { CR, Ra } from "/$bunfs/root/chunk-nabj303b.js";
import { Dn } from "/$bunfs/root/chunk-vtkgx540.js";
import { $pe } from "/$bunfs/root/chunk-7t6284rp.js";
import { Mpn, OSs, ISs, MSs, tmt } from "/$bunfs/root/chunk-1g9xg07k.js";
import { NOt } from "/$bunfs/root/chunk-a2y15mh2.js";
import { fRo } from "/$bunfs/root/chunk-9bzxzgpy.js";
import { Rwl } from "/$bunfs/root/chunk-8sdnehqb.js";
import { UKn } from "/$bunfs/root/chunk-dxf6c62z.js";
import { Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { hf, F7t } from "/$bunfs/root/chunk-px5mn7p7.js";
V();
function Woe() {
  let e = Se(QMe)?.sessionHooks;
  if (!e)
    throw ReferenceError(
      "useSessionHooksRegistry cannot be called outside of an <AppStateProvider />",
    );
  return e;
}
function ABn(e, o, r) {
  let s = o.get(e.id);
  if (s?.sweptByStop) $pe.of(r.session).closed.add(e.id);
  if (Dn(s) && (CR(s) || s.sweptByStop)) tmt(e.id, o, r.storageV5);
  if ((aL(e.id, o, "user"), a(e, o, r), r.source === "user")) Ght(MSs(e.id, o));
}
function a(e, o, r) {
  let s = r.killedBy ?? "user",
    i = o.all(),
    n = [];
  for (let t of Object.values(i)) {
    if (!Dn(t) || t.id === e.id || !CR(t)) continue;
    if (OSs(t, e.agentId, i)) {
      n.push(t.agentId);
      continue;
    }
    if (F7t(t, e.agentId, i, Mpn)) {
      if (r.source === "user" && hf(t))
        UKn(r.session, t.id, { agentType: t.agentType }, r.storageV5);
      if ((VF(t.id, o), s === "user" && (r.source === "user" || !hf(t)))) tmt(t.id, o, r.storageV5);
      aL(t.id, o, s);
    }
  }
  ISs(e.agentId, n, s, o);
}
function Kir(e) {
  let o = e.map((s) => s.id),
    r = e.map((s) => Vir("Stopped scheduled task", fRo(s.prompt)));
  if (e.some((s) => s.kind === "loop")) NOt();
  return (_X(o), (s) => [...Rwl(s, o), ...r]);
}
function Vir(e, o) {
  return Mt(`${e}: ${Ei(Ra(o) ?? "", 60)}`, "notice");
}
export { Kir, Vir, Woe, ABn };
