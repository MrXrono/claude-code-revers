// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { lr, Otr, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, fln } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Lt, RH, RWa, Up, eJe } from "/$bunfs/root/chunk-km97xqf9.js";
import { S, jFe, CPa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ir } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Es } from "/$bunfs/root/chunk-0pz3wppe.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { Dt, sGt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Spo } from "/$bunfs/root/chunk-2an4mg8z.js";
import { ge, zdt, E$e, xt, _m, kZ } from "/$bunfs/root/chunk-xs6bnakv.js";
import { flo, YBt, zlt, m8o } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Uo, Py } from "/$bunfs/root/chunk-we8hdwty.js";
import { _Mo, dL } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ZNe } from "/$bunfs/root/chunk-88t0xg7c.js";
import { tf, IL, E4o, u9e } from "/$bunfs/root/chunk-kbbmkpst.js";
import { vi, JNe, HOn, d3r, c3r } from "/$bunfs/root/chunk-zrbddt86.js";
import { Pg, WVo, GVo } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { FF, FTs, UTs, qmt, zCo, get, WTs, yet } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { aol } from "/$bunfs/root/chunk-nrmwpnsz.js";
import { lmn } from "/$bunfs/root/chunk-kjvybc6v.js";
import { uqr } from "/$bunfs/root/chunk-rrep6nmg.js";
import { HR } from "/$bunfs/root/chunk-85wcswxx.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { resolve as _ } from "path";
var vbi = new Ue(() => ze()),
  Ebi = new Ue(() => ze());
