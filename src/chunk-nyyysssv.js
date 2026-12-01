// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { vve, M5o, kn, _o, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ntt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { E1e } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { g, n, Rn, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { HX } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Fd, va } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Cmn, LTo, WAe } from "/$bunfs/root/chunk-ehf2pxmw.js";
import { Hrr, Pds, Nrr } from "/$bunfs/root/chunk-sq44wxpj.js";
import { P1 } from "/$bunfs/root/chunk-2b1ybw2h.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function te(ne) {
  return ne + 1;
}
function re(se) {
  return se + 1;
}
function h(y) {
  let i = v(25),
    { onDone: D } = y,
    { credentials: t, storageV5: o } = Xe(),
    m = Fd(HX),
    { refusedWithin: C, noteRefused: w } = va(),
    T = O(!1),
    B = O(!1),
    [s, J] = _(0),
    P;
  if (i[0] !== s) (P = [s]), (i[0] = s), (i[1] = P);
  else P = i[1];
  kr(a, s > 0 ? HX : null, P);
  const k = s > 0;
  let X;
  if (i[2] === R) (X = () => J(te)), (i[2] = X);
  else X = i[2];
  let j;
  if (i[3] !== k) (j = { isActive: k, asksNothing: !0, onDrop: X }), (i[3] = k), (i[4] = j);
  else j = i[4];
  let x = P1(j);
  function a() {
    if (!T.current) (T.current = !0), D("Browser opened to manage usage credits.");
  }
  let W;
  if (i[5] !== a || i[6] !== t || i[7] !== m || i[8] !== w || i[9] !== C || i[10] !== o)
    (W = function u() {
      if (m() || C()) {
        w();
        return;
      }
      if (gt()) {
        a();
        return;
      }
      if ((J(re), B.current)) {
        return;
      }
      (B.current = !0),
        Ntt(t, o).then((q) => (q === "unknown" ? void 0 : Pds(q !== "disabled", o)));
    }),
      (i[5] = a),
      (i[6] = t),
      (i[7] = m),
      (i[8] = w),
      (i[9] = C),
      (i[10] = o),
      (i[11] = W);
  else W = i[11];
  let u = W,
    z = kn()?.emailAddress;
  const U = s > 0 ? "" : "continue";
  let l;
  if (i[12] !== u || i[13] !== U)
    (l = [{ action: "confirm:yes", hint: U, run: u }]), (i[12] = u), (i[13] = U), (i[14] = l);
  else l = i[14];
  let d;
  if (i[15] !== s)
    (d =
      s > 0
        ? e(Ht, { message: "Checking usage credits\u2026" })
        : e(n, { children: "Continue here once you're done in your browser." })),
      (i[15] = s),
      (i[16] = d);
  else d = i[16];
  let F;
  if (i[17] === R)
    (F = r(n, {
      children: ["If your browser didn't open, visit", " ", e(Rn, { url: vve, children: M5o })],
    })),
      (i[17] = F);
  else F = i[17];
  let p;
  if (i[18] !== a || i[19] !== l || i[20] !== d)
    (p = r(Je, {
      title: "Usage credits",
      subtitle: z && `logged in as ${z}`,
      onCancel: a,
      escapeAction: "close",
      keys: l,
      children: [d, F],
    })),
      (i[18] = a),
      (i[19] = l),
      (i[20] = d),
      (i[21] = p);
  else p = i[21];
  let G;
  if (i[22] !== x || i[23] !== p)
    (G = e(g, { flexDirection: "column", onPaste: x, children: p })),
      (i[22] = x),
      (i[23] = p),
      (i[24] = G);
  else G = i[24];
  return G;
}
async function xcn(y, D) {
  let t = E1e(y);
  if (LTo()) return e(Nrr, { onDone: t });
  let o = await WAe({ openInBrowser: !0 }, D.credentials);
  if (o.type === "message") return (t(o.value), null);
  if (o.type === "confirm-admin-request") {
    if (Zt()) return (t(Cmn), null);
    return e(Hrr, {
      extraUsage: o.extraUsage,
      poolGroupUuid: o.poolGroupUuid,
      wouldTakeAnswer: () => !0,
      onDone: t,
    });
  }
  let m = _o();
  if (m === "team" || m === "enterprise")
    return (
      t(
        o.opened
          ? `Opened ${o.url} in your browser to manage usage credits for your organization.`
          : `Visit ${o.url} to manage usage credits for your organization.`,
      ),
      null
    );
  if (!o.opened) return (t(`Visit ${o.url} to manage usage credits.`), null);
  return e(h, { onDone: t });
}
export { xcn };
