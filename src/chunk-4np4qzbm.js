// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { jS, xm, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { FB } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { vYe, $Cn } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { g6t, _yn, Xet, c6e, _Al, wAr, Mht } from "/$bunfs/root/chunk-2721cnsf.js";
import { d6e } from "/$bunfs/root/chunk-a3eky8ht.js";
import { ZGi, ezi } from "/$bunfs/root/chunk-hmbsxxpm.js";
import { Jet } from "/$bunfs/root/chunk-5wfv927c.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var cIt = "creg_",
  w = Buffer.from("anthropic.ccr.create_session_bind.v1", "utf8");
function Bee(e) {
  if (!ct(e)) throw new A(`deviceBind: malformed UUID '${e}'`, "deviceBind: malformed UUID");
  return Buffer.from(e.replace(/-/g, ""), "hex");
}
function R(e, n, i, o) {
  let s = Buffer.alloc(w.length + 48 + 8),
    r = 0;
  return (
    (r += w.copy(s, r)),
    (r += Bee(e).copy(s, r)),
    (r += Bee(n).copy(s, r)),
    (r += Bee(i).copy(s, r)),
    s.writeBigUInt64BE(BigInt(o), r),
    s
  );
}
async function S(e, n, i, o) {
  let s = Date.now(),
    r = await o.sign(R(e, n, i, s));
  return {
    deviceUUID: i,
    kid: cIt + i,
    signature: r.toString("base64"),
    issuedAt: new Date(s).toISOString(),
    signedOver: { orgUuid: e, accountUuid: n, issuedAtMs: s },
  };
}
var I = Buffer.from("anthropic.ccr.session_bind.v1", "utf8"),
  E = "00000000-0000-0000-0000-000000000000";
function T({
  orgUuid: e,
  accountUuid: n,
  sessionUuid: i,
  expectedCurrentDeviceUuid: o,
  newDeviceUuid: s,
  issuedAtMs: r,
}) {
  let u = Buffer.alloc(I.length + 80 + 8),
    f = 0;
  return (
    (f += I.copy(u, f)),
    (f += Bee(e).copy(u, f)),
    (f += Bee(n).copy(u, f)),
    (f += Bee(i).copy(u, f)),
    (f += Bee(o ?? E).copy(u, f)),
    (f += Bee(s).copy(u, f)),
    u.writeBigUInt64BE(BigInt(r), f),
    u
  );
}
async function YGi({
  orgUuid: e,
  accountUuid: n,
  sessionUuid: i,
  deviceUUID: o,
  key: s,
  now: r = Date.now,
}) {
  let u = r(),
    f = await s.sign(
      T({
        orgUuid: e,
        accountUuid: n,
        sessionUuid: i,
        expectedCurrentDeviceUuid: void 0,
        newDeviceUuid: o,
        issuedAtMs: u,
      }),
    );
  return {
    deviceUUID: o,
    kid: cIt + o,
    signature: f.toString("base64"),
    issuedAt: new Date(u).toISOString(),
  };
}
var H = Buffer.from("anthropic.ccr.tool_host_link.v1", "utf8"),
  L = Buffer.from("anthropic.ccr.tool_host_link.v2", "utf8"),
  O = /^[a-z0-9_.]{1,48}$/,
  x = 8;