function F() {
  let e = ge("policySettings")?.permissions?.defaultMode;
  if (
    e !== void 0 &&
    e !== "auto" &&
    e !== "bypassPermissions" &&
    kZ().some((i) => i.permissions?.defaultMode === e)
  )
    return e;
  return eJe() && (Py() || Uo("hipaa")) ? "default" : void 0;
}
function W() {
  return jn() && Otr() === void 0;
}
function L() {
  let e = Up()?.state;
  return e !== void 0 && e !== "ineligible";
}
function iSo(e, i, r, g, y) {
  let h = xt();
  if (
    (t(`Settings changed from ${i}, updating app state`),
    i === "flagSettings" && S("tengu_twinkly_brook", !1) && CPa())
  )
    c("settings_local_git_verdict_kept");
  else jFe();
  let u = IL();
  aol(() => ZNe({ userLayer: "retain" })), dL();
  let a = !1,
    D = !1,
    P = !1;
  if (
    (r((l) => {
      let n = _Mo(l.toolPermissionContext, u);
      n = Cbi(
        n,
        l.settings.permissions?.additionalDirectories,
        u9e(),
        i,
        y?.trustFlip === !0,
        y?.prevCwd,
        g,
      );
      let k = Abi(n, u);
      if (
        ((n = k.context),
        (a = k.exitedAutoMode),
        (P = k.exitedBypassPermissions),
        i === "policySettings" &&
          !W() &&
          (n.mode !== "default" || (y?.isSessionStore === !0 && YBt() === "default")) &&
          m8o() &&
          L())
      ) {
        zlt(!1);
        let f = s.CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT ? void 0 : F(),
          b = n.mode,
          x = YBt();
        if (
          f !== void 0 &&
          f !== b &&
          (x === void 0
            ? b === "auto"
            : b === x &&
              f !== "acceptEdits" &&
              !(f === "plan" && n.isBypassPermissionsModeAvailable))
        )
          t(`[auto-mode] the start in ${b} gave way to ${f}; served settings failed: ${eJe()}`),
            (n = {
              ...FF(b, f, n, "startup_reresolve"),
              mode: f,
              ...(f === "plan" && { prePlanMode: "default" }),
            }),
            flo(!1),
            (a = b === "auto"),
            (D = !a);
      }
      if (n.blockReadsOutsideWorkingDirectories !== !0 && JNe())
        (n = { ...n, blockReadsOutsideWorkingDirectories: !0 }), c3r();
      if (
        i === "flagSettings" &&
        !zdt() &&
        ge("flagSettings")?.permissions?.blockFileToolReadsOutsideWorkingDirectories === !0
      )
        t(
          "permissions.blockFileToolReadsOutsideWorkingDirectories is ignored in settings sent to a running session: it counts only in --settings at the launch",
          { level: "warn" },
        );
      if (HOn()) n = UTs(n);
      n = uqr(n);
      let A = d3r();
      if (!Lt(n.readBlockExemptPaths ?? [], A)) n = { ...n, readBlockExemptPaths: A };
      WVo(), GVo(n);
      let B = lmn();
      return {
        ...l,
        settings: h,
        toolPermissionContext: n,
        ...(l.awaySummaryEnabled !== B && { awaySummaryEnabled: B }),
      };
    }),
    (a || D) && e !== void 0)
  )
    vbi.of(e).emit(D);
  if (P && e !== void 0) Ebi.of(e).emit();
}
function aSo(e) {
  let i = ir();
  if (((i.hasStateSubscriber = !0), RWa())) e();
  if (i.isChangeNoticeWithheld && i.takeMisread(_m))
    t(
      "Settings: after the remote settings load, one read of a settings file found settings and another found none, so the settings are applied again",
    ),
      (i.isChangeNoticeWithheld = !1),
      RH(),
      vi.notifyChange("policySettings");
}
var N = "tengu_noble_goblet";
function Tbi(e) {
  if (E$e("localSettings") && !Lt(e, xt()) && X(N, { safe: !0 }))
    vi.notifyChange("projectSettings");
}
function Abi(e, i) {
  let r = e,
    g = HR(),
    y =
      g &&
      (r.mode === "bypassPermissions" ||
        (r.mode === "plan" && r.prePlanMode === "bypassPermissions"));
  if (g) r = zCo(r);
  if (r.strippedDangerousRules !== void 0) {
    let u = new Set(Es),
      a = !tf(),
      D = {};
    for (let [P, l] of Object.entries(r.strippedDangerousRules))
      if (l && (a || P === "command") && !u.has(P)) D[P] = [...l];
    r = { ...r, strippedDangerousRules: D };
  }
  let h = get(r) && qmt();
  if (h) r = WTs(r);
  return { context: yet(r), exitedAutoMode: h, exitedBypassPermissions: y };
}
function Cbi(e, i, r, g, y = !1, h, u) {
  let a = O(),
    D = new Set((i ?? []).flatMap((o) => v(o, h ?? a))),
    P = new Set((r ?? []).flatMap((o) => v(o, a))),
    l = e.additionalWorkingDirectories,
    n = a === void 0 ? [] : (i ?? []).flatMap((o) => v(o)).filter((o) => l.has(o)),
    k = C([...D, ...n]).filter((o) => !P.has(o) && !T(l.get(o)?.source)),
    A = [...P].filter((o) => (!D.has(o) || (y && !l.has(o))) && !T(l.get(o)?.source)),
    B = lr(),
    { declared: f, repoOnly: b } = E4o((o) => [...(B === null ? [] : v(o, B)), ...v(o, a)], u),
    x = (o) => (b.has(o) ? "projectSettings" : "localSettings"),
    M = [...l.entries()].filter(
      ([o, d]) => !T(d.source) && !k.includes(o) && f.has(o) && d.source !== x(o),
    );
  if (k.length === 0 && A.length === 0 && M.length === 0 && g !== "flagSettings") return e;
  let p = e;
  if (M.length > 0) {
    let o = new Map(l);
    for (let [d, E] of M) o.set(d, { ...E, source: x(d) });
    p = { ...p, additionalWorkingDirectories: o };
  }
  if (g === "flagSettings") {
    let o = new Set(
        (ge("flagSettings")?.permissions?.additionalDirectories ?? []).flatMap((m) => v(m, a)),
      ),
      d = new Map(p.trustedNetworkDirectories ?? []),
      E = !1;
    for (let m of [...d.keys()])
      if (!o.has(m) && l.get(m)?.source !== "cliArg") {
        for (let w of d.get(m) ?? []) if (w !== m) k.push(w);
        d.delete(m), (E = !0);
      }
    if (FTs()) {
      for (let m of o)
        if (!d.has(m)) {
          if (fln(m)) continue;
          let w = Spo(m);
          if (w.length > 0) {
            d.set(m, w);
            for (let R of w) if (R !== m) A.push(R);
            E = !0;
          }
        }
    }
    if (E) p = { ...p, trustedNetworkDirectories: d };
  }
  if (k.length > 0)
    p = Pg(p, { type: "removeDirectories", directories: k, destination: "localSettings" });
  if (A.length > 0)
    for (let o of ["projectSettings", "localSettings"]) {
      let d = A.filter((E) => x(E) === o);
      if (d.length > 0) p = Pg(p, { type: "addDirectories", directories: d, destination: o });
    }
  return p;
}
function lSo(e, i) {
  let r = O(),
    g = new Set(u9e().flatMap((u) => v(u, r))),
    y = e.additionalWorkingDirectories,
    h = i.filter((u) => {
      let a = y.get(u);
      return a !== void 0 && !g.has(u) && !T(a.source);
    });
  if (h.length === 0) return e;
  return Pg(e, { type: "removeDirectories", directories: h, destination: "localSettings" });
}
function T(e) {
  return e === "cliArg" || e === "command" || e === "session";
}
var I = "bot_protected_tengu_radiant_blossom";
function O() {
  return X(I, { safe: !0 }) ? lr() : void 0;
}
function U(e, i) {
  return _(Dt(e, i));
}
function v(e, i) {
  try {
    if (i === null) {
      let r = sGt(e, null);
      return r === null ? [] : [_(r)];
    }
    return [U(e, i)];
  } catch {
    return [];
  }
}
export { vbi, Ebi, iSo, aSo, Tbi, Abi, Cbi, lSo };
