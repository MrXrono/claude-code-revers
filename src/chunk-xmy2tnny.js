// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { af } from "/$bunfs/root/chunk-xjthbgqx.js";
import { F, B, at, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { a, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { yjt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { u$o } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Il, e3t, hDs, mYi, Zl, ay, GLe } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ln } from "/$bunfs/root/chunk-xdmk0evh.js";
import { Ku } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { hfn } from "/$bunfs/root/chunk-ka09n4ck.js";
import { ra } from "/$bunfs/root/chunk-v0gafg2n.js";
import { eun } from "/$bunfs/root/chunk-bkz6sk08.js";
import { l2, Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Ea } from "/$bunfs/root/chunk-3jjndvwz.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { i2t, xft } from "/$bunfs/root/chunk-ndeejqw7.js";
import { SQe } from "/$bunfs/root/chunk-hjrqm1b4.js";
import { PBn } from "/$bunfs/root/chunk-38wg28gd.js";
import { Ks } from "/$bunfs/root/chunk-935crwd3.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, D, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { bL, Dhe } from "/$bunfs/root/chunk-qtqktx6d.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
var ze = "tengu_mellow_prism";
function Y(l) {
  return l.type === "assistant" || Ln(l);
}
function X() {
  return !Zl() && mYi();
}
function J() {
  return S(ze, !0) !== !1;
}
var Fe =
  "Claude is still working in this terminal. Wait for it to finish, then pick the session again.";
async function iyo(l, c) {
  let o = bL(l).findLast(Y);
  if (o === void 0 || !X() || c.log.some((i) => i.uuid === o.uuid) || !J()) return;
  if (Dhe(l)) throw (a("teleport_pull_new_session", "turn_running"), new af(Fe, Fe));
  let s = Ct(),
    m = s.namesOfConversation(),
    y = s.connectorDataFromEarlierDownload();
  await ps("teleport_pull_new_session", async () => {
    let { clearConversation: i } = await import("/$bunfs/root/chunk-ytmp9a3s.js"),
      h = ay(B());
    try {
      for await (let u of i({
        ...l,
        clearedSessionTitle: h ? { name: h, by: "carried" } : void 0,
        isolationLatch: void 0,
        keepsCwd: !0,
      }))
        l.onQueryEvent?.(u);
    } finally {
      if ((s.record(m), y)) s.noteConnectorDataFromEarlierDownload();
    }
    if (l.isolationLatch?.current) GLe(l.isolationLatch.current, l.storageV5);
  });
}
function dn(Ie, En) {
  return e(n, { children: Ie }, En);
}
function gn(A) {
  return A.transcripts[at()]?.messages.some(Y);
}
var Z = "Working directory has changes";
function se(l) {
  let i = v(38),
    { onStashAndContinue: c, onCancel: o, cancelQuits: s } = l,
    [m, y] = _(null),
    h;
  if (i[0] !== m) (h = m !== null ? [...m.tracked, ...m.untracked] : []), (i[0] = m), (i[1] = h);
  else h = i[1];
  let u = h,
    [le, A] = _(!0),
    [L, O] = _(!1),
    [E, p] = _(null),
    ce,
    z;
  if (i[2] === R)
    (ce = () => {
      (async () => {
        try {
          let { cwd: ge } = e3t();
          let Le = await yjt(ge, Ku(ge, void 0, { userLocale: !0 }));
          y(Le);
        } catch (f) {
          let d = f;
          let k = d instanceof Error ? d.message : String(d);
          t(`Error getting changed files: ${k}`, { level: "error" }),
            p(d instanceof af ? d.message : "Couldn't list changed files");
        }
        A(!1);
      })();
    }),
      (z = []),
      (i[2] = ce),
      (i[3] = z);
  else (ce = i[2]), (z = i[3]);
  D(ce, z);
  let f;
  if (i[4] !== c)
    (f = async () => {
      O(!0);
      try {
        if (
          (t("Stashing changes before teleport..."), !(await hDs("Teleport auto-stash", e3t())))
        ) {
          p("Couldn't stash changes"), O(!1);
          return;
        }
        t("Successfully stashed changes");
      } catch (C) {
        let T = C;
        let Te = T instanceof Error ? T.message : String(T);
        t(`Error stashing changes: ${Te}`, { level: "error" }),
          p(T instanceof af ? T.message : "Couldn't stash changes"),
          O(!1);
        return;
      }
      await c().finally(() => O(!1));
    }),
      (i[4] = c),
      (i[5] = f);
  else f = i[5];
  let ue = f;
  if (le || E) {
    let C;
    if (i[6] !== o)
      (C = [{ action: "confirm:no", hint: "cancel", run: o }]), (i[6] = o), (i[7] = C);
    else C = i[7];
    let w;
    if (i[8] !== E)
      (w = E
        ? e(rt, { status: "error", children: E })
        : e(Ht, { message: "Checking git status\u2026" })),
        (i[8] = E),
        (i[9] = w);
    else w = i[9];
    let b;
    if (i[10] !== s || i[11] !== o || i[12] !== C || i[13] !== w)
      (b = e(Je, {
        title: Z,
        onCancel: o,
        escapeAction: "cancel",
        exitOnCtrlCD: s,
        isCancelActive: s,
        keys: C,
        children: w,
      })),
        (i[10] = s),
        (i[11] = o),
        (i[12] = C),
        (i[13] = w),
        (i[14] = b);
    else b = i[14];
    return b;
  }
  let me = u.length > 8,
    N = L && !s;
  const C = N ? "stashing" : "asking",
    w = N ? xe : o,
    b = s || N,
    W = N ? "Teleport continues when the stash finishes\u2026" : void 0;
  let M;
  if (i[15] !== s || i[16] !== L)
    (M = !s && !L && e(Nir, {})), (i[15] = s), (i[16] = L), (i[17] = M);
  else M = i[17];
  let P;
  if (i[18] === R)
    (P = e(n, { children: "Teleport switches git branches, and these files have changes:" })),
      (i[18] = P);
  else P = i[18];
  let I;
  if (i[19] !== u || i[20] !== me)
    (I =
      u.length > 0
        ? me
          ? r(n, { children: [u.length, " files changed"] })
          : u.map(dn)
        : e(wo, { children: "No changes detected" })),
      (i[19] = u),
      (i[20] = me),
      (i[21] = I);
  else I = i[21];
  let x;
  if (i[22] !== I) (x = e(Ks, { children: I })), (i[22] = I), (i[23] = x);
  else x = i[23];
  let U;
  if (i[24] === R) (U = e(n, { children: "Stash these changes and continue?" })), (i[24] = U);
  else U = i[24];
  let Q;
  if (i[25] !== s || i[26] !== ue || i[27] !== o || i[28] !== L)
    (Q = L
      ? e(Ht, { message: "Stashing changes\u2026" })
      : e(qr, {
          confirmLabel: "Stash changes and continue",
          cancelLabel: s ? "Exit" : "Cancel",
          onConfirm: () => void ue(),
          onCancel: o,
        })),
      (i[25] = s),
      (i[26] = ue),
      (i[27] = o),
      (i[28] = L),
      (i[29] = Q);
  else Q = i[29];
  let K;
  if (
    i[30] !== x ||
    i[31] !== Q ||
    i[32] !== C ||
    i[33] !== w ||
    i[34] !== b ||
    i[35] !== W ||
    i[36] !== M
  )
    (K = r(
      Je,
      { title: Z, onCancel: w, exitOnCtrlCD: b, inputGuide: W, children: [M, P, x, U, Q] },
      C,
    )),
      (i[30] = x),
      (i[31] = Q),
      (i[32] = C),
      (i[33] = w),
      (i[34] = b),
      (i[35] = W),
      (i[36] = M),
      (i[37] = K);
  else K = i[37];
  return K;
}
function Nir() {
  let c = v(8),
    l = ra(gn),
    o;
  if (c[0] !== l) (o = l && X()), (c[0] = l), (c[1] = o);
  else o = c[1];
  let s = o,
    m;
  if (c[2] !== s) (m = s && J()), (c[2] = s), (c[3] = m);
  else m = c[3];
  let y = m;
  const i = l && !y ? " and replaces the session you're in, which /resume won't bring back." : ".",
    h = y && " The session you're in is kept, and /resume brings it back.",
    u = s && !y && " To keep this session resumable, cancel, run /clear, then run /teleport again.";
  let le;
  if (c[4] !== i || c[5] !== h || c[6] !== u)
    (le = r(n, { children: ["The cloud session you pick comes to this computer", i, h, u] })),
      (c[4] = i),
      (c[5] = h),
      (c[6] = u),
      (c[7] = le);
  else le = c[7];
  return le;
}
function xe() {}
function yn() {
  return Il(0);
}
var Qe = new Set();
function Fir(l) {
  let p = v(40),
    { onComplete: c, onCancel: o, errorsToIgnore: s, onSettingsReload: m } = l,
    y = s === void 0 ? Qe : s,
    [i, h] = _(null),
    [u, le] = _(!1),
    [A, L] = _(!1),
    { storageV5: O, credentials: E } = Xe(),
    ce;
  if (p[0] !== E || p[1] !== y || p[2] !== c)
    (ce = async () => {
      let z = await u$o(E, y);
      if (z.size === 0) {
        c();
        return;
      }
      if (z.has("needsLogin")) h("needsLogin");
      else if (z.has("needsGitStash")) h("needsGitStash");
    }),
      (p[0] = E),
      (p[1] = y),
      (p[2] = c),
      (p[3] = ce);
  else ce = p[3];
  let f = ce,
    ge,
    Le;
  if (p[4] !== f)
    (ge = () => {
      f();
    }),
      (Le = [f]),
      (p[4] = f),
      (p[5] = ge),
      (p[6] = Le);
  else (ge = p[5]), (Le = p[6]);
  D(ge, Le);
  let d = o === void 0,
    k = o ?? yn,
    C;
  if (p[7] !== f)
    (C = () => {
      L(!1), f();
    }),
      (p[7] = f),
      (p[8] = C);
  else C = p[8];
  let T = C,
    Te;
  if (p[9] !== d || p[10] !== E || p[11] !== m || p[12] !== O)
    (Te = () => {
      let ue = i2t({ showSecurityDialog: d ? void 0 : SQe, storageV5: O, credentials: E });
      m?.(ue);
    }),
      (p[9] = d),
      (p[10] = E),
      (p[11] = m),
      (p[12] = O),
      (p[13] = Te);
  else Te = p[13];
  let w = Te,
    b;
  if (p[14] === R)
    (b = () => {
      L(!0);
    }),
      (p[14] = b);
  else b = p[14];
  let me = b,
    N;
  if (p[15] !== f) (N = () => f()), (p[15] = f), (p[16] = N);
  else N = p[16];
  let W = N,
    { entries: M, exitState: P } = l2(o, void 0, o !== void 0 && A);
  if (!i) {
    return null;
  }
  switch (i) {
    case "needsGitStash": {
      let I;
      if (p[17] !== d || p[18] !== W || p[19] !== k)
        (I = e(se, { onStashAndContinue: W, onCancel: k, cancelQuits: d })),
          (p[17] = d),
          (p[18] = W),
          (p[19] = k),
          (p[20] = I);
      else I = p[20];
      return I;
    }
    case "needsLogin": {
      let I;
      if (p[21] !== T || p[22] !== w)
        (I = e(xft, {
          onDone: T,
          onOrgDocumentsReload: w,
          onSavingChange: le,
          mode: "login",
          forceLoginMethod: "claudeai",
        })),
          (p[21] = T),
          (p[22] = w),
          (p[23] = I);
      else I = p[23];
      let x = I;
      const U = A ? T : k;
      let Q;
      if (p[24] !== d || p[25] !== u || p[26] !== P.keyName || p[27] !== P.pending)
        (Q = P.pending
          ? `Press ${P.keyName} again to ${u ? "close" : "cancel"}`
          : u
            ? e(Ae, { chord: "ctrl+c ctrl+c", action: d ? "exit" : "close" })
            : void 0),
          (p[24] = d),
          (p[25] = u),
          (p[26] = P.keyName),
          (p[27] = P.pending),
          (p[28] = Q);
      else Q = p[28];
      let K;
      if (p[29] !== d || p[30] !== A || p[31] !== M || p[32] !== k || p[33] !== x)
        (K = A
          ? d
            ? x
            : e(Ea, { claimFocus: !0, flexDirection: "column", bindings: M, children: x })
          : r(de, {
              children: [
                r(ee, {
                  compact: !0,
                  children: [
                    e(n, { dimColor: !0, children: "Teleport needs a claude.ai account." }),
                    e(n, {
                      dimColor: !0,
                      children: "Your Claude subscription will be used by Claude Code.",
                    }),
                  ],
                }),
                e(qr, {
                  confirmLabel: "Sign in with Claude account",
                  cancelLabel: d ? "Exit" : "Cancel",
                  onConfirm: me,
                  onCancel: k,
                }),
              ],
            })),
          (p[29] = d),
          (p[30] = A),
          (p[31] = M),
          (p[32] = k),
          (p[33] = x),
          (p[34] = K);
      else K = p[34];
      let Ie;
      if (p[35] !== d || p[36] !== U || p[37] !== Q || p[38] !== K)
        (Ie = e(Je, {
          title: "Sign in to Claude",
          onCancel: U,
          exitOnCtrlCD: d,
          inputGuide: Q,
          children: K,
        })),
          (p[35] = d),
          (p[36] = U),
          (p[37] = Q),
          (p[38] = K),
          (p[39] = Ie);
      else Ie = p[39];
      return Ie;
    }
  }
}
var Ve = 5000;
function mXa(l) {
  let s = v(5),
    { reload: c, onDone: o } = l;
  kr(o, Ve);
  let m, y;
  if (s[0] !== o || s[1] !== c)
    (m = () => {
      let i = !0;
      let h = () => {
        if (i) o();
      };
      return (
        c.then(h, h),
        () => {
          i = !1;
        }
      );
    }),
      (y = [c, o]),
      (s[0] = o),
      (s[1] = c),
      (s[2] = m),
      (s[3] = y);
  else (m = s[2]), (y = s[3]);
  D(m, y);
  let u;
  if (s[4] === R)
    (u = e(g, {
      paddingX: 1,
      children: e(Ht, { message: "Loading your organization's managed settings\u2026" }),
    })),
      (s[4] = u);
  else u = s[4];
  return u;
}
function RId(l) {
  return hfn({
    interactive: !0,
    afterSignIn: !0,
    showBlockedScreen: () =>
      import("/$bunfs/root/chunk-6nk92q7v.js").then(
        (c) => c.showOrgConfigBlockedScreen,
        () => {
          return;
        },
      ),
    printMessage: async (c) => {
      let { endInkWithError: o } = await import("/$bunfs/root/chunk-beg06w67.js");
      await o(l, c);
    },
  });
}
async function U1d(l, c) {
  let o;
  if (
    (await eun(
      l,
      [
        (s) =>
          e(PBn, {
            children: e(Fir, {
              errorsToIgnore: c,
              onComplete: () => s(),
              onSettingsReload: (m) => {
                o = m;
              },
            }),
          }),
        (s) =>
          o === void 0 ? null : e(PBn, { children: e(mXa, { reload: o, onDone: () => s() }) }),
      ],
      { session: F() },
    ),
    o !== void 0)
  )
    await RId(l);
}
export { iyo, Nir, Fir, mXa, RId, U1d };
