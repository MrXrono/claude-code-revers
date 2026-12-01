// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $oe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xut } from "/$bunfs/root/chunk-6w9kfknr.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { hZ } from "/$bunfs/root/chunk-nkhw0hes.js";
import { ATe, Kan } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { $Qo, $Ie } from "/$bunfs/root/chunk-hwwp0pj5.js";
import { bLa } from "/$bunfs/root/chunk-c5nx307c.js";
import { NEt, U1t } from "/$bunfs/root/chunk-40kbbbmx.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { eb } from "/$bunfs/root/chunk-h56r03bj.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { homedir as W } from "os";
import { posix as Z, win32 as N } from "path";
var ne = 3600,
  re = 43200,
  te = 600,
  ie = 64,
  oe = 4096,
  se = {
    another_organization:
      "a command, which runs only for the organization whose commands ran first for this user on this computer",
    lock_unusable:
      "a command, and Claude Code couldn't record that your organization's commands may run here",
    desktop_document:
      "a command, which doesn't run under the settings that Claude Desktop hands to Claude Code",
  },
  K = "inference.customHeaders (a credential)",
  Y = "inference.baseUrl (an address of its own)",
  de =
    "inference.baseUrl (the allowedProviders list that applies on this computer does not admit that address; it compares addresses character by character)",
  ae =
    "inference.baseUrl (this computer's managed settings require another sign-in: forceLoginMethod or forceLoginGatewayUrl)",
  le =
    "inference.credential.authFlow (the broker; an owner can allow browser sign-in on the admin console's Claude Code page)",
  ce = /^[\x21-\x7e]+(?: [\x21-\x7e]+)*$/,
  X = "inference.customHeaders (a routing header)",
  ue = new Set([
    "host",
    "forwarded",
    "connection",
    "keep-alive",
    "transfer-encoding",
    "te",
    "trailer",
    "upgrade",
    "expect",
    "content-length",
    "content-encoding",
    "x-host",
    "x-rewrite-url",
    "x-http-method",
    "x-http-method-override",
    "x-method-override",
  ]),
  fe = [
    "x-forwarded-",
    "x-original-",
    "x-amz-",
    "x-goog-",
    "x-ms-",
    "x-arr-",
    "proxy-",
    "x-envoy-",
  ],
  pe = 1024;
