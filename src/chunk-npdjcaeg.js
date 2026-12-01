// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke, Pr, Bu } from "/$bunfs/root/chunk-j1694q4f.js";
import { _s, Ti, py } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { zh } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Sp, rAn } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Wk, bHr } from "/$bunfs/root/chunk-2n7ver93.js";
import { cm, Ma } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { Nnt } from "/$bunfs/root/chunk-nabj303b.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { CVl, RVl } from "/$bunfs/root/chunk-jjnvzb5x.js";
import { dHe } from "/$bunfs/root/chunk-px5mn7p7.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
function ATo({ lineage: e, agentId: o }, n) {
  return (
    e &&
    Object.values(n.all()).find(
      (r) => [r.id, dHe(r)].some((t) => e.has(t)) && (!ns(r.status) || (r.id !== o && Nnt(r))),
    )
  );
}
import { resolve as f } from "path";
function S_r() {
  return Me.isSandboxingEnabled() && X(CVl, { safe: !0 });
}
function a(e) {
  let o = Ti(e);
  return o === null || o === py(e);
}
function u() {
  let e = Pr();
  return Bu().map((o) => f(e, o));
}
function d(e) {
  let o = ke();
  return a(o) && cm(o, e, void 0, [o]) ? o : null;
}
function NDi(e, o) {
  let n = [
    ke(),
    ...u(),
    ...[...o.additionalWorkingDirectories.values()].flatMap((t) =>
      t.source === "session" ? [] : [t.path],
    ),
  ];
  if (cm(e, o, void 0, n)) return !0;
  let r = d(o);
  return r !== null && bHr(e, [r]);
}
function c(e, o, n) {
  let r = _s(fe()),
    t = r === null ? null : Sp(r);
  if (
    t === null ||
    t.workTree === null ||
    t.gitDir === t.commonDir ||
    t.commonDir !== e.gitDir ||
    rAn(t.gitDir, t.workTree) !== t.workTree
  )
    return !1;
  let { workTree: s } = t;
  return Ma(s, e.workTree ?? e.gitDir) ? o.includes(s) : cm(s, n, void 0, o);
}
function h(e, o) {
  let n = d(o),
    r = n === null ? null : Ti(n),
    t = u(),
    s = [
      ke(),
      ...[...o.additionalWorkingDirectories.values()].flatMap((l) =>
        l.source !== "session" || t.includes(l.path) ? [l.path] : [],
      ),
    ],
    i = Sp(e),
    m = i !== null && i.gitDir !== i.commonDir ? i.commonDir : (i?.workTree ?? e);
  return (
    (r !== null && (e === r || Wk(e, r) === "same")) ||
    cm(m, o, void 0, s) ||
    (i !== null && c(i, s, o))
  );
}
function hqt(e, o) {
  if (!S_r()) return null;
  let n = fe();
  if (!cm(n, e))
    return `The shell is in ${zh(n)}, outside this session's working folders, so ${o}. Tell the user. They can start a session in the folder they want, or run /cd to it.`;
  if (!a(n))
    return `The shell is in ${zh(n)}, which no longer belongs to the repository that this session read for it, so ${o}. Tell the user. They can start a new session there.`;
  return null;
}
function wml(e, o) {
  if (!S_r() || !X(RVl, { safe: !0 }) || h(e, o)) return null;
  return `The shell is in the repository ${zh(e)}, and this session holds only part of it. A worktree would open that repository's whole git folder to writes, so no worktree was made. Tell the user. They can start a session in the repository's top folder, or, if it is not already a working folder, add it with /add-dir.`;
}
export { ATo, S_r, NDi, hqt, wml };
