// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qW, Lfe } from "/$bunfs/root/chunk-j1694q4f.js";
import { H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { B$n } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { hae } from "/$bunfs/root/chunk-q25ar9dv.js";
import { Mlt, jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Lv } from "/$bunfs/root/chunk-1qref4py.js";
import { X4 } from "/$bunfs/root/chunk-gex1cjhc.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Y, Kke } from "/$bunfs/root/chunk-t7bdwc06.js";
import { w8, E4e, u5, DSe } from "/$bunfs/root/chunk-chzqfgbf.js";
import { IM } from "/$bunfs/root/chunk-6n5vxxq2.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Mpe } from "/$bunfs/root/chunk-xhph73x6.js";
import { RDe, ire, xDe } from "/$bunfs/root/chunk-00y4nv93.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { bL, Dhe } from "/$bunfs/root/chunk-qtqktx6d.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function D() {
  return {
    provider: ve(),
    awsRegion: Mlt(),
    vertexRegion: B$n(),
    vertexProjectId: s.ANTHROPIC_VERTEX_PROJECT_ID ?? "",
    accountDigest: po(
      [
        hae("AWS_PROFILE"),
        s.AWS_BEARER_TOKEN_BEDROCK,
        s.AWS_ACCESS_KEY_ID,
        s.GOOGLE_APPLICATION_CREDENTIALS,
      ]
        .map((o) => o ?? "")
        .join(`
`),
    ),
  };
}
function z(o, p) {
  let a = D(),
    c =
      o.provider === p &&
      a.provider === o.provider &&
      a.awsRegion === o.awsRegion &&
      a.vertexRegion === o.vertexRegion &&
      a.vertexProjectId === o.vertexProjectId &&
      a.accountDigest === o.accountDigest;
  return (
    t(
      `Provider-setup restart: ${c ? "carrying" : "dropping"} the model pick (launched on ${o.provider} ${o.awsRegion}/${o.vertexRegion}/${o.vertexProjectId || "no-project"}, now ${a.provider} ${a.awsRegion}/${a.vertexRegion}/${a.vertexProjectId || "no-project"}${a.accountDigest === o.accountDigest ? "" : ", credentials changed"}, target ${p})`,
    ),
    c
  );
}
var S = "Your settings are saved. Restart Claude Code to apply them.";
async function w(o, p, a) {
  try {
    if (Zt()) return `A background session can't restart itself. ${S}`;
    if (Lv() !== null) return `Claude can't restart itself from inside the agents view. ${S}`;
    let c = W(o);
    if (c !== void 0) return c;
    if (jt()) return;
    if ((await DSe(), await u5(bL(o), o.storageV5), jt())) return;
    let m = W(o);
    if (m !== void 0) return m;
    let y = Y(o),
      C = await w8(bL(o), "relaunch", { responseStreaming: Dhe(o) }, o.storageV5);
    await E4e(
      C,
      {
        freshIfNoTranscript: !0,
        extraArgs: [...RDe(y, Kke(o), { carryModel: z(a, p) }), ...xDe(y, Lfe())],
        proactivity: { proactivityLevel: o.getProactivityLevel(), toolPermissionContext: y },
        env: X4(),
      },
      o.storageV5,
    );
    return;
  } catch (c) {
    return (i(H(c)), `Couldn't restart Claude Code (${d(c)}). ${S}`);
  }
}
function W(o) {
  let p = ire(Y(o), qW());
  if (p.length > 0)
    return `This session has restrictions a restart can't carry over (${p.join("; ")}). ${S}`;
  if (Mpe(o.taskRegistry.all()))
    return `Work is running in the background, and restarting would orphan it (wait for it to finish, or stop it via /tasks). ${S}`;
  return;
}
function fyo(o) {
  let u = v(21),
    { Wizard: p, cancelledEvent: a, targetProvider: c, onDone: m, context: y } = o,
    [C, ee] = _(null),
    [h] = _(D),
    I = O(!1),
    [T, j] = _(!1),
    B;
  if (u[0] !== y || u[1] !== h || u[2] !== m || u[3] !== c)
    (B = () => {
      if (I.current) {
        return;
      }
      (I.current = !0),
        j(!0),
        w(y, c, h).then((F) => {
          if (F !== void 0) (I.current = !1), j(!1), m(F, { display: "system" });
        });
    }),
      (u[0] = y),
      (u[1] = h),
      (u[2] = m),
      (u[3] = c),
      (u[4] = B);
  else B = u[4];
  const A = C !== null;
  let N;
  if (u[5] !== A) (N = { context: "Confirmation", isActive: A }), (u[5] = A), (u[6] = N);
  else N = u[6];
  if ((Gn("confirm:yes", B, N), C !== null)) {
    let P;
    if (u[7] !== C) (P = e(rt, { status: "success", children: C })), (u[7] = C), (u[8] = P);
    else P = u[8];
    let f;
    if (u[9] !== T)
      (f = T
        ? e(n, { dimColor: !0, children: "Restarting Claude Code\u2026" })
        : e(IM, { action: "restart Claude Code" })),
        (u[9] = T),
        (u[10] = f);
    else f = u[10];
    let k;
    if (u[11] !== P || u[12] !== f)
      (k = r(g, { flexDirection: "column", gap: 1, marginTop: 1, children: [P, f] })),
        (u[11] = P),
        (u[12] = f),
        (u[13] = k);
    else k = u[13];
    return k;
  }
  let P;
  if (u[14] === R) (P = (re) => ee(re)), (u[14] = P);
  else P = u[14];
  let f;
  if (u[15] !== a || u[16] !== m)
    (f = () => {
      l(a, {}), m();
    }),
      (u[15] = a),
      (u[16] = m),
      (u[17] = f);
  else f = u[17];
  let k;
  if (u[18] !== p || u[19] !== f)
    (k = e(p, { onComplete: P, onCancel: f })), (u[18] = p), (u[19] = f), (u[20] = k);
  else k = u[20];
  return k;
}
export { fyo };
