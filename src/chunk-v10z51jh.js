// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { ye, Su, jut } from "/$bunfs/root/chunk-j1694q4f.js";
import { Au, Lct } from "/$bunfs/root/chunk-km97xqf9.js";
import { Fh, rw } from "/$bunfs/root/chunk-jcvt2azr.js";
import { oH } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { Xy } from "/$bunfs/root/chunk-v2370tgk.js";
import { Bk } from "/$bunfs/root/chunk-vtkgx540.js";
import { $5, Ra } from "/$bunfs/root/chunk-nabj303b.js";
import { Op } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { Q6, Sh } from "/$bunfs/root/chunk-gx05qfzj.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { KAe } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { sy } from "/$bunfs/root/chunk-s9pwdrga.js";
import { JPt, pTo } from "/$bunfs/root/chunk-hgv9qzvv.js";
import { Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { hf, p_, exe, xte } from "/$bunfs/root/chunk-px5mn7p7.js";
V();
function OX() {
  return sy() && Op();
}
function npe() {
  return Sh(OX);
}
function a_o() {
  return !ye();
}
function Hcn(e, n) {
  if (!e) return null;
  let t = rw(e) ?? Fh(e),
    o = Fus(n);
  return o !== void 0 ? `${t} (${o})` : t;
}
function Fus(e) {
  if (e === void 0) return;
  if (typeof e === "number") return;
  return oH(e);
}
function J6(e) {
  return e === "completed" || e === "failed" || e === "killed";
}
function QSi(e) {
  if (e === "running") return Au;
  if (e === "completed") return Fe.tick;
  if (e === "failed" || e === "killed") return Fe.cross;
  if (e === "paused") return Lct;
  return Fe.circle;
}
function u1n(e) {
  if (e === "completed") return "success";
  if (e === "failed") return "error";
  if (e === "killed") return "warning";
  if (e === "paused") return "warning";
  return "background";
}
function f1n(e) {
  if (!Bk(e) || hf(e)) return !1;
  if (e.status === "running" || e.status === "pending") return e.isBackgrounded === !1;
  return $5(e);
}
function p1n(e, n, t) {
  let o = e.agentId === void 0 ? void 0 : n[String(e.agentId)];
  if (!Bk(o)) return;
  let r = [...t].find(([, a]) => a === o.id)?.[0];
  return Ra(r === void 0 ? `${o.agentType} subagent` : `@${r}`);
}
function $us(e) {
  return p_(e) && !exe(e) && !xte(e) && !hf(e);
}
function Kar(e) {
  return u(e, OX(), a_o());
}
var f = new WeakMap();
function m1n(e) {
  return m(e).rowless;
}
function d({ tasks: e, remoteBackgroundTasks: n }, t) {
  let o = m(e),
    { panelHidden: r, panelLive: a, rowless: s } = o,
    i = Ncn(n);
  if (o.waitsOnPerson || (i.length === 0 && s.every(KAe))) return [s, i, 0];
  return ((o.counted ??= Object.values(e).filter((l) => $us(l) || u(l, r, a))), [o.counted, i, t]);
}
function k(e) {
  return e.type === "mcp_task" ? e.openQuestion !== void 0 : pTo([e]);
}
function h1n() {
  Q6();
  let e = p();
  return Q((n) => {
    let [t, o, r] = d(n, e);
    return t.length + o.length + r;
  });
}
function ZSi() {
  Q6();
  let e = p();
  return Q((n) => JPt(...d(n, e)));
}
function p() {
  return Pt(jut, () => Su().length);
}
function c() {
  return !OX() && Xy();
}
function ewi() {
  return (
    Q6(), Q((e) => (e.remoteBackgroundTasks.length > 0 || e.remoteWorkflowRuns.length > 0) && c())
  );
}
function Ncn(e) {
  if (e.length === 0) return [];
  let n = c();
  return e.filter(
    (t) =>
      !t.ambient && t.taskType !== "in_process_teammate" && !(t.taskType === "local_workflow" && n),
  );
}
function m(e) {
  let n = f.get(e);
  if (n?.isEmpty) return n;
  let t = OX(),
    o = a_o();
  if (n?.panelHidden === t && n.panelLive === o) return n;
  let r = Object.values(e),
    a = r.filter((i) => u(i, t, o)),
    s = {
      isEmpty: r.length === 0,
      panelHidden: t,
      panelLive: o,
      rowless: a,
      waitsOnPerson: a.some(k),
      counted: void 0,
    };
  return (f.set(e, s), s);
}
function u(e, n, t) {
  if (n) return (p_(e) || f1n(e)) && !exe(e);
  return (
    p_(e) &&
    e.type !== "local_workflow" &&
    !(t && (Bk(e) || e.type === "in_process_teammate")) &&
    !exe(e)
  );
}
export { OX, npe, a_o, Hcn, Fus, J6, QSi, u1n, f1n, p1n, $us, Kar, m1n, h1n, ZSi, ewi, Ncn };
