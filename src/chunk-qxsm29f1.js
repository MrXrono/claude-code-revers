// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, ke, K, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Wp } from "/$bunfs/root/chunk-mf6byc4a.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { sEe, xd, Gx, xs, kdt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { rl, lCt } from "/$bunfs/root/chunk-16659z4r.js";
import { Ef, lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { xa, Bvt, Y7r, pyd, $L, eO } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xlt, gm } from "/$bunfs/root/chunk-c06abttg.js";
import { V$, Jt, Hp, bo, tI } from "/$bunfs/root/chunk-146dcaqz.js";
import { aqr, lqr } from "/$bunfs/root/chunk-m1mfp47x.js";
import { tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Bd } from "/$bunfs/root/chunk-n8pccja5.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { Y, CB } from "/$bunfs/root/chunk-t7bdwc06.js";
import { IL } from "/$bunfs/root/chunk-kbbmkpst.js";
import { Av } from "/$bunfs/root/chunk-51v8sggp.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { erd, trd, ino, owa, jKo, DR, lno, dno, lPe } from "/$bunfs/root/chunk-6n4d71ge.js";
import { sn, NFt, $G } from "/$bunfs/root/chunk-xqza341a.js";
import { kno, Nwa, rVo, pne, md } from "/$bunfs/root/chunk-2jxdsqfy.js";
import { vs, tr } from "/$bunfs/root/chunk-w7t30t52.js";
import { dqr, cqr, _od } from "/$bunfs/root/chunk-j806684t.js";
import {
  _B,
  eYs,
  age,
  Vxn,
  Tit,
  RKo,
  lge,
  iQ,
  bqr,
  kqr,
  vod,
  vqr,
  oPe,
  USa,
} from "/$bunfs/root/chunk-f69knbxf.js";
import { wSa, q3s, pod } from "/$bunfs/root/chunk-4jebfyfn.js";
import { Lh } from "/$bunfs/root/chunk-51cgqxjk.js";
import { cod, uod } from "/$bunfs/root/chunk-wvnyfe1a.js";
import { fod } from "/$bunfs/root/chunk-qhc131y4.js";
import { iqr } from "/$bunfs/root/chunk-ymgvezjx.js";
import { wod } from "/$bunfs/root/chunk-0vvhf8em.js";
import { Pbt, hPn } from "/$bunfs/root/chunk-rn28h404.js";
import { ql } from "/$bunfs/root/chunk-pdch4ewv.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function Z(e) {
  for (let r of e) {
    let o = k(r) && typeof r.text === "string" ? tt(r.text, !1) : null;
    if (k(o)) {
      let n = o.type;
      if (o.creatable !== !0 || !k(n) || n.tier !== "core") return;
      return n.title === "Slides" ? "slides" : n.title === "Design" ? "design" : void 0;
    }
  }
  return;
}
function j(e) {
  let r = e.call;
  e.call = async (...o) => {
    let n = await r.apply(e, o),
      [f, d] = o,
      h = n.data;
    try {
      if (!Array.isArray(h) || (k(f) && f.file !== void 0)) return n;
      let u = Z(h);
      if (u === void 0 || dqr() || !cqr(d)) return n;
      return (
        c("artifact_mcp_ask_first", { intent: p(u) }),
        { ...n, data: [{ type: "text", text: _od(u) }, ...h] }
      );
    } catch (u) {
      return (m("artifact_mcp_ask_first", "threw"), i(u), n);
    }
  };
}
var P = { wire: w("mcp_server_tool") },
  et = new Set([
    "bad_entry",
    "input_schema",
    "relative_path",
    "too_many_files",
    "path_rejected",
    "resolves_elsewhere",
    "name_direction",
    "hard_links",
    "not_regular",
    "too_large",
    "too_large_total",
    "input_changed",
    "policy_denied",
    "uploads_off",
    "egress_blocked",
    "essential_traffic",
    "rule_not_applicable",
    "moved",
    "grew",
    "changed",
  ]);