function F(e) {
  return Buffer.concat([H, ...b(e), k(e.issuedAtMs)]);
}
function oxs(e) {
  let n = C(e).sort();
  return e.length >= 1 &&
    e.length <= x &&
    e.every((i) => O.test(i)) &&
    n.length === e.length &&
    n.every((i, o) => i === e[o])
    ? n
    : void 0;
}
function N(e, n) {
  if (oxs(n) === void 0)
    throw new A(
      "deviceBind: tool-host link capabilities must be 1 to 8 sorted, distinct names of a-z, 0-9, _ and .",
      "deviceBind: malformed link capabilities",
    );
  return Buffer.concat([
    L,
    ...b(e),
    _(n.length),
    ...n.flatMap((i) => {
      let o = Buffer.from(i, "ascii");
      return [_(o.length), o];
    }),
    k(e.issuedAtMs),
  ]);
}
async function XGi({
  orgUuid: e,
  accountUuid: n,
  sessionUuid: i,
  deviceUUID: o,
  request: s,
  capabilities: r,
  key: u,
  now: f = Date.now,
}) {
  let h = f(),
    B = { orgUuid: e, accountUuid: n, sessionUuid: i, deviceUuid: o, request: s, issuedAtMs: h },
    g = await u.sign(r === void 0 ? F(B) : N(B, r));
  return {
    deviceUUID: o,
    kid: cIt + o,
    signature: g.toString("base64"),
    issuedAt: new Date(h).toISOString(),
  };
}
var M = Buffer.from("anthropic.ccr.tool_host_resume.v1", "utf8");
function K(e, n) {
  let i = Buffer.from(n, "utf8");
  if (i.length === 0 || i.length > 65535)
    throw new A(
      "deviceBind: tool-host resume nonce must be 1 to 65535 bytes",
      "deviceBind: malformed resume nonce",
    );
  return Buffer.concat([M, ...b(e), _(i.length), i, k(e.issuedAtMs)]);
}
async function JGi({ deviceUUID: e, nonce: n, key: i, now: o = Date.now, ...s }) {
  let r = o(),
    u = await i.sign(K({ ...s, deviceUuid: e, issuedAtMs: r }, n));
  return {
    deviceUUID: e,
    kid: cIt + e,
    signature: u.toString("base64"),
    issuedAt: new Date(r).toISOString(),
  };
}
async function q() {
  return (await P()).ok;
}
async function P() {
  let { trustedDeviceTokenForBind: e } = await import("/$bunfs/root/chunk-8vyq22aw.js");
  return e(void 0);
}
async function gyn(e) {
  if (e.launchedFromHome === void 0) await vYe();
  if ((e.launchedFromHome ?? $Cn)()) return xm("launched_from_home");
  let n;
  try {
    n = (e.isEgressAllowed ?? Jet)();
  } catch {
    n = !1;
  }
  if (!n) return xm("egress");
  let i = ZGi({
    storedAccountUuid: e.accountUuid,
    hostAccountUuid: await (e.getHostAccountUuid ? e.getHostAccountUuid() : ezi(e.credentials)),
  });
  if (i.status === "missing") return xm("account");
  if (i.status === "mismatch") return xm("account_mismatch");
  return (await (e.hasDeviceProof ?? q)().catch(() => !1))
    ? jS({ accountUuid: i.accountUuid, source: i.source })
    : xm("no_device_proof");
}
async function oKd(e) {
  let n = e.isEnabled ?? FB;
  try {
    if (!(await n())) return xm("gate");
  } catch (g) {
    return xm(y("gate", g));
  }
  let i = "no_device_proof",
    o = await gyn({
      ...e,
      hasDeviceProof:
        e.hasDeviceProof ??
        (async () => {
          let g = await P();
          if (!g.ok && g.error !== "not_given") i = g.error;
          return g.ok;
        }),
    });
  if (!o.ok) {
    let g = V(o.error);
    return o.error === "no_device_proof" ? xm(i) : g;
  }
  l("tengu_device_bind_account", { source: p(o.value.source) });
  let { accountUuid: s } = o.value,
    r = e.displayName ?? Mht(),
    u = !1,
    f = async (g) => {
      try {
        return jS(await g6t(s, r, e.credentials, { relearn: g }));
      } catch (m) {
        if (!(m instanceof c6e) || e.confirmReenroll === void 0 || u) return xm(y("register", m));
        return (
          (u = !0), (await j(e.confirmReenroll)) ? h(m.refusedPublicKey) : xm(y("register", m))
        );
      }
    },
    h = async (g) => {
      try {
        return jS(await ps("device_reenroll", () => _Al(s, r, g, e.credentials), W));
      } catch (m) {
        return xm(y("register", m));
      }
    },
    B = async (g) => {
      let m = await f(g);
      if (!m.ok) return m;
      let { deviceUUID: D, key: U } = m.value;
      return jS({
        deviceUUID: D,
        held: { accountUuid: s, rowPk: D, key: U },
        sign: async () => {
          try {
            let v = await S(e.orgUuid, s, D, U);
            return (c("device_bind"), v);
          } catch (v) {
            y("sign", v);
            return;
          }
        },
        reregister: async () => (
          await wAr(s, e.credentials).catch((v) => {
            t(
              `[deviceBind] could not forget the cached device id: ${v instanceof Error ? v.message : String(v)}`,
            );
          }),
          B(!0)
        ),
      });
    };
  return B(!1);
}
function b({ orgUuid: e, accountUuid: n, sessionUuid: i, deviceUuid: o, request: s }) {
  let r = Buffer.from(s.workId, "utf8"),
    u = Buffer.from(s.environmentId, "utf8");
  if (r.length === 0 || u.length === 0 || r.length > 65535 || u.length > 65535)
    throw new A(
      "deviceBind: tool-host link request ids must be 1 to 65535 bytes",
      "deviceBind: malformed link request",
    );
  return [Bee(e), Bee(n), Bee(i), Bee(o), _(r.length), r, _(u.length), u];
}
function _(e) {
  let n = Buffer.alloc(2);
  return (n.writeUInt16BE(e), n);
}
function k(e) {
  let n = Buffer.alloc(8);
  return (n.writeBigUInt64BE(BigInt(e)), n);
}
function V(e) {
  return (l("tengu_device_bind_skipped", { reason: p(e), ...d6e(e) }), xm(e));
}
async function j(e) {
  try {
    let n = await e();
    return (l("tengu_device_reenroll", { confirmed: n, prompt_failed: !1 }), n);
  } catch (n) {
    return (
      t(`[deviceBind] could not ask whether to register this machine again: ${d(n)}`),
      l("tengu_device_reenroll", { confirmed: !1, prompt_failed: !0 }),
      !1
    );
  }
}
function W(e) {
  return (e instanceof A && e.errorClass) || "unexpected_error";
}
function y(e, n) {
  return (
    l("tengu_device_bind_failed", {
      phase: p(e),
      limit_reached: n instanceof _yn,
      registration_unavailable: n instanceof Xet,
      revoked: n instanceof c6e,
    }),
    a("device_bind", (n instanceof A && n.errorClass) || e),
    t(`[deviceBind] continuing unbound: ${n instanceof Error ? n.message : String(n)}`),
    n instanceof _yn
      ? "limit_reached"
      : n instanceof Xet
        ? "registration_unavailable"
        : n instanceof c6e
          ? "device_revoked"
          : n instanceof A && n.errorClass === "no_keychain"
            ? "no_keychain"
            : e
  );
}
export { cIt, Bee, YGi, oxs, XGi, JGi, gyn, oKd };
