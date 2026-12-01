// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { vS } from "/$bunfs/root/chunk-16659z4r.js";
import { ST } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Lt, Min } from "/$bunfs/root/chunk-km97xqf9.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { VO } from "/$bunfs/root/chunk-n8pccja5.js";
import { D3, Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { OL } from "/$bunfs/root/chunk-kbbmkpst.js";
import { pa, zF, jMs, z5t, rLo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { xke, Pg } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { tqo } from "/$bunfs/root/chunk-ant09e1p.js";
import { IN } from "/$bunfs/root/chunk-5b82hs6r.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
var p = new Set([Ee, is, kt]),
  l = new Set([st, xe, Bt, sr, vo, OL, si, nl]),
  _ = 20;
function gfr({ tool: n, effectiveInput: t }) {
  let o = n.name === IN ? t.files : t.file_paths;
  return n.isMcp !== !0 && (l.has(n.name) || (Array.isArray(o) && o.length > 1));
}
function yfr(n) {
  let { tool: t, effectiveInput: o, ask: s, toolUseContext: r } = n;
  if (r.clientRequestedToolUseId !== void 0 && t.suppressesAllPermissionUpdates?.(o) === !0) return;
  if (vS() && E(s) && X("bot_protected_tengu_peaceful_brook", { safe: !0 })) {
    a("permission_host_rule_offer", "shipped_name");
    return;
  }
  let e =
      t.name === Ee &&
      typeof o.command === "string" &&
      s.suggestions?.length &&
      !s.suggestions.some((m) => m.destination !== "session") &&
      pa(s.decisionReason) === void 0
        ? [...z5t(o.command), ...s.suggestions]
        : s.suggestions,
    i = gfr(n);
  if (
    !(i || p.has(t.name)) ||
    !e?.length ||
    e.some((m) => m.type !== "addRules") ||
    (!i && xke(e).every((m) => m.toolName === xe)) ||
    (!i && s.forcedByCaller === !0) ||
    VO(r.session, t.name) !== void 0 ||
    !(i ? X("bot_protected_tengu_structured_plum", { safe: !0 }) : jMs())
  )
    return e;
  let u = t.name === kt && typeof o.command === "string" ? o.command.trim() : "",
    d = /^[^\r\n*]+$/.test(u) ? Min(t.name, u) : [];
  if (Lt(e, d)) return e;
  return f(e, n).then((m) => m ?? (d.length > 0 ? f(d, n) : void 0));
}
function E({ metadata: n, suggestions: t }) {
  return (
    ST.some((o) => o === n?.command.source) &&
    xke(t).some(({ ruleContent: o }) => o !== void 0 && rLo(o.replace(/:\*$/, "")))
  );
}
function h({ tool: n, effectiveInput: t, toolUseContext: { session: o, toolUseId: s } }) {
  let r = n.getPath?.(t),
    e = r === void 0 || s === void 0 ? void 0 : o.writePermissionStash.spellings(s, Dt(r));
  return e === void 0 || e.length > 1;
}
async function f(n, t) {
  let { tool: o, effectiveInput: s, toolUseContext: r } = t;
  if (xke(n).length > _) {
    a("permission_host_rule_offer", "too_many_rules");
    return;
  }
  return tqo(() =>
    zF(async () =>
      o.checkPermissions(
        o.inputSchema.parse(s),
        gfr(t)
          ? D3(
              { ...r, permissionRound: void 0, ...(!l.has(o.name) && { toolUseId: void 0 }) },
              (e) => n.reduce((i, u) => Pg(i, u, { announce: !1 }), e),
            )
          : {
              ...r,
              toolUseId: void 0,
              permissionLayers: [
                ...(r.permissionLayers ?? []),
                {
                  kind: "allowed_tools",
                  allowedTools: n.flatMap((e) =>
                    e.type === "addRules" && e.behavior === "allow" ? e.rules.map(An) : [],
                  ),
                },
              ],
            },
      ),
    ),
  ).then(
    ({ result: e, outOfTime: i }) => {
      if (
        !i &&
        (e?.behavior === "allow" ||
          (gfr(t) && e?.behavior === "ask" && Y(r).mode !== "plan" && !h(t)))
      )
        return (c("permission_host_rule_offer"), n);
      a("permission_host_rule_offer", i ? "out_of_time" : "would_not_allow");
      return;
    },
    (e) => {
      if (!$e(e)) a("permission_host_rule_offer", "check_threw");
      return;
    },
  );
}
export { gfr, yfr };
