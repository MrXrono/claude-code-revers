// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, STe, T, x, u, Ne, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Hi } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ND, JEe, cWa, Ici } from "/$bunfs/root/chunk-km97xqf9.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { ST } from "/$bunfs/root/chunk-0pz3wppe.js";
import { K4 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { e1 } from "/$bunfs/root/chunk-we8hdwty.js";
import { Bte } from "/$bunfs/root/chunk-2ebcsb2r.js";
import { vl, Ty } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { vs, ia, tr, Gi } from "/$bunfs/root/chunk-w7t30t52.js";
import { Ada, AGe } from "/$bunfs/root/chunk-kt1h1mw5.js";
import { _3e } from "/$bunfs/root/chunk-nmxv13n0.js";
import { vqn, dPo, cPo, lIt, Eqn, GRs, zRs, eAr } from "/$bunfs/root/chunk-dmcgbnat.js";
import { K1e } from "/$bunfs/root/chunk-8kvfnpmf.js";
import { Ubs, UMi, Bbs, BMi } from "/$bunfs/root/chunk-46rdpj5m.js";
import { bGe } from "/$bunfs/root/chunk-aamye81m.js";
import { eAe } from "/$bunfs/root/chunk-8nn2j44x.js";
import { E2 } from "/$bunfs/root/chunk-d0qm1gnw.js";
import { sKs, u3, F1o } from "/$bunfs/root/chunk-0g10ny0e.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { normalize as D, posix as A, sep as b } from "path";
var ce = new Set([
  "canceled",
  "policy_pending",
  "egress_blocked",
  "essential_traffic",
  "unexpected",
  "credential_name",
  eAe,
  ...BMi,
]);
var pe = new Set(["not_uploaded_here", ...UMi]);
var me = new Set(["canceled", "no_token", "bad_name", "unexpected", ...cPo]),
  S = new Ue(() => ({ last: Promise.resolve(), uploaded: new Set() })),
  L = f(() => Ne({ path: o().min(1).max(K1e) })),
  ke = f(() =>
    pt([u({ ok: x(!0), file_id: o(), name: o() }), u({ ok: x(!1), code: o().max(64) })]),
  );
async function qBd(t, e, n, a, r) {
  let { path: d } = L().parse(t);
  if (r === eAe) return { summary: `not uploaded: ${r}`, output: { ok: !1, code: r } };
  let l = S.of(n),
    p = () => C(d, e, n, a, r),
    c = l.last.then(p, p);
  l.last = c;
  let m = await c;
  if (m.ok) l.uploaded.add(m.file_id);
  return { summary: m.ok ? "uploaded" : `not uploaded: ${m.code}`, output: m };
}
var P = f(() => Ne({ file_id: o().min(1).max(256) })),
  _e = f(() => pt([u({ ok: x(!0) }), u({ ok: x(!1), code: o().max(64) })]));
async function YBd(t, e) {
  let { file_id: n } = P().parse(t);
  if (!S.of(e).uploaded.delete(n))
    return {
      summary: "not deleted: not_uploaded_here",
      output: { ok: !1, code: "not_uploaded_here" },
    };
  let a = await Bbs([n]);
  return a === void 0
    ? { summary: "deleted", output: { ok: !0 } }
    : { summary: `not deleted: ${a}`, output: { ok: !1, code: a } };
}
var h = f(() =>
    Ne({
      file_id: o().regex(_3e),
      save_as: o().min(1).max(255),
      bytes: T().int().min(0).max(bGe),
      session_folder: STe(),
    }),
  ),
  Te = f(() =>
    pt([
      u({ ok: x(!0), path: o().max(K1e), bytes: T().int().min(0) }),
      u({ ok: x(!1), code: o().max(64), status: T().int().min(100).max(599).optional() }),
    ]),
  );
async function XBd(t, e, n, a) {
  let r = h().parse(t),
    d = S.of(n),
    l = () => z(r, e, a),
    p = d.last.then(l, l);
  d.last = p;
  let c = await p;
  return { summary: c.ok ? "saved" : `not saved: ${c.code}`, output: c };
}
async function z({ file_id: t, save_as: e, bytes: n, session_folder: a }, r, d) {
  if (r.aborted) return { ok: !1, code: "canceled" };
  let l = { fileId: t, name: e, sizeBytes: n },
    p = !1,
    c;
  try {
    if ((await Bte({ isFilesDial: !0, signal: r }), r.aborted)) return { ok: !1, code: "canceled" };
    let m = Eqn(l, r);
    if (m !== void 0) return { ok: !1, code: m.code };
    if (!K4()) return { ok: !1, code: "no_token" };
    if (e !== lIt(e, t)) return { ok: !1, code: "bad_name" };
    p = !0;
    let k = A.join(JEe, a),
      O = A.join(k, vqn);
    if ((await d.makeFoldersAsWritten([JEe, k, O]), !(await zRs(O, n))))
      return { ok: !1, code: "no_room" };
    let _ = await GRs(l, void 0, r);
    if (!_.ok)
      return _.code === "refused"
        ? { ok: !1, code: "refused", status: _.status }
        : { ok: !1, code: _.code };
    c = _;
    let R = Array.from({ length: dPo }, (N, w) => eAr(e, w + 1)),
      E = await d.placeStreamedFile(O, R, c.bytes, r);
    return E === void 0
      ? { ok: !1, code: "name_taken" }
      : { ok: !0, path: E, bytes: c.bytesRead() };
  } catch (m) {
    if (c !== void 0) return { ok: !1, code: c.codeOfFailure(m) };
    if ($e(m) || r.aborted) return { ok: !1, code: "canceled" };
    return (i(m), { ok: !1, code: p ? "write_failed" : "unexpected" });
  } finally {
    c?.close();
  }
}
async function C(t, e, n, a, r) {
  if (e.aborted) return { ok: !1, code: "canceled" };
  if ((await Bte({ isFilesDial: !0, signal: e }), e.aborted)) return { ok: !1, code: "canceled" };
  let d = e1() ? "policy_pending" : E2();
  if (d !== void 0) return { ok: !1, code: d };
  if (!K4()) return { ok: !1, code: "no_token" };
  let l = D(t),
    { realDirectory: p } = a;
  try {
    let k = y(l) ? void 0 : await u3(l, l, { realDirectory: p });
    if (k === "credential_name") return { ok: !1, code: "credential_name" };
    if (k === "named_fork") return { ok: !1, code: "path_rejected" };
  } catch {
    return { ok: !1, code: "path_rejected" };
  }
  let c = await gRt(t, n, a, r);
  if (c === void 0) return { ok: !1, code: "path_rejected" };
  let m = await u3(l, c, { attached: y(l) && y(c), realDirectory: p });
  if (m !== void 0) return { ok: !1, code: m === "credential_name" ? m : "path_rejected" };
  try {
    return await Ubs(c, void 0, e);
  } catch (k) {
    if ($e(k)) return { ok: !1, code: "canceled" };
    return (i(k), { ok: !1, code: "unexpected" });
  }
}
function y(t) {
  return Boolean(s.CLAUDE_CODE_REMOTE) && F(t, ND);
}
async function gRt(t, e, n, a, r = []) {
  let d;
  try {
    d = await n.localFileAt(t);
  } catch {
    return;
  }
  let l = D(t),
    p = a !== void 0 && Tn() && s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE !== "self_hosted" ? r : [];
  return sKs(d) || cWa(d) || U(l, d, a) || !(await I(l, d, e, n, p)) ? void 0 : d;
}
async function I(t, e, n, { realDirectory: a, home: r }, d) {
  if (await F1o(e, a)) return !1;
  if (Gor(t, e, d)) return !0;
  let l = n.project?.originalCwd;
  if (l === void 0 || l === "") return !1;
  let p = await a(r);
  if (p === void 0) return !1;
  return p !== l && !F(p, l) && F(e, l);
}
function U(t, e, n) {
  if (n === void 0) return !1;
  if (tr(n, Ty, g(vs(n), t, e)) || Gi(n, Ty, g(ia(n), t, e))) return !0;
  let a = [Hi(t), Hi(e)];
  if (a.some((r) => r.unresolved)) return !0;
  return a.some((r) =>
    r.spellings.some((d) => vl(d, n, "read", "deny") !== null || vl(d, n, "read", "ask") !== null),
  );
}
function g(t, e, n) {
  return Gor(e, n) ? t.filter(j) : t;
}
function j({ source: t }) {
  return t !== "userSettings" && !ST.some((e) => e === t);
}
function Gor(t, e, n = []) {
  if (!s.CLAUDE_CODE_REMOTE) return !1;
  let a = Ada();
  return (
    [...Ici, ...n.map((r) => r.product)].some((r) => F(e, r)) ||
    [...(a === void 0 ? [] : [a]), ...n].some((r) => AGe(t, e, r))
  );
}
function F(t, e) {
  return t.startsWith(e + b);
}
export { qBd, YBd, XBd, gRt, Gor };