function D(e) {
  try {
    e();
  } catch (r) {
    i(
      Ze(
        H(r),
        "The outcome of an Artifacts MCP publish could not be counted in analytics; the call itself is unaffected",
      ),
    );
  }
}
async function q(e, r, o, n, f) {
  if (!Vxn.has(e)) return n();
  let d;
  D(() => {
    let _ = f?.();
    d = _ && { permissionMode: p(_) };
  });
  let h = e === "create_from_type",
    u = () => ({ is_redeploy: !Tit(e, r()), ...d, ...P }),
    C = performance.now(),
    y;
  try {
    y = await n();
  } catch (_) {
    throw (
      D(() => {
        if (o()) return;
        let b = _ instanceof gm,
          S = b ? aqr(_) : void 0;
        if (h) {
          if (!b) m("artifact_create_from_type", "request_error", { ...G("status", _, C), ...P });
          else if (S === void 0) m("artifact_create_from_type", "mcp_tool_error", P);
          else
            m(
              "artifact_create_from_type",
              S === 404 ? "not_found" : S === 403 ? "denied" : `status_${S}`,
              { status: S, ...P },
            );
          return;
        }
        let g = u();
        if (_ instanceof Xlt)
          m(
            "artifact_publish",
            et.has(_.code) || _.code.startsWith("model_")
              ? `attach_refused_${_.code}`
              : `attach_failed_${_.code}`,
            { ..._.facts, ...g },
          );
        else if (!b) m("artifact_publish", "request_error", { ...G("deploy_status", _, C), ...g });
        else if (S === void 0) m("artifact_publish", "deploy_failed", g);
        else
          m(
            "artifact_publish",
            S === 403
              ? "publish_denied"
              : S === 404 && g.is_redeploy
                ? "slug_gone"
                : "deploy_failed",
            { ...g, deploy_status: S },
          );
      }),
      _
    );
  }
  return (
    D(() => {
      if (iQ(y.data) === null) return;
      if (h) c("artifact_create_from_type", P);
      else c("artifact_publish", u());
    }),
    y
  );
}
function G(e, r, o) {
  let { http_status: n, ...f } = lqr(r, o);
  return n === void 0 ? f : { ...f, [e]: n };
}
var V = new Set(["artifact_tool_off", "org_policy_cache_miss"]),
  cFd = new W(() => ({
    built: new WeakSet(),
    hookAnswerLogged: new WeakSet(),
    laterBuild: { kind: "closed" },
    loginsCompleted: { count: 0, account: null },
  }));
