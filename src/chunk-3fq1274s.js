// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { SU } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, x, Te, u, Ne, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { km, qD, d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Jnr } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { rf } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { mh } from "/$bunfs/root/chunk-vsyqv80r.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { MH, Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Aw, Vvt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { hae } from "/$bunfs/root/chunk-q25ar9dv.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Nzi, BAr } from "/$bunfs/root/chunk-5p81zjq5.js";
import { wjs, I_t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { W7o } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { createHash as ie } from "crypto";
import { dirname as oe, join as k } from "path";
import { constants as Y } from "fs";
import { open as J } from "fs/promises";
import { join as S } from "path";
var Z = 4194304,
  Q = 5,
  ee = [
    "sso_account_id",
    "sso_role_name",
    "sso_session",
    "sso_start_url",
    "role_arn",
    "source_profile",
    "credential_source",
    "credential_process",
    "web_identity_token_file",
    "region",
  ],
  te = [
    "type",
    "client_email",
    "audience",
    "service_account_impersonation_url",
    "quota_project_id",
  ],
  re = f(() => {
    let e = o()
      .optional()
      .catch(void 0);
    return u({
      type: e,
      client_email: e,
      audience: e,
      service_account_impersonation_url: e,
      quota_project_id: e,
    });
  });
async function O(e) {
  try {
    let r = await J(e, Y.O_RDONLY | MH | Ho);
    try {
      let n = await r.stat();
      if (!n.isFile() || n.size > Z) {
        t(
          "[3p-model-memory] an AWS or gcloud identity file is over 4 MB or not a regular file, so start-up model checks will not reuse saved results",
        );
        return;
      }
      let a = Buffer.alloc(n.size),
        c = 0;
      while (c < n.size) {
        let { bytesRead: i } = await r.read(a, c, n.size - c, c);
        if (i === 0) break;
        c += i;
      }
      return { text: a.subarray(0, c).toString("utf8"), mtimeMs: n.mtimeMs };
    } finally {
      await r.close();
    }
  } catch (r) {
    if (q(r)) return { text: "" };
    t(`[3p-model-memory] identity file unreadable: ${b(r) ?? "unknown"}`);
    return;
  }
}
var F = W7o(
  async () => {
    let { getHomeDir: e, loadSharedConfigFiles: r } = await import(
        "/$bunfs/root/chunk-xvmbcmet.js"
      ).then((m) => Et(m.default, 1)),
      n = e(),
      a = Jnr(s.AWS_CONFIG_FILE || S(n, ".aws", "config"), n),
      c = Jnr(s.AWS_SHARED_CREDENTIALS_FILE || S(n, ".aws", "credentials"), n);
    if ((await Promise.all([O(a), O(c)])).includes(void 0)) return;
    try {
      let { configFile: l, credentialsFile: _ } = await r({
          configFilepath: a,
          filepath: c,
          ignoreCache: !0,
        }),
        m = [],
        p = hae("AWS_PROFILE") || "default";
      for (let E = 0; p && E <= Q; E++) {
        let g = { ...l[p], ..._[p] };
        m.push(`profile=${p}`);
        for (let A of ee) m.push(`${A}=${g[A] ?? ""}`);
        if (g.sso_session) {
          let A = l[`sso-session.${g.sso_session}`];
          m.push(`sso_session_start_url=${A?.sso_start_url ?? ""}`);
        }
        m.push(`aws_access_key_id=${g.aws_access_key_id ?? ""}`),
          (p = g.source_profile && g.source_profile !== p ? g.source_profile : void 0);
      }
      return m.join(`
`);
    } catch (l) {
      t(`[3p-model-memory] AWS config unreadable: ${b(l) ?? "unknown"}`);
      return;
    }
  },
  () => "aws",
);
function ne(e) {
  let r = !1,
    n = {};
  for (let a of e.split(/\r?\n/)) {
    let c = a.trim(),
      i = /^\[(.+)\]$/.exec(c);
    if (i?.[1] !== void 0) {
      r = i[1].trim() === "core";
      continue;
    }
    let l = /^(project|account)\s*=\s*(.*)$/.exec(c);
    if (r && l?.[1] !== void 0 && l[2] !== void 0) n[l[1]] = l[2].trim();
  }
  return [`project=${n.project ?? ""}`, `account=${n.account ?? ""}`];
}
var j = W7o(
  async () => {
    let e = BAr(),
      r = await O(S(e, "active_config"));
    if (r === void 0) return;
    let n = s.CLOUDSDK_ACTIVE_CONFIG_NAME || r.text.trim() || "default",
      a =
        s.GOOGLE_APPLICATION_CREDENTIALS ||
        s.google_application_credentials ||
        S(Nzi(), "application_default_credentials.json"),
      [c, i] = await Promise.all([O(S(e, "configurations", `config_${n}`)), O(a)]);
    if (c === void 0 || i === void 0) return;
    let l = [`config=${n}`, ...ne(c.text)],
      _ = i.text ? re().safeParse(tt(i.text, !1)) : void 0,
      m = _?.success ? _.data : {};
    for (let p of te) l.push(`${p}=${m[p] ?? ""}`);
    if (m.type === "authorized_user") l.push(`adc_file=${i.mtimeMs}`);
    return l.join(`
`);
  },
  () => "gcp",
);
var se = 900000,
  rtt = 86400000,
  ce = 600000,
  ae = 604800000,
  de = "1",
  P = 1,
  N = 65536,
  ue = 16,
  fe = 32,
  h = "[3p-model-memory]",
  le = 300,
  me = {
    refused: "the provider refuses this model for the account",
    denied: "an IAM or SCP policy denies the call",
    temporary: "nothing learned about the model",
    failed: "a failure this build cannot interpret",
  },
  pe = f(() =>
    jo("s", [Ne({ s: x("ok"), at: T() }), Ne({ s: x("refused"), at: T(), rc: T().optional() })]),
  ),
  _e = f(() => Ne({ version: x(P), entries: Te(o(), Te(o(), pe())) })),
  ge = f(() => u({ version: T() })),
  v = Symbol("newer format");
function FAr() {
  return k(ot(), "cache", "model-access.json");
}
function LAl() {
  return k(ot(), "cache", "provider-probe-verdicts.json");
}
function Ae() {
  return (
    Boolean(s.AWS_BEARER_TOKEN_BEDROCK) ||
    Boolean(s.CLOUDSDK_AUTH_ACCESS_TOKEN) ||
    Boolean(s.CLAUDE_CODE_SKIP_VERTEX_AUTH && s.ANTHROPIC_API_KEY) ||
    Aw() ||
    Vvt() !== void 0 ||
    (Boolean(
      s.CLAUDE_CODE_SKIP_BEDROCK_AUTH ||
        s.CLAUDE_CODE_SKIP_VERTEX_AUTH ||
        s.CLAUDE_CODE_SKIP_MANTLE_AUTH,
    ) &&
      import.meta.require("/$bunfs/root/chunk-kah3x474.js").getConfiguredApiKeyHelper() !==
        void 0) ||
    import.meta
      .require("/$bunfs/root/chunk-t9pqj9gr.js")
      .activeHybridHelper(
        import.meta.require("/$bunfs/root/chunk-43gy6gcj.js").getAPIProvider(),
      ) !== void 0
  );
}
function Ayn() {
  let e = s.ANTHROPIC_CUSTOM_HEADERS;
  if (!e) return "";
  let r = [];
  for (let n of e.split(/\n|\r\n/)) {
    let a = n.indexOf(":");
    if (a !== -1) r.push(n.slice(0, a).trim().toLowerCase());
  }
  return r
    .filter((n) => n !== "")
    .sort()
    .join(",");
}
async function Cyn(
  e,
  r,
  n = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.1.333",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2026-11-30T17:08:29Z",
    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
    HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
    DD_SOURCEMAP_GROUP: "default",
  }.VERSION,
) {
  try {
    if (K() || s.CLAUDE_CODE_SKIP_MODEL_ACCESS_MEMORY || Ae()) return;
    let a = e === "vertex" ? await j() : await F();
    if (a === void 0) return;
    let c = await r();
    return ie("sha256")
      .update([e, de, n, ...c.map((i) => i ?? ""), a].join("\x00"))
      .digest("hex")
      .slice(0, 24);
  } catch (a) {
    t(`${h} not used this start: ${b(a) ?? "unknown"}`);
    return;
  }
}
var R = W7o(async (e) => {
    let r = await V(e);
    return r === v ? {} : r;
  }),
  z = W7o(async (e) => {});
