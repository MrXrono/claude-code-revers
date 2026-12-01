// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $mo } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { af, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { cA } from "/$bunfs/root/chunk-09sg9z2y.js";
import { dOa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ul, Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { kue } from "/$bunfs/root/chunk-1fvrae1a.js";
import { hXo } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { Wto } from "/$bunfs/root/chunk-qg8922hf.js";
import { LMt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { gl, gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { gw, M1 } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { Nir, Fir } from "/$bunfs/root/chunk-xmy2tnny.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, D, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
function X(h, s) {
  let m = v(8),
    [a, T] = _(!1),
    [S, P] = _(null),
    [M, E] = _(null),
    G;
  if (m[0] !== s || m[1] !== h)
    (G = async (c) => {
      T(!0),
        P(null),
        E(c),
        l("tengu_teleport_resume_session", { source: p(h), session_id: Ce(c.id) });
      try {
        let i = await ps("teleport_resume", () => LMt(c.id));
        if (h === "localCommand") await Wto(void 0);
        return (await s?.(i), $mo({ sessionId: c.id }), T(!1), i);
      } catch (C) {
        let O = C;
        let x = {
          message: d(O)
            .split(`
`)
            .map(cA)
            .join(`
`),
          isOperationError: O instanceof af,
        };
        return (P(x), T(!1), null);
      }
    }),
      (m[0] = s),
      (m[1] = h),
      (m[2] = G);
  else G = m[2];
  let N = G,
    C;
  if (m[3] !== S || m[4] !== a || m[5] !== N || m[6] !== M)
    (C = { resumeSession: N, isResuming: a, error: S, selectedSession: M }),
      (m[3] = S),
      (m[4] = a),
      (m[5] = N),
      (m[6] = M),
      (m[7] = C);
  else C = m[7];
  return C;
}
V();
var pe = "Updated",
  ue = "Origin",
  fe = "Remote Control",
  oe = Math.max(ue.length, fe.length),
  L = "  ";
function te({ notice: h, onSelect: s, onCancel: a, isEmbedded: T = !1, onSettingsReload: S }) {
  let { rows: P, columns: M } = gs(Ke()),
    E = gl() ? M1 : gw,
    [m, G] = _([]),
    [c, C] = _(null),
    [i, O] = _(!0),
    [x, N] = _(null),
    [ie, F] = _(!1),
    [W, j] = _(!1),
    y = be(async () => {
      try {
        O(!0), N(null);
        let o = await hXo();
        C(o), t(`Current repository: ${o || "not detected"}`);
        let u = await dOa(),
          I = u;
        if (o)
          (I = u.filter((A) => {
            if (!A.repo) return !1;
            return `${A.repo.owner.login}/${A.repo.name}` === o;
          })),
            t(`Filtered ${I.length} sessions for repo ${o} from ${u.length} total`);
        let Q = [...I].sort((A, Y) => {
          let Re = new Date(A.updated_at);
          return new Date(Y.updated_at).getTime() - Re.getTime();
        });
        G(Q);
      } catch (o) {
        let u = o instanceof Error ? o.message : String(o);
        t(`Error loading code sessions: ${u}`),
          N(o instanceof Error && o.name === "CloudSessionAccessError" ? o.message : xe(u));
      } finally {
        O(!1), F(!1);
      }
    }, []);
  Gn("confirm:no", a, { context: "Confirmation" });
  let z = be(() => {
    j(!0), y();
  }, [j, y]);
  if (!W) return e(Fir, { onComplete: z, onCancel: T ? a : void 0, onSettingsReload: S });
  let H = m.map((o) => ({ ...o, timeString: kue(new Date(o.updated_at)) })),
    k = Math.max(pe.length, ...H.map((o) => o.timeString.length)),
    B = m.some((o) => o.environment_kind === "bridge"),
    b = B ? oe + L.length : 0,
    f = String(m.length).length + 2,
    w = M - 2 * E - 2 - f - k - L.length - b,
    J = H.map(({ timeString: o, title: u, id: I, environment_kind: Q }) => {
      let A = o.padEnd(k, " ");
      return {
        label: r(de, {
          children: [
            A,
            L,
            B &&
              r(de, {
                children: [
                  e(n, { dimColor: !0, children: (Q === "bridge" ? fe : "").padEnd(oe, " ") }),
                  L,
                ],
              }),
            Ot(Ul(u).replace(/\s+/g, " ").trim(), w),
          ],
        }),
        value: I,
      };
    });
  return e(g, {
    flexDirection: "column",
    onKeyDown: (o) => {
      if (o.ctrl && o.key === "r" && x !== null) o.preventDefault(), F(!0), y();
    },
    children: r(Je, {
      title: "Teleport",
      subtitle: c,
      onCancel: a,
      escapeAction: "cancel",
      enterAction: m.length > 0 ? "resume" : void 0,
      isCancelActive: !1,
      keys: [
        { action: "confirm:no", hint: "cancel", run: a },
        { action: "app:interrupt", hint: "", run: a },
        ...(x !== null ? [{ on: "ctrl+r", hint: "retry", run: () => !1 }] : []),
      ],
      children: [
        h,
        i
          ? e(Ht, { message: "Loading cloud sessions\u2026", subtitle: ie && "Retrying\u2026" })
          : x !== null
            ? e(rt, { status: "error", detail: x, children: "Couldn't load cloud sessions" })
            : m.length === 0
              ? e(wo, { hint: "Start one with claude --cloud", children: "No cloud sessions yet" })
              : r(ee, {
                  children: [
                    T && e(Nir, {}),
                    e(g, {
                      marginLeft: 2 + f,
                      children: r(n, {
                        bold: !0,
                        children: [
                          pe.padEnd(k, " "),
                          L,
                          B && ue.padEnd(oe, " ") + L,
                          "Session title",
                        ],
                      }),
                    }),
                    e(yt, {
                      overflowHint: "count",
                      visibleOptionCount: T ? 5 : Math.max(1, P - 11),
                      options: J,
                      onChange: (o) => {
                        let u = m.find((I) => I.id === o);
                        if (u) s(u);
                      },
                    }),
                  ],
                }),
      ],
    }),
  });
}
function xe(h) {
  let s = h.toLowerCase();
  if (s.includes("fetch") || s.includes("network") || s.includes("timeout"))
    return "Check your internet connection.";
  if (
    s.includes("auth") ||
    s.includes("token") ||
    s.includes("permission") ||
    s.includes("oauth") ||
    s.includes("not authenticated") ||
    s.includes("/login") ||
    s.includes("console account") ||
    s.includes("403")
  )
    return 'Teleport requires a Claude account. Run /login and select "Claude account with subscription".';
  if (s.includes("api") || s.includes("rate limit") || s.includes("500") || s.includes("529"))
    return "The server ran into a problem.";
  return "Claude Code ran into a problem.";
}
function lcn(h) {
  let i = v(27),
    {
      onComplete: s,
      onCancel: a,
      isEmbedded: T,
      source: S,
      onSettingsReload: P,
      beforeComplete: M,
    } = h,
    E = T === void 0 ? !1 : T,
    { resumeSession: m, isResuming: G, error: c, selectedSession: C } = X(S, M),
    O,
    x;
  if (i[0] !== S)
    (O = () => {
      l("tengu_teleport_started", { source: p(S) });
    }),
      (x = [S]),
      (i[0] = S),
      (i[1] = O),
      (i[2] = x);
  else (O = i[1]), (x = i[2]);
  D(O, x);
  let N;
  if (i[3] !== s || i[4] !== m)
    (N = async (ie) => {
      let F = await m(ie);
      if (F) s(F);
    }),
      (i[3] = s),
      (i[4] = m),
      (i[5] = N);
  else N = i[5];
  let W = N,
    j;
  if (i[6] !== a)
    (j = () => {
      l("tengu_teleport_cancelled", {}), a();
    }),
      (i[6] = a),
      (i[7] = j);
  else j = i[7];
  let y = j;
  const z = !!c && !E;
  let H;
  if (i[8] !== z) (H = { context: "Global", isActive: z }), (i[8] = z), (i[9] = H);
  else H = i[9];
  Gn("app:interrupt", y, H);
  const k = !!c && !E;
  let B;
  if (i[10] !== k) (B = { context: "Confirmation", isActive: k }), (i[10] = k), (i[11] = B);
  else B = i[11];
  if ((Gn("confirm:no", y, B), G && C)) {
    let b;
    if (i[12] !== C.title) (b = Ul(C.title)), (i[12] = C.title), (i[13] = b);
    else b = i[13];
    let f;
    if (i[14] !== b)
      (f = e(g, {
        flexDirection: "column",
        padding: 1,
        children: e(Ht, { message: "Resuming session\u2026", subtitle: b }),
      })),
        (i[14] = b),
        (i[15] = f);
    else f = i[15];
    return f;
  }
  let b;
  if (i[16] !== c)
    (b =
      c && e(rt, { status: "error", detail: c.message, children: "Couldn't resume the session" })),
      (i[16] = c),
      (i[17] = b);
  else b = i[17];
  let w = b;
  if (w && !E) {
    let f;
    if (i[18] === R)
      (f = e(n, {
        dimColor: !0,
        italic: !0,
        children: e(Ae, { chord: "escape", action: "cancel" }),
      })),
        (i[18] = f);
    else f = i[18];
    let J;
    if (i[19] !== w)
      (J = r(g, { flexDirection: "column", gap: 1, padding: 1, children: [w, f] })),
        (i[19] = w),
        (i[20] = J);
    else J = i[20];
    return J;
  }
  let f;
  if (i[21] !== w || i[22] !== y || i[23] !== W || i[24] !== E || i[25] !== P)
    (f = e(te, { notice: w, onSelect: W, onCancel: y, isEmbedded: E, onSettingsReload: P })),
      (i[21] = w),
      (i[22] = y),
      (i[23] = W),
      (i[24] = E),
      (i[25] = P),
      (i[26] = f);
  else f = i[26];
  return f;
}
export { lcn };
