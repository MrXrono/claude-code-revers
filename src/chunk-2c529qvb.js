// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { sCe } from "/$bunfs/root/chunk-h902kxjr.js";
import { ixo, AVn, hht, D1e } from "/$bunfs/root/chunk-3kwa6zwx.js";
import { Uvr } from "/$bunfs/root/chunk-8sd355dd.js";
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { wi, G, rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ml, Xan, ls, Yae, QZ } from "/$bunfs/root/chunk-16659z4r.js";
import { nZo, Ui, ex } from "/$bunfs/root/chunk-km97xqf9.js";
import { gm } from "/$bunfs/root/chunk-c06abttg.js";
import { nP } from "/$bunfs/root/chunk-dbp7h2th.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Ul } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { wg } from "/$bunfs/root/chunk-a9ebx05n.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { o3r } from "/$bunfs/root/chunk-bjync58r.js";
import { LG, ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { E3, Jxe, e2o } from "/$bunfs/root/chunk-qeqysmdn.js";
import { UP } from "/$bunfs/root/chunk-zwb7rzez.js";
import { Uht, j2 } from "/$bunfs/root/chunk-80fdvzwc.js";
import { T0e, iFr } from "/$bunfs/root/chunk-nmxv13n0.js";
import { YM } from "/$bunfs/root/chunk-w8e0a1b2.js";
import { kN, vte } from "/$bunfs/root/chunk-pctghnyc.js";
import { Nji, BEr, jEr } from "/$bunfs/root/chunk-kmrng6e5.js";
import { GU, $le, ZEr, rCe, qgn, iqn, yRs, aqn } from "/$bunfs/root/chunk-3nez1anc.js";
import { e1i } from "/$bunfs/root/chunk-dc84htck.js";
import { gkl } from "/$bunfs/root/chunk-2kyvv1cp.js";
import { WEr, GEr, jxo, zEr, KEr, VEr } from "/$bunfs/root/chunk-bg56t3xb.js";
import { Tht } from "/$bunfs/root/chunk-a81tfc8e.js";
import { qEr, xEl, OEl } from "/$bunfs/root/chunk-f0s8hjjz.js";
import { Wxo } from "/$bunfs/root/chunk-kb01eamh.js";
import { Gji, Uet } from "/$bunfs/root/chunk-zhb0xdgj.js";
import { du } from "/$bunfs/root/chunk-qd7a6mhx.js";
import { Ta } from "/$bunfs/root/chunk-efszt7ay.js";
import { hH } from "/$bunfs/root/chunk-k7e28v9r.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
function H(e) {
  if (s.CLAUDE_CODE_CHROME_SIDE_PANEL === "1") return "none";
  if (e) return "chat";
  if (!hH()) return "claude_code";
  if (ml() || (s.CCR_SESSION_PROFILE && Yae())) return "chat";
  if (Xan()) return "cowork";
  return ls() === "remote_cowork_trigger" && QZ() ? "scheduled_task" : "none";
}
var ee = 200;
function j(e, r) {
  let t = ta().resolvedHostByToolUseId;
  if (t.size >= ee) t.clear();
  t.set(LG(e), r);
}
function ne(e, r) {
  let t = ta().resolvedUrlByToolUseId;
  if (t.size >= ee) t.clear();
  t.set(LG(e), r);
}
function oe() {
  let { key: e, fromHost: r } = Gji(),
    t = H(r),
    d = ta().chromeTabGroupTitle;
  if (d !== void 0 && hH() && Pn("allow_chrome_tab_group_title"))
    return { sessionId: e, displayName: d, startedFrom: t };
  if (r) return { sessionId: e, startedFrom: t };
  let o = B();
  return { sessionId: o, startedFrom: t };
}
function Jzd(e, r) {
  ta().bridgeBinding = { context: e, socketClient: r };
}
function q(e, r) {
  let t = kN.slice(0, -2),
    d = `${kN}*`;
  for (let o of Object.values(e.alwaysAllowRules))
    for (let l of o ?? []) {
      let b = l.replace(/\(\*?\)$/, "");
      if (b === r || b === t || b === d) return !0;
    }
  return !1;
}
var re = 5000,
  se = 2500,
  ie = new Set([
    "connect_timeout",
    "no_browser_selected_timeout",
    "browser_selected_late_timeout",
    "answer_timeout",
  ]);
async function z(e) {
  let r = wi.monotonicNow(),
    t = Promise.withResolvers(),
    d = new AbortController(),
    o = D({ onSentToSelectedBrowser: t.resolve }).then((u) => (d.abort(), K(u, e))),
    l = { sent: !1 },
    b = t.promise
      .then(async () => {
        await G(se, d.signal);
        let u = re - (wi.monotonicNow() - r),
          f = ta().bridgeBinding?.socketClient;
        if (
          d.signal.aborted ||
          u <= 0 ||
          f?.isConnected() !== !0 ||
          f.hasActiveSelection?.() !== !0
        )
          return;
        l.sent = !0;
        let n = K(await D({ capMs: u }), e);
        if (x(n)) return n;
        if (n.ok || !ie.has(n.failure)) l.callMs = n.callMs;
        return;
      })
      .catch((u) => {
        i(u);
        return;
      }),
    C = await Promise.race([
      o.then(() => {
        return;
      }),
      b,
    ]);
  if (C === void 0) {
    let u = await o;
    if (l.sent && !u.ok && u.failure === "answer_timeout")
      return { ...u, failure: "answer_timeout_after_retry", retryCallMs: l.callMs };
    return u;
  }
  return (
    o
      .then((u) => {
        let f = { connect_ms: u.connectMs, call_ms: u.callMs, retry_call_ms: C.callMs },
          n = x(u);
        if (n) {
          if (GU(n.host) !== GU(x(C)?.host ?? ""))
            a("chrome_permission_prompt", "tab_lookup_hosts_differed", f);
          return;
        }
        let h = u.ok ? "non_web_tab_url" : u.failure;
        if (h === "answer_timeout") {
          a("chrome_permission_prompt", "tab_lookup_rescued_after_answer_timeout", f);
          return;
        }
        a("chrome_permission_prompt", "tab_lookup_rescued_after_failure", {
          ...f,
          first_lookup_failure: p(h),
        });
      })
      .catch(i),
    C
  );
}
function V(e) {
  return {
    connect_ms: e.connectMs,
    call_ms: e.callMs,
    ...(!e.ok && e.retryCallMs !== void 0 && { retry_call_ms: e.retryCallMs }),
  };
}
async function W(e, r) {
  let t =
      "Couldn't determine which page this action targets. Re-read tabs_context_mcp and try again.",
    d = ta().bridgeBinding;
  if (
    d &&
    r.toolUseId &&
    r.permissionRound !== void 0 &&
    !e.ok &&
    (e.failure === "not_connected" || e.failure === "no_extension") &&
    S(Wxo, !1)
  )
    try {
      let o = d.context.onToolCallDisconnected(),
        [l] = (await Nji({ content: [{ type: "text", text: o }] }, r)).content;
      if (l?.type === "text") t = l.text;
    } catch (o) {
      i(o);
    }
  return {
    behavior: "deny",
    message: t,
    decisionReason: {
      type: "safetyCheck",
      reason: "Claude in Chrome: tab URL unresolved",
      classifierApprovable: !1,
    },
  };
}
function x(e) {
  return e.ok ? qgn(e.url) : void 0;
}
function K(e, r) {
  if (!e.ok) return e;
  let { tabs: t, connectMs: d, callMs: o } = e,
    l = t.findIndex((C) => C == null || C.tabId === r),
    b = t[l];
  if (l === -1)
    return {
      ok: !1,
      failure: t.length === 0 ? "empty_tab_list" : "tab_not_listed",
      connectMs: d,
      callMs: o,
    };
  if (b == null || typeof b.url !== "string")
    return { ok: !1, failure: "malformed_tab_list", connectMs: d, callMs: o };
  if (b.url === "") return { ok: !1, failure: "tab_url_empty", connectMs: d, callMs: o };
  return { ok: !0, url: b.url, connectMs: d, callMs: o };
}
async function Q(e, r) {
  let t = await e.callTool(
    "tabs_context_mcp",
    { createIfEmpty: !1, includePermissionState: !1 },
    { permissionMode: "ask", sessionScope: r },
  );
  if (!t) return "empty_result";
  if (t.error) return `tool_error_${ixo("tabs_context_mcp", AVn(t.error))}`;
  let d = t.result?.content,
    o =
      Array.isArray(d) && De(d[0]) && "text" in d[0] && typeof d[0].text === "string"
        ? d[0].text
        : void 0;
  if (!o) return "no_text";
  let l;
  try {
    l = te(o);
  } catch {
    return o.includes("createIfEmpty") ? "no_tab_group" : "not_json";
  }
  let b = l?.availableTabs;
  return Array.isArray(b) ? b : "no_tab_list";
}
async function D(e) {
  await e1i();
  let r = wi.monotonicNow(),
    t = {},
    d;
  try {
    let C = ta().bridgeBinding;
    if (!C) return { ok: !1, failure: "binding_missing", connectMs: 0, callMs: 0 };
    let { socketClient: u } = C;
    d = await rn(
      (async () => {
        if (!(await u.ensureConnected())) return "not_connected";
        if (
          ((t.browserSelected = u.hasActiveSelection?.()),
          (t.startedAt = wi.monotonicNow()),
          t.browserSelected === !0)
        )
          e?.onSentToSelectedBrowser?.();
        let f = oe(),
          n = await Q(u, f);
        if (n !== "no_tab_group" || f.displayName === void 0) return n;
        return Q(u, { ...f, displayName: void 0 });
      })().catch((f) => {
        if (t.startedAt === void 0) return "connect_threw";
        if (
          f instanceof Error &&
          (f.name === "SocketConnectionError" || f.name === "ToolCallLostError")
        )
          return "connection_lost";
        if (f instanceof hht) return "no_extension";
        if (f instanceof D1e) return "extension_disconnected";
        return "call_threw";
      }),
      e?.capMs ?? re,
      "queryTabUrl bridge call",
    ).catch(() => {
      if (t.startedAt === void 0) return "connect_timeout";
      if (u.hasActiveSelection?.() === !1) return "no_browser_selected_timeout";
      return t.browserSelected === !1 ? "browser_selected_late_timeout" : "answer_timeout";
    });
  } catch {
    d = "other_threw";
  }
  let o = wi.monotonicNow(),
    l = Math.round((t.startedAt ?? o) - r),
    b = t.startedAt === void 0 ? 0 : Math.round(o - t.startedAt);
  return typeof d === "string"
    ? { ok: !1, failure: d, connectMs: l, callMs: b }
    : { ok: !0, tabs: d, connectMs: l, callMs: b };
}
gkl(async () => {
  let e = await D();
  return e.ok ? e.tabs : void 0;
});
var ae = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
function X(e) {
  return { type: "text", text: `[Image from Claude in Chrome \u2014 ${e}; not inlined]` };
}
function le(e) {
  if (!e) return !1;
  let r = qe(e, ";").trim().toLowerCase();
  return ae.has(r === "image/jpg" ? "image/jpeg" : r);
}
async function ce(e, r) {
  let t = du(r),
    d = [];
  for (let o of e.content ?? [])
    if (o.type === "text") d.push({ type: "text", text: o.text });
    else if (o.type === "image")
      if (le(o.mimeType))
        try {
          let { block: l } = await UP({ data: String(o.data), mediaType: o.mimeType, limits: t });
          d.push(l);
        } catch {
          d.push(X("could not be decoded"));
        }
      else d.push(X(`unsupported type ${o.mimeType ?? "unknown"}`));
  return d;
}
function de(e) {
  if (!Array.isArray(e.actions)) return !1;
  return e.actions.some((r) => {
    if (!k(r) || typeof r.name !== "string") return !0;
    return (
      r.name === "browser_batch" || (sCe.has(r.name) && !T0e(r.name, k(r.input) ? r.input : {}))
    );
  });
}
function J(e, r) {
  return { source: r, ruleBehavior: "allow", ruleValue: { toolName: vte, ruleContent: e } };
}
function Z(e, r, t) {
  let d = Tht(e, r);
  return t ? `Allow Claude in Chrome to ${d} on ${t}?` : `Allow Claude in Chrome to ${d}?`;
}
function ue(e, r) {
  return async (t) => {
    let d;
    try {
      d = new URL(t.url);
    } catch {}
    let o = !!d?.host && e.has(GU(d.host)) && !ZEr(r, GU(iqn({ url: d.href })));
    if (!o) m("chrome_permission_prompt", "stale_host_mismatch");
    return o;
  };
}
async function me(e, r, t, d, o, l, b) {
  let C = ta().bridgeBinding;
  if (!C)
    throw (
      m("chrome_permission_prompt", "binding_missing"),
      Error("Claude in Chrome bridge is not initialized in this session.")
    );
  if (t.aborted) throw new Ie("Claude in Chrome tool call aborted");
  let u,
    f = new Promise((T, g) => {
      (u = () => g(new Ie("Claude in Chrome tool call aborted"))),
        t.addEventListener("abort", u, { once: !0 });
    }),
    n,
    h = l?.mark("external");
  try {
    n = await Promise.race([Uvr(C.context, C.socketClient, e, iFr(r ?? {}), o), f]);
  } finally {
    if ((h?.(), u)) t.removeEventListener("abort", u);
  }
  if (n.isError) {
    let T =
        (n.content ?? [])
          .flatMap((I) => (I.type === "text" ? [I.text] : []))
          .join(`
`) || `${e} failed`,
      g = n._meta,
      w = g?.toolCallFailureCause,
      P =
        g?.isBridgeTimeout === !0
          ? "bridge_timeout"
          : g?.isFrontLoadBoundExceeded === !0
            ? "front_load_bound_exceeded"
            : w === "connection_lost_mid_call" || w === "connection_lost_before_call"
              ? w
              : void 0,
      v = k(g) ? YM(g) : void 0;
    throw Object.assign(
      new gm(
        T,
        "Claude in Chrome tool returned error",
        v ? { _meta: v } : void 0,
        `chrome_${P ?? ixo(e, T)}`,
      ),
      { mcpErrorSource: "other" },
    );
  }
  let y = await ce(await Nji(n, b), d),
    M = YM(n._meta);
  return { data: y, ...(M && { mcpMeta: { _meta: M } }) };
}
function ZBi(e) {
  let r = `${kN}${e}`;
  return {
    checkPermissions: async (o, l) => {
      qEr(l.options?.messageClientPlatform);
      let b = l.toolUseId,
        C = sCe.has(e);
      if (C && T0e(e, o)) {
        let _ = Y(l);
        if (
          _?.chromeHostToolAsksEnabled !== !1 &&
          _?.mcpAskForTools?.[Ta]?.includes(e) === !0 &&
          !nP(_) &&
          _.mode !== "dontAsk"
        )
          return {
            behavior: "ask",
            message: "Claude in Chrome requires permission.",
            suppressAlwaysAllowRule: !0,
            decisionReason: { type: "other", reason: "Claude in Chrome action" },
            metadata: { command: { name: r, description: Z(e, o, void 0) } },
          };
        return { behavior: "allow", updatedInput: o };
      }
      let u = (C && !T0e(e, o)) || (e === "browser_batch" && de(o));
      if (
        e === "navigate" &&
        typeof o.url === "string" &&
        (o.url.trim().toLowerCase() === "back" || o.url.trim().toLowerCase() === "forward")
      )
        return { behavior: "allow", updatedInput: o };
      let f = e === "browser_batch" ? aqn(o) : { input: o, toolName: e },
        n;
      if (f && f.toolName === "navigate" && typeof f.input.url === "string") {
        if (((n = qgn(f.input.url)), !n))
          return (
            m("chrome_permission_prompt", "non_web_url"),
            {
              behavior: "deny",
              message:
                "Can't interact with browser-internal or unparseable URLs. Navigate to a web page first.",
              decisionReason: {
                type: "safetyCheck",
                reason: "Claude in Chrome: non-web or unparseable URL",
                classifierApprovable: !1,
              },
            }
          );
      } else if (f && typeof f.input.tabId === "number") {
        let _ = await z(f.input.tabId);
        if (!_.ok)
          return (m("chrome_permission_prompt", `tab_url_unresolved_${_.failure}`, V(_)), W(_, l));
        if (((n = qgn(_.url)), !n))
          return (
            m("chrome_permission_prompt", "non_web_tab_url"),
            {
              behavior: "deny",
              message:
                "Can't interact with browser-internal or unparseable URLs. Navigate to a web page first.",
              decisionReason: {
                type: "safetyCheck",
                reason: "Claude in Chrome: non-web or unparseable tab URL",
                classifierApprovable: !1,
              },
            }
          );
      }
      let h = Y(l),
        y = Ui(
          l.options?.tools?.find((_) => mt(_, r)),
          h,
        ),
        M = y === "bypassPermissions" || ex(y, h.isBypassPermissionsModeAvailable),
        T,
        g,
        w = () => {
          if (!b) return;
          if (g === void 0) ta().resolvedUrlByToolUseId.delete(LG(b));
          else ne(b, g);
          if (T === void 0) Uht(b);
        };
      if (!M && zEr(y, h)) {
        let _ = VEr(e, o);
        if (_.kind === "deny") return (w(), KEr(_.code));
        if (_.kind === "tab") {
          let R =
              n && f?.toolName !== "navigate" && f?.input.tabId === _.tabId
                ? { ok: !0, url: n.url, connectMs: 0, callMs: 0 }
                : await z(_.tabId),
            L = R.ok ? qgn(R.url) : void 0;
          if (L === void 0)
            return (
              m(
                "chrome_permission_prompt",
                `tab_url_unresolved_${R.ok ? "non_web_tab_url" : R.failure}`,
                V(R),
              ),
              w(),
              W(R, l)
            );
          if (((T = WEr(Uet(), L.url)), !(u && h.mode === "plan"))) g = L.url;
        }
      }
      w();
      let P = e === "browser_batch" ? yRs(o) : [];
      if (P === "unvettable")
        return (
          m("chrome_permission_prompt", "non_web_url"),
          {
            behavior: "deny",
            message:
              "Can't interact with browser-internal or unparseable URLs. Navigate to a web page first.",
            decisionReason: {
              type: "safetyCheck",
              reason: "Claude in Chrome: non-web or unparseable URL",
              classifierApprovable: !1,
            },
          }
        );
      let v = $le(h),
        I = [...(n ? [n.host, iqn(n)] : []), ...P].map((_) => rCe(v, _)).find((_) => _ !== void 0);
      if (I) return (a("chrome_permission_prompt", "domain_rule_denied"), I);
      let E = !1,
        U;
      if (n) {
        let _ = GU(n.host),
          R = v.sourceOf.get(_) ?? "session";
        if (
          ((E = v.allowed.has(_)),
          (U = E ? J(n.host, R) : void 0),
          E && T === void 0 && h.chromeClassifierFloorEnabled !== !0 && !u)
        ) {
          if (b) j(b, n);
          return {
            behavior: "allow",
            updatedInput: o,
            decisionReason: { type: "rule", rule: J(n.host, R) },
          };
        }
        if (b && (E || h.chromeClassifierFloorEnabled === !0 || !q(h, r))) j(b, n);
      }
      let O = ta().bridgeBinding;
      if (
        b &&
        O &&
        !M &&
        !(h.chromeClassifierFloorEnabled !== !0 && q(h, r)) &&
        (await xEl(l.abortController.signal))
      )
        return {
          behavior: "deny",
          message: O.context.onToolCallDisconnected(),
          decisionReason: { type: "other", reason: "Claude in Chrome: no browser connected" },
        };
      let N = await BEr(e, o, l, h, () => OEl(l.abortController.signal));
      if (N !== void 0) return N;
      if (u && h.mode === "plan")
        return {
          behavior: "passthrough",
          message: "Claude in Chrome requires permission.",
          suggestions: [
            {
              type: "addRules",
              rules: [{ toolName: r, ruleContent: void 0 }],
              behavior: "allow",
              destination: "session",
            },
          ],
        };
      return {
        behavior: "ask",
        message: "Claude in Chrome requires permission.",
        suggestions: n
          ? E
            ? void 0
            : [
                {
                  type: "addRules",
                  rules: [{ toolName: vte, ruleContent: n.host }],
                  behavior: "allow",
                  destination: "session",
                },
              ]
          : [
              {
                type: "addRules",
                rules: [{ toolName: r, ruleContent: void 0 }],
                behavior: "allow",
                destination: "session",
              },
            ],
        decisionReason: T
          ? jxo
          : { type: "other", reason: n ? o3r + n.host : "Claude in Chrome action" },
        metadata: {
          command: {
            name: r,
            description: Z(e, o, n?.host),
            chrome: n
              ? {
                  ...n,
                  domainAllowed: E,
                  navigation: T,
                  ...(U && {
                    grantRule: U,
                    classifierUnavailable:
                      h.chromeClassifierFloorEnabled === !0 && h.canAutoClassifierRun === !1,
                  }),
                }
              : void 0,
          },
        },
      };
    },
    call: async (o, l, b, C, u, f) => {
      let n = l.toolUseId && LG(l.toolUseId),
        h = n ? ta().resolvedHostByToolUseId.get(n) : void 0,
        y = h?.host,
        M = n ? ta().resolvedUrlByToolUseId.get(n) : void 0;
      if (n) ta().resolvedHostByToolUseId.delete(n), ta().resolvedUrlByToolUseId.delete(n);
      if (
        pe() &&
        E3({
          agentId: l.agentId,
          stickyBetas: l.stickyBetas,
          namesShownToApi: l.namesShownToApi,
          toolName: r,
        })
      )
        throw new A(E3() ? Jxe() : e2o(), "Claude in Chrome call refused in REPL mode");
      let T = jEr(l.permissionPhase, o);
      if (T !== void 0) return T;
      await e1i();
      let g = Y(l),
        w = $le(g),
        P = w.allowed,
        v = [...w.allowedRaw],
        I =
          h &&
          [h.host, h.url === void 0 ? `${h.host}:80` : iqn({ url: h.url })]
            .map((F) => rCe(w, F))
            .find((F) => F !== void 0);
      if (I)
        throw (
          a("chrome_permission_prompt", "domain_rule_denied"),
          new A(I.message, "Claude in Chrome call refused under a deny rule")
        );
      if (y && !P.has(GU(y))) P.add(GU(y)), v.push(y);
      let E = l.options?.tools?.find((F) => mt(F, r)),
        U = Ui(E, g),
        O = g.chromeClassifierFloorEnabled === !0 && nZo(E ?? { mcpInfo: { serverName: Ta } }, g);
      if (O) c("permission_bypass_chrome_floor_waived");
      let N =
          (U === "bypassPermissions" && !(O && w.denied.size > 0)) ||
          (U === "auto" &&
            l.autoModeClassified === !0 &&
            y !== void 0 &&
            w.denied.size === 0 &&
            h?.keepHostPin !== !0),
        _ = oe(),
        R = N
          ? { permissionMode: "skip_all_permission_checks", sessionScope: _ }
          : y
            ? {
                permissionMode: "follow_a_plan",
                allowedDomains: v,
                onPermissionRequest: ue(P, w.denied),
                sessionScope: _,
              }
            : v.length > 0
              ? { permissionMode: "follow_a_plan", allowedDomains: v, sessionScope: _ }
              : { permissionMode: "ask", sessionScope: _ },
        L = await me(e, o, l.abortController.signal, l.modelFacts.model, R, f?.timing, l);
      if (M !== void 0) GEr(Uet(), M, wg(l) !== void 0);
      if (y) c("chrome_permission_prompt");
      return L;
    },
    ignoresWholeToolAllowRule: (o) => sCe.has(e) && T0e(e, o),
  };
}
export { Jzd, ZBi };