async function V(e) {
  if (K()) return {};
  let r;
  try {
    let i = Xn();
    if (Lr === 0) {
      let l = await i.lstat(e);
      if (l !== void 0 && !l.isFile) return {};
    }
    r = await i.readTail(e, N + 1, { noFollow: !0 });
  } catch (i) {
    if (!q(i)) t(`${h} read failed: ${b(i) ?? "unknown"}`);
    return {};
  }
  if (r.length > N) return (t(`${h} file over 64 KB; ignoring it`), {});
  let n = tt(r.toString("utf8"), !1),
    a = ge().safeParse(n);
  if (a.success && a.data.version > P) return v;
  let c = _e().safeParse(n);
  if (!c.success) return (t(`${h} file not in this format; ignoring it`), {});
  return c.data.entries;
}
function C(e, r) {
  if (e === void 0 || e.at > r) return;
  if (e.s === "ok") return r - e.at <= se ? { state: "ok", at: e.at } : void 0;
  if (r - e.at > rtt) return;
  return {
    state: "refused",
    at: e.at,
    ...(e.rc !== void 0 && e.rc <= r && { recheckClaimedAt: e.rc }),
  };
}
async function mIt(e, r, n = Date.now()) {
  return C((await R(FAr()))[e]?.[r], n);
}
function B(e, r = Date.now()) {
  return e.state === "refused" && r - Math.max(e.at, e.recheckClaimedAt ?? 0) >= ce;
}
function M(e, r, n, a) {
  if (K()) return Promise.resolve(n(void 0));
  let c = FAr(),
    l = z(c)
      .then(async () => {
        let _ = await V(c);
        if (_ === v) return n(void 0);
        let m = W(_, e, r, n, a);
        try {
          let p = Xn();
          await p.mkdir(oe(c)), await p.atomicWrite(c, y({ version: P, entries: m }), 384);
        } catch (p) {
          t(`${h} write failed: ${b(p) ?? "unknown"}`);
        }
        return m[e]?.[r];
      })
      .catch(() => {
        return;
      });
  return (
    z.cache.set(
      c,
      l.then(() => {}),
    ),
    l
  );
}
function D(e, r, n, a) {
  let c = FAr(),
    i = R(c);
  R.cache.set(
    c,
    i.then(
      (l) => W(l, e, r, () => n, a),
      () => ({}),
    ),
  );
}
async function hIt(e, r, n, a = Date.now()) {
  let c = { s: n, at: a };
  D(e, r, c, a), await M(e, r, () => c, a);
}
async function Ee(e, r, n = Date.now()) {
  D(e, r, void 0, n),
    await M(
      e,
      r,
      () => {
        return;
      },
      n,
    );
}
async function be(e, r, n = Date.now()) {
  let a = !1,
    c = await M(
      e,
      r,
      (l) => {
        let _ = C(l, n);
        if (_ !== void 0 && B(_, n)) return ((a = !0), { s: "refused", at: _.at, rc: n });
        return l;
      },
      n,
    );
  if ((D(e, r, c, n), a)) return { claimed: !0 };
  let i = C(c, n);
  return i === void 0 ? { claimed: !1 } : { claimed: !1, current: i };
}
function W(e, r, n, a, c) {
  let i = {};
  for (let [m, p] of Object.entries(e)) {
    let E = {};
    for (let [g, A] of Object.entries(p)) {
      let w = A.s === "ok" ? ae : rtt;
      if (A.at <= c + w && c - A.at <= w) E[g] = A;
    }
    i[m] = E;
  }
  let l = a(i[r]?.[n]),
    _ = { ...i[r] };
  if ((delete _[n], l !== void 0)) _[n] = l;
  return (
    (i[r] = Object.fromEntries(
      Object.entries(_)
        .sort(([, m], [, p]) => p.at - m.at)
        .slice(0, fe),
    )),
    Object.fromEntries(
      Object.entries(i)
        .filter(([, m]) => Object.keys(m).length > 0)
        .sort(([, m], [, p]) => I(p) - I(m))
        .slice(0, ue),
    )
  );
}
function I(e) {
  return Math.max(...Object.values(e).map((r) => r.at));
}
function U(e) {
  if (typeof e !== "object" || e === null || !("status" in e)) return;
  return typeof e.status === "number" ? e.status : void 0;
}
function he(e, r, n) {
  if (r === "refused" || r === "denied") return r;
  if (wjs(e, n)) return "failed";
  let a = U(n);
  return r === "credential" || a === void 0 || a === 408 || a === 429 || a >= 500
    ? "temporary"
    : "failed";
}
async function $Ar(e, r, n, a, c) {
  let i = await ye(e, r, n, a, c);
  return (c?.onVerdict?.(i.verdict, i.rememberedAt), i.verdict);
}
async function ye(e, r, n, a, c) {
  if (r !== void 0 && !c?.live) {
    let i = await mIt(r, n),
      l = !1;
    if (i !== void 0 && c?.isDefault && B(i)) {
      let m = await be(r, n);
      (l = m.claimed), (i = m.claimed ? void 0 : m.current);
    }
    if (i !== void 0)
      return (
        t(`${h} ${e} ${n}: ${i.state} (remembered)`),
        { verdict: i.state === "ok" ? "accessible" : "refused", rememberedAt: i.at }
      );
    let _ = await H(e, r, n, a, c);
    if (l && _ === "denied") return (hIt(r, n, "refused"), { verdict: "refused" });
    return { verdict: _ };
  }
  return { verdict: await H(e, r, n, a, c) };
}
async function H(e, r, n, a, c) {
  let i = await a(),
    l = i.accessible ? void 0 : I_t(e, i.error);
  if (l === "outdated") {
    let L = c?.versionTooOld === "unavailable",
      X = L ? "not switching to it" : "keeping it, so the first request shows the update message";
    if (
      (t(
        `${h} ${e} ${n}: needs a newer Claude Code than ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}; ${X} (not saved; any earlier answer cleared)`,
      ),
      r !== void 0)
    )
      Ee(r, n);
    return L ? "failed" : "accessible";
  }
  if (r !== void 0 && (i.accessible || l === "refused")) hIt(r, n, i.accessible ? "ok" : "refused");
  if (i.accessible || l === void 0) return "accessible";
  let _ = he(n, l, i.error),
    m = U(i.error),
    p = m !== void 0 ? null : mh(i.error),
    E =
      i.error instanceof qD
        ? "timeout"
        : m !== void 0
          ? `HTTP ${m}`
          : p !== null
            ? rf(p.code)
            : i.error instanceof km
              ? "connection error"
              : "no HTTP status",
    g = p?.message ?? d(i.error),
    A = m !== void 0 ? `${m} ` : p !== null ? `${p.code}: ` : void 0,
    w = rf(A !== void 0 && g.startsWith(A) ? g.slice(A.length) : g);
  return (
    t(
      `${h} ${e} ${n}: check failed: ${me[_]} (${l === "credential" ? "a credential error, " : ""}${E}: ${SU(w, le)})`,
      { level: _ === "refused" || _ === "denied" ? "debug" : "error" },
    ),
    _
  );
}
async function UAr(e, r, n, a) {
  let c = [];
  for (let l of e) {
    let _ = await Promise.all(l.map(n)),
      m = await Promise.all(l.map((E) => r(E, !1))),
      p = l.find((E, g) => m[g]);
    if (p !== void 0) return p;
    c.push(...l.filter((E, g) => _[g]));
  }
  if (c.length === 0 || Date.now() > a) return;
  let i = await Promise.all(c.map((l) => r(l, !0)));
  return c.find((l, _) => i[_]);
}
export { rtt, FAr, LAl, Ayn, Cyn, mIt, hIt, $Ar, UAr };