async function Uwd(
  e,
  { admitCommands: r, commandsMayRun: a, listRefuses: l, anotherSignInForced: c },
) {
  if (!k(e) || !C(e, "inference")) return null;
  try {
    let [i, s, p] = await Promise.all([
        import("/$bunfs/root/chunk-vanpvs8r.js").then((m) => Et(m.default, 1)),
        import("/$bunfs/root/chunk-r9s845nm.js").then((m) => Et(m.default, 1)),
        import("/$bunfs/root/chunk-2tbyp45e.js").then((m) => Et(m.default, 1)),
      ]),
      m = { includeInternal: !1 },
      S = s.parseBootstrapConfig({ inference: e.inference, models: e.models }, void 0, void 0, m, {
        channel: "hybrid",
      }),
      { inference: o, models: I } = i.materializeRaw(i.unflattenAll(S.config), m);
    if (o === void 0 || o.provider === "anthropic") {
      let n = e.inference;
      if (P(n, ["baseUrl"])) return { state: "not_taken", settings: [Y] };
      return k(n) && (o?.provider === "anthropic" || !P(n, ["provider"]))
        ? { state: "anthropic_api" }
        : { state: "not_taken", settings: ["inference.provider"] };
    }
    let O =
        o.provider === "gateway" &&
        o.credential?.kind === "interactive" &&
        o.credential.oidc === void 0,
      H = O && o.gatewayManagedClaudeCode !== !0,
      y = o.provider === "gateway" && o.credential?.kind === "external-idp" ? o.credential : void 0,
      _ = y?.oidc;
    if (y?.authFlow === "broker" && _ !== void 0)
      _ =
        k(e.claudeCode) && e.claudeCode.browserInsteadOfBroker === !0 ? hn(_, "resource") : void 0;
    if (o.provider === "gateway" && o.credential?.kind !== "helper-script" && !H && _ === void 0) {
      let n = O ? G(o.baseUrl) : void 0;
      if (n === void 0)
        return {
          state: "not_taken",
          settings: [y?.oidc !== void 0 ? le : "inference (a gateway)"],
        };
      let f = k(e.models) ? e.models.list : void 0;
      return {
        state: "gateway",
        url: n,
        notUsed: [
          ...(C(e.inference, "customHeaders") ? ["inference.customHeaders"] : []),
          ...(C(e.models, "list") && !(Array.isArray(f) && f.length === 0) ? ["models.list"] : []),
        ],
      };
    }
    let R = o.provider === "gateway" ? G(o.baseUrl) : void 0;
    if (R !== void 0 && l(R)) return { state: "not_taken", settings: [de] };
    if (R !== void 0 && c()) return { state: "not_taken", settings: [ae] };
    if (o.provider !== "gateway" && C(o, "baseUrl")) return { state: "not_taken", settings: [Y] };
    let b = new Set(ge.filter((n) => C(e.inference, n) && !C(o, n)).map((n) => `inference.${n}`)),
      h = [],
      d = Object.fromEntries(Wb.map((n) => [n, ""]));
    for (let n of ATe) d[n] = "";
    d.ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION = "";
    for (let [n, f, u, L] of Ee(o)) {
      if (u === void 0 ? L !== void 0 : !$Ie.test(u)) b.add(n);
      d[f] = u ?? "";
    }
    let ee = me
        .filter((n) => P(e.inference, ["credential", ...n]) && !P(o, ["credential", ...n]))
        .map((n) => ["inference.credential", ...n].join(".")),
      A = _e(o, p, ee),
      D;
    if (A === null) {
      if (_ === void 0) D = Re(o);
    } else if (A.unusable.length > 0) h.push(...A.set);
    let U = Object.entries(o.customHeaders ?? {}),
      B = [];
    if (U.flat().join("").length > pe) b.add("inference.customHeaders"), (U.length = 0);
    for (let [n, f] of U)
      if (!Kan.test(n) || !ce.test(f)) b.add("inference.customHeaders");
      else if (i.credentialHeaderEntry(n, f) !== void 0) {
        if (!h.includes(K)) h.push(K);
      } else if (ue.has(n.toLowerCase()) || fe.some((u) => n.toLowerCase().startsWith(u))) {
        if (!h.includes(X)) h.push(X);
      } else B.push(`${n}: ${f}`);
    d.ANTHROPIC_CUSTOM_HEADERS = B.join(`
`);
    let j = k(e.models) ? e.models.list : void 0,
      x;
    if (C(e.models, "list") && !(Array.isArray(j) && j.length === 0) && I?.list === void 0)
      h.push("models.list");
    else {
      for (let [u, L] of Object.entries($Qo)) {
        let z = I?.list?.filter((F) => F.anthropicFamilyTier === u),
          w = (z?.find((F) => F.isFamilyDefault) ?? z?.[0])?.name;
        if (w === void 0) continue;
        if (!$Ie.test(w)) b.add("models.list");
        if (i.TIER_ALIASES.test(w.toLowerCase()) || !i.checkModel(o.provider, w).ok)
          h.push(`models.list (${u})`);
        else d[L] = w;
      }
      let { provider: n } = o,
        f = bLa(
          I?.list,
          I?.prefer1mContext === !0,
          (u) =>
            (n === "foundry" ||
              n === "gateway" ||
              !i.TIER_ALIASES.test(u.toLowerCase()) ||
              eb(u.toLowerCase())) &&
            i.checkModel(n, u).ok,
        );
      if ((h.push(...f.leftOut), (x = f.settings), d.ANTHROPIC_DEFAULT_HAIKU_MODEL !== void 0))
        d.ANTHROPIC_SMALL_FAST_MODEL = "";
    }
    if (b.size > 0) return { state: "not_taken", settings: [...b] };
    let g,
      V = [],
      T;
    if (A !== null && A.set.length > 0 && A.unusable.length === 0) {
      let n = A.helper,
        f = n === void 0 ? "admitted" : await a(),
        u = n !== void 0 && f === "admitted" ? await NEt(n.command, n.args) : void 0,
        L = u || f !== "admitted" ? f : await r();
      if (L !== "admitted") (V = A.set), (T = L);
      else if (n !== void 0 && u) g = { refused: n, reason: u };
      else Object.assign(d, A.env), (g = n);
    }
    if (H && d.ANTHROPIC_BASE_URL)
      g = {
        gatewaySignIn: !0,
        provider: "firstParty",
        authScheme: "bearer",
        silentRefresh: !0,
        url: d.ANTHROPIC_BASE_URL,
      };
    if (_ !== void 0 && d.ANTHROPIC_BASE_URL)
      g = {
        identityProviderSignIn: !0,
        provider: "firstParty",
        authScheme: "bearer",
        silentRefresh: !0,
        url: d.ANTHROPIC_BASE_URL,
        oidc: _,
        fetchedAt: Date.now(),
      };
    if (o.provider === "gateway" && (g === void 0 || "refused" in g)) {
      let n = g && U1t(g.reason);
      return {
        state: "not_taken",
        settings: [
          `inference.credential (${n ? `a command that Claude Code doesn't run here: ${n.cause}; ${n.statusHint}` : T === void 0 ? "a value that can't be used" : se[T]})`,
        ],
        ...(g !== void 0 && { helper: g }),
      };
    }
    if (
      d.AWS_PROFILE ||
      d.AWS_CONFIG_FILE ||
      (g !== void 0 && (o.provider === "bedrock" || o.provider === "mantle"))
    )
      d.AWS_BEARER_TOKEN_BEDROCK = "";
    if (d.AWS_CONFIG_FILE && !d.AWS_PROFILE)
      (d.AWS_ACCESS_KEY_ID = ""),
        (d.AWS_SECRET_ACCESS_KEY = ""),
        (d.AWS_SESSION_TOKEN = ""),
        (d.AWS_PROFILE = "default");
    return {
      state: "taken",
      env: d,
      ...(x !== void 0 && { modelList: x }),
      leftOut: h,
      notRun: V,
      ...(T !== void 0 && { notRunBecause: T }),
      ...(D !== void 0 && { signInTool: D }),
      ...(o.credential?.kind === "interactive" && { ownSignIn: !0 }),
      ...(g !== void 0 && { helper: g }),
    };
  } catch (i) {
    return (
      t(
        `Organization connection: couldn't read the document (${i instanceof Error ? i.name : typeof i})`,
        { level: "warn" },
      ),
      { state: "not_taken", settings: ["inference"] }
    );
  }
}
var ge = ["baseUrl", "customHeaders", "projectId", "region", "resource", "serviceTier"],
  me = [
    ["command"],
    ["commandWindows"],
    ["args"],
    ["awsEnv", "profile"],
    ["awsEnv", "awsDir"],
    ["profile"],
    ["awsDir"],
    ["credentialsFile"],
  ];
