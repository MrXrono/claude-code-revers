// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wrn } from "/$bunfs/root/chunk-nygg6d2r.js";
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { ss, Ze, H, d, b, Zo, ka, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import {
  Ckd,
  Rkd,
  ari,
  i0n,
  xkd,
  Pkd,
  a0n,
  Okd,
  lri,
  dri,
  wKe,
  Edo,
  N1t,
  Oy,
  DEt,
  F1t,
  d0n,
  B0a,
  _E,
  Z0a,
  M7,
  $1t,
  y7o,
  xdt,
  eC,
} from "/$bunfs/root/chunk-tgngjq0q.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { fLa } from "/$bunfs/root/chunk-12d113ev.js";
import { r8o, a_d } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { gdt } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var QB = "0.128.0";
var Hwd = () => typeof window < "u" && typeof window.document < "u" && typeof navigator < "u";
function le() {
  if (typeof Deno < "u" && Deno.build != null) return "deno";
  if (typeof EdgeRuntime < "u") return "edge";
  if (
    Object.prototype.toString.call(typeof globalThis.process < "u" ? globalThis.process : 0) ===
    "[object process]"
  )
    return "node";
  return "unknown";
}
var fe = () => {
  let e = le();
  if (e === "deno")
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": QB,
      "X-Stainless-OS": V(Deno.build.os),
      "X-Stainless-Arch": B(Deno.build.arch),
      "X-Stainless-Runtime": "deno",
      "X-Stainless-Runtime-Version":
        typeof Deno.version === "string" ? Deno.version : (Deno.version?.deno ?? "unknown"),
    };
  if (typeof EdgeRuntime < "u")
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": QB,
      "X-Stainless-OS": "Unknown",
      "X-Stainless-Arch": `other:${EdgeRuntime}`,
      "X-Stainless-Runtime": "edge",
      "X-Stainless-Runtime-Version": globalThis.process?.version ?? "unknown",
    };
  if (e === "node")
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": QB,
      "X-Stainless-OS": V(globalThis.process.platform ?? "unknown"),
      "X-Stainless-Arch": B(globalThis.process.arch ?? "unknown"),
      "X-Stainless-Runtime": "node",
      "X-Stainless-Runtime-Version": globalThis.process.version ?? "unknown",
    };
  let n = he();
  if (n)
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": QB,
      "X-Stainless-OS": "Unknown",
      "X-Stainless-Arch": "unknown",
      "X-Stainless-Runtime": `browser:${n.browser}`,
      "X-Stainless-Runtime-Version": n.version,
    };
  return {
    "X-Stainless-Lang": "js",
    "X-Stainless-Package-Version": QB,
    "X-Stainless-OS": "Unknown",
    "X-Stainless-Arch": "unknown",
    "X-Stainless-Runtime": "unknown",
    "X-Stainless-Runtime-Version": "unknown",
  };
};
function he() {
  if (typeof navigator > "u" || !navigator) return null;
  let e = [
    { key: "edge", pattern: /Edge(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
    { key: "ie", pattern: /MSIE(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
    { key: "ie", pattern: /Trident(?:.*rv\:(\d+)\.(\d+)(?:\.(\d+))?)?/ },
    { key: "chrome", pattern: /Chrome(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
    { key: "firefox", pattern: /Firefox(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
    { key: "safari", pattern: /(?:Version\W+(\d+)\.(\d+)(?:\.(\d+))?)?(?:\W+Mobile\S*)?\W+Safari/ },
  ];
  for (let { key: n, pattern: o } of e) {
    let r = o.exec(navigator.userAgent);
    if (r) {
      let a = r[1] || 0,
        f = r[2] || 0,
        u = r[3] || 0;
      return { browser: n, version: `${a}.${f}.${u}` };
    }
  }
  return null;
}
var B = (e) => {
    if (e === "x32") return "x32";
    if (e === "x86_64" || e === "x64") return "x64";
    if (e === "arm") return "arm";
    if (e === "aarch64" || e === "arm64") return "arm64";
    if (e) return `other:${e}`;
    return "unknown";
  },
  V = (e) => {
    if (((e = e.toLowerCase()), e.includes("ios"))) return "iOS";
    if (e === "android") return "Android";
    if (e === "darwin") return "MacOS";
    if (e === "win32") return "Windows";
    if (e === "freebsd") return "FreeBSD";
    if (e === "openbsd") return "OpenBSD";
    if (e === "linux") return "Linux";
    if (e) return `Other:${e}`;
    return "Unknown";
  },
  j,
  BJr = () => j ?? (j = fe());
function I() {
  return Math.floor(Date.now() / 1000);
}
class Zlo {
  constructor(e, n) {
    (this.cached = null),
      (this.pendingRefresh = null),
      (this.nextForce = !1),
      (this.lastAdvisoryError = 0),
      (this.provider = e),
      (this.onAdvisoryRefreshError = n);
  }
  async getToken() {
    let e = this.nextForce;
    this.nextForce = !1;
    let n = this.cached;
    if (e || n == null) return (await this.refresh(e)).token;
    if (n.expiresAt == null) return n.token;
    let o = n.expiresAt - I();
    if (o > Pkd) return n.token;
    if (o > a0n) return (this.backgroundRefresh(), n.token);
    return (await this.refresh()).token;
  }
  invalidate() {
    (this.cached = null), (this.nextForce = !0);
  }
  refresh(e = !1) {
    if (this.pendingRefresh && !e) return this.pendingRefresh;
    return this.doRefresh(e);
  }
  backgroundRefresh() {
    if (this.pendingRefresh) return;
    if (I() - this.lastAdvisoryError < Okd) return;
    this.doRefresh().catch((e) => {
      (this.lastAdvisoryError = I()), this.onAdvisoryRefreshError?.(e);
    });
  }
  doRefresh(e = !1) {
    return (
      (this.pendingRefresh = this.provider(e ? { forceRefresh: !0 } : void 0).then(
        (n) => ((this.cached = n), (this.pendingRefresh = null), n),
        (n) => {
          throw ((this.pendingRefresh = null), n);
        },
      )),
      this.pendingRefresh
    );
  }
}
var VR = (e) => {
  if (typeof globalThis.process < "u") return globalThis.process.env?.[e]?.trim() || void 0;
  if (typeof globalThis.Deno < "u") return globalThis.Deno.env?.get?.(e)?.trim() || void 0;
  return;
};
var Nwd = "1.0",
  U9o = "1.0",
  pe = /^[A-Za-z0-9_.-]+$/;
function Y(e) {
  if (!e) throw Error("profile name is empty");
  if (e === "." || e === "..") throw Error(`profile name "${e}" is not allowed`);
  if (e.includes("/") || e.includes("\\"))
    throw Error(`profile name "${e}" must not contain path separators`);
  if (!pe.test(e))
    throw Error(
      `profile name "${e}" contains disallowed characters (allowed: letters, digits, '_', '.', '-')`,
    );
}
var q = async (e) => (await P(e))?.config ?? null,
  P = async (e) => {
    var n, o;
    let r = await v();
    if (r === null) return null;
    let a = e ?? (await M());
    if (a === null) return null;
    Y(a);
    let { fs: f, path: u } = await import("/$bunfs/root/chunk-gxg3hfrr.js"),
      _ = u.join(r, "configs", `${a}.json`),
      h;
    try {
      h = await f.promises.readFile(_, "utf-8");
    } catch (g) {
      if (g?.code !== "ENOENT") throw Error(`failed to read config file ${_}: ${g}`);
      h = null;
    }
    if (h === null) {
      let g = VR("ANTHROPIC_ORGANIZATION_ID"),
        y = VR("ANTHROPIC_IDENTITY_TOKEN_FILE"),
        A = VR("ANTHROPIC_FEDERATION_RULE_ID");
      if (A && g)
        return {
          fromFile: !1,
          config: {
            organization_id: g,
            workspace_id: VR("ANTHROPIC_WORKSPACE_ID"),
            base_url: VR("ANTHROPIC_BASE_URL"),
            authentication: {
              type: "oidc_federation",
              federation_rule_id: A,
              service_account_id: VR("ANTHROPIC_SERVICE_ACCOUNT_ID"),
              identity_token: y ? { source: "file", path: y } : void 0,
              scope: VR("ANTHROPIC_SCOPE"),
            },
          },
        };
      return null;
    }
    let w;
    try {
      w = JSON.parse(h);
    } catch (g) {
      throw Error(`failed to parse config file ${_}: ${g}`);
    }
    if (!w.authentication) throw Error(`config file ${_} is missing "authentication"`);
    let k = w.authentication.type;
    if (k !== "oidc_federation" && k !== "user_oauth")
      throw Error(`authentication.type "${k}" is not a known authentication type`);
    if (
      (w.organization_id ?? (w.organization_id = VR("ANTHROPIC_ORGANIZATION_ID")),
      w.workspace_id ?? (w.workspace_id = VR("ANTHROPIC_WORKSPACE_ID")),
      w.base_url ?? (w.base_url = VR("ANTHROPIC_BASE_URL")),
      (n = w.authentication).scope ?? (n.scope = VR("ANTHROPIC_SCOPE")),
      w.authentication.type === "oidc_federation")
    ) {
      if (!w.authentication.identity_token) {
        let g = VR("ANTHROPIC_IDENTITY_TOKEN_FILE");
        if (g) w.authentication.identity_token = { source: "file", path: g };
      }
      if (!w.authentication.federation_rule_id)
        w.authentication.federation_rule_id = VR("ANTHROPIC_FEDERATION_RULE_ID") ?? "";
      (o = w.authentication).service_account_id ??
        (o.service_account_id = VR("ANTHROPIC_SERVICE_ACCOUNT_ID"));
    }
    return { config: w, fromFile: !0 };
  };
var C = async (e, n) => {
    if (e?.authentication.credentials_path) return e.authentication.credentials_path;
    let o = await v();
    if (!o) return null;
    let r = n ?? (await M());
    if (!r) return null;
    Y(r);
    let { path: a } = await import("/$bunfs/root/chunk-gxg3hfrr.js");
    return a.join(o, "credentials", `${r}.json`);
  },
  v = async () => {
    if (!_e()) return null;
    let { path: e } = await import("/$bunfs/root/chunk-gxg3hfrr.js"),
      n = VR("ANTHROPIC_CONFIG_DIR");
    if (n) return n;
    if (BJr()["X-Stainless-OS"] === "Windows") {
      let f = VR("APPDATA");
      if (f) return e.join(f, "Anthropic");
      let u = VR("USERPROFILE");
      if (u) return e.join(u, "AppData", "Roaming", "Anthropic");
      return null;
    }
    let r = VR("XDG_CONFIG_HOME");
    if (r) return e.join(r, "anthropic");
    let a = VR("HOME");
    if (a) return e.join(a, ".config", "anthropic");
    return null;
  },
  _e = () => {
    let e = BJr()["X-Stainless-Runtime"];
    return e === "node" || e === "deno";
  },
  M = async () => {
    let e = await v();
    if (!e) return null;
    let n = VR("ANTHROPIC_PROFILE");
    if (n) return n;
    let { fs: o, path: r } = await import("/$bunfs/root/chunk-gxg3hfrr.js"),
      a = r.join(e, "active_config");
    try {
      return (await o.promises.readFile(a, "utf-8")).trim() || "default";
    } catch (f) {
      if (f?.code !== "ENOENT") throw Error(`failed to read ${a}: ${f}`);
      return "default";
    }
  };
function N(e) {
  if (!e) throw new ss("Identity token file path is empty");
  return async () => {
    let { fs: n } = await import("/$bunfs/root/chunk-gxg3hfrr.js"),
      o;
    try {
      o = await n.promises.readFile(e, "utf-8");
    } catch (a) {
      throw new ss(`Failed to read identity token file at ${e}: ${a}`);
    }
    let r = o.trim();
    if (!r) throw new ss(`Identity token file at ${e} is empty`);
    return r;
  };
}
function J(e) {
  if (!e) throw new ss("Identity token value is empty");
  return () => e;
}
function Z(e) {
  return async () => {
    lri(e.baseURL);
    let n = await e.identityTokenProvider();
    if (n.length > 16384)
      throw new Oy(
        `Identity token is ${Math.ceil(n.length / 1024)} KiB, exceeds the 16 KiB assertion limit`,
      );
    let o = {
      grant_type: Ckd,
      assertion: n,
      federation_rule_id: e.federationRuleId,
      organization_id: e.organizationId,
    };
    if (e.serviceAccountId) o.service_account_id = e.serviceAccountId;
    if (e.workspaceId) o.workspace_id = e.workspaceId;
    let r = `${e.baseURL}${ari}`,
      a;
    try {
      a = await e.fetch(r, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-beta": `${i0n},${xkd}`,
          "User-Agent": e.userAgent || `anthropic-sdk-typescript/${QB} oidcFederationProvider`,
        },
        body: JSON.stringify(o),
      });
    } catch (h) {
      throw new Oy(`Failed to reach token endpoint ${r}: ${h}`);
    }
    let f = a.headers.get("Request-Id");
    if (!a.ok) {
      let h = await a.text().catch(() => ""),
        w = wKe(h),
        k = "";
      if (a.status === 401)
        k = ` Ensure your federation rule matches your identity token. ${e.workspaceId ? "" : "If your federation rule is scoped to multiple workspaces, set the ANTHROPIC_WORKSPACE_ID environment variable, the 'workspace_id' config key, or the `workspaceId` option. "}View your authentication events in the Workload identity page of Claude Console for more details.`;
      throw new Oy(
        `Token exchange failed with status ${a.status}${f ? ` (request-id ${f})` : ""}: ${w}${k}`,
        a.status,
        w,
        f,
      );
    }
    let u = await dri(a, f),
      _ = Number(u.expires_in);
    if (!Number.isFinite(_))
      throw new Oy(
        `Token endpoint response missing required fields: ${JSON.stringify(wKe(u))}`,
        a.status,
        wKe(u),
        f,
      );
    return { token: u.access_token, expiresAt: I() + _ };
  };
}
function Q(e) {
  return async (n) => {
    let { fs: o } = await import("/$bunfs/root/chunk-gxg3hfrr.js");
    await Edo(e.credentialsPath, e.onSafetyWarning);
    let r;
    try {
      r = await o.promises.readFile(e.credentialsPath, "utf-8");
    } catch (R) {
      throw new Oy(`Credentials file not found at ${e.credentialsPath}: ${R}`);
    }
    let a;
    try {
      a = JSON.parse(r);
    } catch (R) {
      throw new Oy(`Credentials file at ${e.credentialsPath} is not valid JSON: ${R}`);
    }
    let f = a.access_token;
    if (!f) throw new Oy(`Credentials file at ${e.credentialsPath} must include 'access_token'`);
    let u = a.expires_at;
    if (!n?.forceRefresh && (u == null || I() < u - a0n)) return { token: f, expiresAt: u ?? null };
    let _ = a.refresh_token;
    if (!e.clientId || !_)
      throw new Oy(
        `Access token at ${e.credentialsPath} has expired and no refresh is available (client_id ${e.clientId ? "set" : "empty"}, refresh_token ${_ ? "set" : "empty"})`,
      );
    lri(e.baseURL);
    let h = { grant_type: Rkd, refresh_token: _, client_id: e.clientId },
      w = `${e.baseURL}${ari}`,
      k;
    try {
      k = await e.fetch(w, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-beta": i0n,
          "User-Agent": e.userAgent || `anthropic-sdk-typescript/${QB} userOAuthProvider`,
        },
        body: JSON.stringify(h),
      });
    } catch (R) {
      throw new Oy(`User OAuth refresh failed to reach token endpoint: ${R}`);
    }
    let g = k.headers.get("Request-Id");
    if (!k.ok) {
      let R = await k.text().catch(() => "");
      throw new Oy(`User OAuth refresh failed (HTTP ${k.status}): ${wKe(R)}`, k.status, wKe(R), g);
    }
    let y = await dri(k, g),
      A = Number(y.expires_in);
    if (!Number.isFinite(A))
      throw new Oy(
        `User OAuth refresh response missing or invalid expires_in: ${JSON.stringify(wKe(y))}`,
        k.status,
        wKe(y),
        g,
      );
    let E = I() + A,
      S = y.refresh_token || _;
    return (
      await N1t(e.credentialsPath, {
        ...a,
        version: U9o,
        type: "oauth_token",
        access_token: y.access_token,
        expires_at: E,
        refresh_token: S,
      }),
      { token: y.access_token, expiresAt: E }
    );
  };
}
function edo(e, n) {
  let o = e.authentication.credentials_path ?? null,
    r = (e.base_url || n.baseURL).replace(/\/+$/, ""),
    a = we(e, o, r, n),
    f = {};
  if (e.workspace_id && e.authentication.type === "user_oauth")
    f["anthropic-workspace-id"] = e.workspace_id;
  return { provider: a, extraHeaders: f, baseURL: e.base_url || void 0 };
}
async function Fwd(e, n) {
  let o = await P(n);
  if (!o) return null;
  let { config: r, fromFile: a } = o,
    f =
      r.authentication.credentials_path || !a
        ? r
        : {
            ...r,
            authentication: { ...r.authentication, credentials_path: (await C(r, n)) ?? void 0 },
          };
  return edo(f, e);
}
function we(e, n, o, r) {
  switch (e.authentication.type) {
    case "oidc_federation": {
      let a = e.authentication,
        f = me(a);
      if (!f)
        throw new Oy(
          "oidc_federation config requires an identity token (set authentication.identity_token, ANTHROPIC_IDENTITY_TOKEN_FILE, or ANTHROPIC_IDENTITY_TOKEN)",
        );
      if (!a.federation_rule_id)
        throw new Oy(
          "oidc_federation config requires 'federation_rule_id'. Set it in authentication.federation_rule_id in your profile, or via ANTHROPIC_FEDERATION_RULE_ID (profile takes precedence).",
        );
      if (!e.organization_id)
        throw new Oy(
          "oidc_federation config requires organization_id (set ANTHROPIC_ORGANIZATION_ID or config.organization_id)",
        );
      let u = Z({
        identityTokenProvider: f,
        federationRuleId: a.federation_rule_id,
        organizationId: e.organization_id,
        serviceAccountId: a.service_account_id,
        workspaceId: e.workspace_id,
        baseURL: o,
        fetch: r.fetch,
        userAgent: r.userAgent,
      });
      if (n) return ke(u, n, r.onCacheWriteError, r.onSafetyWarning);
      return u;
    }
    case "user_oauth": {
      if (!n)
        throw new Oy(
          "user_oauth config requires authentication.credentials_path (or load via a profile so it defaults to <config_dir>/credentials/<profile>.json)",
        );
      return Q({
        credentialsPath: n,
        clientId: e.authentication.client_id,
        baseURL: o,
        fetch: r.fetch,
        userAgent: r.userAgent,
        onSafetyWarning: r.onSafetyWarning,
      });
    }
    default: {
      let a = e.authentication.type;
      throw new Oy(`authentication.type "${a}" is not a known authentication type`);
    }
  }
}
function me(e) {
  if (e.identity_token) {
    let r = e.identity_token.source;
    if (r !== "file")
      throw new Oy(
        `identity_token.source "${r}" is not supported by this SDK version (only "file")`,
      );
    if (!e.identity_token.path)
      throw new Oy('identity_token.source "file" requires a non-empty path');
    return N(e.identity_token.path);
  }
  let n = VR("ANTHROPIC_IDENTITY_TOKEN_FILE");
  if (n) return N(n);
  let o = VR("ANTHROPIC_IDENTITY_TOKEN");
  if (o) return J(o);
  return null;
}
function ke(e, n, o, r) {
  return async (a) => {
    let { fs: f } = await import("/$bunfs/root/chunk-gxg3hfrr.js");
    await Edo(n, r);
    let u;
    try {
      let h = await f.promises.readFile(n, "utf-8");
      u = JSON.parse(h);
      let w = u?.access_token;
      if (w && !a?.forceRefresh) {
        let k = u?.expires_at;
        if (k == null || I() < k - a0n) return { token: w, expiresAt: k ?? null };
      }
    } catch (h) {
      if (h?.code !== "ENOENT" && !(h instanceof SyntaxError)) o?.(h);
    }
    let _ = await e(a);
    try {
      await N1t(n, {
        ...(u ?? {}),
        version: U9o,
        type: "oauth_token",
        access_token: _.token,
        expires_at: _.expiresAt,
      });
    } catch (h) {
      o?.(h);
    }
    return _;
  };
}
import { AsyncLocalStorage as Te } from "async_hooks";
import { mkdir as oe, readFile as L, stat as Ae } from "fs/promises";
import { dirname as Re, join as Ie, resolve as Oe } from "path";
import { dirname as ge } from "path";
var ye = { "fail-closed": 5, "fail-open": 15 };
function x(e, n, o) {
  return (r) => ee(n, () => e(r), o);
}
function nLa(e, n) {
  return ee(ge(e), n, "fail-closed");
}
async function ee(e, n, o) {
  let r = ye[o],
    a;
  try {
    a = await Ee(e, r, o);
  } catch (u) {
    if (o === "fail-closed" || u instanceof Oy) throw u;
    return (
      t(
        `wif: credentials lock unavailable at ${e} (${d(u)}); refreshing without cross-process serialization`,
      ),
      n()
    );
  }
  let f = fLa();
  try {
    return (l("tengu_wif_user_oauth_lock_acquired", { mode: p(o) }), await n());
  } finally {
    try {
      await a();
    } catch (u) {
      if (ka(u)) t(`wif: lock release failed: ${u}`);
      else i(u);
    } finally {
      f();
    }
    l("tengu_wif_user_oauth_lock_released", { mode: p(o) });
  }
}
async function Ee(e, n, o) {
  let r = r8o(`${e}.lock`),
    a;
  for (let f = 0; ; f++)
    try {
      return await tc(e, {
        stale: 60000,
        update: 5000,
        onCompromised: (u) => t(`WIF credentials lock compromised: ${u}`, { level: "error" }),
        ...r,
      });
    } catch (u) {
      let _ = b(u);
      if (_ !== "ELOCKED") {
        if (r === void 0 || _ === "ENOENT") throw a ?? u;
        (a = u),
          (r = void 0),
          l("tengu_wif_user_oauth_lock_shared_fs", { error_code: Zo(u), mode: p(o) }),
          f--;
        continue;
      }
      if (f >= n) {
        l("tengu_wif_user_oauth_lock_retry_limit", { attempt: f, mode: p(o) });
        let h = new Oy(`Could not acquire credentials lock at ${e} after ${n} retries`);
        throw ((h.cause = Object.assign(Error("credentials lock busy"), { code: "ELOCKED" })), h);
      }
      l("tengu_wif_user_oauth_lock_retry", { attempt: f, mode: p(o) }),
        await G(1000 + Math.random() * 1000);
    }
}
class se {
  generation = 0;
  credentialsPromise = void 0;
  tokenCachePromise = void 0;
  resolvedBaseUrlSnapshot = void 0;
  selection = void 0;
  signInKind = void 0;
  signInOrganization = void 0;
  tokenOrganization = void 0;
  countedAddresses = new Set();
  refuses = void 0;
  refusesExchange = void 0;
  renewsToken = !0;
  remembersRenewals = void 0;
  failedAccessTokens = new Set();
  reset() {
    (this.generation += 1),
      (this.credentialsPromise = void 0),
      (this.tokenCachePromise = void 0),
      (this.resolvedBaseUrlSnapshot = void 0),
      (this.selection = void 0),
      (this.signInKind = void 0),
      (this.signInOrganization = void 0),
      (this.tokenOrganization = void 0),
      this.countedAddresses.clear(),
      this.failedAccessTokens.clear();
  }
}
var Se = new W(() => new se());
function T() {
  return Se.of(F().host);
}
var Ce = 20;
function Rue() {
  return T().resolvedBaseUrlSnapshot;
}
function Soi(e) {
  if (M7() !== "user_oauth") return !0;
  let n = aZ();
  return n !== void 0 && y7o(n.dir, n.profile) === e;
}
function oLa() {
  let { signInKind: e, signInOrganization: n } = T();
  return e && { kind: e, organizationId: n };
}
function rLa(e, n) {
  T().tokenOrganization = { token: e, organization: n };
}
function sLa(e) {
  let n = T().tokenOrganization;
  return n !== void 0 && n.token === e ? n : void 0;
}
function woi() {
  T().tokenCachePromise = void 0;
}
function aZ() {
  let e = eC();
  return T().selection ?? (e === null ? void 0 : ae(e));
}
function ae(e) {
  let n = Oe(e),
    o = xdt(n),
    r;
  try {
    r = $1t(n, o)?.organizationUuid;
  } catch (a) {
    t(`The profile's credentials file could not be read: ${d(a)}`, { level: "warn" });
  }
  return { dir: n, profile: o, organization: r };
}
function j7e() {
  return U(T());
}
function U(e) {
  if (e.credentialsPromise === void 0) {
    let { generation: n } = e;
    e.credentialsPromise = ps(
      "wif_credentials_resolve",
      async () => {
        let o = eC();
        e.selection = o === null || _E() === "env-quad" ? void 0 : ae(o);
        let r = await De();
        if (e.generation !== n) return ne(e);
        if (r === null) return ((e.resolvedBaseUrlSnapshot = null), null);
        let a = s.ANTHROPIC_BASE_URL || r.base_url,
          f = a || "https://api.anthropic.com";
        if (a_d(f))
          return (
            t(
              "wif: no credential resolved: the exchange would go to the gateway of an organization sign-in",
            ),
            (e.resolvedBaseUrlSnapshot = f),
            null
          );
        (e.signInKind = r.authentication.type),
          (e.signInOrganization = r.organization_id),
          D(e, "resolve", a),
          D(e, "resolve", ve(), "local_oauth");
        let u = s.ANTHROPIC_BASE_URL ? void 0 : Pe(e, r.base_url);
        if (u !== void 0) throw ((e.resolvedBaseUrlSnapshot = r.base_url ?? null), u);
        let h = _E() === "env-quad" ? await $e(r, f) : await C(r),
          w = {
            ...r,
            base_url: a,
            ...(r.authentication.credentials_path || h === null
              ? {}
              : { authentication: { ...r.authentication, credentials_path: h } }),
          },
          [{ getUserAgent: k }, { getTLSFetchOptions: g }, { getProxyFetchOptions: y }] =
            await Promise.all([
              import("/$bunfs/root/chunk-mavhh6dn.js"),
              import("/$bunfs/root/chunk-9b7zbsms.js"),
              import("/$bunfs/root/chunk-cth2taxh.js"),
            ]),
          A = edo(w, {
            baseURL: f,
            fetch: (E, S) => {
              let R = ue.getStore();
              if (R?.isOpen) R.postedBody = S?.body;
              return fetch(E, {
                ...S,
                ...y({ forAnthropicAPI: !0, url: String(E) }),
                ...g(void 0),
                signal: AbortSignal.timeout(1e4),
              });
            },
            userAgent: k(),
            onSafetyWarning: (E) => t(E, { level: "warn" }),
            onCacheWriteError: (E) => t(String(E), { level: "warn" }),
          });
        if (h)
          switch (r.authentication.type) {
            case "user_oauth":
              A.provider = re(
                x(
                  ie(Ne(be(A.provider, h), h, e), h, "after-recorded-401", e),
                  Re(h),
                  "fail-closed",
                ),
                h,
                e,
              );
              break;
            case "oidc_federation": {
              let E = gdt();
              if (E === null) break;
              await oe(E, { recursive: !0, mode: 448 }).catch((S) =>
                t(`wif: cannot create ${E} (${d(S)}); the credentials lock may be unavailable`, {
                  level: "warn",
                }),
              ),
                (A.provider = re(x(ie(A.provider, h, "always", e), E, "fail-open"), h, e));
              break;
            }
          }
        if (e.generation !== n) return ne(e);
        return ((e.resolvedBaseUrlSnapshot = A.baseURL ?? null), A);
      },
      (o) => (o instanceof de ? "profile_address_refused" : "error"),
    ).catch((o) => {
      throw (
        t(`WIF credential resolution failed: ${d(o)}`, { level: "error" }),
        o instanceof Oy ? o : new Oy(d(o))
      );
    });
  }
  return e.credentialsPromise;
}
class de extends Oy {}
function Pe(e, n) {
  return;
}
function ve() {
  return s.USE_LOCAL_OAUTH ? s.CLAUDE_LOCAL_OAUTH_API_BASE : void 0;
}
function B9o(e, n) {
  D(T(), e, n);
}
function D(e, n, o, r) {}
function ne(e) {
  return (t("wif: sign-in state was reset during this lookup; looking it up again"), U(e));
}
async function iLa(e) {
  let n = T(),
    o = await ce(n).catch(() => null);
  if (o === null) return;
  if (e) {
    if ((n.failedAccessTokens.add(e), n.failedAccessTokens.size > Ce))
      for (let r of n.failedAccessTokens) {
        n.failedAccessTokens.delete(r);
        break;
      }
  }
  o.invalidate();
}
function aLa() {
  T().renewsToken = !1;
}
function lLa(e) {
  T().remembersRenewals = e;
}
class z extends Oy {}
function j9o(e, n) {
  let o = T();
  (o.refuses = e), (o.refusesExchange = n);
}
function dKe() {
  return ce(T());
}
function ce(e) {
  return (
    (e.tokenCachePromise ??= U(e).then((n) => {
      if (n === null) return null;
      let o = async (r) => {
        try {
          let a = await n.provider(r);
          return (c("wif_token_exchange"), a);
        } catch (a) {
          let f = a instanceof Oy ? a : new Oy(a instanceof Error ? a.message : String(a), null);
          if (f !== a) f.cause = a;
          if (!(f instanceof z)) m("wif_token_exchange", Fe(f));
          throw f;
        }
      };
      return new Zlo(
        async (r) => {
          let a = e.refusesExchange?.();
          if (a !== void 0) throw a;
          let f = await o(r),
            u = e.refuses?.();
          if (u !== void 0) throw u;
          return f;
        },
        (r) => t(String(r), { level: "warn" }),
      );
    })),
    e.tokenCachePromise
  );
}
async function X(e, n, o) {
  await Edo(e, (_) => t(_, { level: "warn" }));
  let r = JSON.parse(await L(e, "utf-8")),
    a = r.access_token,
    f = r.expires_at == null ? null : Number(r.expires_at),
    u =
      typeof a === "string" && a && !n.has(a) && (f === null || Date.now() / 1000 < f - a0n)
        ? { token: a, expiresAt: f }
        : null;
  if (u && o) {
    let _ = r.organization_uuid;
    o.tokenOrganization = { token: u.token, organization: typeof _ === "string" ? _ : void 0 };
  }
  return u;
}
function re(e, n, o) {
  return async (r) => {
    if (!r?.forceRefresh)
      try {
        let a = await X(n, o.failedAccessTokens, o);
        if (a !== null) return a;
      } catch {}
    if (!o.renewsToken)
      throw new z(
        "The saved sign-in token has expired, was refused or cannot be read. This command does not renew it; a session does.",
      );
    return e(r);
  };
}
var ue = new Te();
function Ne(e, n, o) {
  return async (r) => {
    let { generation: a } = o,
      f = null;
    try {
      if (o.remembersRenewals?.())
        await Edo(n, (w) => t(w, { level: "warn" })), (f = te(await L(n, "utf-8")));
    } catch {}
    let u = { isOpen: !0 },
      _,
      h = await (f === null
        ? e(r)
        : ue
            .run(u, () => e(r))
            .finally(() => {
              (_ = u.postedBody), (u.postedBody = void 0), (u.isOpen = !1);
            }));
    try {
      if (o.remembersRenewals?.()) {
        if (
          !(await X(n, o.failedAccessTokens, o).then(
            (k) => k !== null,
            () => !1,
          )) &&
          f !== null &&
          o.generation === a
        ) {
          let g = (typeof _ === "string" ? te(_) : null)?.refresh_token;
          if (f.access_token === h.token || (typeof g === "string" && f.refresh_token === g)) {
            let y = f.organization_uuid;
            o.tokenOrganization = {
              token: h.token,
              organization: typeof y === "string" ? y : void 0,
            };
          }
        }
      }
    } catch {}
    return h;
  };
}
function ie(e, n, o, r) {
  let { failedAccessTokens: a } = r;
  return async (f) => {
    if (!f?.forceRefresh) return e(f);
    if (o === "always" || a.size > 0)
      try {
        let u = await X(n, a, r);
        if (u !== null) {
          let { logEvent: _ } = await import("/$bunfs/root/chunk-x7x9mdcq.js"),
            { fromEnum: h } = await import("/$bunfs/root/chunk-fg03pewd.js");
          return (
            _("tengu_wif_user_oauth_refresh_race_resolved", { mode: h(o) }),
            t(
              "wif: adopting sibling-rotated access token from credentials file; skipping refresh grant",
            ),
            u
          );
        }
      } catch (u) {
        t(`wif: rotated-token adoption check failed: ${d(u)}`);
      }
    return e(f);
  };
}
function be(e, n) {
  let o = async () => {
    try {
      let r = await import("fs");
      return JSON.parse(await r.promises.readFile(n, "utf-8"));
    } catch {
      return null;
    }
  };
  return async (r) => {
    let f = (await o())?.refresh_token;
    try {
      return await e(r);
    } catch (u) {
      if (
        u instanceof Oy &&
        (u.statusCode === 400 || u.statusCode === 401) &&
        typeof u.body === "string" &&
        u.body.includes('"invalid_grant"') &&
        F1t(u) === null &&
        typeof f === "string" &&
        f
      )
        try {
          let _ = await o();
          if (_ && _.refresh_token === f) {
            let { logEvent: h } = await import("/$bunfs/root/chunk-x7x9mdcq.js");
            if ((await N1t(n, { ..._, refresh_token: void 0 }), !u.body.includes(DEt))) B0a(u);
            h("tengu_wif_user_oauth_refresh_token_cleared", {});
          }
        } catch (_) {
          if (_n(_)) t(`wif: refresh-token cleanup write failed: ${_}`);
          else i(Ze(H(_), "WIF: failed to clear stale user_oauth refresh_token"));
        }
      throw u;
    }
  };
}
function H6d(e) {
  if (e instanceof Oy && typeof e.statusCode === "number")
    return e.statusCode >= 500 || e.statusCode === 429 || e.statusCode === 408;
  let n = e;
  for (let o = 0; o < 4 && n instanceof Error; o++) {
    if (n.name === "TimeoutError" || xe(n)) return !0;
    n = n.cause;
  }
  return !1;
}
function xe(e) {
  let n = b(e);
  return (
    wrn(n, ["unresolved", "unreachable"]) ||
    n === "UND_ERR_CONNECT_TIMEOUT" ||
    n === "Timeout" ||
    n === "ELOCKED"
  );
}
function Fe(e) {
  if (d0n(e)) return "no_refresh_available";
  if (F1t(e)) return "account_on_hold";
  if (typeof e.body === "string" && e.body.includes('"invalid_grant"')) return "invalid_grant";
  if (typeof e.statusCode === "number") {
    if (e.statusCode >= 500) return "http_5xx";
    if (e.statusCode >= 400) return "http_4xx";
  }
  let n = e.message.toLowerCase();
  if (n.includes("parse") || n.includes("json")) return "parse_failed";
  return "network_error";
}
function v1t() {
  T().reset(), Z0a();
}
var O = (e) => process.env[e]?.trim() || void 0;
async function De() {
  if (_E() === "env-quad") {
    let e = O("ANTHROPIC_FEDERATION_RULE_ID"),
      n = O("ANTHROPIC_ORGANIZATION_ID");
    if (e && n) {
      let o = O("ANTHROPIC_IDENTITY_TOKEN_FILE");
      if (o && K()) return null;
      return {
        organization_id: n,
        workspace_id: O("ANTHROPIC_WORKSPACE_ID"),
        base_url: O("ANTHROPIC_BASE_URL"),
        authentication: {
          type: "oidc_federation",
          federation_rule_id: e,
          service_account_id: O("ANTHROPIC_SERVICE_ACCOUNT_ID"),
          identity_token: o ? { source: "file", path: o } : void 0,
          scope: O("ANTHROPIC_SCOPE"),
        },
      };
    }
  }
  if (K()) return null;
  return q();
}
async function $e(e, n) {
  if (e.authentication.type !== "oidc_federation") return null;
  let o = e.authentication.identity_token?.path,
    r;
  if (o)
    try {
      r = (await L(o, "utf-8")).trim();
    } catch (u) {
      return (
        t(`wif: cannot read identity token at ${o} (${d(u)}); federation token cache disabled`),
        null
      );
    }
  else r = O("ANTHROPIC_IDENTITY_TOKEN");
  if (!r) return (t("wif: no identity token; federation token cache disabled"), null);
  let a = gdt();
  if (a === null)
    return (
      t("wif: no config directory, or a diskless session; federation token cache disabled"), null
    );
  try {
    await oe(a, { recursive: !0, mode: 448 });
    {
      let u = await Ae(a),
        _ = u.mode & 511;
      if (_ & 63)
        return (
          t(
            `wif: ${a} is mode 0o${_.toString(8)} (filesystem ignores modes, or directory pre-existed shared); federation token cache disabled`,
          ),
          null
        );
      let h = process.getuid?.();
      if (h !== void 0 && u.uid !== h)
        return (
          t(`wif: ${a} is owned by uid ${u.uid}, not ${h}; federation token cache disabled`), null
        );
    }
  } catch (u) {
    return (t(`wif: cannot prepare ${a} (${d(u)}); federation token cache disabled`), null);
  }
  let f = Qe(
    JSON.stringify([
      e.authentication.federation_rule_id,
      e.organization_id,
      e.workspace_id ?? "",
      e.authentication.service_account_id ?? "",
      e.authentication.scope ?? "",
      n,
      Qe(r),
    ]),
  );
  return Ie(a, `${f}.json`);
}
export {
  QB,
  Hwd,
  BJr,
  Zlo,
  VR,
  Nwd,
  U9o,
  edo,
  Fwd,
  nLa,
  Rue,
  Soi,
  oLa,
  rLa,
  sLa,
  woi,
  aZ,
  j7e,
  B9o,
  iLa,
  aLa,
  lLa,
  j9o,
  dKe,
  H6d,
  v1t,
};
