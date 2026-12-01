// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  dee,
  NV,
  Tmo,
  lpi,
  Amo,
  x$n,
  dpi,
  gnr,
  UJe,
  BJe,
  cpi,
  nas,
  K,
} from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { u6 } from "/$bunfs/root/chunk-n2z8bn4h.js";
import { lX, f0 } from "/$bunfs/root/chunk-2an4mg8z.js";
import { U7o } from "/$bunfs/root/chunk-y7rbdtgn.js";
import { _Je, Exd, Mui } from "/$bunfs/root/chunk-0xbq7p7z.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
import { mkdirSync as I, writeFileSync as L } from "fs";
import { unlink as P } from "fs/promises";
var T = "/home/claude/.claude/remote",
  dae = `${T}/.oauth_token`,
  GEt = `${T}/.api_key`,
  k$e = `${T}/.session_ingress_token`,
  eNa = [dae, GEt, k$e],
  zEt = U7o;
function D(e, n, r, { skipInReviewOrigin: o = !1 } = {}) {
  if (!s.CLAUDE_CODE_REMOTE) return;
  if (K()) {
    t(`Skipping ${r} disk persistence in a session with no disk`);
    return;
  }
  if (sd()) {
    t(`Skipping ${r} disk persistence in a tool server's daemon`);
    return;
  }
  if (o && lX()) {
    t(`Skipping ${r} disk persistence in review-origin session`);
    return;
  }
  try {
    I(T, { recursive: !0, mode: 448 }),
      L(e, n, { encoding: "utf8", mode: 384 }),
      t(`Persisted ${r} to ${e} for subprocess access`);
  } catch (i) {
    t(`Failed to persist ${r} to disk (non-fatal): ${d(i)}`, { level: "error" });
  }
}
async function lvd() {
  if (!s.CLAUDE_CODE_REMOTE || K()) return;
  for (let e of eNa)
    try {
      await P(e), t(`Removed the credential file at ${e}`);
    } catch (n) {
      if (!q(n))
        t(`Failed to remove the credential file at ${e} (non-fatal): ${b(n) ?? "unknown error"}`, {
          level: "error",
        });
    }
}
function R(e) {
  return s.platform !== "linux" && e.startsWith(`${T}/`);
}
function v(e) {
  return !s.CLAUDE_CODE_REMOTE && e.startsWith(`${T}/`) && u6("/home");
}
function Hdt(e, n) {
  return zdo(e, n).token;
}
function zdo(e, n) {
  if (sd()) return { token: null, miss: "enoent" };
  if (f0()) return { token: null, miss: "enoent" };
  if (K() || R(e) || v(e)) return { token: null, miss: "enoent" };
  try {
    let r = _Je(e, { maxBytes: zEt, regularFileOnly: !0 }).trim();
    if (!r) return { token: null, miss: "empty" };
    return (t(`Read ${n} from well-known file ${e}`), { token: r });
  } catch (r) {
    if (q(r)) return { token: null, miss: "enoent" };
    return (
      t(`Failed to read ${n} from ${e}: ${d(r)}`, { level: "debug" }),
      { token: null, miss: b(r) === "EACCES" ? "eacces" : "other" }
    );
  }
}
async function O(e, n, r, o, { skipInReviewOrigin: i = !1 } = {}) {
  if (!s.CLAUDE_CODE_REMOTE) return;
  if (K()) {
    t(`Skipping ${r} disk persistence in a session with no disk`);
    return;
  }
  if (sd()) {
    t(`Skipping ${r} disk persistence in a tool server's daemon`);
    return;
  }
  if (i && lX()) {
    t(`Skipping ${r} disk persistence in review-origin session`);
    return;
  }
  let m = await o.writeHandoffCredential(e, n);
  if (m.state === "written") {
    t(`Persisted ${r} to ${e} for subprocess access`);
    return;
  }
  t(`Failed to persist ${r} to disk (non-fatal): ${m.code ?? "unknown error"}`, { level: "error" });
}
async function F(e, n, r) {
  if (sd() || f0() || K() || R(e) || v(e)) return null;
  let o = await r.readHandoffCredential(e, { symlinkAtPath: "follow" });
  switch (o.state) {
    case "present": {
      let i = o.contents.trim();
      if (!i) return null;
      return (t(`Read ${n} from well-known file ${e}`), i);
    }
    case "absent":
      return null;
    case "read-failed":
      return (
        t(`Failed to read ${n} from ${e}: ${o.code ?? "unknown error"}`, { level: "debug" }), null
      );
  }
}
function zri({
  envVar: e,
  wellKnownPath: n,
  readPath: r = n,
  label: o,
  fileLabel: i = o,
  getCached: m,
  setCached: a,
  skipInReviewOrigin: _ = !1,
}) {
  let g = m();
  if (g !== void 0) return g;
  let A = process.env[e];
  if (!A) {
    let u = Hdt(r, i);
    return (BJe(e, "file", u), a(u), u);
  }
  let p = parseInt(A, 10);
  if (Number.isNaN(p))
    return (
      t(`${e} must be a valid file descriptor number, got: ${A}`, { level: "error" }), a(null), null
    );
  if (Mui(p)) {
    let u = h(),
      c = u ? Q1t(p, o) : Hdt(r, i);
    if (u) delete process.env[e], UJe(e);
    if ((BJe(e, u ? "descriptor_direct" : "file_after_socket", c), a(c), c && u))
      D(n, c, i, { skipInReviewOrigin: _ });
    return c;
  }
  try {
    let u = `/proc/self/fd/${p}`,
      c = _Je(u, { maxBytes: zEt }).trim();
    if (!c) return (t(`File descriptor contained empty ${o}`, { level: "error" }), a(null), null);
    return (
      t(`Successfully read ${o} from file descriptor ${p}`),
      BJe(e, "descriptor_by_path", c),
      a(c),
      D(n, c, i, { skipInReviewOrigin: _ }),
      c
    );
  } catch (u) {
    t(`Failed to read ${o} from file descriptor ${p}: ${d(u)}`, { level: "error" });
    let c = Hdt(r, i);
    if (c) return (BJe(e, "file_after_failed_read", c), a(c), c);
    let y = b(u);
    if ((y === "EACCES" || y === "EPERM") && h()) {
      let l = Q1t(p, o);
      if ((delete process.env[e], UJe(e), l))
        return (BJe(e, "descriptor_direct", l), a(l), D(n, l, i, { skipInReviewOrigin: _ }), l);
    }
    return (a(null), null);
  }
}
function h() {
  return (!s.CLAUDE_CODE_REMOTE || f0()) && typeof process.send !== "function";
}
function Q1t(e, n) {
  try {
    t(`Reading ${n} from inherited descriptor ${e} (until newline or end-of-stream)`);
    let r = Exd(e, { maxBytes: zEt }).trim();
    if (!r) return (t(`File descriptor ${e} contained empty ${n}`, { level: "error" }), null);
    return (t(`Successfully read ${n} directly from inherited descriptor ${e}`), r);
  } catch (r) {
    return (
      t(`Failed to read ${n} directly from descriptor ${e}: ${d(r)}`, { level: "error" }), null
    );
  }
}
async function Kri({
  envVar: e,
  wellKnownPath: n,
  readPath: r = n,
  label: o,
  fileLabel: i = o,
  getCached: m,
  setCached: a,
  credentials: _,
  skipInReviewOrigin: g = !1,
}) {
  let A = m();
  if (A !== void 0) return A;
  let p = process.env[e];
  if (!p) {
    let l = await F(r, i, _);
    return (BJe(e, "file", l), k(m, a, l));
  }
  let u = parseInt(p, 10);
  if (Number.isNaN(u))
    return (
      t(`${e} must be a valid file descriptor number, got: ${p}`, { level: "error" }), a(null), null
    );
  let c = h(),
    y = () => {
      delete process.env[e], UJe(e);
    };
  if (Mui(u)) {
    if (!c) {
      let f = await F(r, i, _);
      return (BJe(e, "file_after_socket", f), k(m, a, f));
    }
    let l = Q1t(u, o);
    if ((y(), BJe(e, "descriptor_direct", l), a(l), l))
      await O(n, l, i, _, { skipInReviewOrigin: g });
    return l;
  }
  try {
    let l = `/proc/self/fd/${u}`,
      f = _Je(l, { maxBytes: zEt }).trim();
    if (!f) return (t(`File descriptor contained empty ${o}`, { level: "error" }), a(null), null);
    return (
      t(`Successfully read ${o} from file descriptor ${u}`),
      BJe(e, "descriptor_by_path", f),
      a(f),
      await O(n, f, i, _, { skipInReviewOrigin: g }),
      f
    );
  } catch (l) {
    t(`Failed to read ${o} from file descriptor ${u}: ${d(l)}`, { level: "error" });
    let f = await F(r, i, _);
    if (f) return (BJe(e, "file_after_failed_read", f), k(m, a, f));
    let w = b(l);
    if ((w === "EACCES" || w === "EPERM") && c) {
      let C = Q1t(u, o);
      if ((y(), C))
        return (
          BJe(e, "descriptor_direct", C), a(C), await O(n, C, i, _, { skipInReviewOrigin: g }), C
        );
    }
    return k(m, a, null);
  }
}
function k(e, n, r) {
  let o = e();
  if (o !== void 0) return o;
  return (n(r), r);
}
function KEt() {
  return Boolean(process.env.CLAUDE_BG_AUTH_SNAPSHOT_PATH) && !K();
}
async function dvd({ attempts: e = 10, delayMs: n = 100 } = {}) {
  for (let r = 0; r < e && KEt(); r++) await G(n), mZr();
  return !KEt();
}
function S() {
  s.unset("CLAUDE_BG_AUTH_SNAPSHOT_PATH"), UJe("CLAUDE_BG_AUTH_SNAPSHOT_PATH");
}
function mZr() {
  let e = process.env.CLAUDE_BG_AUTH_SNAPSHOT_PATH;
  if (!e || K()) return;
  let n;
  try {
    n = N(e);
  } catch (r) {
    if (H(r))
      return (
        t(`bg auth snapshot busy, will retry on the next read: ${d(r)}`, { level: "warn" }), b(r)
      );
    if (!q(r)) t(`Failed to consume bg auth snapshot: ${d(r)}`, { level: "warn" });
  }
  if ((S(), n === void 0)) return;
  try {
    P(e).catch(() => {});
    let r = JSON.parse(n);
    if (typeof r?.gatewayToken === "string" && r.gatewayToken) {
      nas(r.gatewayToken), t("Consumed gateway token from bg auth snapshot");
      return;
    }
    if (typeof r?.accessToken !== "string" || !r.accessToken) {
      t("bg auth snapshot missing accessToken", { level: "warn" });
      return;
    }
    if (
      (NV(r.accessToken),
      Tmo(!0),
      lpi(typeof r.organizationUuid === "string" ? r.organizationUuid : null),
      Array.isArray(r.scopes) && r.scopes.length > 0)
    )
      Amo(r.scopes);
    if (r.subscriptionType) s.set("CLAUDE_CODE_SUBSCRIPTION_TYPE", String(r.subscriptionType));
    if (r.rateLimitTier) s.set("CLAUDE_CODE_RATE_LIMIT_TIER", String(r.rateLimitTier));
    t("Consumed bg auth snapshot from sockDir");
  } catch (r) {
    if (!q(r)) t(`Failed to consume bg auth snapshot: ${d(r)}`, { level: "warn" });
  }
}
async function tNa(e) {
  let n = process.env.CLAUDE_BG_AUTH_SNAPSHOT_PATH;
  if (!n || K()) return;
  let r = await e.readHandoffCredential(n, {
    symlinkAtPath: s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST ? "follow" : "refuse",
  });
  if (process.env.CLAUDE_BG_AUTH_SNAPSHOT_PATH !== n) return;
  switch (r.state) {
    case "absent":
      S();
      return;
    case "read-failed":
      if (r.code !== "EBUSY" && r.code !== "EPERM" && !(r.code === "EACCES" && E() === "windows"))
        S();
      t(`Failed to consume bg auth snapshot: ${r.code ?? "unknown error"}`, { level: "warn" });
      return;
    case "present":
      break;
  }
  S(), e.discardSpentCredentialFile(n).catch(() => {});
  try {
    let o = JSON.parse(r.contents);
    if (typeof o?.gatewayToken === "string" && o.gatewayToken) {
      nas(o.gatewayToken), t("Consumed gateway token from bg auth snapshot");
      return;
    }
    if (typeof o?.accessToken !== "string" || !o.accessToken) {
      t("bg auth snapshot missing accessToken", { level: "warn" });
      return;
    }
    if (
      (NV(o.accessToken),
      Tmo(!0),
      lpi(typeof o.organizationUuid === "string" ? o.organizationUuid : null),
      Array.isArray(o.scopes) && o.scopes.length > 0)
    )
      Amo(o.scopes);
    if (o.subscriptionType) s.set("CLAUDE_CODE_SUBSCRIPTION_TYPE", String(o.subscriptionType));
    if (o.rateLimitTier) s.set("CLAUDE_CODE_RATE_LIMIT_TIER", String(o.rateLimitTier));
    t("Consumed bg auth snapshot from sockDir");
  } catch (o) {
    t(`Failed to consume bg auth snapshot: ${d(o)}`, { level: "warn" });
  }
}
function n6(e) {
  return (process.env[e]?.trim() ?? "") !== "" || gnr(e);
}
function oM() {
  return (
    mZr(),
    zri({
      envVar: "CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR",
      wellKnownPath: dae,
      label: "OAuth token",
      getCached: dee,
      setCached: NV,
      skipInReviewOrigin: !0,
    })
  );
}
async function Vri(e) {
  return (await tNa(e), nNa(e));
}
async function nNa(e) {
  return Kri({
    envVar: "CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR",
    wellKnownPath: dae,
    label: "OAuth token",
    getCached: dee,
    setCached: NV,
    credentials: e,
    skipInReviewOrigin: !0,
  });
}
function v0n() {
  let e = cpi();
  if (e !== void 0) return e;
  mZr();
  let n = cpi();
  if (n !== void 0) return n;
  if (process.env.CLAUDE_BG_AUTH_SNAPSHOT_PATH) return null;
  let r = s.CLAUDE_CODE_GATEWAY_TOKEN_FILE_DESCRIPTOR,
    o = r ? parseInt(r, 10) : Number.NaN,
    i =
      Number.isNaN(o) || s.CLAUDE_CODE_REMOTE || typeof process.send === "function" || !Mui(o)
        ? null
        : Q1t(o, "gateway token");
  if ((nas(i), s.unset("CLAUDE_CODE_GATEWAY_TOKEN_FILE_DESCRIPTOR"), r?.trim()))
    UJe("CLAUDE_CODE_GATEWAY_TOKEN_FILE_DESCRIPTOR");
  return i;
}
function wY() {
  let e = x$n();
  if (e !== void 0) return e;
  return zri({
    envVar: "CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR",
    wellKnownPath: GEt,
    label: "API key",
    getCached: x$n,
    setCached: dpi,
  });
}
async function cvd(e) {
  return Kri({
    envVar: "CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR",
    wellKnownPath: GEt,
    label: "API key",
    getCached: x$n,
    setCached: dpi,
    credentials: e,
  });
}
function H(e) {
  let n = b(e);
  return n === "EBUSY" || n === "EPERM" || (n === "EACCES" && E() === "windows");
}
function N(e) {
  let n = () =>
    _Je(e, {
      maxBytes: zEt,
      symlinkAtPath: s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST ? "follow" : "refuse",
      regularFileOnly: !0,
    });
  try {
    return n();
  } catch (r) {
    if (H(r)) return n();
    throw r;
  }
}
export {
  dae,
  GEt,
  k$e,
  eNa,
  zEt,
  lvd,
  Hdt,
  zdo,
  zri,
  Q1t,
  Kri,
  KEt,
  dvd,
  mZr,
  tNa,
  n6,
  oM,
  Vri,
  nNa,
  v0n,
  wY,
  cvd,
};
