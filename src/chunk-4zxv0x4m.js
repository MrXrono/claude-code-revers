// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { _u, ET } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Rm } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { ge, xt, gH } from "/$bunfs/root/chunk-xs6bnakv.js";
import { X9r, Xhd, QO, ed, Uh, Er } from "/$bunfs/root/chunk-jcvt2azr.js";
import { oK } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { dfn, Lwo, Pcr, Ocr, Icr, nZe } from "/$bunfs/root/chunk-15wkzv88.js";
import { _Ys } from "/$bunfs/root/chunk-6n4d71ge.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { iGe } from "/$bunfs/root/chunk-xw9sc4q9.js";
import { RP, zCo } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { AKt } from "/$bunfs/root/chunk-47dwk786.js";
import { n9e } from "/$bunfs/root/chunk-85wcswxx.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Pp, No } from "/$bunfs/root/chunk-g9vxew3r.js";
function P(e, r) {
  let l = new Map();
  for (let o of r) if (o !== Rm) l.set(o, (l.get(o) ?? 0) + 1);
  let p = r[0] === Rm,
    m = [];
  for (let o = e.length - 1; o >= 0; o--) {
    let d = e[o];
    if (d === void 0) continue;
    let _ = l.get(d) ?? 0;
    if (_ > 0) {
      l.set(d, _ - 1);
      continue;
    }
    if (p && d === Rm && e[o + 1] === r[1]) {
      p = !1;
      continue;
    }
    m.push(d);
  }
  return m.reverse();
}
function T(e, r, l) {
  let p = _u() ?? {},
    { autoMode: m, ...o } = p,
    d = k(m) ? m : {},
    { environment: _, ...h } = d,
    C = No(_),
    f = P(C, r),
    g = [];
  if (e.length > 0) {
    let M = gH()?.environment ?? [],
      S = new Set(r),
      A = new Set(C),
      t = M.some((v) => !S.has(v)),
      n = M.some((v) => !A.has(v)),
      u = r[0] === Rm;
    g = !f.includes(Rm) && (u ? !n : !t) ? [Rm, ...e] : [...e];
  }
  let y = [...f, ...g];
  if (Pp(y, C)) {
    l(g);
    return;
  }
  let b = y.length > 0 ? { ...h, environment: y } : h,
    E = Object.keys(b).length > 0 ? { ...o, autoMode: b } : o;
  ET(Object.keys(E).length > 0 ? E : null), l(g), Bo();
}
function sgi() {
  switch (QO()) {
    case "env":
    case "fd": {
      let e = ct(s.CLAUDE_CODE_ACCOUNT_UUID);
      return e
        ? { accountUuid: e, organizationUuid: ct(s.CLAUDE_CODE_ORGANIZATION_UUID) ?? void 0 }
        : void 0;
    }
    case "store":
    case "none":
      return;
  }
}
function igi(e, r) {
  if (!e || !r) return !1;
  return ed(
    {
      accountUuid: r.accountUuid.toLowerCase(),
      organizationUuid: r.organizationUuid?.toLowerCase(),
    },
    {
      accountUuid: e.accountUuid.toLowerCase(),
      organizationUuid: e.organizationUuid?.toLowerCase(),
    },
  );
}
var w = {
  undo: () => null,
  granted: { autoMode: !1, facts: 0, artifact: !1, autoCompact: !1, projectsEntrypoint: !1 },
};
async function agi(e) {
  let r = Ocr("attach"),
    l = e.autoModeEnvironment.length > 0,
    p = !1;
  p = l;
  let m =
      r || p || Uh() ? await AKt(e.sessionId, { baseUrl: oK(), credentials: e.credentials }) : null,
    o = dfn(m);
  if (Lwo(o)) iGe();
  if (Pcr(o, "attach")) {
    s.set("CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO", !0);
    let { mode: t, prePlanMode: n } = e.permission.get();
    if (n9e(t)) {
      let u = RP("default", e.permission.get(), e.permission.set, "remote_control_attach");
      a("bridge_rc_child_grants", u.ok ? "held_to_default" : "hold_refused");
    } else if (t === "plan" && n && n9e(n))
      e.permission.set((u) => ({ ...u, prePlanMode: "default" }));
    e.permission.set(zCo);
  }
  if (!r && !l) return w;
  if ((await e.applyAfter, !e.stillWanted())) return w;
  if (o.projectThreadChild && nZe()?.reason === "floor_unreachable")
    return (a("bridge_rc_child_grants", "floor_unreachable"), w);
  let d = null;
  if (l && !o.projectThreadChild) d = m === null ? "session_tags_unread" : "session_untagged";
  let _ = ge("policySettings")?.permissions?.defaultMode !== void 0,
    h = Icr({ roles: o, modePinned: _, settings: xt });
  if (r && o.rcChild && _) a("bridge_rc_child_grants", "auto_policy_pinned");
  let C = !1,
    f = null;
  if (h.autoOverSettings) {
    let t = e.permission.get().mode,
      n = e.inheritLiftedFrom ?? null,
      u = t === "default" || t === "acceptEdits",
      O = t === "plan" && n !== null && e.permission.get().prePlanMode === n;
    if ((u || O) && e.keepChosenMode()) a("bridge_rc_child_grants", "auto_withheld_mode_chosen");
    else if ((u || O) && e.permission.get().isAutoModeAvailable === !1)
      a("bridge_rc_child_grants", "auto_unavailable");
    else if (O)
      e.permission.set((I) => ({ ...I, prePlanMode: "auto" })),
        (C = !0),
        (f = n),
        c("bridge_rc_child_grants");
    else if (!u) a("bridge_rc_child_grants", "auto_host_mode_kept");
    else if (RP("auto", e.permission.get(), e.permission.set, "remote_control_attach").ok)
      (C = !0), (f = t), c("bridge_rc_child_grants");
    else a("bridge_rc_child_grants", "auto_refused");
  }
  let g = [],
    y = null,
    b = (t) => {
      try {
        T(t, g, (n) => {
          g = n;
        });
      } catch (n) {
        i(n);
      }
    };
  if (d !== null) a("bridge_rc_child_grants", `facts_${d}`);
  else if (l) {
    b(e.autoModeEnvironment);
    let t = () => b(e.autoModeEnvironment),
      n = vi.subscribe(t),
      u = Er(t);
    y = () => {
      n(), u();
    };
  }
  let E = !1;
  if (h.artifact && _Ys()) (E = !0), s.set("CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT", !0);
  let M = !1;
  if (h.autoCompact && ge("flagSettings")?.autoCompactEnabled === void 0)
    ET({ ..._u(), autoCompactEnabled: !0 }), vi.notifyChange("flagSettings"), (M = !0);
  let S = !1;
  if (h.projectsEntrypoint)
    if (((S = X9r()), S)) c("bridge_projects_entrypoint_name");
    else a("bridge_projects_entrypoint_name", "host_name_kept");
  let A = !1;
  return {
    granted: { autoMode: C, facts: g.length, artifact: E, autoCompact: M, projectsEntrypoint: S },
    undo() {
      if (A) return null;
      if (((A = !0), y?.(), b([]), E)) s.unset("CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT");
      if (S) Xhd();
      if (M) {
        let { autoCompactEnabled: t, ...n } = _u() ?? {};
        if (t === !0) ET(Object.keys(n).length > 0 ? n : null), vi.notifyChange("flagSettings");
      }
      if (f !== null && e.permission.get().mode === "auto")
        RP(f, e.permission.get(), e.permission.set, "remote_control_detach");
      else if (
        f !== null &&
        e.permission.get().mode === "plan" &&
        e.permission.get().prePlanMode === "auto"
      ) {
        let t = f;
        return (e.permission.set((n) => ({ ...n, prePlanMode: t })), t);
      }
      return null;
    },
  };
}
export { sgi, igi, agi };