function P(e, r) {
  let a = e;
  for (let c of r.slice(0, -1)) {
    if (!k(a)) return !1;
    a = a[c];
  }
  if (!k(a)) return !1;
  let l = a[r.at(-1) ?? ""];
  return l !== void 0 && l !== null && !(typeof l === "string" && l.trim() === "");
}
function C(e, r) {
  return k(e) && e[r] !== void 0 && e[r] !== null;
}
var WJr = {
    vertex: "vertex",
    bedrock: "bedrock",
    mantle: "mantle",
    foundry: "foundry",
    gateway: "customEndpoint",
  },
  vLn = {
    vertex: { region: "CLOUD_ML_REGION", projectId: "ANTHROPIC_VERTEX_PROJECT_ID" },
    bedrock: { region: "AWS_REGION", profile: "AWS_PROFILE" },
    mantle: { region: "AWS_REGION", profile: "AWS_PROFILE" },
    foundry: { resource: "ANTHROPIC_FOUNDRY_RESOURCE" },
    gateway: {},
  };
function Ee(e) {
  let { baseUrl: r } = e;
  switch (e.provider) {
    case "vertex":
      return [
        ["inference.provider", "CLAUDE_CODE_USE_VERTEX", "1"],
        ["inference.projectId", vLn.vertex.projectId, e.projectId, "required"],
        ["inference.region", vLn.vertex.region, e.region, "required"],
        ["inference.baseUrl", "ANTHROPIC_VERTEX_BASE_URL", r],
        ...Xut.map(([, a]) => ["inference.region", a, void 0]),
      ];
    case "bedrock":
      return [
        ["inference.provider", "CLAUDE_CODE_USE_BEDROCK", "1"],
        ["inference.region", vLn.bedrock.region, e.region, "required"],
        ["inference.baseUrl", "ANTHROPIC_BEDROCK_BASE_URL", r],
        ["inference.serviceTier", "ANTHROPIC_BEDROCK_SERVICE_TIER", e.serviceTier],
      ];
    case "mantle":
      return [
        ["inference.provider", "CLAUDE_CODE_USE_MANTLE", "1"],
        ["inference.region", vLn.mantle.region, e.region, "required"],
        ["inference.baseUrl", "ANTHROPIC_BEDROCK_MANTLE_BASE_URL", r],
      ];
    case "foundry":
      return [
        ["inference.provider", "CLAUDE_CODE_USE_FOUNDRY", "1"],
        r === void 0
          ? ["inference.resource", vLn.foundry.resource, e.resource, "required"]
          : ["inference.resource", vLn.foundry.resource],
        ["inference.baseUrl", "ANTHROPIC_FOUNDRY_BASE_URL", r],
      ];
    case "gateway":
      return [
        ["inference.baseUrl", "ANTHROPIC_BASE_URL", G(r), "required"],
        ["inference.provider", "CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS", "1"],
        ...(r !== void 0 && vc(r)
          ? []
          : [["inference.provider", "CLAUDE_CODE_DISABLE_LEGACY_MODEL_REMAP", "1"]]),
      ];
  }
}
function _e(e, r, a) {
  let { isValidHelperPath: l } = r,
    c = E() === "windows",
    i = { env: {}, set: [], unusable: [] },
    s = e.credential;
  if (a.length > 0 && (s?.kind === "helper-script" || s?.kind === "vendor-profile"))
    i.set.push(...a), i.unusable.push(...a);
  if (s?.kind === "helper-script") {
    let p = {},
      m =
        c && s.commandWindows !== void 0
          ? "inference.credential.commandWindows"
          : "inference.credential.command",
      S = c ? (s.commandWindows ?? s.command) : s.command;
    if (
      (i.set.push(m),
      S === void 0 || !l(S, { windows: c }) || !koi(S, c) || (c && N.extname(S) === ""))
    )
      i.unusable.push(m);
    let o = s.args ?? [];
    if (s.args !== void 0) {
      if (
        (i.set.push("inference.credential.args"),
        o.length > ie || o.some((R) => R.length > oe || !r.hasNoHelperBreakoutChars(R)))
      )
        i.unusable.push("inference.credential.args");
    }
    let { profile: I, awsDir: O, region: H } = s.awsEnv ?? {};
    v(i, p, "inference.credential.awsEnv.profile", I, I !== void 0 && M("AWS_PROFILE", I));
    let y = O !== void 0 && q(O, c, l),
      _ = y ? N.relative(W(), y.AWS_CONFIG_FILE) : "";
    if (
      (v(
        i,
        p,
        "inference.credential.awsEnv.awsDir",
        O,
        (!c || (!_.startsWith("..") && !N.isAbsolute(_))) && y,
      ),
      H !== void 0)
    ) {
      let R = M("AWS_REGION", H);
      if (R) Object.assign(p, R);
      else i.unusable.push("inference.credential.awsEnv.region");
    }
    if (i.unusable.length === 0 && S !== void 0)
      i.helper = {
        ...(e.provider === "gateway"
          ? {
              provider: "firstParty",
              authScheme:
                "authScheme" in s && s.authScheme === "x-api-key" ? "x-api-key" : "bearer",
            }
          : { provider: e.provider }),
        command: S,
        args: o,
        ttlSec: Math.min(J(s.ttlSec) ?? ne, re),
        timeoutSec: Math.min(J(s.timeoutSec) ?? r.DEFAULT_HELPER_TIMEOUT_SEC, te),
        silentRefresh: s.silentRefreshEnabled !== !1,
        env: p,
      };
    return i;
  }
  if (e.provider === "vertex" && e.credential?.kind === "vendor-profile") {
    let p = e.credential.credentialsFile,
      m = p === void 0 ? void 0 : Q(p, c, l);
    return (
      v(
        i,
        i.env,
        "inference.credential.credentialsFile",
        p,
        m !== void 0 && { GOOGLE_APPLICATION_CREDENTIALS: m },
      ),
      i
    );
  }
  if (e.provider === "bedrock" && e.credential?.kind === "vendor-profile") {
    let { profile: p, awsDir: m } = e.credential;
    return (
      v(i, i.env, "inference.credential.profile", p, p !== void 0 && M("AWS_PROFILE", p)),
      v(i, i.env, "inference.credential.awsDir", m, m !== void 0 && q(m, c, l)),
      i
    );
  }
  return null;
}
function v(e, r, a, l, c) {
  if (l === void 0) return;
  if ((e.set.push(a), c)) Object.assign(r, c);
  else e.unusable.push(a);
}
function M(e, r) {
  return $Ie.test(r) && { [e]: r };
}
function q(e, r, a) {
  let l = Q(e, r, a),
    c = r ? N : Z;
  return (
    l !== void 0 && {
      AWS_CONFIG_FILE: c.join(l, "config"),
      AWS_SHARED_CREDENTIALS_FILE: c.join(l, "credentials"),
    }
  );
}
function Q(e, r, a) {
  let l = r ? N : Z,
    i = e === "~" ? W() : (r ? /^~[\\/]/ : /^~\//).test(e) ? l.join(W(), e.slice(2)) : e,
    s = l.normalize(i);
  return a(s, { windows: r }) && koi(s, r) ? s : void 0;
}
function koi(e, r) {
  return (
    (!r || /^[A-Za-z]:[\\/]/.test(e)) &&
    !((r || E() === "wsl") && $oe.test(e)) &&
    !/[*?[\]]/.test(e)
  );
}
function G(e) {
  if (e === void 0 || !$Ie.test(e)) return;
  let r = URL.parse(e);
  return r !== null &&
    r.protocol === "https:" &&
    r.hostname !== "" &&
    r.username === "" &&
    r.password === "" &&
    !e.includes("?") &&
    !e.includes("#")
    ? hZ(r.href)
    : void 0;
}
function J(e) {
  return e !== void 0 && Number.isFinite(e) && e > 0 ? e : void 0;
}
function Re(e) {
  switch (e.credential?.kind) {
    case void 0:
    case "vendor-profile":
    case "helper-script":
      return;
    case "interactive":
      return e.provider === "vertex"
        ? "the Google Cloud CLI (gcloud auth application-default login)"
        : e.provider === "foundry"
          ? "the Azure CLI (az login)"
          : e.provider === "gateway"
            ? void 0
            : "the AWS CLI (aws sso login)";
    case "workforce":
      return "the Google Cloud CLI and the sign-in file from your administrator (gcloud config set auth/login_config_file FILE, then gcloud auth application-default login)";
    case "external-idp":
      return "your organization's identity provider";
    case "static":
      return "your own key for the provider";
  }
}
export { Uwd, WJr, vLn, koi };
