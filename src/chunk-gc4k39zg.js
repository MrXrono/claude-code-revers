// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Wl } from "/$bunfs/root/chunk-09sg9z2y.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { rl, Wz } from "/$bunfs/root/chunk-16659z4r.js";
import {
  Lt,
  BQo,
  tja,
  Qns,
  jQo,
  x6,
  QWa,
  DZo,
  Qin,
  rTe,
  qci,
  rGa,
  sGa,
  xH,
  $S,
  Vct,
  nan,
  HZo,
  SGa,
  Yfo,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { Cu } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { Q$, wZ, sIe } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { gW } from "/$bunfs/root/chunk-nkhw0hes.js";
import { _Nn, $Ie, Jns } from "/$bunfs/root/chunk-hwwp0pj5.js";
import { kLa } from "/$bunfs/root/chunk-c5nx307c.js";
import { B1t, zQr, KQr } from "/$bunfs/root/chunk-qaqp7p59.js";
import { tdo } from "/$bunfs/root/chunk-pc5q7edb.js";
import { voi } from "/$bunfs/root/chunk-vpxm6kbh.js";
import { Uwd, koi } from "/$bunfs/root/chunk-5pf497zv.js";
import { Jon } from "/$bunfs/root/chunk-erkwxczw.js";
import { NEt, U1t } from "/$bunfs/root/chunk-40kbbbmx.js";
import { t1 } from "/$bunfs/root/chunk-crexascc.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
import { dirname as Oe } from "path";
import { userInfo as ce } from "os";
import { dirname as ge, win32 as pe } from "path";
var fe = new Set([
    "claude.deployment_mode",
    "host.arch",
    "os.type",
    "os.version",
    "service.version",
    "wsl.version",
  ]),
  me = /^[\w.-]{1,255}$/,
  he = 255,
  ye = /^\P{Cc}+$/u;
async function Z(e, n, i, l) {
  let { otlp: r } = e,
    u = k(n) ? (n.env ?? {}) : (n ?? {}),
    y = k(u)
      ? tja.filter((f) => {
          let h = u[f];
          return typeof h !== "object" && ui(String(h));
        })
      : Object.values(BQo),
    _ =
      r.endpoint === void 0 || y.includes("CLAUDE_CODE_ENABLE_TELEMETRY")
        ? null
        : { otlp: r, endUserAttribution: e.workspace.endUserAttribution, switchedOff: y },
    w = Qns();
  if (!w.byOrganization.has(l)) {
    let f = _ === null || w.telemetryStarted ? null : await Ee(e, y, i, l).catch(() => null);
    if (!w.byOrganization.has(l))
      w.byOrganization.set(
        l,
        w.telemetryStarted ? { asked: null, collector: null } : { asked: _, collector: f },
      );
  }
  let O = w.byOrganization.get(l),
    S = O?.collector ?? null,
    b = [
      S === null && O?.asked !== null
        ? "the telemetry collector that your organization set isn't used in this session; if this continues when Claude Code starts again, ask your administrator"
        : S?.leftOut,
      !Lt(_, O?.asked) &&
        "your organization's latest telemetry settings apply when Claude Code starts again",
    ].filter(Boolean);
  return { env: S?.env ?? {}, notApplied: b.length > 0 ? b.join("; ") : null };
}
async function Ee({ otlp: e, workspace: n }, i, l, r) {
  let { endpoint: u } = e;
  if (u === void 0 || !$Ie.test(u)) return (a("hybrid_collector", "endpoint_unusable"), null);
  let y = e.contentCapture ?? [],
    _ = new Set(
      Object.entries(BQo)
        .filter(([o, g]) => y.includes(o) && !i.includes(g))
        .map(([, o]) => o),
    ),
    { userPrompts: w, assistantResponses: O } = BQo;
  if (_.has(w) && !i.includes(O)) _.add(O);
  if (Object.entries(Q$() ?? {}).some(([o, g]) => o.toUpperCase() === O && ui(g))) _.delete(O);
  let S = io(e.headers, (o, g) => jQo(g, o)),
    b = Object.entries(e.resourceAttributes ?? {}).map(([o, g]) => [
      o,
      o === "service.name" ? g.trim() : g,
    ]),
    f;
  try {
    let { username: o } = ce();
    f = o === "unknown" ? void 0 : o || void 0;
  } catch {
    f = void 0;
  }
  let h = new Map(
      [
        ["process.owner", f],
        ["enduser.id", n.endUserAttribution === !1 ? void 0 : (Ce(l, r) ?? f)],
        ...b.filter(([o, g]) => (o === "service.name" ? ye.test(g) : !fe.has(o))),
        ["claude.deployment_mode", "3p"],
      ].flatMap(([o = "", g]) => {
        let v = encodeURIComponent(Wl(g ?? ""));
        return g !== void 0 && me.test(o) && v.length <= he ? [[o, v]] : [];
      }),
    ),
    R = await _e(e.headersHelper, r),
    T = [
      !Lt(S, e.headers ?? {}) &&
        "some of otlp.headers (a name or value that a request can't carry; an administrator can correct it)",
      b.some(([o, g]) => h.get(o) !== encodeURIComponent(Wl(g))) &&
        "some of otlp.resourceAttributes (a name that Claude Code sets itself, a name with characters other than letters, digits, dots, dashes and underscores, a value that is too long, or a service.name that is blank or holds a control character; an administrator can correct it)",
      R.notRun !== void 0 && `otlp.headersHelper (${R.notRun})`,
    ].filter(Boolean);
  if (T.length > 0) a("hybrid_collector", "left_out");
  else c("hybrid_collector");
  return {
    organizationUuid: r,
    endpoint: u,
    env: {
      CLAUDE_CODE_ENABLE_TELEMETRY: "1",
      OTEL_METRICS_EXPORTER: "otlp",
      OTEL_LOGS_EXPORTER: "otlp",
      ...(e.tracesEnabled === !0
        ? { OTEL_TRACES_EXPORTER: "otlp", CLAUDE_CODE_ENHANCED_TELEMETRY_BETA: "1" }
        : { OTEL_TRACES_EXPORTER: "none" }),
      ENABLE_BETA_TRACING_DETAILED: "0",
      OTEL_EXPORTER_OTLP_ENDPOINT: `https://organization-collector.invalid/${r}`,
      OTEL_EXPORTER_OTLP_PROTOCOL: e.protocol,
      OTEL_SERVICE_NAME: decodeURIComponent(h.get("service.name") ?? "claude-code"),
      OTEL_RESOURCE_ATTRIBUTES: [...h].map(([o, g]) => `${o}=${g}`).join(","),
      ...Object.fromEntries(Object.values(BQo).map((o) => [o, _.has(o) ? "1" : "0"])),
    },
    headers: S,
    sendsInferenceCredential: e.authMode === "inference-credential",
    helperCommand: R.command,
    helperRun: {},
    leftOut:
      T.length > 0
        ? `these telemetry settings from your organization aren't used: ${T.join(", ")}`
        : null,
  };
}
async function _e(e, n) {
  if (e === void 0) return {};
  let { isValidHelperPath: i } = await import("/$bunfs/root/chunk-2tbyp45e.js").then((m) =>
      Et(m.default, 1),
    ),
    l = E() === "windows";
  if (!i(e, { windows: l }) || !koi(e, l) || (l && pe.extname(e) === ""))
    return {
      notRun: "a path that can't be used on this computer; an administrator can correct it",
    };
  let r = await zQr(n);
  if (r === "admitted") {
    let u = await NEt(e, []);
    if (u !== void 0) {
      let { cause: y, statusHint: _ } = U1t(u);
      return { command: e, notRun: `${y}; ${_}` };
    }
    r = await KQr(n);
  }
  return r === "admitted"
    ? { command: e }
    : {
        notRun: {
          another_organization:
            "another organization's commands ran here first, so for this user on this computer only its commands run until it goes 30 days unused; this computer's administrator can name yours with forceLoginOrgUUID and enforceAnthropicSignIn",
          lock_unusable: `Claude Code couldn't record that your organization's commands may run here; check that you can write to ${Ms(ge(B1t()))}, then start Claude Code again`,
          desktop_document:
            "Claude Code runs no organization's commands under the settings that Claude Desktop hands to it",
        }[r],
      };
}
function Ce(e, n) {
  try {
    let { hybridOauth: i, hybridGatewayAuth: l, hybridGatewayIdp: r } = Vo().read() ?? {};
    if (i?.organizationUuid !== n) return;
    return [
      e !== void 0 &&
        "gatewaySignIn" in e &&
        l?.url === e.url &&
        l.organizationUuid === n &&
        l.email,
      e !== void 0 &&
        "oidc" in e &&
        r?.binding.gatewayUrl === e.url &&
        r.binding.organizationUuid === n &&
        r.accountUuid === i.accountUuid &&
        r.signedInAs,
      i.emailAddress,
    ].find((u) => typeof u === "string" && u !== "");
  } catch {
    return;
  }
}
function _La() {
  if (
    sd() ||
    Zn() ||
    K() ||
    s.CLAUDE_CODE_USE_GATEWAY ||
    s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST ||
    rl() ||
    Wz() ||
    s.CLAUDE_CODE_ENTRYPOINT?.startsWith("claude-coworker")
  )
    return null;
  let e = jJr();
  if (e !== void 0) return { organizationUuid: e, signInEnded: !1 };
  let n = s.CLAUDE_CODE_EVAL_CONFINED === !0 ? null : Yfo();
  return n && { organizationUuid: n.organizationUuid, signInEnded: !0 };
}
async function SLa() {
  let e = Vo(),
    n = () =>
      e.readAsyncStrict?.(void 0, {
        inaccessibleAs: "failureIfTransient",
        unreadableFileAs: "failure",
        unparsableEntryAs: "failure",
      }) ?? e.readAsync(),
    i = await n();
  if (i === _i) return _i;
  let l = ie(i?.hybridOauth);
  if (l !== (jJr() ?? null)) e.invalidateCache?.(), await n();
  return l;
}
function jJr() {
  try {
    return ie(Vo().read()?.hybridOauth) ?? void 0;
  } catch (e) {
    t(`Organization sign-in settings: couldn't read the stored sign-in (${d(e)})`, {
      level: "warn",
    });
    return;
  }
}
function ie(e) {
  return e && Jon(e) ? ct(e.organizationUuid) : null;
}
var be = ["claudeCode", "inference", "mcp.managedServers", "workspace.toolSearchEnabled"];
function oe(e, n, i, l) {
  if (typeof e !== "object" || e === null || Array.isArray(e)) return e;
  let r = {};
  for (let [u, y] of Object.entries(e)) {
    let _ = n === "" ? u : `${n}.${u}`;
    if (i.has(_) && !l.has(_)) r[u] = y;
    else if (l.has(_)) r[u] = oe(y, _, i, l);
  }
  return r;
}
async function F6d(e, n) {
  let [i, l, r, u, y, _] = await Promise.all([
    import("/$bunfs/root/chunk-vanpvs8r.js").then((m) => Et(m.default, 1)),
    import("/$bunfs/root/chunk-r9s845nm.js").then((m) => Et(m.default, 1)),
    import("/$bunfs/root/chunk-w8r8ed2g.js").then((m) => Et(m.default, 1)),
    import("/$bunfs/root/chunk-hjxd8q4y.js").then((m) => Et(m.default, 1)),
    import("/$bunfs/root/chunk-gvkqf5ar.js"),
    import("/$bunfs/root/chunk-92v27d20.js"),
  ]);
  if (!voi(e, n, u.CLAUDE_CODE_SERVED_SCHEMA_VERSION)) return null;
  let w = new Set(
      u.CLAUDE_CODE_SERVED_PATHS.filter((p) => !be.some((I) => p === I || p.startsWith(`${I}.`))),
    ),
    O = new Set();
  for (let p of w) {
    let I = p.split(".");
    for (let D = 1; D < I.length; D++) O.add(I.slice(0, D).join("."));
  }
  let S = { includeInternal: !1 },
    b = l.parseBootstrapConfig(oe(e, "", w, O), void 0, void 0, S, { channel: "hybrid" });
  if (b.keyedParseErrors.length > 0)
    t(
      `Organization sign-in settings: couldn't apply as entered: ${C(b.keyedParseErrors.map((p) => p.key)).join(", ")}`,
      { level: "warn" },
    );
  let f = new Set(b.keyedParseErrors.filter((p) => p.stoodIn).map((p) => p.key)),
    h = i.materializeRaw(i.unflattenAll(b.config), S),
    R = {
      thirdParty: !0,
      managesProviderRouting: !1,
      isRestrictedModel: () => !1,
      isConfigValueStoodIn: (p) => f.has(p),
    },
    T = "code",
    o = r.claudeCodeManagedSettings(h, R, {
      surface: T,
      egressAllowedDomains: h.workspace.allowedEgressHosts,
      hostMcpServers: void 0,
      webSearchBuiltinToolName: void 0,
      allowedFolders: void 0,
      readOnlyFolderDenyRules: [],
      shellSandboxUnavailable: E() === "windows",
    }),
    g = r.claudeCodePolicyFlagSettings(h, R, { surface: T, otelHeadersHelper: void 0 }),
    v = y.readHybridPluginLocks(
      e,
      h.plugins?.settings,
      b.keyedParseErrors.some((p) => p.key === "orgPluginSettings" && !i.intakeReportKeepsValue(p)),
    ),
    N = C([...(o?.permissions?.deny ?? []), ...i.resolveDisabledBuiltinTools(h), ...v.deny]),
    B = C([...(o?.permissions?.ask ?? []), ...v.ask]),
    U = await _.offerOrganizationMarketplaces(
      h.plugins?.marketplaces ?? [],
      Cu(e, ["plugins", "marketplaces"]),
    ),
    j = {
      ...(U.offered.length > 0 && { marketplaces: U.offered }),
      ...(v.byUrl.length > 0 && { pluginLocksByUrl: v.byUrl }),
    },
    ae = A(v.couldNotRead, U.leftOut),
    Y = h.workspace.blockReadsOutsideWorkingDirectories === !0,
    q = { surface: T, authEnvVar: null, diagnosticsFile: void 0, skillSwitches: !1 },
    de = r.claudeCodePolicyEnv(i.materializeRaw(i.unflattenAll({}), S), R, q),
    X = io(r.claudeCodePolicyEnv(h, R, q), (p, I) => p !== "" && p !== de[I]),
    L = {
      ...o,
      ...g,
      ...(Object.keys(X).length > 0 && { env: X }),
      ...((o?.permissions || N.length > 0 || B.length > 0 || Y) && {
        permissions: {
          ...o?.permissions,
          ...(N.length > 0 && { deny: N }),
          ...(B.length > 0 && { ask: B }),
          ...(Y && { blockReadsOutsideWorkingDirectories: !0 }),
        },
      }),
    },
    H = await Uwd(e, {
      admitCommands: () => KQr(n),
      commandsMayRun: () => zQr(n),
      listRefuses: (p) => gW("firstParty", p) !== void 0,
      anotherSignInForced: () => t1() || sIe().forceLoginMethod === "console",
    }),
    F = kLa(n, H?.state === "taken" ? H.modelList : void 0);
  Object.assign(L, F.held);
  let J = F.held?.modelPicker?.options?.[0]?.model;
  if (H?.state === "taken" && J !== void 0) H.env.ANTHROPIC_DEFAULT_MODEL = J;
  let le = F.changed
      ? "your organization's model list changed and applies when Claude Code starts again"
      : null,
    P = Cu(e, ["claudeCode", "settings"]),
    V = await Z(h, P, H?.state === "taken" ? H.helper : void 0, n);
  if (Object.keys(V.env).length > 0) L.env = { ...L.env, ...V.env };
  let W = A(A(ae, le), V.notApplied);
  try {
    let p = tdo(P, L);
    if (p.notApplied.unreadable)
      return (
        m("hybrid_free_form_settings", "unreadable"),
        t(
          "Organization sign-in settings: ignored all of claudeCode.settings (it must be a JSON object of at most 256 KiB, nested at most 32 levels)",
        ),
        { ...x({ settings: L, notApplied: A(W, te) }, H, n), ...j }
      );
    let I = M(p.notApplied, 1 / 0);
    if (I !== null)
      t(
        `Organization sign-in settings: claudeCode.settings keys skipped, partly applied, or overridden by an admin console control: ${I}`,
      );
    let D = { names: p.notApplied.atStrictest ?? [], more: 0 };
    if (D.names.length > 0)
      t(
        `Organization sign-in settings: claudeCode.settings keys with values that aren't valid; restrictive values applied in their place: ${M(D, 1 / 0)}`,
      );
    if (P !== void 0 && P !== null)
      if (D.names.length > 0) a("hybrid_free_form_settings", "not_valid");
      else c("hybrid_free_form_settings");
    let Q = M(D, 10),
      G =
        Q &&
        `some settings from your organization's admin console have values that aren't valid. Claude Code applies restrictive values in their place, so some features may be off. An administrator can correct or remove these settings: ${Q}`,
      z = M(p.notApplied, 10),
      ue =
        G && z
          ? `${G}; a terminal session also skips, partly applies, or lets a console control override: ${z}`
          : (G ??
            (z &&
              `a terminal session doesn't apply every Claude Code setting your organization entered in the admin console. Skipped, partly applied, or overridden by a console control: ${z}`));
    return { ...x({ settings: p.settings, notApplied: A(W, ue) }, H, n), ...j };
  } catch (p) {
    return (
      t(
        `Organization sign-in settings: ignored all of claudeCode.settings after an error: ${d(p)}`,
        { level: "warn" },
      ),
      m("hybrid_free_form_settings", "threw"),
      { ...x({ settings: L, notApplied: A(W, te) }, H, n), ...j }
    );
  }
}
function x(e, n, i) {
  let l = n?.state === "taken" ? n.env : {},
    r = n?.state,
    u;
  switch (r) {
    case "taken":
      u = "pending";
      break;
    case void 0:
    case "anthropic_api":
    case "gateway":
      u = "no_cloud_provider";
      break;
    case "not_taken":
      u = "unusable";
      break;
    default:
      u = "unusable";
  }
  let y = (n?.state === "taken" || n?.state === "not_taken" ? n.helper : void 0) ?? null,
    _ = n?.state === "gateway" ? n.url : y !== null && "gatewaySignIn" in y ? y.url : null,
    w = x6(i),
    O = rTe(i) ?? null,
    S = Qin(i);
  if (w === void 0)
    QWa(i, l, u, n?.state === "not_taken" ? n.settings : void 0), qci(i, y), sGa(i, _);
  else if (
    !Lt(l, w) ||
    u !== (S === "in_force" || DZo(i) ? "pending" : S) ||
    !Lt(ee(y), ee(O)) ||
    _ !== (rGa(i) ?? null)
  )
    return (
      t("Organization connection: the organization changed it; it applies at the next start"),
      {
        settings: { ...e.settings, env: { ...hn(e.settings.env ?? {}, _Nn), ...ne(w, O) } },
        notApplied: A(
          e.notApplied,
          "the connection to your cloud provider changed and applies when Claude Code starts again",
        ),
      }
    );
  else if (O !== null && "refused" in O && !Lt(y, O)) qci(i, y);
  let b = rTe(i) ?? null;
  if (n === null || n.state === "anthropic_api")
    return xH() === "no_cloud_provider"
      ? { ...e, notApplied: A(e.notApplied, `${nan.replace(/^When/, "when")}. ${HZo}.`) }
      : e;
  switch (n.state) {
    case "gateway": {
      t("Organization connection: a gateway, used once the person signs in to it"),
        a("hybrid_connection", "gateway_sign_in");
      let f = n.notUsed.join(", ");
      if (SGa(n.url))
        return {
          ...e,
          notApplied: A(
            e.notApplied,
            `your organization sends Claude Code's requests through its gateway (inference.baseUrl), but this computer's managed settings do not name that gateway, so /login does not offer it here${$S() ? ", and any Anthropic credential of your own is set aside" : ", and your own provider settings stand"}. Ask your IT administrator to name the gateway in this computer's managed settings (forceLoginGatewayUrl)`,
          ),
        };
      return {
        ...e,
        notApplied: A(
          e.notApplied,
          `your organization sends Claude Code's requests through its gateway (inference.baseUrl), and your own provider settings stand until you sign in to it with /login, where this computer's settings allow that${$S() ? ", but any Anthropic credential of your own is set aside meanwhile" : ""}${f === "" ? "" : `, and then the gateway's own settings apply in place of your organization's ${f}`}`,
        ),
      };
    }
    case "not_taken": {
      let f = n.settings.join(", ");
      return (
        t(`Organization connection: not taken (${f})`, { level: "warn" }),
        m("hybrid_connection", n.helper === void 0 ? "not_taken" : "program_not_verified"),
        {
          ...e,
          notApplied: A(
            e.notApplied,
            $S()
              ? `Claude Code in a terminal cannot use the connection that your organization set in the admin console. ${Vct}. Ask your administrator about these settings: ${f}`
              : `the connection to your cloud provider that your organization set in the admin console isn't used, so the provider settings on this computer stand: ${f}`,
          ),
        }
      );
    }
    case "taken": {
      let f = n.leftOut.join(", "),
        h = n.notRun.join(", "),
        R = se(re(b), l.AWS_REGION),
        T = b !== null && "refused" in b ? b : void 0,
        o = T !== void 0 && R === void 0;
      if (f !== "" || h !== "" || o)
        t(
          `Organization connection: taken without ${[f, h, o && "the credential helper (it failed the check; /status says why)"].filter(Boolean).join(", ")}`,
        );
      if (h !== "") a("hybrid_connection", "commands_not_run");
      else if (o) a("hybrid_connection", "program_not_verified");
      else if (f !== "") a("hybrid_connection", "left_out");
      else if (R !== void 0) a("hybrid_connection", "machine_credential");
      else if (n.signInTool !== void 0 && !n.ownSignIn) a("hybrid_connection", "sign_in_tool");
      else c("hybrid_connection");
      let g = e.notApplied;
      if (f !== "") g = A(g, `the connection to your cloud provider applies without: ${f}`);
      if (h !== "") {
        let v =
          n.notRunBecause === void 0
            ? "Claude Code doesn't run it here"
            : {
                another_organization:
                  "for this user on this computer Claude Code runs commands only from the organization whose commands ran here first, which is another one, until that organization goes 30 days unused or this computer's managed settings name yours in forceLoginOrgUUID with enforceAnthropicSignIn",
                lock_unusable: `Claude Code couldn't record for this user on this computer that your organization's commands may run (in ${Ms(Oe(B1t()))})`,
                desktop_document:
                  "Claude Code runs no organization's commands under the settings that Claude Desktop hands to it",
              }[n.notRunBecause];
        g = A(
          g,
          `your organization's credential settings run a command, and ${v}. These settings aren't used: ${h}`,
        );
      }
      if (T !== void 0 && o) {
        let { cause: v, statusHint: N } = U1t(T.reason);
        g = A(
          g,
          `requests need your own credentials, because your organization's credential helper doesn't run on this computer: ${v} (${N})`,
        );
      }
      if (R !== void 0)
        g = A(
          g,
          `this computer's own managed settings set ${R}, so your organization's credential helper does not run`,
        );
      if (n.signInTool !== void 0 && !n.ownSignIn)
        g = A(
          g,
          `your organization signs in to its cloud provider in a way a terminal doesn't set up, and requests need your own credentials: sign in with ${n.signInTool}`,
        );
      return {
        settings: { ...e.settings, env: { ...e.settings.env, ...ne(l, b) } },
        notApplied: g,
        ...(n.signInTool !== void 0 &&
          n.ownSignIn && {
            note: `your organization has you sign in to your cloud provider yourself, with ${n.signInTool}`,
          }),
      };
    }
  }
}
function re(e) {
  return e !== null && "refused" in e ? e.refused : e;
}
function ee(e) {
  let n = re(e);
  return n !== null && "identityProviderSignIn" in n ? hn(n, "fetchedAt") : n;
}
function se(e, n) {
  if (e === null) return;
  return Jns(e.provider, Q$(), wZ()?.awsCredentialExport, n);
}
function ne(e, n) {
  return n !== null && "refused" in n && se(n.refused, e.AWS_REGION) === void 0
    ? hn(e, "AWS_BEARER_TOKEN_BEDROCK")
    : e;
}
function A(e, n) {
  return e === null || n === null ? (e ?? n) : `${e}; ${n}`;
}
var te =
  "couldn't read the Claude Code settings your organization entered in the admin console, so none of them apply";
function M({ names: e, more: n }, i) {
  let l = Math.max(0, e.length - i),
    r = [
      e.length > 0 &&
        `${e.slice(0, i).join(", ")}${l > 0 ? ` and ${l} more (--debug lists them)` : ""}`,
      n > 0 && `${n} that Claude Code doesn't know`,
    ].filter((u) => u !== !1);
  return r.length > 0 ? r.join(", and ") : null;
}
export { _La, SLa, jJr, F6d };
