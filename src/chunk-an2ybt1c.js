// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Cl } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xut } from "/$bunfs/root/chunk-6w9kfknr.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { li, x6, oTe, rTe, bV, dGa, IWt, yGa } from "/$bunfs/root/chunk-km97xqf9.js";
import { njt, Pvd, gNa, Q$, wZ, iF } from "/$bunfs/root/chunk-xs6bnakv.js";
import { lsn, qx } from "/$bunfs/root/chunk-fpen4vnx.js";
import { aO } from "/$bunfs/root/chunk-q25ar9dv.js";
import { Uue, djt } from "/$bunfs/root/chunk-b6qnje9k.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { mfo, Jns } from "/$bunfs/root/chunk-hwwp0pj5.js";
import { nrn, c$e } from "/$bunfs/root/chunk-h7erc8vx.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Ddo } from "/$bunfs/root/chunk-qaqp7p59.js";
import { NEt, U1t, iHa } from "/$bunfs/root/chunk-40kbbbmx.js";
import { aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { spawn as S } from "child_process";
var O = new Set([...lsn, "AWS_BEARER_TOKEN_BEDROCK", "INPUT_AWS_BEARER_TOKEN_BEDROCK"]),
  C = 20,
  T = 200;
class x1t extends A {}
var _ = "organization-credential-helper",
  I = {
    info: (e) => t(e),
    warn: (e) => t(e, { level: "warn" }),
    error: (e) => t(e, { level: "error" }),
  };
function HLn(e) {
  {
    let n = li();
    if (n === null) return;
    let r = rTe(n),
      i = x6(n);
    if (
      !r ||
      "refused" in r ||
      i === void 0 ||
      r.provider !== e ||
      (e === "firstParty" && Uue("ANTHROPIC_BASE_URL") !== i.ANTHROPIC_BASE_URL)
    )
      return;
    if (
      [
        ...djt(e).map(({ name: a }) => a),
        "ANTHROPIC_VERTEX_PROJECT_ID",
        "CLOUD_ML_REGION",
        ...Xut.map(([, a]) => a),
      ].some((a) => Object.hasOwn(i, a) && (Uue(a) ?? "") !== i[a])
    )
      return;
    return Jns(e, Q$(), wZ()?.awsCredentialExport, i.AWS_REGION) !== void 0 ? void 0 : r;
  }
  return;
}
function N$d(e) {
  {
    let n = e?.trim().toLowerCase(),
      r = mfo.flatMap((s) => Uue(s)?.trim() || []);
    if (!n || r.length === 0) return;
    let i = Q$(),
      a = R(i, mfo),
      o = dGa();
    for (let s of a) o.credentials.add(s);
    if (a.length > 0 || njt() !== null || !iF())
      o.resources = new Set(R(i, ["ANTHROPIC_FOUNDRY_RESOURCE"]).map((s) => s.toLowerCase()));
    let d = oTe().some((s) => s.ANTHROPIC_FOUNDRY_RESOURCE);
    if (!d && wZ()?.forceLoginOrgUUID === void 0) return;
    if (r.some((s) => o.credentials.has(s)))
      return o.resources.has(n) ? void 0 : "not_its_resource";
    return d && iF() ? "settings_unread" : void 0;
  }
  return;
}
function R(e, n) {
  return Object.entries(e ?? {})
    .filter(([r]) => n.includes(r.toUpperCase()))
    .map(([, r]) => r.trim())
    .filter((r) => r !== "");
}
function G6d(e) {
  {
    let n = N$d(e);
    if (n !== void 0) m("hybrid_foundry_key_refusal", n);
    if (n === "settings_unread")
      throw Error(
        "Claude Code did not send this request. This computer's managed settings could not be read, so the Microsoft Foundry key or token in use may be theirs, for another Foundry resource than the one in use. Ask your IT administrator to repair the managed settings.",
      );
    if (n !== void 0)
      throw Error(
        "Claude Code did not send this request. This computer's managed settings set the Microsoft Foundry key or token in use, which goes only to a Foundry resource that they set too. The resource in use comes from elsewhere, such as your organization's admin console or your own settings. Ask your IT administrator to set ANTHROPIC_FOUNDRY_RESOURCE to that resource beside the key, or to remove the key. If they have changed these settings, or you have signed out, start Claude Code again.",
      );
  }
}
async function JLa(e) {
  {
    let n = HLn(e);
    if (n === void 0) return;
    if ("gatewaySignIn" in n) return P(n);
    if ("identityProviderSignIn" in n) return N(n);
    y();
    let i = bV().held;
    if (i?.helper === n && Date.now() < i.expiresAt) return i.credential;
    let a = await w(n, () => k(n));
    return (y(), a);
  }
  return;
}
function w(e, n) {
  let r = bV();
  if (r.running?.helper !== e) {
    let i = n().finally(() => {
      if (r.running?.promise === i) r.running = void 0;
    });
    r.running = { helper: e, promise: i };
  }
  return r.running.promise;
}
async function P(e) {
  let n = await w(e, async () => {
    let r = bV(),
      i = r.afterRefusal;
    r.afterRefusal = !1;
    let a = await import("/$bunfs/root/chunk-qdfgnf15.js");
    return a.gatewaySignInCredential(e, i);
  });
  return HLn("firstParty") === e ? n : void 0;
}
function Boi(e) {
  let n = li();
  return n === null
    ? void 0
    : { organizationUuid: n, gatewayUrl: e.url, oidc: e.oidc, fetchedAt: e.fetchedAt };
}
async function N(e) {
  let n = await w(e, () => H(e, bV().identityProviderRefusedAt));
  return HLn("firstParty") === e ? n : void 0;
}
async function H(e, n) {
  if (IWt()?.areOffLimits() !== !1)
    throw new x1t(
      "Claude Code did not send this request. Your organization sends Claude Code's requests through its gateway, and this process may not use the sign-ins that this computer keeps \xB7 Start `claude` in a terminal instead",
      "The stored sign-in through the organization's identity provider is off limits",
    );
  let r = yGa();
  if (r === void 0)
    throw new x1t(
      "Claude Code did not send this request. Your organization sends Claude Code's requests through its gateway, and this part of Claude Code can't read your sign-in to it. This is a bug in Claude Code \xB7 Start `claude` in a terminal instead",
      "Nothing loads the sign-in through the organization's identity provider here",
    );
  let i = await r(),
    a = Boi(e);
  if (a === void 0)
    throw new x1t(
      "Claude Code did not send this request: this session's sign-in to your organization has ended. Start Claude Code again.",
      "The sign-in to the organization ended",
    );
  let o =
    n === void 0 ? await i.gatewayIdpCredential(a) : await i.renewGatewayIdpAfterRefusal(a, n);
  if (!o.ok && o.reason === "refused") o = await i.gatewayIdpCredential(a);
  if (!o.ok)
    throw new x1t(
      i.gatewayIdpUnusableMessage(o.reason),
      `No sign-in through the organization's identity provider can sign the request: ${o.reason}`,
    );
  let d = bV();
  if (d.identityProviderRefusedAt === n) d.identityProviderRefusedAt = void 0;
  return o.bearer;
}
function y() {
  let e = li();
  if (e !== null && Ddo(e)) return;
  if (((bV().held = void 0), e === null))
    throw (
      m("hybrid_credential_helper", "signed_out"),
      new x1t(
        "Your organization's credential helper doesn't run: this session's sign-in to your organization has ended. Start Claude Code again.",
        "Your organization's credential helper doesn't run: the sign-in ended",
      )
    );
  throw (
    m("hybrid_credential_helper", "not_allowed"),
    new x1t(
      "Your organization's credential helper doesn't run on this computer: this computer's managed settings no longer allow commands from your organization's settings. Ask this computer's administrator.",
      "Your organization's credential helper doesn't run on this computer",
    )
  );
}
function z6d(e, n, r) {
  {
    let i = bV(),
      a = i.held,
      o = HLn(e);
    if (o !== void 0 && "gatewaySignIn" in o) {
      if (i.gatewaySignIn.heldAt > n) return !0;
      return ((i.afterRefusal = r && i.gatewaySignIn.refreshInFlight === null), !1);
    }
    if (o !== void 0 && "identityProviderSignIn" in o) {
      if (r) {
        if (i.identityProviderRefusedAt === void 0 && i.running?.helper === o) i.running = void 0;
        i.identityProviderRefusedAt = Math.max(
          i.identityProviderRefusedAt ?? 0,
          Date.now() - (performance.now() - n),
        );
      }
      return !1;
    }
    if (a === void 0 || a.helper !== o) return !1;
    if (a.fetchedAt > n) return !0;
    (i.held = void 0), (i.afterRefusal = r && i.running?.helper !== o);
  }
  return !1;
}
var v = new Set(["PYTHONNOUSERSITE", "PYTHONSAFEPATH", "GIT_CONFIG_NOSYSTEM"]),
  L = new Set([
    "__PYVENV_LAUNCHER__",
    "PSEXECUTIONPOLICYPREFERENCE",
    "GIO_EXTRA_MODULES",
    "NPM_CONFIG_GIT",
    "NPM_CONFIG_SHELL",
    "YARN_YARN_PATH",
  ]),
  G = new Set(["CLOUDSDK_PYTHON", "BROWSER"]);
async function k(e) {
  let n = bV(),
    r = n.afterRefusal;
  (n.afterRefusal = !1), y();
  let i = await NEt(e.command, e.args);
  if (i !== void 0) {
    m("hybrid_credential_helper", "program_not_verified");
    let { cause: l, errorHint: g } = U1t(i);
    throw new x1t(
      `Your organization's credential helper didn't run, and the request wasn't sent: ${l}. ${g}`,
      "Your organization's credential helper didn't run",
    );
  }
  let a = li(),
    { runCredentialHelper: o } = await import("/$bunfs/root/chunk-2tbyp45e.js").then((m) =>
      Et(m.default, 1),
    ),
    { outcome: d, parsed: s } = await o(
      e.command,
      e.args,
      r ? Math.min(e.timeoutSec, C) : e.timeoutSec,
      joi({
        ...e.env,
        CLAUDE_HELPER_CONTEXT: r ? "mid-session-refresh" : Cl() ? "interactive" : "background",
      }),
      { run: Woi, log: I, logTag: _ },
    );
  if (!d.ok || s === null) {
    let l = d.ok ? "unparsable" : d.reason;
    throw (
      m("hybrid_credential_helper", l),
      new x1t(
        `Your organization's credential helper didn't give a credential (${l}). Run claude with --debug for details, or ask your administrator.`,
        "Your organization's credential helper didn't give a credential",
      )
    );
  }
  if (!/^[\x20-\x7e\x80-\xff]+$/.test(s.token))
    throw (
      m("hybrid_credential_helper", "unsendable"),
      new x1t(
        "Your organization's credential helper gave a credential with a character that a request header can't hold. Ask your administrator.",
        "Your organization's credential helper gave a credential a request header can't hold",
      )
    );
  if (s.headers !== void 0 && Object.keys(s.headers).length > 0)
    t(`[${_}] the helper's headers are not used; only its token signs the requests`, {
      level: "warn",
    });
  if ((c("hybrid_credential_helper"), a !== null && rTe(a) === e))
    n.held = {
      helper: e,
      credential: s.token,
      fetchedAt: performance.now(),
      expiresAt: Date.now() + e.ttlSec * 1000,
    };
  return s.token;
}
function joi(e) {
  let n = Q$() ?? {},
    r = new Set(),
    i = aO(() => {
      let a = { ...Gs() };
      for (let [o, d] of Object.entries(a)) {
        let s = o.toUpperCase();
        if (
          (gNa(o) || c$e(o) || (nrn(o) && s !== "PATH") || L.has(s)) &&
          !v.has(s) &&
          !G.has(s) &&
          n[o] !== d
        )
          r.add(o), delete a[o];
      }
      if (!Object.keys(a).some((o) => o.toUpperCase() === "GIT_CONFIG_GLOBAL"))
        a.GIT_CONFIG_GLOBAL = Pvd(E() === "windows" ? "win32" : "posix");
      return { ...a, ...e };
    });
  if (r.size > 0)
    t(
      `Organization helper: started without ${[...r].join(", ")}. A variable that can load code reaches it only when this computer's managed settings set the same value.`,
    );
  for (let a of Object.keys(i)) if (O.has(qx(a))) delete i[a];
  return i;
}
async function Woi(e, n) {
  let { runHelperExecutable: r } = await import("/$bunfs/root/chunk-2tbyp45e.js").then((m) =>
    Et(m.default, 1),
  );
  return r(e, n, { spawn: U, log: I, redactArg: () => "[argument]", redactStderr: () => "" });
}
function U(e, n, r) {
  return new Promise((i, a) => {
    aA();
    let o = S(e, n, {
        shell: !1,
        cwd: iHa(),
        env: r.env,
        signal: r.signal,
        killSignal: r.killSignal,
        windowsVerbatimArguments: r.windowsVerbatimArguments,
        windowsHide: r.windowsHide,
      }),
      d = { stdout: "", stderr: "" },
      s = { stdout: 0, stderr: 0 },
      l = setTimeout((u, f) => u.kill(f), r.timeout, o, r.killSignal),
      g;
    o.on("error", (u) => {
      clearTimeout(l),
        clearTimeout(g),
        t(`Organization helper did not start (${b(u) ?? u.name})`, { level: "error" }),
        a(u);
    });
    for (let u of ["stdout", "stderr"]) {
      let f = o[u];
      f?.setEncoding("utf8"),
        f?.on("data", (h) => {
          if (((d[u] += h), (s[u] += Buffer.byteLength(h)), s[u] > r.maxBuffer))
            o.kill(r.killSignal),
              t("Organization helper wrote more than its output limit", { level: "error" }),
              a(Error("The helper wrote more than its output limit."));
        });
    }
    o.on("exit", (u) => {
      clearTimeout(l),
        (g = setTimeout(
          (f, h) => {
            f.stdout?.destroy(), f.stderr?.destroy(), h();
          },
          T,
          o,
          () => i({ ...d, code: u }),
        ));
    }),
      o.on("close", (u) => {
        clearTimeout(g), i({ ...d, code: u });
      }),
      o.stdin?.end();
  });
}
export { x1t, HLn, N$d, G6d, JLa, Boi, z6d, joi, Woi };
