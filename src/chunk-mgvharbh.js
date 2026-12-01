// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { I_, ye, _u, ET } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { rUe } from "/$bunfs/root/chunk-km97xqf9.js";
import {
  Ave,
  J9e,
  nnn,
  zQ,
  onn,
  h2e,
  pb,
  Zce,
  cMn,
  G5o,
  Zat,
  z5o,
  K5o,
  $Qs,
  X5o,
  ht,
  zT,
  bt,
  BR,
  on,
  S,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { BKe } from "/$bunfs/root/chunk-b6qnje9k.js";
import { lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Xo, Yd } from "/$bunfs/root/chunk-3e8h0aht.js";
import { pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Kl, mD } from "/$bunfs/root/chunk-br9k2f97.js";
import { fDo, ide, AC, zE, TR, x5n, P5n } from "/$bunfs/root/chunk-80fdvzwc.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { JZt } from "/$bunfs/root/chunk-6n9e6neq.js";
import { Ymt } from "/$bunfs/root/chunk-nswarf8f.js";
import { dkr } from "/$bunfs/root/chunk-179gt230.js";
import { y4t } from "/$bunfs/root/chunk-cdapyfq4.js";
import { Ws } from "/$bunfs/root/chunk-hp6ztmkk.js";
import { rRo } from "/$bunfs/root/chunk-heyxvsct.js";
import { BM, kh, b5 } from "/$bunfs/root/chunk-myrj7c99.js";
import { SG } from "/$bunfs/root/chunk-hewyrh8x.js";
function _et(n = !0, e = !1) {
  if (!n) return rUe;
  let o = y4t(Kl("theme", "dark").value);
  if (e) return Pe.dim(Ws("promptBorder", o)(rUe));
  return Ws("fastMode", o)(rUe);
}
function KTs(n) {
  let e = J9e();
  if (e !== void 0) return `speed: ${kh(e)}`;
  if (BKe()) return X5o($Qs(n));
  let o = bt(n);
  return `2x ${BR(o) ?? o} standard price`;
}
var v$i = 8000,
  DOt = "Fast mode unchanged (cancelled)";
function W4e(n) {
  if (pb(fDo({ ...n, toolPermissionContext: { mode: "default" } }))) return;
  let e = h2e();
  return on(e) === on(zT()) ? null : e;
}
async function VTs(n, e, o) {
  let a = W4e(e());
  if (a === void 0 || Yd() || !ide(n)) return { vetted: QCo, messages: [] };
  let m = await BM(n, e, a, "command", { signal: o });
  if (m.decision === "proceed") return { vetted: { target: a }, messages: m.messages };
  return {
    refusal: b5(
      a,
      m.decision === "ask"
        ? `${m.reason ?? "confirmation required"} (use /model to switch, then /fast)`
        : m.reason,
      m.messages,
    ),
  };
}
var QCo = { unvetted: !0 };
function jhn(n, e) {
  let o = e ? "turned on" : "turned off";
  switch (n.kind) {
    case "timeout":
      return `No response from the workspace \u2014 fast mode may still have been ${o} there`;
    case "stale":
      return `Fast mode wasn't ${o}: the model changed while PreModelSwitch hooks ran; try again`;
    case "refused":
      return `Fast mode wasn't ${o} in the workspace: ${n.reason}`;
  }
}
function ZCo(n, e, o, a = !0, m, u = QCo) {
  if (((a &&= Ave()), Zce(), e)) cMn();
  let w = () => {
      if (a && !ye()) return;
      ET({ ...(_u() ?? {}), fastMode: e });
    },
    M = () => {
      if ((Ymt({ fastMode: e }, o), e)) {
        let i = !1,
          r = null;
        if (
          (o((f) => {
            let s = W4e(f);
            if (s === void 0) return f;
            if (!("unvetted" in u) && u.target !== s) return f;
            return (
              AC(n, f, s, "command"),
              (i = !0),
              (r = s),
              { ...f, mainLoopModel: s, mainLoopModelForSession: null }
            );
          }),
          i && nnn())
        )
          I_(r);
      }
      if (!a)
        if (!lu() && nnn()) vi.notifyChange("flagSettings");
        else Bo();
    };
  if (Yd()) {
    w();
    let i = ht(),
      r = Xo();
    if (!r) return (M(), Promise.resolve(void 0));
    return rRo(
      r,
      {
        subtype: "apply_flag_settings",
        settings: { fastMode: e ? !0 : null, ...(e && { model: G5o(i) ? i : h2e() }) },
      },
      (s) => (Ymt({ fastMode: !e }, o), jhn({ kind: "refused", reason: kh(s) }, e)),
    ).then(
      () => {
        M();
        return;
      },
      (s) => (
        t(`fast mode: workspace did not accept apply_flag_settings: ${d(s)}`, { level: "error" }),
        s instanceof SG ? { kind: "timeout" } : { kind: "refused", reason: kh(d(s)) }
      ),
    );
  }
  if (e && !("unvetted" in u)) {
    let i = !1;
    if (
      (o((r) => {
        let f = W4e(r);
        return ((i = f !== void 0 && f !== u.target), r);
      }),
      i)
    )
      return Promise.resolve({ kind: "stale" });
  }
  w(), dkr(e, m);
  let c = ht();
  if (
    (o((i) => {
      let r = e ? W4e(i) : void 0;
      return ((c = r === void 0 ? c : r), i);
    }),
    e)
  )
    Zat(c);
  else z5o();
  if (a) pr("userSettings", { fastMode: e ? !0 : void 0 }, void 0, m).then(mD), K5o(e, m, c);
  return (M(), Promise.resolve(void 0));
}
function qTs(n) {
  if (!JZt(n)) return null;
  let e = S("tengu_sunset_penguin_opus48", "2026-11-30"),
    o = Date.parse(e);
  if (Number.isNaN(o) || Date.now() >= o) return null;
  return {
    key: "opus48-fast-mode-deprecation",
    text: `Opus 4.8 fast mode is deprecated and will be removed on ${new Date(o).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}`,
    priority: "immediate",
    requeueOnPreempt: !0,
    color: "warning",
  };
}
async function eRo(n, e, o, a, m, u = !0, w, M, c, i, r, f) {
  let s = u && Ave(),
    _ = () =>
      zE(n, async () => {
        if (M) await ue(M(), v$i);
        if (c?.aborted) return { kind: "refused", refusal: DOt };
        let k = zQ(void 0, { sessionOptIn: !u && !lu() && nnn(), sessionOnly: !u || ye() });
        if (k && e) return { kind: "refused", refusal: `Fast mode unavailable: ${k}` };
        let P = QCo,
          y = [];
        if (e) {
          let h = await VTs(n, o, c);
          if (c?.aborted) return { kind: "refused", refusal: DOt };
          if (h.refusal !== void 0) return { kind: "refused", refusal: h.refusal };
          (P = h.vetted), (y = h.messages);
        }
        let O = e && W4e(o()) !== void 0;
        return (
          i?.(),
          { kind: "applied", remote: await ZCo(n, e, a, u, w, P), willPromote: O, hookMessages: y }
        );
      }),
    F = {},
    v =
      u && r !== void 0 && !Yd()
        ? await r(e, async () => {
            if (((F.outcome = await _()), F.outcome.kind === "refused")) return F.outcome.refusal;
            return F.outcome.remote === void 0 ? void 0 : jhn(F.outcome.remote, e);
          })
        : void 0,
    g = F.outcome ?? (v === void 0 ? await _() : void 0);
  if (g === void 0) return c?.aborted ? DOt : (v ?? "Fast mode wasn't changed");
  if (g.kind === "refused") return g.refusal;
  if (g.remote !== void 0) return jhn(g.remote, e);
  if ((l("tengu_fast_mode_toggled", { enabled: e, source: p(m), remote: Yd() }), e)) {
    let k = _et(!0),
      P = g.willPromote ? `${P5n}${TR(onn())}` : "",
      y = ht(),
      O = pb(y) ? y : on(h2e()),
      E = bt(O),
      h = KTs(O),
      x = qTs(E);
    if (x) f?.({ type: "notification", notification: x });
    let T = s ? "" : " (this session only)",
      C =
        g.hookMessages.length > 0
          ? `
${g.hookMessages.map(kh).join(`
`)}`
          : "";
    return `${k} ${x5n}${P} \xB7 ${h}${T}${C}`;
  } else return `Fast mode OFF${u ? "" : " (this session only)"}`;
}
export { _et, KTs, v$i, DOt, W4e, VTs, QCo, jhn, ZCo, qTs, eRo };