function E() {
  return cFd.of(F().host);
}
function _qd(e) {
  let r = z(e, null),
    o = E();
  if (((o.laterBuild = { kind: "closed" }), r.skip === void 0)) return r.entry;
  if (V.has(r.skip))
    (o.laterBuild = { kind: "waiting", startup: r }),
      (o.loginsCompleted = { count: 0, account: B() });
  return (X(r, e, !1), null);
}
function ySa(e) {
  let r = E(),
    { laterBuild: o } = r;
  if (o.kind === "closed") return null;
  if (!V3s()) return "waiting";
  let n = z(e, o.kind === "built" ? o.entry : null);
  if (n.skip !== void 0 && V.has(n.skip)) return "waiting";
  if (o.kind === "built") return n.entry ?? null;
  if (n.skip !== void 0) return ((r.laterBuild = { kind: "closed" }), X(n, e, !0), null);
  return (
    (r.laterBuild = { kind: "built", entry: n.entry }),
    l("tengu_artifact_mcp_laptop_entry_added_later", {
      startup_reason: p(o.startup.skip),
      startup_part: me(o.startup.part),
    }),
    n.entry
  );
}
function K3s(e, r) {
  let o = E();
  if (e > o.loginsCompleted.count)
    o.loginsCompleted = { count: e, account: r === "as_it_completed" ? B() : null };
}
function V3s() {
  let e = B();
  return e !== null && e === E().loginsCompleted.account;
}
function _Sa() {
  return E().laterBuild.kind !== "closed";
}
function B() {
  try {
    if (!Pbt()) return null;
    let e = hPn();
    if (!e?.accountUuid) return null;
    return `${e.accountUuid}|${e.organizationUuid}`;
  } catch (e) {
    return (i(e), null);
  }
}
function rt(e, r) {
  try {
    return (
      e !== "artifact_tool_off" &&
      !Zn() &&
      ino() &&
      tr(r, { name: Jt }) === null &&
      owa() &&
      jKo() === null
    );
  } catch {
    return !1;
  }
}
function X({ skip: e, part: r, agentCloudSession: o }, { toolPermissionContext: n }, f) {
  let d = r === "growthbook_off" ? "feature_flag_off" : r;
  if (
    (t(`Artifacts MCP server not added: ${e}${d === void 0 ? "" : ` (${d})`}`),
    e === "threw" || (e === "remote_session" && !lu()))
  )
    return;
  switch (e) {
    case "remote_session":
    case "desktop_host":
    case "desktop_share_action":
    case "managed_or_strict_mcp_config":
    case "safe_or_bare_mode":
    case "artifact_tool_off":
    case "artifact_tool_denied":
    case "hook_names_artifact":
      if (!K() && (o === !0 || rt(e, n)))
        dno(() =>
          l("tengu_artifact_mcp_laptop_entry_skipped", {
            reason: p(e),
            cause: me(r),
            after_start: f,
          }),
        );
      return;
    default:
      dno(() => a("artifact_mcp_laptop_entry", e));
  }
}
function z(
  { toolPermissionContext: e, configuredNames: r, fixedServerSet: o, allowedByPolicy: n },
  f,
) {
  try {
    let d = ot(e, r, o);
    if (d.skip !== void 0) return d;
    if (d.stubDir !== void 0) {
      let C = { ...uod(d.stubDir, cod(ke(), e)), scope: "dynamic" };
      if (!n(xs, C)) return { skip: "org_mcp_policy" };
      if (f !== null) return { entry: f };
      let y = sEe(C);
      return (E().built.add(y), { entry: { name: xs, config: y } });
    }
    let h = {
      type: "http",
      url: d.url,
      headers: { "anthropic-beta": Wp },
      scope: "dynamic",
      toolPermissions: {
        ...wSa,
        ...(pne() && q3s),
        ...((s.CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO ||
          (s.CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT && !lu())) &&
          pod),
      },
    };
    if (!n(xs, h)) return { skip: "org_mcp_policy" };
    if (f !== null) return { entry: f };
    let u = sEe(h, {
      firstPartyServer: { id: Gx, allowsFileUpload: () => !J() && n(xs, h) },
      resolveBearerToken: pt,
      withheldBearerRefusal: pne()
        ? "Artifacts request not sent: this session can no longer use Artifacts. A permission rule or policy stops it, or its own token no longer works."
        : "Artifacts request not sent: this session can no longer use Artifacts with its login. In a terminal, check /login, /permissions and /config.",
      requestHeaders: () =>
        ql(Lh(), [
          "X-Frame-Surface",
          "X-Frame-Platform",
          "X-Frame-Client-Version",
          "X-Frame-Session-Id",
          "X-Frame-Claude-Code-Session-Id",
          "X-Frame-Tool-Use-Id",
        ]),
    });
    return (
      E().built.add(u),
      dno(() => c("artifact_mcp_laptop_entry")),
      { entry: { name: xs, config: u } }
    );
  } catch {
    return (dno(() => m("artifact_mcp_laptop_entry", "threw")), { skip: "threw" });
  }
}
function ot(e, r, o) {
  if (jn() || Ef()) return { skip: "remote_session" };
  let n = pne();
  if (n) {
    let y = import.meta.require("/$bunfs/root/chunk-766ga7bd.js");
    if (y.relayIsOnlyRoute() || !y.agentSessionMaySendDirect()) return { skip: "remote_session" };
  }
  if ((rl() || lCt()) && s.CLAUDE_CODE_HOST_GUARDS_ARTIFACTS_MCP !== !0)
    return { skip: "desktop_host" };
  if (iqr()) return { skip: "desktop_share_action" };
  if (o !== null) return { skip: "managed_or_strict_mcp_config", part: o, agentCloudSession: n };
  if (Zn() || or("mcpAutoDiscovered")) return { skip: "safe_or_bare_mode", agentCloudSession: n };
  if (!DR())
    return {
      skip: "artifact_tool_off",
      part: Pbt() ? (lno() ?? (lPe() ? "not_found" : "admin_policy")) : "login",
      agentCloudSession: n,
    };
  let f = vs(e);
  if (tr(e, { name: Jt }, f) !== null)
    return {
      skip: "artifact_tool_denied",
      part:
        tr(
          e,
          { name: Jt },
          f.filter((y) => y.source !== "toolsNarrowing"),
        ) === null
          ? "tools_list"
          : "deny_rule",
      agentCloudSession: n,
    };
  let d = Hp();
  if (d !== null) return r.has(xs) ? { skip: "name_taken" } : { stubDir: d };
  let h = tl("allow_cobalt_plinth");
  if (h !== null) return { skip: `org_policy_${h}` };
  if (!$L()) return { skip: "essential_traffic_or_3p" };
  if (Bvt() !== void 0) return { skip: "dev_frame_override" };
  let u;
  try {
    u = new URL(Y7r());
  } catch {
    return { skip: "base_not_first_party" };
  }
  if (
    u.protocol !== "https:" ||
    u.username !== "" ||
    u.password !== "" ||
    u.pathname !== "/" ||
    u.search !== "" ||
    u.hash !== "" ||
    !vc(u.href)
  )
    return { skip: "base_not_first_party" };
  if (r.has(xs)) return { skip: "name_taken" };
  let { hookNamesBuiltInArtifactTool: C } = import.meta.require("/$bunfs/root/chunk-p4f47rpm.js");
  if (C()) return { skip: "hook_names_artifact", agentCloudSession: n };
  return { url: new URL(kdt, u.origin).href };
}
function _Ko(e) {
  return typeof e === "object" && e !== null && E().built.has(e) && xd(e);
}
function Sqd(e) {
  if (!_Ko(e)) return {};
  return { skipAggregateToolResultBudget: !0 };
}
function wqd(e, r) {
  nt(e, r), at(e, r);
}
function nt(e, r) {
  let o = erd(e, r.mcpInfo?.serverName);
  if (o === void 0) return;
  let { hookAnswerLogged: n } = E();
  if (!n.has(o.config)) n.add(o.config), trd(o);
  wod(o, r);
}
var it = new Set([400, 404, 409, 412, 413, 415]);
function st(e) {
  let r = e.call;
  e.call = async (...o) => {
    try {
      return await r.apply(e, o);
    } catch (n) {
      if (n instanceof gm && it.has(aqr(n))) V$(n, { kind: "advice_to_claude" });
      throw n;
    }
  };
}
function at(e, r) {
  let o = r.mcpInfo?.toolName;
  if (o === void 0 || !(_Ko(e) || eO(e))) return;
  if ((st(r), o === rVo)) {
    j(r);
    return;
  }
  if (o === kno || o === Nwa) {
    fod(r);
    return;
  }
  if (!(Vxn.has(o) || o === RKo)) return;
  if (Vxn.has(o))
    Object.assign(r, {
      preserveToolUseResultInSubagents: !0,
      mcpInfo: { ...r.mcpInfo, publishesArtifact: !0 },
    });
  let n = r.call;
  r.call = async (f, d, h, u, C, y) => {
    let _ = le(),
      { accountEpoch: b, conversationEpoch: S } = _,
      g = await q(
        o,
        () => {
          let A = u?.message?.content,
            M = Array.isArray(A)
              ? A.find((L) => L.type === "tool_use" && L.id === d.toolUseId)
              : void 0;
          return M?.type === "tool_use" ? M.input : f;
        },
        () => d.abortController.signal.aborted,
        () => n.call(r, f, d, h, u, C, y),
        () => Y(d).mode,
      );
    if (o === RKo) {
      try {
        let A = vqr(g.data);
        if (A !== null && k(f) && typeof f.slug === "string" && lge(f.slug) === A)
          oPe.loaded()?.forgetArtifactDeletedThroughMcp(d, A);
      } catch (A) {
        m("artifact_mcp_laptop_publish_row", "forget_threw"), i(A);
      }
      return g;
    }
    let I = le();
    if (I.accountEpoch !== b || I.conversationEpoch !== S) return g;
    let T;
    try {
      T = iQ(g.data);
    } catch (A) {
      return (m("artifact_mcp_laptop_publish_row", "threw"), i(A), g);
    }
    if (T === null) return (a("artifact_mcp_laptop_publish_row", "unlisted"), g);
    NFt(T.slug, vod(g.data));
    let R = $G(sn(T.slug)),
      O = {
        ...g,
        mcpMeta: {
          ...g.mcpMeta,
          url: bo(T),
          title: T.title,
          ...(R !== void 0 && { type: { url: bo({ slug: R, env: T.env }) } }),
        },
      },
      U = _Ko(e);
    if (
      (ct(
        d,
        T,
        o,
        f,
        U,
        bqr(g.data).read === "owner",
        o === age &&
          kqr(g.data) &&
          d.options.tools.some(
            (A) => A.mcpInfo?.serverName === r.mcpInfo?.serverName && A.mcpInfo?.toolName === _B,
          ),
      ),
      !U)
    )
      return O;
    let N = USa.arm;
    if (N === null) {
      if (md()) a("artifact_mcp_laptop_publish_row", "no_wake_arm");
      return O;
    }
    let v = !1;
    try {
      let { title: A, ...M } = T,
        L = k(f) && typeof f.title === "string" ? tI(f.title) : null,
        x = L === null ? M : { ...M, title: L },
        { version: ft, ...Q } = x;
      v = N(d, o === age ? Q : x);
    } catch (A) {
      m("artifact_mcp_laptop_publish_row", "wake_threw"), i(A);
    }
    return v !== !1 && Array.isArray(g.data)
      ? { ...O, data: [...g.data, { type: "text", text: lt[v] }] }
      : O;
  };
}
function ct(e, r, o, n, f, d, h) {
  try {
    le().reservedMints.delete(r.slug);
    let u = le().ownPublishedSlugs,
      C = u.get(r.slug);
    if (!d && C !== void 0) u.set(r.slug, { env: C.env });
    if (f && d && o !== age && o !== eYs && !xa(e.agentContext) && !CB(e) && Av(e.messages))
      u.set(r.slug, { env: r.env, byPerson: !0 });
    let y = Tit(o, n);
    if (y && o !== age && f && !xa(e.agentContext) && !CB(e))
      le().ownCreatedSlugs.set(r.slug, { env: r.env, wrotePage: !0 });
    let _ = oPe.loaded();
    if (_ === null) {
      a("artifact_mcp_laptop_publish_row", "no_writer");
      return;
    }
    let b = _.addOpenedFrameRow(e, r, r.title, { mcpPublished: !0 });
    c("artifact_mcp_laptop_publish_row");
    let S = { slug: r.slug, url: bo(r) },
      g = _.derivePublishContext(e).hasInteractiveUI && e.agentId === void 0,
      { deferredSurface: I } = le();
    if (h) {
      if (g) I.set(r.slug, S);
      return;
    }
    let T = o !== eYs && I.delete(r.slug),
      R = _.surfacePublishedArtifact(e, T || g, S, !y && !T, (O) =>
        _.markFrameOpenOutcome(e, b.rowKey, O),
      );
    if (T && R === "auto_open_skipped_remote_control") I.set(r.slug, S);
  } catch (u) {
    m("artifact_mcp_laptop_publish_row", "threw"), i(u);
  }
}
var uFd = `Once this session's watch on this artifact connects, when the user sends a comment on the artifact to Claude, this session gets a message naming the artifact and the thread. Plain comments, and comments other people send to Claude, do not wake it. Any "wake" field in this answer describes cloud sessions only.`,
  fFd =
    'A wake for this session is registered with the artifact service, or is being registered (a notice follows if it cannot be). With it, this session gets a new turn when anyone sends a comment on the artifact to Claude, or when the artifact is republished elsewhere. Plain comments do not wake it. A wake carries neither the comment nor the new version. Any "wake" field in this answer does not describe this registration.',
  pFd =
    'No wake could be registered for this session, so comments on this artifact and republishes of it will not start a turn here: this session is not watching the artifact. Any "wake" field in this answer does not describe this session.',
  lt = { local: uFd, cloud: fFd, cloud_unwoken: pFd };
function J() {
  return (
    !DR() ||
    tl("allow_cobalt_plinth") !== null ||
    tr(
      Bd(),
      { name: Jt },
      IL().filter((e) => e.ruleBehavior === "deny"),
    ) !== null
  );
}
async function pt() {
  if (J()) return null;
  return await pyd();
}
export { cFd, _qd, ySa, K3s, V3s, _Sa, _Ko, Sqd, wqd, uFd, fFd, pFd };
