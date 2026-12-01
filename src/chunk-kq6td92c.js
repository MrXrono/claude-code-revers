// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Fy, K, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, Gl } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, l8 } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Uo, Hv, Py } from "/$bunfs/root/chunk-we8hdwty.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { pRa, Qtn, mRa, avt, _Qs, In, S, uh, $nn, _7e, JQ } from "/$bunfs/root/chunk-jcvt2azr.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { bJe, Qxd, ls, Ph, tS } from "/$bunfs/root/chunk-16659z4r.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { yu, Qrs } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { NZ } from "/$bunfs/root/chunk-hh04f5zh.js";
import { _i } from "/$bunfs/root/chunk-26kyw2j4.js";
import { nkd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { udo, WLn, rae, bz } from "/$bunfs/root/chunk-pxm1nak9.js";
import { QA, gm, hz, Hu } from "/$bunfs/root/chunk-c06abttg.js";
import { nin } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { wg } from "/$bunfs/root/chunk-a9ebx05n.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { cT, pFe } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { pg } from "/$bunfs/root/chunk-f933qxrf.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { yB, Zxe, lke, fto, dke } from "/$bunfs/root/chunk-j13nq7a5.js";
import { Jrt } from "/$bunfs/root/chunk-m75wwwx3.js";
import { bda, kda, RXt, IG } from "/$bunfs/root/chunk-p1rnvzex.js";
import { nYl } from "/$bunfs/root/chunk-mqn944a8.js";
import { F7l } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { RGr } from "/$bunfs/root/chunk-jsqxwd1q.js";
import { tce, qAn, wda, CXt, yQn } from "/$bunfs/root/chunk-yntze1pc.js";
import { Bge } from "/$bunfs/root/chunk-jt0q412w.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function WSt(n) {
  if (K() && Jrt.peek(F())?.host === void 0) return "diskless";
  return GSt(n);
}
function pe(n) {
  if (!bJe() && !Qxd()) return !0;
  let e = n?.pipeline?.result;
  return (
    e?.behavior === "allow" &&
    e.decisionReason?.type === "classifier" &&
    e.decisionReason.classifierAllowed === !0
  );
}
function GSt(n) {
  let e = on();
  if (e !== void 0) return e;
  if (Py()) return "policy_not_loaded";
  if (pFe() && Uo("hipaa")) return "policy_not_loaded";
  if (!Hv(n.policy)) return "policy_denied";
  return;
}
function on() {
  let n;
  try {
    n = cT();
  } catch {
    return "policy_not_asked";
  }
  switch (n) {
    case void 0:
    case "prosumer_oauth":
      return;
    case "third_party_provider":
    case "custom_base_url":
      return "policy_never_served";
    default:
      return "policy_not_asked";
  }
}
class ge {
  #i = new Set();
  #e = new Map();
  #n = "not_checked";
  #t = !1;
  mayLogTypedRow(n) {
    if (this.#t) return !1;
    let e = _e(n);
    if (e === "no" && n.wrongArgumentsHoldText !== !0) this.#r();
    return e === "yes";
  }
  undecidedReason() {
    return this.#n;
  }
  holdUndecidedReason(n) {
    this.#n = n;
  }
  note(n, e) {
    try {
      let r = n.route === void 0 ? "" : `:${n.route}`,
        t = e.state === "offered" ? `${e.state}${r}` : `${e.state}:${e.reason}${r}`;
      if (e.state === "offered" || e.state === "latched_off") {
        this.#n = "not_checked";
        for (let [o, { availability: f }] of this.#e)
          if (f.state === "latched_off") this.#e.delete(o);
      }
      if ((e.state === "latched_off" && e.reason === "policy_denied") || _e(n) === "no") this.#r();
      if (!this.#t && !this.#i.has(t)) this.#e.set(t, { row: n, availability: e });
    } catch {}
    this.flush();
  }
  flush() {
    try {
      for (let [n, { row: e, availability: r }] of this.#e) {
        if (!S(e.flag, !1)) continue;
        let t = _e(e);
        if (t === "no") {
          this.#r();
          return;
        }
        if (t === "pending") continue;
        this.#e.delete(n), this.#i.add(n);
        let o = Pe(e);
        l(
          o
            ? "tengu_mcp_m365_file_reference_upload"
            : "tengu_mcp_drive_file_reference_availability",
          {
            [o ? "stage" : "state"]: p(r.state),
            ...(e.route !== void 0 && { route: p(e.route) }),
            ...(r.state !== "offered" && { reason: p(r.reason) }),
            ...(r.state === "hold_ended" && r.parts !== void 0 && { detail: Gl(r.parts) }),
          },
        );
      }
    } catch {}
  }
  #r() {
    (this.#t = !0), this.#e.clear();
  }
}
function _e(n) {
  if (Uo("hipaa")) return "no";
  let e = GSt(n);
  if (e === "policy_not_asked" || e === "policy_not_loaded" || Py()) return "pending";
  return e === "policy_denied" ? "no" : "yes";
}
function Pe(n) {
  return n.uploadEvent === "tengu_mcp_m365_file_reference_upload";
}
var sn = new Ue(() => new ge()),
  an = new Ue(() => new ge());
function YJn() {
  return sn.of(F());
}
function Ajr() {
  return an.of(F());
}
function Cjr(n) {
  if (Pe(n)) return n.flag === RXt.flag ? Ajr() : void 0;
  return n.uploadEvent === "tengu_mcp_drive_file_reference_upload" ? YJn() : void 0;
}
var dn = "tengu_robust_nova";
function ae() {
  return S(dn, !1);
}
function ln(n) {
  let e = Fy();
  return e !== void 0 && mt(n, e);
}
var fn = /^sha256:[0-9a-f]{64}:(?:[A-Za-z]:)?\/[^\r\n]*$/,
  un = 32;
function me(n, e = 0, r = new Set()) {
  if (typeof n === "string") return fn.test(n);
  if (typeof n !== "object" || n === null || e >= un || r.has(n)) return !1;
  return (r.add(n), Object.values(n).some((t) => me(t, e + 1, r)));
}
var Le =
  "Nothing was sent: this tool can't be given a file by reference, and it would have got the file's path and hash as text, not the file. It takes a file only in the form its description gives. Any whole value of the form sha256:<hash>:<path> is stopped here, even one not meant as a reference.";
function tYl(n) {
  let e = { validateInput: n.validateInput, call: n.call };
  (n.validateInput = async (r, t) => {
    if ((t.lateAnswerFor !== void 0 && t.lateAnswerFor === t.toolUseId) || !ae() || !me(r))
      return (await e.validateInput?.(r, t)) ?? { result: !0 };
    return (a("mcp_stray_file_reference", "refused"), { result: !1, message: Le, errorCode: 2 });
  }),
    (n.call = async (r, t, ...o) => {
      if (me(r) && !ln(n)) {
        if (ae())
          throw (
            a("mcp_stray_file_reference", "refused_at_call"),
            new A(
              Le,
              "MCP call refused: file reference on a tool that cannot use one",
              "stray_file_reference",
            )
          );
        a("mcp_stray_file_reference", "sent_with_flag_off");
      }
      return e.call(r, t, ...o);
    });
}
var cn = 64,
  pn = 16,
  _n = new Map([
    [Ee, "shell_result"],
    [kt, "shell_result"],
    [NZ, "shell_result"],
    [xe, "read_result"],
  ]);
function Ne(n, e) {
  let r = n.slice(0, cn);
  if (r.length < pn) return;
  let t = new Map();
  for (let o of e) {
    if (o.type !== "assistant" && o.type !== "user") continue;
    let { content: f } = o.message;
    for (let u of Array.isArray(f) ? f : [])
      if (u.type === "tool_use") {
        let g = _n.get(nin(u.name) ?? u.name);
        if (g !== void 0) t.set(u.id, g);
      } else if (u.type === "tool_result") {
        let g = t.get(u.tool_use_id);
        if (g !== void 0 && RGr(u.content).includes(r)) return g;
      }
  }
  return "not_seen";
}
function x1o(n) {
  if (n.onOrgConnector && !de(n)) return !1;
  let e = Qtn(n.flag);
  if (e !== null) return e && x(n);
  let r = In(n.flag, !1),
    t = Cjr(n);
  if (!r.value) {
    if (uh(r.source))
      mRa(n.flag, !1), t?.note(n, { state: "latched_off", reason: "flag_off_served" });
    else t?.holdUndecidedReason("flag_not_served");
    return !1;
  }
  let o = WSt(n);
  if (!uh(r.source)) return (t?.holdUndecidedReason("flag_not_served"), !1);
  if (o === "policy_not_loaded" || o === "policy_not_asked") return (t?.holdUndecidedReason(o), !1);
  if (Py()) return (t?.holdUndecidedReason("policy_verdict_absent"), !1);
  let f = o === void 0;
  return (
    mRa(n.flag, f),
    t?.note(n, o === void 0 ? { state: "offered" } : { state: "latched_off", reason: o }),
    f
  );
}
function $Vd(n) {
  Q(() => {
    YJn().flush(), Ajr().flush();
  });
  let e =
    n.mcpInfo?.fileReference === !0 &&
    (!s.CLAUDE_CODE_REMOTE || n.mcpInfo.remoteFileReferenceFill === !0)
      ? IG.find((r) => r.toolName === n.mcpInfo?.toolName)
      : void 0;
  if (e?.orgConnector?.name === n.mcpInfo?.serverName && e !== void 0 && !de(e)) return "";
  return e?.descriptionHint !== void 0 && x1o(e) ? "FR1:" : "";
}
function Ye(n, e) {
  if (!IG.some((t) => t.toolName === e)) return;
  if (n.config.type === "sdk") {
    let t = Bge(n);
    return t === void 0
      ? void 0
      : IG.find((o) => o.toolName === e && (se(t, o) === "fill" || se(t, o) === "hostFill"));
  }
  if (pg(n.config) === void 0 || !("url" in n.config) || typeof n.config.url !== "string") return;
  let { url: r } = n.config;
  return IG.find((t) => {
    let o = `${t.connectorOrigin}${t.connectorPath}`;
    return t.toolName === e && (r === o || r === `${o}/`);
  });
}
function rYe(n, e) {
  if (!IG.some((r) => r.toolName === e)) return;
  try {
    let r = Bge(n),
      t =
        Ye(n, e) ??
        (r === void 0 ? void 0 : IG.find((y) => y.toolName === e && se(r, y) === "conflicting"));
    if (t !== void 0 || s.CLAUDE_CODE_REMOTE !== !0) return t;
    let { config: o } = n;
    if (
      o.type !== "http" ||
      o.scope !== "dynamic" ||
      nd(o) ||
      !("url" in o) ||
      typeof o.url !== "string"
    )
      return;
    let f = IG.find((y) => y.toolName === e && be(y, n.name, o.url));
    if (f !== void 0) return f;
    let u = new URL(o.url, "https://no-origin.invalid"),
      g = udo.find((y) => u.pathname.startsWith(y));
    if (g === void 0 || !/^[^/]+\/mcp$/.test(u.pathname.slice(g.length))) return;
    let h = u.searchParams.getAll("mcp_url");
    return IG.find((y) => {
      let b = `${y.connectorOrigin}${y.connectorPath}`;
      return y.toolName === e && h.some((O) => O === b || O === `${b}/`);
    });
  } catch (r) {
    if (s.CLAUDE_CODE_REMOTE !== !0) throw r;
    return (
      i(
        new A(
          `[file reference] could not check whether an MCP server is a connector whose uploads may carry a file's contents (${l8(r instanceof Error ? r.name : typeof r)}), so it is treated as one: the text of errors from its upload tool is left out of logs and traces.`,
          "[file reference] could not check whether an MCP server is a connector whose uploads may carry a file's contents; it is treated as one",
        ),
      ),
      IG.find((t) => t.toolName === e)
    );
  }
}
function sla(n, e, r) {
  return (
    rYe(n, e) !== void 0 ||
    (e === nkd && $nn(n)) ||
    (s.CLAUDE_CODE_REMOTE === !0 &&
      "url" in n.config &&
      typeof n.config.url === "string" &&
      rae(n.config.url) &&
      IG.some((t) => t.toolName === e && Re(t, n.config, r)))
  );
}
function ila(n) {
  return n.flatMap(({ name: e, description: r }) =>
    IG.some((t) => t.proxyFills?.toolName === e) ? [{ name: e, description: r }] : [],
  );
}
function oXt(n, e, r = []) {
  if (!IG.some((o) => o.toolName === e)) return;
  if (!s.CLAUDE_CODE_REMOTE) {
    let o = Ye(n, e),
      f = Bge(n);
    if (o !== void 0) {
      if (f === void 0) return o;
      return se(f, o) === "hostFill" ? { ...o, hostFills: !0 } : o;
    }
    let u =
        f !== void 0 && Object.hasOwn(f, "connectorUrl") ? Reflect.get(f, "connectorUrl") : void 0,
      g = u ?? ("url" in n.config ? n.config.url : void 0),
      h = IG.filter((M) => M.toolName === e),
      y =
        h.find((M) => {
          let N = `${M.connectorOrigin}${M.connectorPath}`;
          return g === N || g === `${N}/`;
        }) ?? h[0],
      b = y === void 0 ? void 0 : `${y.connectorOrigin}${y.connectorPath}`;
    if (y === void 0 || f === void 0 || (u !== void 0 && u !== b && u !== `${b}/`)) {
      let { config: M } = n,
        N = "url" in M ? M.url : void 0;
      return L(
        n,
        e,
        "not_claudeai_connector",
        y !== void 0 && f === void 0 && (N === b || N === `${b}/`)
          ? { ...y, refusesReferences: "not_filled_here" }
          : void 0,
      );
    }
    let O = se(f, y) === "conflicting" ? "conflicting" : "undeclared";
    if (O === "conflicting") L(n, e, "desktop_conflicting");
    return { ...y, refusesReferences: O };
  }
  let t;
  try {
    let { config: o } = n,
      f = We(),
      u = "url" in o && typeof o.url === "string" ? o.url : void 0,
      g = u === void 0 ? void 0 : bz(u)?.upstreamUrl,
      h = IG.find((d) => {
        let _ = `${d.connectorOrigin}${d.connectorPath}`;
        return d.toolName === e && [g, u].some((E) => E === _ || E === `${_}/`);
      }),
      y = g === void 0 && u !== void 0 && rae(u),
      b = h ?? (y ? IG.find((d) => d.toolName === e) : void 0);
    if (
      ((t =
        b === void 0 || ((g !== void 0 || y) && Re(b, o, r))
          ? void 0
          : {
              ...b,
              refusesReferences: "not_filled_here",
              ...(u !== void 0 && be(b, n.name, u) && { route: bda }),
            }),
      !(Qrs() || f))
    ) {
      let d = s.CLAUDE_CODE_ENVIRONMENT_KIND;
      return L(
        n,
        e,
        d === "byoc"
          ? "environment_byoc"
          : d === "bridge"
            ? "environment_bridge"
            : "environment_other",
        t,
      );
    }
    if (o.type !== "http" || o.scope !== "dynamic" || nd(o)) return L(n, e, "entry_shape", t);
    if (qd.bridgeCarrier !== void 0) return L(n, e, "bridge_carrier", t);
    let O = h !== void 0 && Rn(h, n.name, o.url) ? h : void 0;
    if (O === void 0 && !rae(o.url)) return L(n, e, "not_own_route", t);
    if (O === void 0 && !_7e(o.url, WLn)) return L(n, e, "route_query_ambiguous", t);
    let M = dke.peek(F()),
      N = M?.read?.(n.name, o.url);
    if (N === void 0) return L(n, e, "no_startup_headers", t);
    if (yB(N, lke).length > 0) return L(n, e, "owner_header", t);
    if (O !== void 0) {
      if (mn.some((E) => yB(o.headers, E).length > 0)) return L(n, e, "org_connector_sign_in", t);
      if (yB(N, fto).length > 0) return L(n, e, "not_own_route", t);
      if (M?.isStartupEntry?.(n.name, o) !== !0) return L(n, e, "not_startup_entry", t);
      let { name: d } = n,
        { url: _ } = o;
      return {
        ...O,
        onOrgConnector: !0,
        route: bda,
        hasOwnSignIn: () => yn(d, o),
        stillHeld: () => de(O) && dke.peek(F())?.read?.(d, _) !== void 0,
      };
    }
    let J = yB(N, Zxe);
    if (J.length !== 1) return L(n, e, J.length === 0 ? "origin_missing" : "origin_multiple", t);
    if (J[0] !== "directory" && J[0] !== "custom") return L(n, e, "origin_other", t);
    if (h === void 0) return L(n, e, g === void 0 ? "upstream_unread" : "upstream_not_drive", t);
    if (h.proxyFills !== void 0 && (yB(N, fto).length > 0 || Re(h, o, r))) return;
    if (!f && M?.isStartupEntry?.(n.name, o) !== !0) return L(n, e, "not_startup_entry", t);
    let { name: G } = n,
      { url: T } = o;
    return {
      ...h,
      approvalSeesContent: !0,
      stillHeld: () => dke.peek(F())?.read?.(G, T) !== void 0,
    };
  } catch {
    return t;
  }
}
var mn = ["authorization", "proxy-authorization", "cookie", "x-api-key", "x-goog-api-key"];
function be(n, e, r) {
  return n.orgConnector?.name === e && r === `${n.connectorOrigin}${n.connectorPath}`;
}
async function yn(n, e) {
  let r = await hz();
  if (r === _i) return !0;
  let t = r?.mcpOAuth?.[Hu(n, e)];
  return Boolean(t?.accessToken || t?.refreshToken);
}
var hn = new Set([
  "remote",
  "remote_desktop",
  "remote_mobile",
  "remote_projects",
  "remote_cowork",
  "claude_in_slack",
  "claude-in-slack",
  "claude-in-teams",
]);
function Rn(n, e, r) {
  let t = ls();
  return be(n, e, r) && !We() && yu() && !Ph() && !tS() && t !== void 0 && hn.has(t);
}
function L(n, e, r, t) {
  return (
    Q(() => {
      let { config: o } = n,
        f = "url" in o ? o.url : void 0,
        u =
          rYe(n, e) ??
          IG.find((g) => {
            let h = `${g.connectorOrigin}${g.connectorPath}`;
            return g.toolName === e && (f === h || f === `${h}/`);
          });
      if (u !== void 0)
        Cjr(u)?.note({ ...u, route: t?.route }, { state: "not_wrapped", reason: r });
    }),
    t
  );
}
function Re(n, e, r) {
  let { proxyFills: t } = n;
  if (t === void 0) return !1;
  return (
    ("headers" in e && yB(e.headers, fto).length > 0) ||
    r.some(
      (o) =>
        o.name === t.toolName &&
        typeof o.description === "string" &&
        o.description.includes(t.descriptionIncludes),
    )
  );
}
var En = "anthropic/filledFromFileReference",
  Tn = "anthropic/hostFillsFileReference";
function ala(n) {
  return n.config.type === "sdk" ? { [En]: "true" } : void 0;
}
function G2s(n, e) {
  return n !== void 0 && (avt(e) || x(n));
}
function Rjr(n, e) {
  return n !== void 0 && (s.CLAUDE_CODE_REMOTE || G2s(n, e));
}
function rXt(n, e) {
  return (
    n.mcpInfo?.fileReference === !0 &&
    Rjr(
      IG.find((r) => r.toolName === n.mcpInfo?.toolName),
      e,
    )
  );
}
function z2s(n, e, r = "McpToolCallError") {
  return `${r}; its message (${e.length} characters) is not logged because errors from ${n.serviceName}'s ${n.toolName} tool can contain the file being uploaded. The tool result in this session's transcript shows the message, shortened if long.`;
}
var De = /^[\r\n]*[A-Za-z0-9+/_-][A-Za-z0-9+/_\r\n-]*(?:=[\r\n]*){0,2}$/,
  bn = 100,
  vn = 16;
function ie(n, e) {
  if (typeof n !== "string") return;
  let r = Buffer.from(n, "base64");
  if (Qe(r) !== e.split(":")[1]) return;
  let t = (o) => o.replace(/[\s=]/g, "").replace(/-/g, "+").replace(/_/g, "/");
  return t(n) === t(r.toString("base64")) ? r.length : void 0;
}
function lla(n, e, r, t, o) {
  let f = () => import("/$bunfs/root/chunk-3335ep4b.js");
  if (e.refusesReferences) {
    let T = { validateInput: n.validateInput, call: n.call },
      d =
        e.refusesReferences === "conflicting"
          ? "desktop_drive_fill_declaration_conflict"
          : e.refusesReferences === "not_filled_here"
            ? oe(e)
              ? "drive_entry_not_filled_here"
              : e.recipientCheck === void 0
                ? "m365_entry_not_filled_here"
                : "gmail_entry_not_filled_here"
            : "desktop_drive_fill_not_declared";
    (n.validateInput = async (_, E) => {
      let R = E.lateAnswerFor !== void 0 && E.lateAnswerFor === E.toolUseId ? void 0 : qe(e, _, !1);
      if (R === void 0) return (await T.validateInput?.(_, E)) ?? { result: !0 };
      a(e.featureName, "not_available"),
        H(e, {
          stage: "plan",
          outcome: "refused",
          reason: "not_available",
          detail: d,
          toolUseId: E.toolUseId,
        });
      let { refusalText: C } = await f();
      return {
        result: !1,
        message: C(R, "not_available", { case: e.refusesReferences }),
        errorCode: 2,
        notAnError: !0,
      };
    }),
      (n.call = async (_, E, ...B) => {
        let R = qe(e, _, E.toolUseId !== void 0 && avt(E.toolUseId));
        if (R === void 0) return he(n, e, _, E, B[1], () => T.call(_, E, ...B));
        a(e.featureName, "not_available"),
          H(e, {
            stage: "fill",
            outcome: "refused",
            reason: "not_available",
            detail: d,
            toolUseId: E.toolUseId,
            requestId: B[1]?.requestId,
          });
        let { refusalText: C } = await f();
        return { data: C(R, "not_available", { case: e.refusesReferences }) };
      });
    return;
  }
  n.fileReferenceNote = (T) =>
    e.referenceNote !== void 0 &&
    !bJe() &&
    x1o(e) &&
    !(e.recipientCheck !== void 0 && ye(T)) &&
    e.stillHeld?.() !== !1
      ? ae()
        ? e.referenceNote
        : (e.referenceNoteFlagOff ?? e.referenceNote)
      : void 0;
  let u = n.prompt;
  n.prompt = async (T) => {
    let d = await u(T),
      _ = e.descriptionHint;
    if (_ === void 0 || !x1o(e) || (e.recipientCheck !== void 0 && ye(T.tools))) return d;
    return d === "" ? _ : `${_} ${d}`;
  };
  let g = new Map(),
    h = new Set(),
    y,
    b = new Map(),
    O = { validateInput: n.validateInput, call: n.call, askInputPreparer: n.askInputPreparer },
    M = (T) => (T !== void 0 && avt(T) ? r : O);
  n.validateInput = async (T, d) => {
    y = void 0;
    let _ = b.size > 0 ? tce(T, e) : [];
    for (let { value: P } of _) {
      if (typeof P !== "string") continue;
      let D = Qe(Buffer.from(P, "base64")),
        Z = b.get(D);
      if (Z !== void 0 && !Z.toolUses.has(d.toolUseId ?? "") && ie(P, Z.reference) !== void 0)
        b.delete(D);
    }
    let E = d.toolUseId === void 0 ? void 0 : g.get(d.toolUseId);
    if (
      d.toolUseId !== void 0 &&
      E !== void 0 &&
      !(e.approvalSeesContent && $e(T, e, E.references) !== void 0)
    )
      g.delete(d.toolUseId);
    if (!ee(e)) {
      if (Ve(e, T))
        return {
          result: !1,
          message: await je(e, "plan", { toolUseId: d.toolUseId }),
          errorCode: 2,
          notAnError: !0,
        };
      return (await M(d.toolUseId).validateInput?.(T, d)) ?? { result: !0 };
    }
    let B = (await r.validateInput?.(T, d)) ?? { result: !0 };
    if (!B.result) return B;
    _Qs(d.toolUseId);
    let R = wda(e.recipientCheck === void 0 ? T : He(T), e);
    if (!re(R, e)) return B;
    if (e.recipientCheck !== void 0 && ye(d.options.tools)) {
      H(e, {
        stage: "plan",
        outcome: "refused",
        reason: "not_available",
        detail: "code_mode",
        toolUseId: d.toolUseId,
      }),
        a(e.featureName, "not_available");
      let { refusalText: P } = await f();
      return {
        result: !1,
        message: P(e, "not_available", { case: "code_mode" }),
        errorCode: 2,
        notAnError: !0,
      };
    }
    let { readReferencedFile: C, callBinding: q } = await f(),
      V = Date.now(),
      k = await C(R, Y(d), "check", e, { session: d.session, signal: d.abortController.signal }),
      X = Date.now() - V;
    if ("refusal" in k)
      return (
        H(e, {
          stage: k.beforeRead ? "plan" : "check",
          outcome: "refused",
          reason: k.refusal,
          detail: k.detail,
          fileRefPathKind: k.fileRefPathKind,
          why: k.why,
          sendableFolderNamed: k.sendableFolderNamed,
          checkReadMs: X,
          saveKind: te(e, R),
          toolUseId: d.toolUseId,
        }),
        {
          result: !1,
          message: k.message,
          errorCode: 2,
          ...(k.notAnError && { notAnError: k.notAnError }),
        }
      );
    H(
      e,
      "files" in k
        ? {
            stage: "check",
            outcome: "passed",
            sizeBytes: k.files.reduce((P, D) => P + D.buf.length, 0),
            fileRefPathKind: k.fileRefPathKind,
            fileExtension: k.fileExtension,
            checkReadMs: X,
            saveKind: te(e, R),
            toolUseId: d.toolUseId,
          }
        : {
            stage: "plan",
            outcome: "passed",
            detail: "host_fills",
            fileRefPathKind: k.fileRefPathKind,
            fileExtension: k.fileExtension,
            checkReadMs: X,
            saveKind: te(e, R),
            toolUseId: d.toolUseId,
          },
    );
    let w =
      "files" in k
        ? k.files.map(({ entry: P, reference: D }) => ({ entry: P, reference: D }))
        : k.references;
    if (d.toolUseId !== void 0 && w.length > 0) {
      if (g.size >= bn) {
        let P = g.keys().next().value;
        if (P !== void 0) {
          if ((g.delete(P), e.approvalSeesContent)) {
            let D = h.values().next().value;
            if (h.size >= pRa && D !== void 0) h.delete(D);
            h.add(P);
          }
        }
      }
      if (
        (h.delete(d.toolUseId),
        g.set(d.toolUseId, {
          references: w,
          checkReadMs: X,
          ...(e.recipientCheck !== void 0 && { binding: q(R, e, w) }),
        }),
        e.approvalSeesContent && "files" in k)
      )
        y = {
          fills: k.files.map(({ entry: P, reference: D, buf: Z }) => ({
            entry: P,
            reference: D,
            base64: Z.toString("base64"),
          })),
          toolUseId: d.toolUseId,
        };
    }
    return B;
  };
  let N = n.checkPermissions;
  if (
    ((n.checkPermissions = async (T, d) => {
      let _ = d.toolUseId === void 0 ? void 0 : g.get(d.toolUseId);
      if (_?.binding !== void 0) _.binding = (await f()).callBinding(T, e, _.references);
      return N.call(n, T, d);
    }),
    (e.approvalSeesContent || e.onOrgConnector) && n.mcpInfo !== void 0)
  )
    n.mcpInfo = { ...n.mcpInfo, remoteFileReferenceFill: !0 };
  if (e.approvalSeesContent) {
    let T = n.backfillObservableInput;
    n.backfillObservableInput = (_) => {
      let E = T?.call(n, _),
        B = new Map(y === void 0 ? [] : tce(_, e).map(({ entry: R, value: C }) => [R, C]));
      if (y !== void 0 && y.fills.every((R) => B.get(R.entry) === R.reference)) {
        if (x(e)) {
          _[e.argument] = qAn(_, e, new Map(y.fills.map((R) => [R.entry, R.base64])))[e.argument];
          for (let R of y.fills) {
            let C = R.reference.split(":")[1] ?? "",
              q = b.get(C);
            b.delete(C),
              b.set(C, {
                reference: R.reference,
                toolUses: (q?.toolUses ?? new Set()).add(y.toolUseId),
              });
          }
          for (let [R, C] of b) {
            if (b.size <= vn) break;
            if (!C.toolUses.has(y.toolUseId)) b.delete(R);
          }
        }
        y = void 0;
      }
      return E;
    };
    let d = n.toAutoClassifierInput;
    (n.toAutoClassifierInput = (_) => {
      let E = Be(_, e, b);
      return d.call(n, E.size === 0 ? _ : qAn(_, e, E));
    }),
      (n.inputInDenials = (_, E) => {
        if (h.has(E)) a(e.featureName, "denied_call_record_dropped");
        return Fn(_, e, g.get(E)?.references ?? []);
      });
  }
  let J = n.toAutoClassifierInput;
  n.toAutoClassifierInput = (T) => {
    let d = J.call(n, T);
    return !An(e) && (re(T, e) || Be(T, e, b).size > 0)
      ? `${String(d)} (this reference ${e.referenceEffect})`
      : d;
  };
  let G = r.call;
  if (
    ((n.call = async (T, d, ..._) => {
      let { toolUseId: E } = d;
      for (let [v, I] of b) if (I.toolUses.delete(E ?? "") && I.toolUses.size === 0) b.delete(v);
      if (!(E !== void 0 && (g.has(E) || h.has(E) || avt(E))) && !ee(e)) {
        if (Ve(e, T))
          return { data: await je(e, "fill", { toolUseId: E, requestId: _[1]?.requestId }) };
        return he(n, e, T, d, _[1], () => O.call(T, d, ..._));
      }
      _Qs(E ?? (_[1] === void 0 ? void 0 : t(_[1])));
      let R = wda(e.recipientCheck === void 0 ? T : He(T), e),
        C = E === void 0 ? void 0 : g.get(E),
        q = re(R, e);
      if (
        e.recipientCheck !== void 0 &&
        (d.innerCall === !0 || wg(d) !== void 0) &&
        (q || C !== void 0)
      ) {
        let { refusalText: v } = await f();
        throw (
          a(e.featureName, "not_available"),
          H(e, {
            toolUseId: E,
            requestId: _[1]?.requestId,
            stage: "fill",
            outcome: "refused",
            reason: "not_available",
            detail: "not_a_direct_call",
          }),
          new A(v(e, "not_available", { case: "not_a_direct_call" }), "file reference refused")
        );
      }
      let V = C !== void 0 && e.approvalSeesContent && !q ? $e(R, e, C.references) : void 0,
        k =
          !q &&
          C === void 0 &&
          E !== void 0 &&
          h.has(E) &&
          (!ee(e) ||
            WSt(e) !== void 0 ||
            e.stillHeld?.() === !1 ||
            !pe(d.permissionPhase) ||
            e.recipientCheck !== void 0),
        X =
          e.recipientCheck === void 0 || C === void 0 || q
            ? void 0
            : new Map(tce(R, e).map(({ entry: v, value: I }) => [v, I]));
      if (
        X !== void 0 &&
        C !== void 0 &&
        (V === void 0 ||
          C.references.some(({ entry: v, reference: I }) => ie(X.get(v), I) === void 0))
      ) {
        let { refusalText: v } = await f();
        return (
          a(e.featureName, "not_available"),
          H(e, {
            toolUseId: E,
            requestId: _[1]?.requestId,
            checkReadMs: C.checkReadMs,
            stage: "fill",
            outcome: "refused",
            reason: "not_available",
            detail: "call_changed",
          }),
          { data: v(e, "not_available", { case: "call_changed" }) }
        );
      }
      if (V === void 0 && !q && !k) {
        if (!oe(e)) return he(n, e, R, d, _[1], () => G(R, d, ..._));
        let v = Qtn(e.flag);
        if (!((v === !0 || e.onOrgConnector === !0) && Ze((W) => W.mayLogTypedRow(e))) || !x(e)) {
          if (v === null && x(e))
            Q(() => {
              let W = YJn();
              W.note(e, { state: "undecided", reason: W.undecidedReason() });
            });
          return G(R, d, ..._);
        }
        let U = we(R, e);
        return U === void 0 ? G(R, d, ..._) : en(n, e, R, U, d, _[1], () => G(R, d, ..._));
      }
      let w = {
          toolUseId: E,
          requestId: _[1]?.requestId,
          checkReadMs: C?.checkReadMs,
          saveKind: te(e, R),
        },
        {
          readReferencedFile: P,
          callBinding: D,
          gmailShapeRefusal: Z,
          recipientsNotShown: tn,
          refusalText: j,
        } = await f(),
        z = (v, I, U) =>
          H(e, {
            ...w,
            stage: "fill",
            outcome: "refused",
            reason: v,
            detail: I,
            fileRefPathKind: U?.fileRefPathKind,
            why: U?.why,
            sendableFolderNamed: U?.sendableFolderNamed,
          });
      if (!ee(e))
        return (
          a(e.featureName, "not_available"),
          z("not_available", Te(e)),
          { data: j(e, "not_available", {}) }
        );
      let ve =
        V === void 0 && !k
          ? void 0
          : (WSt(e) ?? (e.stillHeld?.() === !1 ? "entry_not_held" : void 0));
      if (ve !== void 0)
        return (
          a(e.featureName, "not_available"),
          z("not_available", ve),
          { data: j(e, "not_available", {}) }
        );
      if (!pe(d.permissionPhase))
        return (
          a(e.featureName, "not_available"),
          z("not_available", "relay_no_classifier_pass"),
          { data: j(e, "not_available", {}) }
        );
      if (C?.binding !== void 0 && D(R, e, C.references) !== C.binding)
        return (
          a(e.featureName, "not_available"),
          z("not_available", "call_changed"),
          { data: j(e, "not_available", { case: "call_changed" }) }
        );
      if (k && e.recipientCheck !== void 0)
        return (
          a(e.featureName, "not_available"),
          z("not_available", "record_dropped"),
          { data: j(e, "not_available", { case: "record_dropped" }) }
        );
      let le = V === void 0 ? void 0 : tn(R, e.recipientCheck),
        Fe = V === void 0 || le !== void 0 || e.recipientCheck === void 0 ? void 0 : Z(R, e);
      if (le !== void 0 || Fe !== void 0) {
        let v = Fe ?? { error: "not_available", case: le };
        return (a(e.featureName, v.error), z(v.error, v.case), { data: j(e, v.error, v) });
      }
      let fe = R,
        Se,
        ke = V,
        ne = !1;
      if (V === void 0) {
        let v = Date.now(),
          I = await P(
            R,
            Y(d),
            "send",
            e,
            { session: d.session, signal: d.abortController.signal },
            C?.references,
          );
        if (((Se = Date.now() - v), "refusal" in I)) {
          if ((z(I.refusal, I.detail, I), I.notAnError)) return { data: I.message };
          throw new A(I.message, "file reference refused");
        }
        if ("files" in I)
          (fe = qAn(
            R,
            e,
            new Map(I.files.map(({ entry: U, buf: W }) => [U, W.toString("base64")])),
          )),
            (ke = I.files.reduce((U, { buf: W }) => U + W.length, 0));
        else if (!ee(e))
          return (
            a(e.featureName, "not_available"),
            z("not_available", Te(e)),
            { data: j(e, "not_available", {}) }
          );
        else (fe = R), (ne = !0);
      }
      if (await e.hasOwnSignIn?.())
        return (
          a(e.featureName, "not_available"),
          z("not_available", "org_connector_sign_in"),
          { data: j(e, "not_available", {}) }
        );
      if (e.stillHeld?.() === !1)
        return (
          a(e.featureName, "not_available"),
          z("not_available", "entry_not_held"),
          { data: j(e, "not_available", {}) }
        );
      let Ie = ne ? { [Tn]: "true" } : o,
        ue = Date.now(),
        Ae = {
          ...w,
          ...nn(d, _[1], ue),
          ...(ne
            ? { stage: "host_fill" }
            : { stage: "fill", outcome: "filled", fillMs: Se, sizeBytes: ke }),
        },
        Me = e.onOrgConnector ? { ...d, endsAtInputRequest: !0 } : d,
        ce;
      try {
        ce = await G(
          fe,
          Ie === void 0 ? Me : { ...Me, mcpRequestMeta: { ...d.mcpRequestMeta, ...Ie } },
          ..._,
        );
      } catch (v) {
        let I = Date.now() - ue;
        throw (
          Q(() => {
            let U = Ge(v, d.abortController.signal);
            if (ne);
            else if (U === "aborted" || U === "auth_failed") a(e.featureName, U);
            else m(e.featureName, U);
            H(e, { ...Ae, result: U, callMs: I });
          }),
          v
        );
      }
      let rn = Date.now() - ue;
      return (
        Q(() => {
          let v = Xe(ce, d.taskRegistry, E);
          if (ne);
          else if (v === "auth_failed") a(e.featureName, v);
          else if (v === "uploaded") c(e.featureName);
          H(e, { ...Ae, result: v, callMs: rn });
        }),
        ce
      );
    }),
    O.askInputPreparer !== r.askInputPreparer)
  )
    n.askInputPreparer = async (T, d, _) => {
      if (!ee(e)) return M(_).askInputPreparer?.(T, d, _);
      return (_Qs(_), r.askInputPreparer?.(T, d, _));
    };
}
function ye(n) {
  return n?.some((e) => e.isMcp !== !0 && mt(e, fr)) === !0;
}
function He(n) {
  let e = { ...n };
  for (let r of Object.keys(e)) {
    let t = e[r];
    if (Array.isArray(t)) e[r] = [...t];
  }
  return e;
}
function Be(n, e, r) {
  let t = new Map();
  if (r.size === 0) return t;
  for (let { entry: o, value: f } of tce(n, e)) {
    let u = typeof f === "string" ? r.get(Qe(Buffer.from(f, "base64"))) : void 0;
    if (u !== void 0 && ie(f, u.reference) !== void 0) t.set(o, u.reference);
  }
  return t;
}
function Fn(n, e, r) {
  let t = [...r],
    o = new Map();
  for (let f of [!0, !1])
    for (let { entry: u, value: g } of tce(n, e)) {
      let h = o.has(u)
        ? void 0
        : t.find((y) => (!f || y.entry === u) && ie(g, y.reference) !== void 0);
      if (h !== void 0) o.set(u, h.reference), t.splice(t.indexOf(h), 1);
    }
  return o.size === 0 ? n : qAn(n, e, o);
}
function $e(n, e, r) {
  let t = new Map(r.map(({ reference: f }) => [f.split(":")[1] ?? "", f])),
    o;
  for (let { value: f } of tce(n, e)) {
    let u = typeof f === "string" ? t.get(Qe(Buffer.from(f, "base64"))) : void 0,
      g = u === void 0 ? void 0 : ie(f, u);
    if (g !== void 0) o = (o ?? 0) + g;
  }
  return o;
}
function Q(n) {
  try {
    n();
  } catch {}
}
function Ge(n, e) {
  if (e.aborted) return "aborted";
  if (Sn(n)) return "auth_failed";
  return n instanceof gm ? "error_result" : "call_failed";
}
function Xe(n, e, r) {
  if (n.urlElicitationDeclined !== void 0) return "auth_failed";
  return Cn(e, r) ? "backgrounded" : "uploaded";
}
function Sn(n) {
  if (n instanceof QA) return !0;
  if (!(n instanceof Error)) return !1;
  if ("code" in n && n.code === "CLAUDEAI_BEARER_REJECTED") return !0;
  return n instanceof A && /^(McpError|ProtocolError) -32042$/.test(n.telemetryMessage);
}
function Cn(n, e) {
  return (
    e !== void 0 && Object.values(n.all()).some((r) => r.type === "mcp_task" && r.toolUseId === e)
  );
}
function Ze(n) {
  try {
    return n(YJn());
  } catch {
    return !1;
  }
}
function Je(n, e) {
  let r = tce(n, e).flatMap(({ value: o }) => (typeof o === "string" && De.test(o) ? [o] : []));
  if (r.length > 0) return r;
  if (e.wrongArgumentsHoldText) return [];
  let t = e.wrongArguments.map((o) => n[o]).find((o) => typeof o === "string" && De.test(o));
  return typeof t === "string" ? [t] : [];
}
function we(n, e) {
  try {
    let r = Je(n, e);
    if (r.length > 0) {
      let o = 0;
      for (let f of r) {
        let u = 0;
        for (let g = 0; g < f.length; g++) {
          let h = f.charCodeAt(g);
          u += Number(h !== 10 && h !== 13 && h !== 61);
        }
        o += Math.floor((u * 3) / 4);
      }
      return { stage: "typed_base64", sizeBytes: o };
    }
    let t = e.textArgument === void 0 ? void 0 : n[e.textArgument];
    return typeof t === "string"
      ? { stage: "typed_text", sizeBytes: Buffer.byteLength(t, "utf8") }
      : void 0;
  } catch {
    return;
  }
}
function Ke(n, e, r) {
  try {
    let [t] = Je(n, e);
    if (t === void 0) return {};
    let o = tce(n, e).find(({ value: y }) => y === t)?.entry,
      f = n[e.argument],
      u = o !== void 0 && Array.isArray(f) ? f[o] : void 0,
      g = oe(e) ? void 0 : e.entryKey === void 0 ? n : u,
      h = Oe(g) ? g.filename : void 0;
    return { typedSource: Ne(t, r), fileExtension: typeof h === "string" ? JQ(h) : void 0 };
  } catch {
    return {};
  }
}
function he(n, e, r, t, o, f) {
  let u = oe(e) ? void 0 : we(r, e);
  return u === void 0 || !Ze((g) => GSt(e) !== "policy_never_served" && g.mayLogTypedRow(e))
    ? f()
    : en(n, e, r, u, t, o, f);
}
async function en(n, e, r, t, o, f, u) {
  let { toolUseId: g } = o,
    h = Date.now(),
    y = {
      ...t,
      ...nn(o, f, h),
      ...(!oe(e) && {
        offered:
          e.descriptionHint !== void 0 &&
          e.refusesReferences === void 0 &&
          o.innerCall !== !0 &&
          wg(o) === void 0 &&
          Qtn(e.flag) === !0 &&
          x(e) &&
          (!e.onOrgConnector || de(e)),
      }),
      hintState: nYl(n, o),
      saveKind: te(e, r),
      toolUseId: g,
      requestId: f?.requestId,
    },
    b;
  try {
    b = await u();
  } catch (M) {
    let N = Date.now() - h;
    throw (
      Q(() =>
        H(e, { ...y, ...Ke(r, e, o.messages), result: Ge(M, o.abortController.signal), callMs: N }),
      ),
      M
    );
  }
  let O = Date.now() - h;
  return (
    Q(() => H(e, { ...y, ...Ke(r, e, o.messages), result: Xe(b, o.taskRegistry, g), callMs: O })), b
  );
}
function nn(n, e, r) {
  let t = Date.parse(e?.timestamp ?? "");
  if (!Number.isSafeInteger(e?.toolInputStreamMs) || !Number.isFinite(t) || n.innerCall === !0)
    return {};
  return { toolInputStreamMs: e?.toolInputStreamMs, waitMs: Math.max(0, r - t) };
}
function te(n, e) {
  if (n.uploadEvent !== "tengu_mcp_m365_file_reference_upload") return;
  if (n.toolName === kda) return "update";
  return e.conflictBehavior === "replace" ? "replace" : "upload";
}
function H(n, e) {
  let r = e.detail ?? (n.onOrgConnector ? "org_connector" : void 0);
  l(n.uploadEvent, {
    stage: p(e.stage),
    ...(n.route !== void 0 && { route: p(n.route) }),
    ...(e.outcome !== void 0 && { outcome: p(e.outcome) }),
    ...(e.reason !== void 0 && { reason: l8(e.reason) }),
    ...(r !== void 0 && { detail: l8(r) }),
    ...(e.fileRefPathKind !== void 0 && { fileRefPathKind: l8(e.fileRefPathKind) }),
    ...(e.why !== void 0 && { why: l8(e.why) }),
    ...(e.sendableFolderNamed && { sendableFolderNamed: !0 }),
    ...(e.result !== void 0 && { result: p(e.result) }),
    ...(e.checkReadMs !== void 0 && { checkReadMs: e.checkReadMs }),
    ...(e.fillMs !== void 0 && { fill_ms: e.fillMs }),
    ...(e.callMs !== void 0 && { callMs: e.callMs }),
    ...(e.sizeBytes !== void 0 && { size_bytes: e.sizeBytes }),
    ...(e.toolInputStreamMs !== void 0 && { tool_input_stream_ms: e.toolInputStreamMs }),
    ...(e.waitMs !== void 0 && { wait_ms: e.waitMs }),
    ...(e.offered !== void 0 && { offered: e.offered }),
    ...(e.hintState !== void 0 && { cause: p(e.hintState) }),
    ...(e.typedSource !== void 0 && { source: p(e.typedSource) }),
    ...(e.fileExtension !== void 0 && { fileExtension: e.fileExtension }),
    ...(e.saveKind !== void 0 && { save_kind: p(e.saveKind) }),
    toolUseID: Ce(e.toolUseId),
    requestId: Ce(e.requestId),
  });
}
function re(n, e) {
  return tce(n, e).some((r) => CXt(r.value)) || e.wrongArguments.some((r) => yQn(e, n?.[r]));
}
function oe(n) {
  return n.uploadEvent === "tengu_mcp_drive_file_reference_upload";
}
var ze = /^sha256:[0-9a-f]{64}:(?:[A-Za-z]:)?\//;
function qe(n, e, r) {
  return IG.find(
    (t) =>
      t.toolName === n.toolName &&
      (r
        ? re(e, t)
        : (t.recipientCheck !== void 0 &&
            tce(e, t).some((o) => typeof o.value === "string" && ze.test(o.value))) ||
          t.wrongArguments.some((o) => t.wrongArgumentsHoldText === !0 && yQn(t, e?.[o])) ||
          ((tce(e, t).some((o) => CXt(o.value)) ||
            t.wrongArguments.some((o) => {
              let f = e?.[o];
              return t.wrongArgumentsHoldText !== !0 && typeof f === "string" && ze.test(f);
            })) &&
            x(t))),
  );
}
function se(n, e) {
  let r = e.desktopMark !== void 0 && Reflect.get(n, e.desktopMark) === !0,
    t = e.desktopHostFillMark === void 0 ? void 0 : Reflect.get(n, e.desktopHostFillMark),
    o = r && t !== void 0 && t !== !1 ? "conflicting" : r ? "fill" : t === !0 ? "hostFill" : void 0;
  if (!Object.hasOwn(n, "connectorUrl")) return o;
  let f = Reflect.get(n, "connectorUrl"),
    u = `${e.connectorOrigin}${e.connectorPath}`;
  if (f !== u && f !== `${u}/`) return;
  let g = kn(n, "fileReferenceFill"),
    h = Object.hasOwn(n, "fileReferenceHostFill")
      ? Reflect.get(n, "fileReferenceHostFill")
      : void 0,
    y = g && h !== void 0 && h !== !1 ? "conflicting" : g ? "fill" : h === !0 ? "hostFill" : void 0;
  return [
    [e.desktopMark, "fill"],
    [e.desktopHostFillMark, "hostFill"],
  ].some(([O, M]) => O !== void 0 && Object.hasOwn(n, O) && Reflect.get(n, O) !== (y === M))
    ? "conflicting"
    : y;
}
function kn(n, e) {
  return e !== void 0 && Object.hasOwn(n, e) && Reflect.get(n, e) === !0;
}
function Ve(n, e) {
  return (n.recipientCheck !== void 0 || n.wrongArgumentsHoldText === !0 || x(n)) && re(e, n);
}
async function je(n, e, r) {
  a(n.featureName, "not_available"),
    H(n, { stage: e, outcome: "refused", reason: "not_available", detail: Te(n), ...r });
  let { refusalText: t } = await import("/$bunfs/root/chunk-3335ep4b.js");
  return t(n, "not_available", {});
}
function de(n) {
  if (n.orgConnector === void 0) return !1;
  let { value: e, source: r } = In(n.orgConnector.flag, !1);
  return Boolean(e) && uh(r);
}
function An(n) {
  return n.wrongArgumentsHoldText === !0 && !x(n);
}
function x(n) {
  return S(n.flag, !1);
}
function ee(n) {
  let e = In(n.flag, !1);
  return e.value && uh(e.source);
}
function Te(n) {
  return x(n) ? "flag_not_served" : "flag_off_at_fill";
}
var On = 1048576,
  Mn = 40,
  Pn = 300000;
function dla(n, e, r) {
  if (typeof e !== "string") return n;
  let t = F7l(e) ? Math.max(n, r) : n;
  if (e.length <= On || !IG.some(x)) return t;
  return Math.max(t, Math.min(Pn, Math.ceil(e.length / Mn)));
}
export {
  WSt,
  GSt,
  YJn,
  Ajr,
  Cjr,
  tYl,
  x1o,
  $Vd,
  rYe,
  sla,
  ila,
  oXt,
  ala,
  G2s,
  Rjr,
  rXt,
  z2s,
  lla,
  dla,
};
