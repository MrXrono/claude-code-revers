// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { twa, rno, rZt, iZt } from "/$bunfs/root/chunk-6n4d71ge.js";
import { sn, bze, EYs, Tce, fno, jqr, S$ } from "/$bunfs/root/chunk-xqza341a.js";
import { FQt } from "/$bunfs/root/chunk-r3xes2v1.js";
var h = 1000;
function tQt(e) {
  if (!rZt()) return !0;
  let r = e === void 0 ? void 0 : sn(e);
  return r?.outsideAudience === !1 && r.probeFailed !== !0;
}
function fha(e, r) {
  return r ? tQt(e) : !rZt() || sn(e)?.outsideAudience !== !0;
}
async function Vy(e, r, t, o) {
  if (!!r.toolUseId && bze(sn(e.slug), r.toolUseId)) return;
  let { signal: n } = r.abortController;
  if (n.aborted) throw new Ie("artifact permission check aborted");
  let l = iZt(),
    f = o?.readBack !== !0,
    p = f && (!l || twa(e)),
    b = l ? rno(e, n) : void 0;
  if (p && k(e.slug) !== void 0) {
    if ((await b, n.aborted)) throw new Ie("artifact permission check aborted");
    if (S(e.slug, r.toolUseId)) return;
  }
  let d = o?.readBack === !0 ? `${e.slug}?readback` : e.slug,
    u = P(d),
    i = u ?? g(d, e, r, o),
    [a] = await Promise.all([u !== void 0 ? C(u, n) : i.read, b]);
  if (a === void 0) {
    if (n.aborted) throw new Ie("artifact permission check aborted");
    let c = P(d);
    if (c !== void 0 && c !== u) (i = c), (a = await C(c, n));
  }
  if (a === void 0) {
    if (f && S(e.slug, r.toolUseId)) return;
    (i = g(d, e, r, o)), (a = await i.read);
  }
  fno(e.slug, a, {
    consumedByCheck: !0,
    toolUseId: r.toolUseId,
    issuedAt: i.issuedAt,
    probeId: i.id,
    debugLabel: t,
  });
}
async function tKr(e, r, t) {
  let o = Date.now(),
    n = await FQt(e, r.abortController.signal, r.credentials);
  fno(e.slug, n, { consumedByCheck: !1, toolUseId: r.toolUseId, issuedAt: o, debugLabel: t });
}
function A(e) {
  let r = Date.now(),
    t = Math.min(s.CLAUDE_CODE_ARTIFACT_SHARE_PROBE_REUSE_MS ?? h, h);
  return r >= e && r - e < t && !S$(e);
}
function k(e) {
  let r = sn(e);
  return r?.lastProbeAt !== void 0 && r.lastProbeIssuedAt !== void 0 && A(r.lastProbeIssuedAt)
    ? r
    : void 0;
}
function m(e, r) {
  let { checkProbesInFlight: t } = le().shareStatus;
  if (t.get(e) === r) t.delete(e);
}
function g(e, r, t, o) {
  let n = {
    id: Symbol("share probe"),
    issuedAt: Date.now(),
    read: FQt(r, t.abortController.signal, t.credentials, o),
  };
  return (
    n.read.then(
      () => m(e, n),
      () => m(e, n),
    ),
    le().shareStatus.checkProbesInFlight.set(e, n),
    n
  );
}
function S(e, r) {
  let t = k(e);
  if (t === void 0) return !1;
  if (r !== void 0) Tce(e, { ...t, ...EYs(t, r, !0) });
  return (jqr(t, !1, !0), !0);
}
function P(e) {
  let r = le().shareStatus.checkProbesInFlight.get(e);
  return r !== void 0 && A(r.issuedAt) ? r : void 0;
}
async function C(e, r) {
  try {
    return await gn(e.read, r, () => new Ie("artifact permission check aborted"));
  } catch (t) {
    if (r.aborted) throw t;
    return;
  }
}
export { tQt, fha, Vy, tKr };
