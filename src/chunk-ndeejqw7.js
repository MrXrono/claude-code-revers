// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b, oa, Uoe } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { ZVe, qpo, lln, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rf } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import {
  lvt,
  _io,
  MFe,
  LMn,
  c7e,
  DFe,
  vZs,
  C2e,
  FMn,
  kn,
  KT,
  zMn,
  iBt,
  mb,
  ri,
  Ve,
  jyd,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { En, xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { qL, Sk } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { bKe, _$e, S$e, gW, aae } from "/$bunfs/root/chunk-nkhw0hes.js";
import { y$e, f7o, Cdt, JOe, Rdo } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Zie } from "/$bunfs/root/chunk-vsyqv80r.js";
import { Ya } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Qve, tLn, Hlo, cEt } from "/$bunfs/root/chunk-vc075rc8.js";
import { Y_ } from "/$bunfs/root/chunk-gex1cjhc.js";
import { $ot } from "/$bunfs/root/chunk-nmxv13n0.js";
import { x$, Hat } from "/$bunfs/root/chunk-s0722ngg.js";
import { jee } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { He } from "/$bunfs/root/chunk-vd99xwv6.js";
import { Xe, s5 } from "/$bunfs/root/chunk-e02svrb3.js";
import { eo, g, n, Rn, L_, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ape, C0 } from "/$bunfs/root/chunk-nce5eyrr.js";
import { war } from "/$bunfs/root/chunk-vks7na8b.js";
import { gl } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Gn, Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { M1n, uxt, xfs, Jwi } from "/$bunfs/root/chunk-db5rpjba.js";
import { ra } from "/$bunfs/root/chunk-v0gafg2n.js";
import { fxt } from "/$bunfs/root/chunk-r5t5568g.js";
import { ycn } from "/$bunfs/root/chunk-7ympyszp.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { VBn } from "/$bunfs/root/chunk-q7aa8krp.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { Cyo, Ryo, xyo, Pyo, Oyo, Iyo, Myo, Dyo, Lyo, WBn } from "/$bunfs/root/chunk-5dhkm182.js";
import { Wa } from "/$bunfs/root/chunk-804xf8p6.js";
import { KBn } from "/$bunfs/root/chunk-zvjrwa3v.js";
import { yar, GBn, Hyo } from "/$bunfs/root/chunk-kw85xnjk.js";
import { a2t } from "/$bunfs/root/chunk-ng0r784n.js";
import { IM } from "/$bunfs/root/chunk-6n5vxxq2.js";
import { Pft } from "/$bunfs/root/chunk-8zcsscp6.js";
import { WRt, GRt, dSi, bar, tpe, Oft } from "/$bunfs/root/chunk-bzwpas2t.js";
import { IX } from "/$bunfs/root/chunk-mpf0n995.js";
import { PQe, N2t, W_o, G_o } from "/$bunfs/root/chunk-253bfj6z.js";
import { ju } from "/$bunfs/root/chunk-ahv9jg5f.js";
import { fi } from "/$bunfs/root/chunk-f9b7rdza.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { Cxt } from "/$bunfs/root/chunk-1nrkc85p.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { twl } from "/$bunfs/root/chunk-s6n1wf76.js";
import { Qet, dCe } from "/$bunfs/root/chunk-0sbn30kn.js";
import { be, D, Or, St, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { iFe } from "/$bunfs/root/chunk-2ennbej7.js";
import { g6o, LQ } from "/$bunfs/root/chunk-fbe3yq1a.js";
import { aFe, ZG, kd } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function wo(H) {
  let { kind: o, status: L, message: G } = oa(H);
  if (o === "other") return;
  if ((t(`Sign-in request failed: ${G}`, { level: "error" }), L !== void 0)) {
    let E = Uoe(L)
      ? " Sign in again, and contact support if it keeps failing."
      : " Try again in a moment.";
    return `The sign-in service couldn't finish signing you in (HTTP ${L}).${E}`;
  }
  let T = mn().TOKEN_URL,
    U = qL(),
    j =
      U && !Sk(T)
        ? `Check that the proxy set in ${U.source} allows connections to ${new URL(T).hostname}, then try again.`
        : "Check your internet connection, then try again.",
    oe = G.startsWith("timeout of ") ? "timed out" : b(H);
  return `Couldn't get an answer from the sign-in service${oe !== void 0 ? ` (${oe})` : ""}. ${j}`;
}
function i2t({ showSecurityDialog: H, storageV5: o, credentials: L }) {
  let G = jee(H, o, L).catch(
      (U) => (
        i(
          new A(
            `Reloading the organization's managed settings after a sign-in threw (${x$(U)})`,
            "Reloading the organization's managed settings after a sign-in threw",
          ),
        ),
        !1
      ),
    ),
    T = Hat();
  return (
    $ot(T),
    T.catch((U) =>
      i(
        new A(
          `Reloading the organization's policy limits after a sign-in threw (${x$(U)})`,
          "Reloading the organization's policy limits after a sign-in threw",
        ),
      ),
    ),
    G
  );
}
V();
function Cn() {
  return !1;
}
function bn(et, Ot) {
  return Ot.escape;
}
var It = {
    named: "Your organization's gateway URL, set in its admin console.",
    saved:
      "The gateway you signed in to before. Your administrators may have changed it since. To find out, run /logout, then run /login and choose the organization that your administrators manage in Anthropic's Enterprise Admin Console.",
  },
  Co =
    "Continue only if this is your account. Your organization's settings from its admin console stay in force. Otherwise go back: nothing is saved, and you can sign in again.";
function Ut(H) {
  let h = v(105),
    {
      onDone: o,
      onCancel: L,
      initialUrl: G,
      namedBy: T,
      internalNetworks: U,
      organizationUuid: j,
      fromSavedSignIn: oe,
      inDialog: E,
      keepsOrganizationSettings: le,
      screenLocked: K,
      urlOutdent: ye,
    } = H,
    { credentials: ne } = Xe(),
    Re;
  if (h[0] !== ne) (Re = () => new WBn(ne, kd)), (h[0] = ne), (h[1] = Re);
  else Re = h[1];
  let [f] = _(Re),
    c = He(f.status),
    me = G ?? (void 0)?.url,
    ke;
  De: switch (T) {
    case "developer": {
      let Z;
      if (h[2] === R) (Z = En("userSettings")), (h[2] = Z);
      else Z = h[2];
      ke = `Gateway URL from your settings file (${Z}), not from your organization's managed settings.`;
      break De;
    }
    case "organization": {
      ke = oe ? It.saved : It.named;
      break De;
    }
    case "administrator": {
      ke = "Your organization's gateway URL, set by managed settings.";
    }
  }
  let ge = (void 0)?.caption ?? ke,
    fe = Or(o),
    Z;
  if (h[3] !== fe || h[4] !== f)
    (Z = () => {
      let Je = f.status.subscribe(() => {
        if (f.status.getSnapshot().state === "done") fe();
      });
      return () => {
        Je(), f.cancel();
      };
    }),
      (h[3] = fe),
      (h[4] = f),
      (h[5] = Z);
  else Z = h[5];
  let y;
  if (h[6] !== f) (y = [f]), (h[6] = f), (h[7] = y);
  else y = h[7];
  D(Z, y);
  let we;
  if (h[8] !== L || h[9] !== K || h[10] !== f)
    (we = function F() {
      if (K) f.restart();
      else f.cancel(), L();
    }),
      (h[8] = L),
      (h[9] = K),
      (h[10] = f),
      (h[11] = we);
  else we = h[11];
  let F = we,
    Ne = c.state === "url_input",
    Be;
  if (h[12] !== me || h[13] !== U || h[14] !== le || h[15] !== T || h[16] !== j || h[17] !== f)
    (Be = () => {
      if (me)
        f.connect({
          url: me,
          namedBy: T,
          internalNetworks: U,
          organizationUuid: j,
          ...(le && { keepsOrganizationSettings: le }),
        });
    }),
      (h[12] = me),
      (h[13] = U),
      (h[14] = le),
      (h[15] = T),
      (h[16] = j),
      (h[17] = f),
      (h[18] = Be);
  else Be = h[18];
  let Me;
  if (h[19] !== Ne) (Me = { context: "Confirmation", isActive: Ne }), (h[19] = Ne), (h[20] = Me);
  else Me = h[20];
  Gn("confirm:yes", Be, Me);
  let Le;
  if (h[21] !== Ne) (Le = { context: "Confirmation", isActive: Ne }), (h[21] = Ne), (h[22] = Le);
  else Le = h[22];
  Gn("confirm:no", K ? Cn : L, Le);
  const Ie = c.state === "saving" || c.state === "done";
  let Pe;
  if (h[23] !== Ie) (Pe = { isActive: Ie }), (h[23] = Ie), (h[24] = Pe);
  else Pe = h[24];
  Za(bn, Pe);
  let Y;
  if (h[25] !== E || h[26] !== K || h[27] !== c.state)
    (Y =
      !(E && K) &&
      e(n, {
        dimColor: !0,
        children: e(Ae, {
          chord: "escape",
          action: c.state === "error" && !E ? "go back" : "cancel",
        }),
      })),
      (h[25] = E),
      (h[26] = K),
      (h[27] = c.state),
      (h[28] = Y);
  else Y = h[28];
  let pe = Y;
  switch (c.state) {
    case "url_input": {
      if (!me) {
        let x;
        if (h[29] === R)
          (x = r(ee, {
            children: [
              e(fi, { children: "Cloud gateway" }),
              e(rt, { status: "warning", children: Cyo }),
            ],
          })),
            (h[29] = x);
        else x = h[29];
        return x;
      }
      let x;
      if (h[30] === R) (x = e(fi, { children: "Cloud gateway" })), (h[30] = x);
      else x = h[30];
      let N;
      if (h[31] !== ge) (N = e(n, { children: ge })), (h[31] = ge), (h[32] = N);
      else N = h[32];
      let M;
      if (h[33] !== me)
        (M = e(Wa, { rows: [{ label: "Gateway", value: me }] })), (h[33] = me), (h[34] = M);
      else M = h[34];
      let a;
      if (h[35] === R) (a = e(Ae, { chord: "enter", action: "connect" })), (h[35] = a);
      else a = h[35];
      let s;
      if (h[36] !== K)
        (s = !K && e(Ae, { chord: "escape", action: "go back" })), (h[36] = K), (h[37] = s);
      else s = h[37];
      let S;
      if (h[38] !== s)
        (S = e(n, { dimColor: !0, children: r(ft, { children: [a, s] }) })),
          (h[38] = s),
          (h[39] = S);
      else S = h[39];
      let ue;
      if (h[40] !== N || h[41] !== M || h[42] !== S)
        (ue = r(ee, { children: [x, N, M, S] })),
          (h[40] = N),
          (h[41] = M),
          (h[42] = S),
          (h[43] = ue);
      else ue = h[43];
      return ue;
    }
    case "polling": {
      const x = c.userCode;
      const N = c.verificationUri;
      let M;
      if (h[44] !== c.url) (M = new URL(c.url)), (h[44] = c.url), (h[45] = M);
      else M = h[45];
      let a;
      if (
        h[46] !== F ||
        h[47] !== pe ||
        h[48] !== c.loginNotice ||
        h[49] !== c.userCode ||
        h[50] !== c.verificationUri ||
        h[51] !== M.hostname ||
        h[52] !== ye
      )
        (a = e(Zt, {
          userCode: x,
          verificationUri: N,
          urlOutdent: ye,
          hostname: M.hostname,
          loginNotice: c.loginNotice,
          escHint: pe,
          onCancel: F,
        })),
          (h[46] = F),
          (h[47] = pe),
          (h[48] = c.loginNotice),
          (h[49] = c.userCode),
          (h[50] = c.verificationUri),
          (h[51] = M.hostname),
          (h[52] = ye),
          (h[53] = a);
      else a = h[53];
      return a;
    }
    case "connecting": {
      let x;
      if (h[54] !== F || h[55] !== pe)
        (x = e(to, { label: "Connecting to gateway\u2026", escHint: pe, onCancel: F })),
          (h[54] = F),
          (h[55] = pe),
          (h[56] = x);
      else x = h[56];
      return x;
    }
    case "trust_prompt": {
      let x;
      if (h[57] !== c.hostname)
        (x = r(fi, {
          children: ["Trust gateway ", e(n, { color: "suggestion", children: c.hostname }), "?"],
        })),
          (h[57] = c.hostname),
          (h[58] = x);
      else x = h[58];
      let N;
      if (h[59] !== c.previouslyPinned)
        (N = c.previouslyPinned
          ? e(rt, { status: "warning", children: xyo })
          : e(n, { children: Ryo })),
          (h[59] = c.previouslyPinned),
          (h[60] = N);
      else N = h[60];
      let M;
      if (h[61] !== c.route)
        (M = c.route && r(n, { dimColor: !0, children: ["Connecting ", c.route] })),
          (h[61] = c.route),
          (h[62] = M);
      else M = h[62];
      let a;
      if (h[63] !== c.fingerprint)
        (a = c.fingerprint.slice(0, 16)), (h[63] = c.fingerprint), (h[64] = a);
      else a = h[64];
      let s;
      if (h[65] !== a)
        (s = r(n, { dimColor: !0, children: [Pyo, " ", a, "\u2026"] })), (h[65] = a), (h[66] = s);
      else s = h[66];
      const S = K ? "No, go back" : "No, cancel login";
      let ue;
      if (h[67] !== f) (ue = () => f.trust()), (h[67] = f), (h[68] = ue);
      else ue = h[68];
      let ae;
      if (h[69] !== F || h[70] !== S || h[71] !== ue)
        (ae = e(qr, {
          hideIndexes: !0,
          disablePrintableKeybindings: !0,
          confirmLabel: Oyo,
          cancelLabel: S,
          focus: "cancel",
          onConfirm: ue,
          onCancel: F,
        })),
          (h[69] = F),
          (h[70] = S),
          (h[71] = ue),
          (h[72] = ae);
      else ae = h[72];
      let Ze;
      if (h[73] !== x || h[74] !== N || h[75] !== M || h[76] !== s || h[77] !== ae)
        (Ze = r(ee, { children: [x, N, M, s, ae] })),
          (h[73] = x),
          (h[74] = N),
          (h[75] = M),
          (h[76] = s),
          (h[77] = ae),
          (h[78] = Ze);
      else Ze = h[78];
      return Ze;
    }
    case "confirm_account": {
      let x;
      if (h[79] !== c.email)
        (x = r(fi, {
          children: [
            "Signed in to Cloud gateway as",
            " ",
            e(n, { color: "suggestion", children: c.email }),
          ],
        })),
          (h[79] = c.email),
          (h[80] = x);
      else x = h[80];
      const N = le ? Co : Dyo;
      let M;
      if (h[81] !== N) (M = e(n, { children: N })), (h[81] = N), (h[82] = M);
      else M = h[82];
      const a = K ? "No, go back" : "No, cancel login";
      let s;
      if (h[83] !== f) (s = () => f.confirmAccount()), (h[83] = f), (h[84] = s);
      else s = h[84];
      let S;
      if (h[85] !== F)
        (S = () => {
          t("[gateway-login] signed-in account declined; nothing saved"), F();
        }),
          (h[85] = F),
          (h[86] = S);
      else S = h[86];
      let ue;
      if (h[87] !== a || h[88] !== s || h[89] !== S)
        (ue = e(qr, {
          hideIndexes: !0,
          disablePrintableKeybindings: !0,
          focus: "cancel",
          confirmLabel: Lyo,
          cancelLabel: a,
          onConfirm: s,
          onCancel: S,
        })),
          (h[87] = a),
          (h[88] = s),
          (h[89] = S),
          (h[90] = ue);
      else ue = h[90];
      let ae;
      if (h[91] !== x || h[92] !== M || h[93] !== ue)
        (ae = r(ee, { children: [x, M, ue] })),
          (h[91] = x),
          (h[92] = M),
          (h[93] = ue),
          (h[94] = ae);
      else ae = h[94];
      return ae;
    }
    case "saving":
    case "done": {
      let x;
      if (h[95] !== c.email)
        (x =
          c.email &&
          r(fi, {
            children: [
              "Signed in to Cloud gateway as",
              " ",
              e(n, { color: "suggestion", children: c.email }),
            ],
          })),
          (h[95] = c.email),
          (h[96] = x);
      else x = h[96];
      let N;
      if (h[97] === R) (N = e(Ht, { message: "Finishing sign-in\u2026" })), (h[97] = N);
      else N = h[97];
      let M;
      if (h[98] !== x) (M = r(ee, { children: [x, N] })), (h[98] = x), (h[99] = M);
      else M = h[99];
      return M;
    }
    case "cancelled": {
      return null;
    }
    case "error": {
      let x;
      if (h[100] !== F || h[101] !== pe || h[102] !== c.detail || h[103] !== c.message)
        (x = e(oo, { message: c.message, detail: c.detail, escHint: pe, onCancel: F })),
          (h[100] = F),
          (h[101] = pe),
          (h[102] = c.detail),
          (h[103] = c.message),
          (h[104] = x);
      else x = h[104];
      return x;
    }
  }
}
function Zt(H) {
  let E = v(19),
    {
      userCode: o,
      verificationUri: L,
      urlOutdent: G,
      hostname: T,
      loginNotice: U,
      escHint: j,
      onCancel: oe,
    } = H,
    le;
  if (E[0] === R) (le = { context: "Confirmation" }), (E[0] = le);
  else le = E[0];
  Gn("confirm:no", oe, le);
  let K, ye;
  if (E[1] === R)
    (K = e(fi, { children: "Cloud gateway \xB7 sign in" })),
      (ye = e(n, { children: Iyo })),
      (E[1] = K),
      (E[2] = ye);
  else (K = E[1]), (ye = E[2]);
  let ne;
  if (E[3] !== o) (ne = rf(o)), (E[3] = o), (E[4] = ne);
  else ne = E[4];
  let h;
  if (E[5] !== ne) (h = e(Wa, { rows: [{ label: "Code", value: ne }] })), (E[5] = ne), (E[6] = h);
  else h = E[6];
  let Re;
  if (E[7] !== G || E[8] !== L)
    (Re = aFe(L)
      ? e(C0, {
          url: new URL(L).href,
          lead: "Browser didn't open? Use the URL below to sign in",
          outdent: G,
        })
      : r(ee, {
          compact: !0,
          children: [e(n, { children: Myo }), e(n, { dimColor: !0, children: L })],
        })),
      (E[7] = G),
      (E[8] = L),
      (E[9] = Re);
  else Re = E[9];
  let f;
  if (E[10] !== T || E[11] !== U)
    (f =
      U &&
      r(ee, {
        compact: !0,
        children: [
          r(n, { dimColor: !0, children: ["Notice from ", T, ":"] }),
          e(Cxt, { children: e(n, { children: U }) }),
        ],
      })),
      (E[10] = T),
      (E[11] = U),
      (E[12] = f);
  else f = E[12];
  let c;
  if (E[13] === R)
    (c = e(Ht, { message: "Waiting for sign-in to complete in your browser\u2026" })), (E[13] = c);
  else c = E[13];
  let me;
  if (E[14] !== j || E[15] !== h || E[16] !== Re || E[17] !== f)
    (me = r(ee, { children: [K, ye, h, Re, f, c, j] })),
      (E[14] = j),
      (E[15] = h),
      (E[16] = Re),
      (E[17] = f),
      (E[18] = me);
  else me = E[18];
  return me;
}
function to(H) {
  let T = v(6),
    { label: o, escHint: L, onCancel: G } = H,
    U;
  if (T[0] === R) (U = { context: "Confirmation" }), (T[0] = U);
  else U = T[0];
  Gn("confirm:no", G, U);
  let j;
  if (T[1] !== o) (j = e(Ht, { message: o })), (T[1] = o), (T[2] = j);
  else j = T[2];
  let oe;
  if (T[3] !== L || T[4] !== j)
    (oe = r(ee, { children: [j, L] })), (T[3] = L), (T[4] = j), (T[5] = oe);
  else oe = T[5];
  return oe;
}
function oo(H) {
  let U = v(11),
    { message: o, detail: L, escHint: G, onCancel: T } = H,
    j;
  if (U[0] === R) (j = { context: "Confirmation" }), (U[0] = j);
  else j = U[0];
  Gn("confirm:no", T, j);
  let oe;
  if (U[1] !== o) (oe = e(rt, { status: "error", children: o })), (U[1] = o), (U[2] = oe);
  else oe = U[2];
  let E;
  if (U[3] !== L)
    (E = L && e(Cxt, { children: e(n, { dimColor: !0, children: L }) })), (U[3] = L), (U[4] = E);
  else E = U[4];
  let le;
  if (U[5] !== oe || U[6] !== E)
    (le = r(ee, { compact: !0, children: [oe, E] })), (U[5] = oe), (U[6] = E), (U[7] = le);
  else le = U[7];
  let K;
  if (U[8] !== G || U[9] !== le)
    (K = r(ee, { children: [le, G] })), (U[8] = G), (U[9] = le), (U[10] = K);
  else K = U[10];
  return K;
}
V();
function Mt() {
  let L = v(6),
    { storageV5: H } = Xe(),
    [o] = _(dCe),
    G,
    T;
  if (L[0] !== o || L[1] !== H)
    (G = () => {
      if (o !== void 0) a2t(o, "login_screen", H);
    }),
      (T = [o, H]),
      (L[0] = o),
      (L[1] = H),
      (L[2] = G),
      (L[3] = T);
  else (G = L[2]), (T = L[3]);
  D(G, T);
  let U;
  if (L[4] !== o) (U = o === void 0 ? null : e(n, { children: Qet })), (L[4] = o), (L[5] = U);
  else U = L[5];
  return U;
}
function Zn(Ce) {
  return Ce.shortTitle ?? Ce.title;
}
function ea(ve) {
  return {
    label: r(n, { children: [ve.title, " \xB7 ", e(n, { dimColor: !0, children: ve.hint })] }),
    value: ve.value,
  };
}
function ta(Ge) {
  return Ge.value === "foundry";
}
var lt = "The recommended sign-in isn't available on this machine";
function Sn(H) {
  let o = Math.round(H / 86400);
  if (o < 1) return "less than a day";
  if (o === 365) return "1 year";
  return `${o} ${P(o, "day")}`;
}
function xft({
  onDone: H,
  onAuthSuccess: o,
  onOrgDocumentsReload: L,
  onHybridSignIn: G,
  whyNoNewProcess: T,
  onOrganizationGatewaySignIn: U,
  onFreshPickerChange: j,
  onUnlockedGatewayScreenChange: oe,
  onSavingChange: E,
  cancelSignal: le,
  offersOrganizationGateway: K = !1,
  acceptsCloudSessionsOnlyGrant: ye = !1,
  onAccountOnHold: ne,
  onOrgConfigRefused: h,
  startingMessage: Re,
  mode: f = "login",
  expiresIn: c,
  forceLoginMethod: me,
  urlOutdent: ke = 0,
  allowContinueWithoutLogin: Z = !1,
  orgConfigGateFollows: De = !1,
}) {
  let { storageV5: ge, credentials: fe } = Xe(),
    Je = ra((z) => z.proactivityLevel),
    y = ra((z) => z.toolPermissionContext),
    we = xt(),
    [F] = _(Qve),
    [Ne] = _(() => (K ? tLn() : void 0)),
    [Be] = _(() => (K ? Hlo() : void 0)),
    Me = cEt(F, Ne),
    Le = Me?.url === void 0 ? void 0 : Me,
    Ie = mb(),
    Pe = Ie === "gateway",
    Y = Pe ? "gateway" : (me ?? Ie),
    pe = Pe || (Le?.keepsOrganizationSettings === !0 && Y === "claudeai"),
    x =
      Y === "claudeai"
        ? "Login method pre-selected: Claude subscription (claude.ai account)"
        : Y === "console"
          ? "Login method pre-selected: API usage billing (Anthropic Console)"
          : null,
    N = null,
    M = s5(),
    a = eo(),
    [s, S] = _(() => {
      if (f === "setup-token") return { state: "ready_to_start" };
      if (Be !== void 0 && U !== void 0 && me === void 0) return { state: "gateway_idp" };
      if (
        (Y === "claudeai" || Y === "console") &&
        !(Le?.keepsOrganizationSettings && me === void 0)
      )
        return { state: "ready_to_start" };
      if (Me) return { state: "gateway_setup" };
      return { state: "idle" };
    }),
    ue = O(!1),
    ae = (s.state === "gateway_setup" && !pe) || (s.state === "gateway_idp" && !Pe);
  D(() => {
    if (s.state !== "idle" && s.state !== "platform_setup" && s.state !== "console_method" && !ae)
      ue.current = !0;
    j?.(s.state === "idle" && !ue.current), oe?.(ae), E?.(s.state === "saving");
  }, [s.state, ae, j, oe, E]);
  let {
      pastedCode: Ze,
      setPastedCode: et,
      resetPastedCode: Ot,
      lastEscEmptiedField: Yt,
      fieldTakesEsc: ho,
    } = war(),
    [ce] = _(() => new LQ()),
    ct = He(ce.codeReceived),
    [he, Wt] = _(() => f === "setup-token" || Y === "claudeai"),
    [Ye, tt] = _(!1),
    [$e, u] = _(null),
    m = xfs(Y),
    C = S$e(),
    B = gW("firstParty") === void 0,
    [se] = _(() => {
      if (G && f !== "setup-token")
        return import.meta
          .require("/$bunfs/root/chunk-4rq2ayvh.js")
          .providerListLeavesOnlyHybridSignIn();
      return !1;
    }),
    [ie] = _(() => {
      if (se)
        return (
          import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js").getHybridSettingsOrganization() !==
          null
        );
      return !1;
    }),
    [q, re] = _(!1),
    [Te, gt] = _(!1),
    mt = we.forceLoginMethod !== void 0 && he !== (we.forceLoginMethod === "claudeai"),
    Fe = typeof we.forceLoginOrgUUID === "string" && !mt ? we.forceLoginOrgUUID : void 0,
    [pt, je] = _(!1),
    [$t, jt] = _(!1);
  D(() => {
    if (Y === "claudeai") l("tengu_oauth_claudeai_forced", {});
    else if (Y === "console") l("tengu_oauth_console_forced", {});
    else if (Pe && !0 && f !== "setup-token") l("tengu_oauth_gateway_forced", {});
  }, [Y, Pe, f]),
    kr(
      () => {
        if (s.state === "about_to_retry") S(s.nextState);
      },
      s.state === "about_to_retry" ? 1000 : null,
      [s],
    ),
    Gn(
      "confirm:yes",
      () => {
        if (s.state !== "storage_failed" && !(s.state === "success" && s.hybrid))
          l(s.state === "gateway_done" ? "tengu_oauth_gateway_done" : "tengu_oauth_success", {
            loginWithClaudeAi: he,
          });
        if (s.state === "gateway_done") S({ state: "gateway_done", finishing: !0 });
        H();
      },
      {
        context: "Confirmation",
        isActive:
          (s.state === "success" && f !== "setup-token") ||
          (s.state === "storage_failed" && s.sessionAuth === "fresh") ||
          s.state === "gateway_done",
      },
    );
  let Vt = L_(),
    Kt = O(!1);
  Gn(
    "confirm:yes",
    () => {
      if (Kt.current) return;
      (Kt.current = !0),
        Ve(
          (z) => ({
            ...z,
            hasCompletedOnboarding: !0,
            lastOnboardingVersion: {
              ISSUES_EXPLAINER:
                "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://code.claude.com/docs/en/overview",
              VERSION: "2.1.333",
              FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
              BUILD_TIME: "2026-11-30T17:08:29Z",
              GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
              HOOKS_WORKER_URL:
                "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
              DD_SOURCEMAP_GROUP: "default",
            }.VERSION,
          }),
          ge,
        ).then(() => {
          let z =
            Je !== void 0 && y !== void 0
              ? twl({ proactivityLevel: Je, toolPermissionContext: y })
              : void 0;
          fxt(Vt.exit, z ? { proactivity: z } : {});
        });
    },
    { context: "Confirmation", isActive: s.state === "bedrock_done" || s.state === "vertex_done" },
  ),
    Gn("confirm:yes", () => S({ state: "platform_setup" }), {
      context: "Confirmation",
      isActive: s.state === "aws_refresh_done",
    }),
    Gn(
      "confirm:yes",
      () => {
        if (s.state === "error" && s.toRetry)
          et(""), S({ state: "about_to_retry", nextState: s.toRetry });
        else if (s.state === "storage_failed" && s.sessionAuth !== "fresh")
          et(""),
            S({
              state: "about_to_retry",
              nextState:
                Y === "claudeai" || Y === "console"
                  ? { state: "ready_to_start" }
                  : { state: "idle" },
            });
      },
      {
        context: "Confirmation",
        isActive:
          (s.state === "error" && !!s.toRetry) ||
          (s.state === "storage_failed" && s.sessionAuth !== "fresh"),
      },
    ),
    Gn("confirm:no", () => H(), {
      context: "Confirmation",
      isActive:
        Z && ((s.state === "storage_failed" && s.sessionAuth !== "fresh") || s.state === "error"),
    }),
    Gn(
      "confirm:no",
      () => {
        if (!ho()) H();
      },
      {
        context: "Confirmation",
        isActive: Z && s.state === "waiting_for_login" && !!s.pasteProblem && !ct,
      },
    ),
    Gn("confirm:yes", () => S({ state: "idle" }), {
      context: "Confirmation",
      isActive: s.state === "account_on_hold" && f !== "setup-token",
    });
  async function jo(z, Ce) {
    if (!z.trim()) {
      et("");
      return;
    }
    try {
      let ve = iFe(z);
      if ("problem" in ve) {
        Ot(),
          S((Ge) => (Ge.state === "waiting_for_login" ? { ...Ge, pasteProblem: ve.problem } : Ge));
        return;
      }
      l("tengu_oauth_manual_entry", {}), ce.handleManualAuthCodeInput(ve);
    } catch (ve) {
      i(ve),
        S({ state: "error", message: d(ve), toRetry: { state: "waiting_for_login", url: Ce } });
    }
  }
  let Ke = O(new AbortController());
  D(() => {
    let z = Ke.current,
      Ce = () => z.abort();
    return (le?.addEventListener("abort", Ce, { once: !0 }), Ce);
  }, [le]);
  let At = O(!1),
    Rt = be(() => {
      (At.current = !0), S({ state: "saving" });
    }, []);
  St(() => {
    At.current = s.state === "saving";
  }, [s.state]);
  let ht = be(
      (z) => {
        if (L) {
          L(z);
          return;
        }
        i2t({ storageV5: ge, credentials: fe });
      },
      [L, ge, fe],
    ),
    Ue = O(void 0),
    ot = be(async () => {
      let z = !1;
      jt(!1);
      let Ce = () => {
          (z = !0), jt(!0);
        },
        ve = (W) => {
          if ((Ue.current?.(), je(!1), S({ state: "waiting_for_login", url: W }), z || ZG()))
            je(!0);
          else Ue.current = a.setTimeout(() => je(!0), 3000);
        };
      u(null);
      let Ge = !1;
      try {
        let W = !1;
        if (G && he && f !== "setup-token") {
          await _$e("firstParty"), await _$e();
          let { providerListLeavesOnlyHybridSignIn: k } = await import(
            "/$bunfs/root/chunk-4rq2ayvh.js"
          );
          if (((W = k()), q && !W))
            throw (
              (Ge = !0),
              new A(
                "The sign-in methods that this computer's policy allows have changed. Claude Code didn't sign you in. Choose a sign-in method again.",
                "ConsoleOAuthFlow: hybrid sign-in pick no longer holds",
              )
            );
        }
        let wt = W ? void 0 : aae("firstParty");
        if (wt !== void 0) throw new bKe(wt);
        if ((l("tengu_oauth_flow_start", { loginWithClaudeAi: he }), Ye && f !== "setup-token")) {
          if (!m)
            throw Error(
              "Settings on this machine pin the login method or organization, so signing in without an API key is not available here.",
            );
          let k;
          try {
            let X = await Jwi(ce, async (Oe) => ve(Oe), {
              orgUUID: Fe,
              onCallbackListenerUnavailable: Ce,
              onInstallStart: () => {
                (k = "previous"), Rt();
              },
              signal: Ke.current.signal,
            });
            (k = "new"),
              S({ state: "success", ...(X?.departingLoginMayRemain && { notice: PQe }) }),
              o?.(),
              IX({ message: "Claude Code login successful", notificationType: "auth_success" }, M, {
                storageV5: ge,
                credentials: fe,
              });
            return;
          } catch (X) {
            if (X instanceof uxt) return;
            if (!(X instanceof M1n) || !X.fallbackCures) throw X;
            let Oe = Ya(d(X));
            u({ cause: X.causeSummary !== null ? Ya(X.causeSummary) : Oe, message: Oe }),
              t(
                `Keyless Console sign-in unavailable here, continuing with the API-key sign-in: ${Oe}`,
                { level: "warn" },
              );
          } finally {
            if (k !== void 0) ht(k);
          }
        }
        if (!he) {
          let k = await zMn(qpo);
          if (k.outcome === "refused")
            throw new A(
              k.rejection.message,
              "ConsoleOAuthFlow: org pin refused the Console sign-in before the flow",
            );
          if (Ke.current.signal.aborted) return;
        }
        let at;
        if (G && he && f !== "setup-token") {
          let { hybridSettingsGrantOption: k } = await import("/$bunfs/root/chunk-znr3sgeb.js");
          at = k();
        }
        if (!he && f !== "setup-token") {
          if (await yar()) throw new GBn();
          if (Ke.current.signal.aborted) return;
        }
        let Lt = [
            async (k) => ve(k),
            {
              loginWithClaudeAi: he,
              inferenceOnly: f === "setup-token",
              expiresIn: f === "setup-token" ? (c ?? ZVe) : void 0,
              orgUUID: Fe,
              onCallbackListenerUnavailable: Ce,
              settingsOnlyGrant: at,
              acceptsCloudSessionsOnlyGrant: ye,
            },
          ],
          st;
        if (W) {
          let { startHybridScopedSignIn: k } = await import("/$bunfs/root/chunk-znr3sgeb.js");
          st = k(ce, ...Lt);
        }
        st ??= ce.startOAuthFlow(...Lt);
        let Q = await st.catch((k) => {
          if (k instanceof JOe) throw k;
          let X = k.message.includes("Token exchange failed"),
            Oe = Zie(k);
          throw (
            S({
              state: "error",
              message: Oe ?? (X ? "Couldn't finish signing in. Try again." : k.message),
              toRetry: f === "setup-token" ? { state: "ready_to_start" } : { state: "idle" },
            }),
            l("tengu_oauth_token_exchange_error", { ...Y_(k), ssl_error: Oe !== null }),
            k
          );
        });
        if (f === "setup-token") {
          let k = await bar({ accessToken: Q.accessToken, minted: Q });
          if (!k.ok) throw new Oft(k.message, k.evaluation);
          S({ state: "success", token: Q.accessToken, expiresAt: Q.expiresAt ?? void 0 }), o?.();
        } else {
          if (W || at) {
            let { isSettingsOnlyGrant: xe } = await import("/$bunfs/root/chunk-znr3sgeb.js");
            if (W || xe(Q.scopes)) {
              let { loginRestartsAfterHybridSignIn: Qe, storeSettingsOnlyGrant: Se } = await import(
                  "/$bunfs/root/chunk-4rq2ayvh.js"
                ),
                ze = await Se(Q, Ke.current.signal, T);
              if (!ze.ok)
                throw ((Ge = !0), new A(ze.message, "ConsoleOAuthFlow: hybrid sign-in refused"));
              S({
                state: "success",
                hybrid: !0,
                restarts: T !== void 0 && Qe(ze.organizationUuid),
              }),
                G?.(ze.organizationUuid);
              return;
            }
          }
          let k = await iBt(Q);
          if (k.outcome === "refused") {
            let xe = await tpe(Q);
            throw new A(
              `${k.rejection.message}
${xe}`,
              "ConsoleOAuthFlow: org pin refused the new token",
            );
          }
          let X = await GRt({
              accessToken: Q.accessToken,
              startupGateFollows: De,
              newLogin: Q,
              untieredLogin: WRt(Q),
              organizationName: Q.profile?.organization.name ?? Q.tokenAccount?.organizationName,
            }),
            Oe = X.ok ? X.warning : void 0;
          if (!X.ok)
            if (De && X.evaluation.decision.verdict === "blocked") Oe = dSi(X.evaluation);
            else {
              let xe = await tpe(Q);
              throw new Oft(`${X.message} ${xe}`, X.evaluation);
            }
          if (Ke.current.signal.aborted) {
            await tpe(Q);
            return;
          }
          Rt();
          let qt = "previous";
          try {
            let xe = await N2t(Q, { storageV5: ge, credentials: fe }),
              Qe = await KT(fe, k.outcome === "permitted" ? k.verified : void 0, void 0, {
                afterInstall: !0,
              });
            if (!Qe.valid) {
              let ze = await G_o(Qe, xe?.storage, { storageV5: ge, credentials: fe });
              throw Error(
                ze?.restored === !1
                  ? `${Qe.message}
${W_o(ze)}`
                  : Qe.message,
              );
            }
            let Se = xe?.storage;
            if (Se && !Se.success) {
              if (
                (S({
                  state: "storage_failed",
                  backendName: Se.backendName,
                  sessionAuth: Se.sessionAuth,
                  transient: Se.transient,
                  departingLoginMayRemain: xe?.departingLoginMayRemain,
                }),
                l("tengu_oauth_persist_failure_shown", {
                  storageBackend: jyd(Se.backendName),
                  session_auth: p(Se.sessionAuth),
                  transient: Se.transient === !0,
                }),
                Se.sessionAuth === "fresh")
              )
                (qt = "new"), o?.();
              IX(
                {
                  message: Se.transient
                    ? "Claude Code login needs attention: credentials may not have been saved"
                    : "Claude Code login needs attention: credentials could not be saved",
                  notificationType: "auth_storage_failure",
                },
                M,
                { storageV5: ge, credentials: fe },
              );
            } else {
              let ze = [Oe, xe?.departingLoginMayRemain ? PQe : void 0, Hyo()].filter(
                (Vo) => Vo !== void 0,
              );
              S({
                state: "success",
                ...(ze.length > 0 && {
                  notice: ze.join(`
`),
                }),
              }),
                (qt = "new"),
                o?.(),
                IX(
                  { message: "Claude Code login successful", notificationType: "auth_success" },
                  M,
                  { storageV5: ge, credentials: fe },
                );
            }
          } finally {
            ht(qt);
          }
        }
      } catch (W) {
        if (Rdo(W)) {
          S({ state: "account_on_hold", message: f7o(Cdt(W.errorUri)) }),
            l("tengu_oauth_error", { account_on_hold: !0 });
          return;
        }
        let wt = W instanceof JOe ? W.displayMessage : (wo(W) ?? d(W)),
          at = Zie(W),
          Lt =
            f === "setup-token" && W instanceof Oft && W.evaluation.decision.verdict === "refused",
          st = {
            state:
              f === "setup-token" || Y === "claudeai" || (Y === "console" && !m)
                ? "ready_to_start"
                : Y === "console"
                  ? "console_method"
                  : "idle",
          },
          Q = W instanceof GBn,
          k = Ge ? /^(.+?\.) (.+)$/s.exec(wt) : null;
        S({
          state: "error",
          message: k?.[1] ?? at ?? wt,
          ...(k && { detail: k[2] }),
          ...((_io(W) || W instanceof Oft || Ge || Q) && { verbatim: !0 }),
          ...(Q && { keySignInNotStarted: Q }),
          ...(Lt ? { endsCommand: !0 } : !(Q && st.state === "ready_to_start") && { toRetry: st }),
        }),
          l("tengu_oauth_error", { ...Y_(W), ssl_error: at !== null });
      }
    }, [ce, he, q, Te, ye, Ye, m, f, c, Fe, M, a, o, ht, Rt, G, T, Y, ge, fe]),
    qe = O(!1);
  D(() => {
    if (s.state === "ready_to_start" && !qe.current)
      (qe.current = !0),
        process.nextTick(
          (z, Ce) => {
            z().finally(() => {
              Ce.current = !1;
            });
          },
          ot,
          qe,
        );
  }, [s.state, ot]);
  let nt = Z && Y !== "claudeai" && Y !== "console";
  Gn(
    "confirm:no",
    () => {
      if (ce.hasReceivedAuthorizationCode()) return;
      if (Ze) {
        et("");
        return;
      }
      ce.cleanup(), (qe.current = !1), S({ state: !he && m ? "console_method" : "idle" });
    },
    { context: "Confirmation", isActive: nt && s.state === "waiting_for_login" && !s.pasteProblem },
  );
  let We = s.state === "waiting_for_login" || s.state === "saving",
    yo = kr(ct && We ? 30000 : null);
  return (
    Za((z, Ce) =>
      Ce.ctrl && (z === "c" || z === "d")
        ? Z && We && !yo && ce.hasReceivedAuthorizationCode()
        : At.current,
    ),
    kr(
      () => {
        l("tengu_oauth_success", { loginWithClaudeAi: he }), H();
      },
      f === "setup-token" && s.state === "success" ? 500 : null,
      [f, s, he, H],
    ),
    kr(() => ne?.(), f === "setup-token" && s.state === "account_on_hold" ? 500 : null, [f, s, ne]),
    kr(
      () => h?.(),
      f === "setup-token" && s.state === "error" && s.endsCommand === !0 ? 500 : null,
      [f, s, h],
    ),
    D(
      () => () => {
        ce.cleanup();
      },
      [ce],
    ),
    r(ee, {
      children: [
        f === "setup-token" &&
          s.state === "success" &&
          s.token &&
          r(
            g,
            {
              flexDirection: "column",
              gap: 1,
              paddingTop: 1,
              children: [
                e(rt, { status: "success", children: "Long-lived authentication token created" }),
                r(ee, {
                  children: [
                    r(n, {
                      children: [
                        "Your OAuth token (valid for",
                        " ",
                        Sn(
                          s.expiresAt !== void 0 && Number.isFinite(s.expiresAt)
                            ? Math.round((s.expiresAt - Date.now()) / 1000)
                            : (c ?? ZVe),
                        ),
                        "):",
                      ],
                    }),
                    e(n, { color: "warning", children: s.token }),
                    e(n, {
                      dimColor: !0,
                      children: "Store this token securely. You won't be able to see it again.",
                    }),
                    e(n, {
                      dimColor: !0,
                      children: "Use this token by setting: export CLAUDE_CODE_OAUTH_TOKEN=<token>",
                    }),
                    r(n, { dimColor: !0, children: ["You can revoke it later at ", lln()] }),
                  ],
                }),
              ],
            },
            "tokenOutput",
          ),
        e(ee, {
          children: e($o, {
            oauthStatus: s,
            mode: f,
            startingMessage: Re,
            forcedMethodMessage: x,
            gatewayUnsupportedWarning: null,
            forceLoginGatewayUrl: Le?.url,
            gatewayNamedBy: Le?.namedBy ?? "developer",
            gatewayInternalNetworks: Le?.internalNetworks,
            gatewayOrganizationUuid: Le?.organizationUuid,
            gatewayFromSavedSignIn: Le?.fromSavedSignIn === !0,
            gatewayKeepsOrganizationSettings: Le?.keepsOrganizationSettings === !0,
            onOrganizationGatewaySignIn: U,
            gatewayScreenLocked: pe,
            gatewayIdp: Be,
            keyMintFallbackReason: $e,
            showPastePrompt: pt,
            codeReceived: ct,
            callbackListenerUnavailable: $t,
            urlOutdent: ke,
            pastedCode: Ze,
            lastEscEmptiedField: Yt,
            setPastedCode: et,
            handleSubmitCode: jo,
            setOAuthStatus: S,
            setLoginWithClaudeAi: Wt,
            setConsoleProfileLogin: tt,
            consoleProfileLoginAllowed: m,
            allowedProviders: C,
            firstPartyLoginAllowed: B,
            hybridSignInOnly: se,
            hybridRowLeads: ie,
            setHybridRowPicked: re,
            setCloudSessionsRowPicked: gt,
            onAuthSuccess: o,
            reloadClearedOrgDocuments: ht,
            allowContinueWithoutLogin: Z,
            escGoesBack: nt,
          }),
        }),
      ],
    })
  );
}
function po(H) {
  let L = v(4),
    { onComplete: o } = H,
    G;
  if (L[0] !== o)
    (G = () => {
      let T = c7e();
      if (!T) {
        o(!1);
        return;
      }
      if (DFe() && !ri()) {
        o(!1);
        return;
      }
      let U = new AbortController();
      return (
        vZs(T, U.signal).then((j) => {
          if (U.signal.aborted) {
            return;
          }
          if (j) C2e(), FMn();
          o(j);
        }),
        () => U.abort()
      );
    }),
      (L[0] = o),
      (L[1] = G);
  else G = L[1];
  let oe;
  if (L[2] === R) (oe = []), (L[2] = oe);
  else oe = L[2];
  D(G, oe);
  let E;
  if (L[3] === R)
    (E = r(ee, { children: [e(Ht, { message: "Running awsAuthRefresh\u2026" }), e(ycn, {})] })),
      (L[3] = E);
  else E = L[3];
  return E;
}
var Io = [
  {
    value: "bedrock",
    providers: ["bedrock"],
    title: "Amazon Bedrock",
    shortTitle: "Bedrock",
    hint: "interactive setup",
  },
  {
    value: "aws_refresh",
    providers: ["anthropicAws", "bedrock", "mantle"],
    title: "Claude Platform on AWS",
    hint: "refresh credentials",
  },
  { value: "foundry", providers: ["foundry"], title: "Microsoft Foundry", hint: "opens docs" },
  { value: "vertex", providers: ["vertex"], title: "Google Vertex AI", hint: "interactive setup" },
];
function $o(H) {
  let a = v(207),
    {
      oauthStatus: o,
      mode: L,
      startingMessage: G,
      forcedMethodMessage: T,
      gatewayUnsupportedWarning: U,
      forceLoginGatewayUrl: j,
      gatewayNamedBy: oe,
      gatewayInternalNetworks: E,
      gatewayOrganizationUuid: le,
      gatewayFromSavedSignIn: K,
      gatewayKeepsOrganizationSettings: ye,
      onOrganizationGatewaySignIn: ne,
      gatewayScreenLocked: h,
      gatewayIdp: Re,
      keyMintFallbackReason: f,
      showPastePrompt: c,
      codeReceived: me,
      callbackListenerUnavailable: ke,
      urlOutdent: Z,
      pastedCode: De,
      lastEscEmptiedField: ge,
      setPastedCode: fe,
      handleSubmitCode: Je,
      setOAuthStatus: y,
      setLoginWithClaudeAi: we,
      setConsoleProfileLogin: F,
      consoleProfileLoginAllowed: Ne,
      allowedProviders: Be,
      firstPartyLoginAllowed: Me,
      hybridSignInOnly: Le,
      hybridRowLeads: Ie,
      setHybridRowPicked: Pe,
      setCloudSessionsRowPicked: Y,
      onAuthSuccess: pe,
      reloadClearedOrgDocuments: x,
      allowContinueWithoutLogin: N,
      escGoesBack: M,
    } = H,
    s;
  if (a[0] !== N)
    (s =
      N &&
      e(n, {
        dimColor: !0,
        children: e(Ae, { chord: "escape", action: "continue without logging in", parens: !0 }),
      })),
      (a[0] = N),
      (a[1] = s);
  else s = a[1];
  let S = s,
    ue;
  if (a[2] !== De) (ue = !!De && !ape(De)), (a[2] = De), (a[3] = ue);
  else ue = a[3];
  let ae = ue,
    Ze;
  if (a[4] === R) (Ze = c7e()), (a[4] = Ze);
  else Ze = a[4];
  let et = Ze,
    Ot;
  if (a[5] !== Be)
    (Ot = (Yt) =>
      (Be === void 0 || Yt.providers.some((ho) => Be.includes(ho))) &&
      (Yt.value !== "aws_refresh" || !!et)),
      (a[5] = Be),
      (a[6] = Ot);
  else Ot = a[6];
  let ce = Io.filter(Ot),
    ct = gl(),
    he;
  if (a[7] !== f)
    (he =
      f &&
      e(n, {
        dimColor: !0,
        children: `${lt} (${f.cause}), so this sign-in will create an API key.`,
      })),
      (a[7] = f),
      (a[8] = he);
  else he = a[8];
  let Wt = he,
    Ye;
  if (Le && !Me) {
    let tt;
    if (a[9] === R)
      (tt = r(n, {
        children: [
          "Your organization \xB7",
          " ",
          e(n, { dimColor: !0, children: "settings from Anthropic's Enterprise Admin Console" }),
        ],
      })),
        (a[9] = tt);
    else tt = a[9];
    Ye = tt;
  }
  let tt;
  if (a[10] !== Ye)
    (tt = Ye !== void 0 ? [{ label: Ye, value: "hybrid" }] : []), (a[10] = Ye), (a[11] = tt);
  else tt = a[11];
  let $e = tt;
  switch (o.state) {
    case "idle": {
      const u = G
        ? G
        : "Claude Code can be used with your Claude subscription or billed based on API usage through your Console account.";
      let m;
      if (a[12] !== u) (m = e(fi, { children: u })), (a[12] = u), (a[13] = m);
      else m = a[13];
      let C;
      if (a[14] !== U)
        (C = U && e(rt, { status: "warning", children: U })), (a[14] = U), (a[15] = C);
      else C = a[15];
      const B =
        !Me &&
        Ye === void 0 &&
        ce.length === 0 &&
        e(rt, {
          status: "error",
          children:
            gW("firstParty")?.message ??
            "Your organization's managed settings (allowedProviders) admit no sign-in this screen can offer; ask your administrator.",
        });
      let se;
      if (a[16] === R) (se = e(n, { children: "Select login method:" })), (a[16] = se);
      else se = a[16];
      let ie;
      if (a[17] !== Me)
        (ie = Me
          ? [
              {
                label: r(n, {
                  children: [
                    "Claude account with subscription \xB7",
                    " ",
                    e(n, { dimColor: !0, children: "Individual, Team, or Enterprise" }),
                    !1,
                  ],
                }),
                value: "claudeai",
              },
              {
                label: r(n, {
                  children: [
                    "Anthropic Console account \xB7",
                    " ",
                    e(n, { dimColor: !0, children: "API usage billing" }),
                    !1,
                  ],
                }),
                value: "console",
              },
              ...[],
            ]
          : []),
          (a[17] = Me),
          (a[18] = ie);
      else ie = a[18];
      let q;
      if (a[19] !== $e || a[20] !== Ie) (q = Ie ? $e : []), (a[19] = $e), (a[20] = Ie), (a[21] = q);
      else q = a[21];
      const re =
        ce.length > 0
          ? [
              {
                label: r(n, {
                  children: [
                    "3rd-party platform \xB7",
                    " ",
                    e(n, { dimColor: !0, children: ce.map(Zn).join(", ") }),
                  ],
                }),
                value: "platform",
              },
            ]
          : [];
      let Te;
      if (a[22] !== $e || a[23] !== Ie)
        (Te = Ie ? [] : $e), (a[22] = $e), (a[23] = Ie), (a[24] = Te);
      else Te = a[24];
      let gt;
      if (a[25] !== ie || a[26] !== q || a[27] !== re || a[28] !== Te)
        (gt = [...ie, ...q, ...re, ...Te]),
          (a[25] = ie),
          (a[26] = q),
          (a[27] = re),
          (a[28] = Te),
          (a[29] = gt);
      else gt = a[29];
      let mt;
      if (a[30] !== Ne || a[31] !== Y || a[32] !== F || a[33] !== Pe || a[34] !== we || a[35] !== y)
        (mt = (Fe) => {
          if (Fe === "platform")
            l("tengu_oauth_platform_selected", {}), y({ state: "platform_setup" });
          else if (
            (Y(Fe === "cloud_sessions"),
            Fe === "claudeai" || Fe === "hybrid" || Fe === "cloud_sessions")
          )
            l("tengu_oauth_claudeai_selected", {}),
              Pe(Fe === "hybrid"),
              we(!0),
              F(!1),
              y({ state: "ready_to_start" });
          else if (Ne) l("tengu_oauth_console_selected", {}), y({ state: "console_method" });
          else l("tengu_oauth_console_selected", {}), we(!1), F(!1), y({ state: "ready_to_start" });
        }),
          (a[30] = Ne),
          (a[31] = Y),
          (a[32] = F),
          (a[33] = Pe),
          (a[34] = we),
          (a[35] = y),
          (a[36] = mt);
      else mt = a[36];
      let pt;
      if (a[37] !== gt || a[38] !== mt)
        (pt = e(g, { children: e(yt, { options: gt, onChange: mt }) })),
          (a[37] = gt),
          (a[38] = mt),
          (a[39] = pt);
      else pt = a[39];
      let je;
      if (a[40] !== N)
        (je = !N && MFe() && e(n, { dimColor: !0, children: LMn })), (a[40] = N), (a[41] = je);
      else je = a[41];
      let $t;
      if (a[42] !== B || a[43] !== pt || a[44] !== je || a[45] !== m || a[46] !== C)
        ($t = r(ee, { children: [m, C, B, se, pt, je] })),
          (a[42] = B),
          (a[43] = pt),
          (a[44] = je),
          (a[45] = m),
          (a[46] = C),
          (a[47] = $t);
      else $t = a[47];
      return $t;
    }
    case "gateway_setup": {
      const u = !N;
      let m;
      if (a[48] !== ye || a[49] !== pe || a[50] !== ne || a[51] !== x || a[52] !== y)
        (m = () => {
          if (ye && ne) {
            ne();
            return;
          }
          pe?.(), x("new"), y({ state: "gateway_done" });
        }),
          (a[48] = ye),
          (a[49] = pe),
          (a[50] = ne),
          (a[51] = x),
          (a[52] = y),
          (a[53] = m);
      else m = a[53];
      let C;
      if (a[54] !== y) (C = () => y({ state: "idle" })), (a[54] = y), (a[55] = C);
      else C = a[55];
      let B;
      if (
        a[56] !== j ||
        a[57] !== K ||
        a[58] !== E ||
        a[59] !== ye ||
        a[60] !== oe ||
        a[61] !== le ||
        a[62] !== h ||
        a[63] !== u ||
        a[64] !== m ||
        a[65] !== C ||
        a[66] !== Z
      )
        (B = e(Ut, {
          initialUrl: j,
          namedBy: oe,
          internalNetworks: E,
          organizationUuid: le,
          fromSavedSignIn: K,
          inDialog: u,
          keepsOrganizationSettings: ye,
          screenLocked: h,
          urlOutdent: Z,
          onDone: m,
          onCancel: C,
        })),
          (a[56] = j),
          (a[57] = K),
          (a[58] = E),
          (a[59] = ye),
          (a[60] = oe),
          (a[61] = le),
          (a[62] = h),
          (a[63] = u),
          (a[64] = m),
          (a[65] = C),
          (a[66] = Z),
          (a[67] = B);
      else B = a[67];
      return B;
    }
    case "gateway_idp": {
      if (Re !== void 0 && ne !== void 0) {
        let { GatewayIdpLoginFlow: jt } = import.meta.require("/$bunfs/root/chunk-skyth83b.js");
        const u = T === null ? void 0 : "sign in with your Claude account instead";
        let m;
        if (a[68] !== T || a[69] !== y)
          (m = () => y(T === null ? { state: "idle" } : { state: "ready_to_start" })),
            (a[68] = T),
            (a[69] = y),
            (a[70] = m);
        else m = a[70];
        let C;
        if (a[71] !== Re || a[72] !== ne || a[73] !== u || a[74] !== m || a[75] !== Z)
          (C = e(jt, { connection: Re, urlOutdent: Z, onDone: ne, cancelAction: u, onCancel: m })),
            (a[71] = Re),
            (a[72] = ne),
            (a[73] = u),
            (a[74] = m),
            (a[75] = Z),
            (a[76] = C);
        else C = a[76];
        return C;
      }
      return null;
    }
    case "gateway_done": {
      let u;
      if (a[77] === R)
        (u = e(rt, { status: "success", children: "Connected to Cloud gateway" })), (a[77] = u);
      else u = a[77];
      let m;
      if (a[78] !== o.finishing)
        (m = r(ee, {
          children: [u, o.finishing ? e(Ht, { message: "Finishing sign-in\u2026" }) : e(IM, {})],
        })),
          (a[78] = o.finishing),
          (a[79] = m);
      else m = a[79];
      return m;
    }
    case "console_method": {
      let u, m;
      if (a[80] === R)
        (u = e(fi, { children: "Anthropic Console account" })),
          (m = e(n, { children: "How do you want to sign in?" })),
          (a[80] = u),
          (a[81] = m);
      else (u = a[80]), (m = a[81]);
      let C;
      if (a[82] === R)
        (C = {
          label: r(n, {
            children: [
              "Sign in with your Console account",
              " ",
              e(n, { dimColor: !0, children: "(recommended)" }),
            ],
          }),
          value: "wif",
        }),
          (a[82] = C);
      else C = a[82];
      let B;
      if (a[83] === R) (B = e(n, { dimColor: !0, children: "(legacy)" })), (a[83] = B);
      else B = a[83];
      let se;
      if (a[84] === R)
        (se = [
          C,
          {
            label: r(n, {
              children: [
                "Create an API key ",
                B,
                " \xB7",
                " ",
                e(n, { dimColor: !0, children: "adds a key to your Console workspace" }),
              ],
            }),
            value: "api-key",
          },
          { label: "Go back", value: "back" },
        ]),
          (a[84] = se);
      else se = a[84];
      let ie;
      if (a[85] !== y) (ie = () => y({ state: "idle" })), (a[85] = y), (a[86] = ie);
      else ie = a[86];
      let q;
      if (a[87] !== F || a[88] !== we || a[89] !== y)
        (q = (Vt) => {
          if (Vt === "back") {
            y({ state: "idle" });
            return;
          }
          if ((we(!1), Vt === "wif")) l("tengu_oauth_console_token_selected", {}), F(!0);
          else l("tengu_oauth_console_api_key_selected", {}), F(!1);
          y({ state: "ready_to_start" });
        }),
          (a[87] = F),
          (a[88] = we),
          (a[89] = y),
          (a[90] = q);
      else q = a[90];
      let re;
      if (a[91] !== ie || a[92] !== q)
        (re = r(ee, {
          children: [u, m, e(g, { children: e(yt, { options: se, onCancel: ie, onChange: q }) })],
        })),
          (a[91] = ie),
          (a[92] = q),
          (a[93] = re);
      else re = a[93];
      return re;
    }
    case "platform_setup": {
      let u;
      if (a[94] === R) (u = e(fi, { children: "Using 3rd-party platforms" })), (a[94] = u);
      else u = a[94];
      const m = [...ce.map(ea), { label: "Go back", value: "back" }];
      let B, C;
      if (a[95] !== y)
        (C = (Kt) => {
          jo: switch (Kt) {
            case "bedrock": {
              l("tengu_oauth_bedrock_wizard_launched", {}), y({ state: "bedrock_wizard" });
              break jo;
            }
            case "aws_refresh": {
              l("tengu_oauth_aws_refresh_launched", {}), y({ state: "aws_refresh_running" });
              break jo;
            }
            case "foundry": {
              l("tengu_oauth_platform_docs_opened", { platform: w("foundry") }),
                kd("https://code.claude.com/docs/en/microsoft-foundry"),
                y({ state: "idle" });
              break jo;
            }
            case "vertex": {
              l("tengu_oauth_vertex_wizard_launched", {}), y({ state: "vertex_wizard" });
              break jo;
            }
            default: {
              y({ state: "idle" });
            }
          }
        }),
          (B = () => y({ state: "idle" })),
          (a[95] = y),
          (a[96] = B),
          (a[97] = C);
      else (B = a[96]), (C = a[97]);
      return r(ee, {
        children: [
          u,
          e(yt, { options: m, onChange: C, onCancel: B }),
          ce.some(ta) &&
            r(n, {
              dimColor: !0,
              children: [
                "Foundry: ",
                e(Rn, {
                  url: "https://code.claude.com/docs/en/microsoft-foundry",
                  children: "https://code.claude.com/docs/en/microsoft-foundry",
                }),
              ],
            }),
        ],
      });
    }
    case "aws_refresh_running": {
      let u;
      if (a[98] !== y)
        (u = e(po, { onComplete: (Ke) => y({ state: "aws_refresh_done", ok: Ke }) })),
          (a[98] = y),
          (a[99] = u);
      else u = a[99];
      return u;
    }
    case "aws_refresh_done": {
      let u;
      if (a[100] !== o.ok)
        (u = o.ok
          ? e(rt, { status: "success", children: "AWS credentials refreshed" })
          : e(rt, {
              status: "error",
              detail:
                "Check the command in your settings and try running it in a separate terminal.",
              children: "awsAuthRefresh failed",
            })),
          (a[100] = o.ok),
          (a[101] = u);
      else u = a[101];
      let m;
      if (a[102] === R) (m = e(IM, {})), (a[102] = m);
      else m = a[102];
      let C;
      if (a[103] !== u) (C = r(ee, { children: [u, m] })), (a[103] = u), (a[104] = C);
      else C = a[104];
      return C;
    }
    case "bedrock_wizard": {
      let u;
      if (a[105] !== y)
        (u = e(VBn, {
          onComplete: (At) => y({ state: "bedrock_done", message: At }),
          onCancel: () => y({ state: "platform_setup" }),
          exitOnCtrlCD: !0,
        })),
          (a[105] = y),
          (a[106] = u);
      else u = a[106];
      return u;
    }
    case "bedrock_done":
    case "vertex_done": {
      let u;
      if (a[107] !== o.message)
        (u = e(rt, { status: "success", children: o.message })), (a[107] = o.message), (a[108] = u);
      else u = a[108];
      let m;
      if (a[109] === R) (m = e(IM, { action: "restart Claude Code" })), (a[109] = m);
      else m = a[109];
      let C;
      if (a[110] !== u) (C = r(ee, { children: [u, m] })), (a[110] = u), (a[111] = C);
      else C = a[111];
      return C;
    }
    case "vertex_wizard": {
      let u;
      if (a[112] !== y)
        (u = e(KBn, {
          onComplete: (Rt) => y({ state: "vertex_done", message: Rt }),
          onCancel: () => y({ state: "platform_setup" }),
          exitOnCtrlCD: !0,
        })),
          (a[112] = y),
          (a[113] = u);
      else u = a[113];
      return u;
    }
    case "saving": {
      let u;
      if (a[114] === R) (u = e(Ht, { message: "Finishing sign-in\u2026" })), (a[114] = u);
      else u = a[114];
      return u;
    }
    case "waiting_for_login": {
      if (me) {
        let u;
        if (a[115] === R) (u = e(Ht, { message: "Finishing sign-in\u2026" })), (a[115] = u);
        else u = a[115];
        return u;
      }
      let u;
      if (a[116] !== T) (u = T && e(n, { dimColor: !0, children: T })), (a[116] = T), (a[117] = u);
      else u = a[117];
      const m = ct && Wt;
      let C;
      if (a[118] !== c)
        (C = !c && e(Ht, { message: "Opening browser to sign in\u2026" })),
          (a[118] = c),
          (a[119] = C);
      else C = a[119];
      let B;
      if (a[120] !== ke || a[121] !== c)
        (B = c && ke && e(n, { children: g6o })), (a[120] = ke), (a[121] = c), (a[122] = B);
      else B = a[122];
      let se;
      if (
        a[123] !== ke ||
        a[124] !== Je ||
        a[125] !== o.pasteProblem ||
        a[126] !== o.url ||
        a[127] !== De ||
        a[128] !== fe ||
        a[129] !== c ||
        a[130] !== Z
      )
        (se =
          c &&
          e(C0, {
            url: Pft(o.url),
            lead: ke
              ? "Use the URL below to sign in"
              : "Browser didn't open? Use the URL below to sign in",
            outdent: Z,
            paste: {
              label: ke ? "Paste code here" : "Paste code here if prompted",
              value: De,
              onChange: fe,
              onSubmit: (ht) => Je(ht, o.url),
              mask: "*",
              error: o.pasteProblem,
            },
          })),
          (a[123] = ke),
          (a[124] = Je),
          (a[125] = o.pasteProblem),
          (a[126] = o.url),
          (a[127] = De),
          (a[128] = fe),
          (a[129] = c),
          (a[130] = Z),
          (a[131] = se);
      else se = a[131];
      const ie = !ct && Wt;
      let q;
      if (
        a[132] !== N ||
        a[133] !== ae ||
        a[134] !== ge ||
        a[135] !== o.pasteProblem ||
        a[136] !== c
      )
        (q =
          c &&
          N &&
          o.pasteProblem &&
          !ae &&
          e(n, {
            dimColor: !0,
            children: e(Ae, {
              chord: ge ? "escape escape" : "escape",
              action: "continue without logging in",
            }),
          })),
          (a[132] = N),
          (a[133] = ae),
          (a[134] = ge),
          (a[135] = o.pasteProblem),
          (a[136] = c),
          (a[137] = q);
      else q = a[137];
      let re;
      if (a[138] !== M || a[139] !== ae || a[140] !== o.pasteProblem)
        (re =
          M &&
          (!o.pasteProblem || ae) &&
          e(n, {
            dimColor: !0,
            children: e(pi, {
              action: "confirm:no",
              context: "Confirmation",
              fallback: "Esc",
              description: ae ? "clear" : "go back",
            }),
          })),
          (a[138] = M),
          (a[139] = ae),
          (a[140] = o.pasteProblem),
          (a[141] = re);
      else re = a[141];
      let Te;
      if (
        a[142] !== B ||
        a[143] !== se ||
        a[144] !== ie ||
        a[145] !== q ||
        a[146] !== re ||
        a[147] !== u ||
        a[148] !== m ||
        a[149] !== C
      )
        (Te = r(ee, { children: [u, m, C, B, se, ie, q, re] })),
          (a[142] = B),
          (a[143] = se),
          (a[144] = ie),
          (a[145] = q),
          (a[146] = re),
          (a[147] = u),
          (a[148] = m),
          (a[149] = C),
          (a[150] = Te);
      else Te = a[150];
      return Te;
    }
    case "about_to_retry": {
      let u;
      if (a[151] === R) (u = e(Ht, { message: "Retrying sign-in\u2026" })), (a[151] = u);
      else u = a[151];
      return u;
    }
    case "success": {
      if (o.hybrid) {
        const u = o.restarts ? "restart Claude Code" : void 0;
        let m;
        if (a[152] !== u)
          (m = r(rt, {
            status: "success",
            children: [
              "Organization sign-in saved (not a claude.ai login).",
              " ",
              e(IM, { action: u }),
            ],
          })),
            (a[152] = u),
            (a[153] = m);
        else m = a[153];
        return m;
      }
      let u;
      if (a[154] !== L || a[155] !== o.notice || a[156] !== o.token)
        (u =
          L === "setup-token" && o.token
            ? null
            : r(de, {
                children: [
                  kn()?.emailAddress
                    ? r(n, { dimColor: !0, children: ["Logged in as ", kn()?.emailAddress] })
                    : null,
                  e(Mt, {}),
                  r(rt, { status: "success", children: ["Login successful. ", e(IM, {})] }),
                  o.notice && e(rt, { status: "warning", children: o.notice }),
                ],
              })),
          (a[154] = L),
          (a[155] = o.notice),
          (a[156] = o.token),
          (a[157] = u);
      else u = a[157];
      let m;
      if (a[158] !== u) (m = e(ee, { compact: !0, children: u })), (a[158] = u), (a[159] = m);
      else m = a[159];
      return m;
    }
    case "storage_failed": {
      let u;
      if (a[160] !== o.backendName) (u = Wo(o.backendName)), (a[160] = o.backendName), (a[161] = u);
      else u = a[161];
      let Ue = u;
      let m;
      if (a[162] !== Ue || a[163] !== o.sessionAuth || a[164] !== o.transient)
        (m =
          o.sessionAuth === "fresh"
            ? e(rt, {
                status: "warning",
                detail: o.transient
                  ? "This login may expire mid-session and may not last after you exit Claude Code."
                  : "This login may expire mid-session and won't last after you exit Claude Code.",
                children: o.transient
                  ? `Logged in for now, but Claude Code couldn't confirm your new credentials were saved to ${Ue}.`
                  : `Logged in for now, but your new credentials could not be saved to ${Ue}.`,
              })
            : o.sessionAuth === "previous"
              ? r(rt, {
                  status: "error",
                  detail: "Your new sign-in did not replace the existing credentials.",
                  children: [
                    "Sign-in completed in the browser, but your new credentials could not be saved to ",
                    Ue,
                    " \u2014 a previous login's credentials are still in place and will be used instead.",
                  ],
                })
              : r(rt, {
                  status: "error",
                  detail: "No previous login on this machine is usable right now either.",
                  children: [
                    "Sign-in completed in the browser, but your credentials could not be saved to ",
                    Ue,
                    " \u2014 you are not logged in.",
                  ],
                })),
          (a[162] = Ue),
          (a[163] = o.sessionAuth),
          (a[164] = o.transient),
          (a[165] = m);
      else m = a[165];
      let C;
      if (a[166] !== o.departingLoginMayRemain)
        (C = o.departingLoginMayRemain && e(rt, { status: "warning", children: PQe })),
          (a[166] = o.departingLoginMayRemain),
          (a[167] = C);
      else C = a[167];
      let B;
      if (a[168] === R)
        (B = e(n, { children: "To avoid having to log in again each session:" })), (a[168] = B);
      else B = a[168];
      let se;
      if (a[169] !== Ue)
        (se = r(ju, { children: ["fix access to ", Ue, ", then run /login again"] })),
          (a[169] = Ue),
          (a[170] = se);
      else se = a[170];
      let ie;
      if (a[171] === R)
        (ie = e(ju, { children: "or run claude setup-token and set CLAUDE_CODE_OAUTH_TOKEN" })),
          (a[171] = ie);
      else ie = a[171];
      let q;
      if (a[172] !== se)
        (q = r(ee, { compact: !0, children: [B, se, ie] })), (a[172] = se), (a[173] = q);
      else q = a[173];
      let re;
      if (a[174] !== o.sessionAuth || a[175] !== S)
        (re =
          o.sessionAuth === "fresh"
            ? e(IM, {})
            : r(n, { children: [e(IM, { action: "retry" }), " ", S] })),
          (a[174] = o.sessionAuth),
          (a[175] = S),
          (a[176] = re);
      else re = a[176];
      let Te;
      if (a[177] !== q || a[178] !== re || a[179] !== m || a[180] !== C)
        (Te = r(ee, { children: [m, C, q, re] })),
          (a[177] = q),
          (a[178] = re),
          (a[179] = m),
          (a[180] = C),
          (a[181] = Te);
      else Te = a[181];
      return Te;
    }
    case "account_on_hold": {
      let u;
      if (a[182] !== o.message)
        (u = e(rt, { status: "warning", children: o.message })), (a[182] = o.message), (a[183] = u);
      else u = a[183];
      let m;
      if (a[184] !== L)
        (m = L !== "setup-token" && e(IM, { action: "go back to login options" })),
          (a[184] = L),
          (a[185] = m);
      else m = a[185];
      let C;
      if (a[186] !== u || a[187] !== m)
        (C = r(ee, { children: [u, m] })), (a[186] = u), (a[187] = m), (a[188] = C);
      else C = a[188];
      return C;
    }
    case "error": {
      let ot, u;
      if (a[189] !== o.detail || a[190] !== o.message || a[191] !== o.verbatim) {
        let qe = o.verbatim ? /\s(https:\/\/\S+)$/.exec(o.message) : null;
        let nt = qe?.[1];
        let We = nt && y$e(nt);
        let yo = nt && We ? nt.slice(We.length) : "";
        let z = We ? lvt(We) : void 0;
        ot = ee;
        u =
          qe && We
            ? r(ee, {
                compact: !0,
                children: [
                  e(rt, { status: "error", children: o.message.slice(0, qe.index) }),
                  r(n, {
                    color: "error",
                    children: [
                      z
                        ? e(Rn, {
                            url: z,
                            assumeSupport: !0,
                            children: e(n, { color: "error", children: z }),
                          })
                        : We,
                      yo,
                    ],
                  }),
                ],
              })
            : e(rt, {
                status: "error",
                detail: o.detail,
                children: o.verbatim ? o.message : `OAuth error: ${o.message}`,
              });
        (a[189] = o.detail),
          (a[190] = o.message),
          (a[191] = o.verbatim),
          (a[192] = ot),
          (a[193] = u);
      } else (ot = a[192]), (u = a[193]);
      let m;
      if (a[194] !== f || a[195] !== o.keySignInNotStarted)
        (m =
          f &&
          e(n, {
            dimColor: !0,
            children: o.keySignInNotStarted
              ? `${lt} (${f.cause}), so this sign-in would create an API key.`
              : `${lt}: ${f.message}`,
          })),
          (a[194] = f),
          (a[195] = o.keySignInNotStarted),
          (a[196] = m);
      else m = a[196];
      let C;
      if (a[197] !== N || a[198] !== o.keySignInNotStarted || a[199] !== o.toRetry || a[200] !== S)
        (C =
          (o.toRetry || N) &&
          r(n, {
            children: [
              o.toRetry &&
                r(de, {
                  children: [
                    e(IM, { action: o.keySignInNotStarted ? "go back to login options" : "retry" }),
                    " ",
                  ],
                }),
              S,
            ],
          })),
          (a[197] = N),
          (a[198] = o.keySignInNotStarted),
          (a[199] = o.toRetry),
          (a[200] = S),
          (a[201] = C);
      else C = a[201];
      let B;
      if (a[202] !== ot || a[203] !== u || a[204] !== m || a[205] !== C)
        (B = r(ot, { children: [u, m, C] })),
          (a[202] = ot),
          (a[203] = u),
          (a[204] = m),
          (a[205] = C),
          (a[206] = B);
      else B = a[206];
      return B;
    }
    default: {
      return null;
    }
  }
}
function Wo(H) {
  switch (H) {
    case "keychain":
      return "the macOS Keychain";
    case "keychain-with-plaintext-fallback":
      return "the macOS Keychain or the credentials file";
    case "windows-credman":
      return "Windows Credential Manager";
    case "windows-credman-with-plaintext-fallback":
      return "Windows Credential Manager or the credentials file";
    case "plaintext":
      return "the credentials file";
    default:
      return "secure storage";
  }
}
export { i2t, xft };
