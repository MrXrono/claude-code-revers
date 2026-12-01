// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Wp } from "/$bunfs/root/chunk-mf6byc4a.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xa, ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E, SCt } from "/$bunfs/root/chunk-8a7artq4.js";
import { o, ce, Te, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Pa, Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { ov } from "/$bunfs/root/chunk-fpen4vnx.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { tc, vp } from "/$bunfs/root/chunk-x6psp7ab.js";
import { _i, AHa, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { lae, Zkd } from "/$bunfs/root/chunk-pjr6yk99.js";
import { xno } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Jet } from "/$bunfs/root/chunk-5wfv927c.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { hostname as pe } from "os";
import {
  createPrivateKey as de,
  createPublicKey as ye,
  generateKeyPairSync as le,
  sign as ue,
} from "crypto";
import { randomBytes as q } from "crypto";
import { chmod as X } from "fs/promises";
import { dirname as B, join as Q } from "path";
var G = f(() => Fn({ privateKeyPkcs8B64: o(), rowPk: o().optional() })),
  J = f(() => Fn({ keys: Te(o(), ce()) }));
function w(e, r) {
  let n = e?.keys[r];
  if (n === void 0) return;
  let i = G().safeParse(n);
  return i.success ? i.data : void 0;
}
var h = Symbol("deviceKeyStore.NO_KEYCHAIN");
function p(e) {
  return e === _i || e === h;
}
var I = "Claude Code-device-keys",
  T = 2000,
  Z = 4032,
  U = 44;
function F(e) {
  try {
    let r = J().safeParse(te(e));
    return r.success ? r.data : void 0;
  } catch {
    return;
  }
}
var O = Promise.resolve();
async function N(e, r) {
  let n = O,
    i = Promise.withResolvers();
  O = i.promise;
  try {
    await n;
    let s = B(e());
    await re().mkdir(s);
    let l = await tc(Q(s, ".device-keys"), {
      realpath: !1,
      retries: { retries: 10, minTimeout: 100, maxTimeout: 1000 },
      stale: 15000,
      onCompromised: (u) =>
        t(`[deviceKeyStore] write lock compromised: ${d(u)}`, { level: "warn" }),
    });
    try {
      return await r();
    } finally {
      await vp(l, "[deviceKeyStore] write lock");
    }
  } finally {
    i.resolve();
  }
}
function ee(e) {
  return {
    name: "file",
    async read() {
      let r = e(),
        n;
      try {
        n = await re().readFile(r, { encoding: "utf8" });
      } catch (l) {
        let u = b(l);
        if (u === "ENOENT") return null;
        return (t(`[deviceKeyStore] file read failed: ${u ?? "unknown"}`, { level: "warn" }), _i);
      }
      if (!n.trim()) return null;
      let i = F(n);
      if (i) return i;
      let s = `${r}.corrupt-${Date.now()}-${process.pid}-${q(3).toString("hex")}`;
      try {
        await Pa(r, s);
      } catch (l) {
        return (
          t(
            `[deviceKeyStore] device-key file is not a device-key document and could not be set aside: ${b(l) ?? "unknown"}`,
            { level: "warn" },
          ),
          _i
        );
      }
      return (
        t(
          `[deviceKeyStore] device-key file was not a device-key document; set aside as ${s} and starting fresh`,
          { level: "warn" },
        ),
        a("device_key_store", "corrupt_quarantined"),
        null
      );
    },
    async write(r) {
      let n = e();
      try {
        return (await re().mkdir(B(n)), await Po(n, y(r), 384), await X(n, 384), !0);
      } catch (i) {
        return (
          t(`[deviceKeyStore] file write failed: ${b(i) ?? "unknown"}`, { level: "warn" }), !1
        );
      }
    },
    withWriteLock(r) {
      return N(e, r);
    },
  };
}
function ie(e) {
  return {
    name: "keychain",
    async read() {
      let { stdout: r, code: n } = await At(
        "security",
        ["find-generic-password", "-a", lae(), "-w", "-s", I],
        { useCwd: !1, preserveOutputOnError: !1, timeout: T },
      );
      if (n === U) return null;
      if (Zkd.has(n))
        return (
          t(
            `[deviceKeyStore] this account has no login keychain (security exited ${n}); it holds no device key`,
          ),
          h
        );
      if (n !== 0)
        return (
          t(`[deviceKeyStore] keychain read failed: security exited ${n}`, { level: "warn" }), _i
        );
      let i = r.trim();
      if (!i) return null;
      let s = F(i);
      if (!s)
        return (
          t("[deviceKeyStore] keychain item is not a device-key document", { level: "warn" }), _i
        );
      return s;
    },
    async write(r) {
      let n = lae(),
        i = Buffer.from(y(r), "utf8").toString("hex"),
        s = `add-generic-password -U -a "${n}" -s "${I}" -X "${i}"
`;
      try {
        return (
          (s.length <= Z
            ? await ov("security", ["-i"], {
                input: s,
                stdio: ["pipe", "pipe", "pipe"],
                reject: !1,
                timeout: T,
              })
            : await ov("security", ["add-generic-password", "-U", "-a", n, "-s", I, "-X", i], {
                stdio: ["ignore", "pipe", "pipe"],
                reject: !1,
                timeout: T,
              })
          ).exitCode === 0
        );
      } catch {
        return !1;
      }
    },
    withWriteLock(r) {
      return N(e, r);
    },
  };
}
var oe = ee(xno),
  We = ie(xno),
  ae = {
    name: "diskless",
    read: async () => _i,
    write: async () => !1,
    withWriteLock: async () => {
      throw Error("This hosted session (claude-code-server) keeps no device key on its machine");
    },
  };
function D() {
  if (K()) return ae;
  return oe;
}
function R() {
  return fe;
}
var H = se(new Set(), (e) => e.clear());
function z(e) {
  return e?.inMemory === !0 || (E() === "windows" && AHa());
}
var fe = {
  async load(e, r) {
    let n = await L(e, r, "load"),
      i = n && k(n.stored);
    return n && i ? C(e, n, i, r) : void 0;
  },
  async loadOrCreate(e, r) {
    let n = await L(e, r, "create");
    if (n) {
      let g = k(n.stored);
      if (g) return C(e, n, g, r);
      if (
        (t("[deviceKey] stored device key is unreadable; minting a new one"),
        n.location === "legacy")
      )
        await V(e, n, r).catch((_) => {
          t(`[deviceKey] could not retire the unreadable device key: ${d(_)}`);
        });
    }
    let i = await ge(e, r),
      s = i && k(i.stored);
    if (i && s)
      return (
        t(
          `[deviceKey] adopting the device key already held in the ${i.location === "item" ? "device-key item" : "credentials store"}`,
        ),
        C(e, i, s, r)
      );
    let l = {
        privateKeyPkcs8B64: le("ec", { namedCurve: "P-256" })
          .privateKey.export({ type: "pkcs8", format: "der" })
          .toString("base64"),
      },
      u;
    try {
      u = z(r) ? await ve(e, l, r) : await me(e, l);
    } catch (g) {
      throw g instanceof A
        ? g
        : new A(
            `deviceRegistry: device key could not be persisted (${d(g)})`,
            "deviceRegistry: device key not persisted",
            "key_not_persisted",
          );
    }
    let v = u && k(u.stored);
    if (!u || !v)
      throw new A(
        "deviceRegistry: device key could not be persisted",
        "deviceRegistry: device key not persisted",
        "key_not_persisted",
      );
    return C(e, u, v, r);
  },
};
function me(e, r) {
  let n = D();
  return n.withWriteLock(async () => {
    let i = await n.read();
    if (p(i)) return x(i);
    let s = w(i, e);
    if (s && k(s)) return { location: "item", stored: s };
    if (!(await n.write({ ...i, keys: { ...i?.keys, [e]: r } }))) {
      a("device_key_store", "item_write_failed");
      return;
    }
    let u = await n.read(),
      v = p(u) ? void 0 : w(u, e);
    if (!v) a("device_key_store", "readback_mismatch");
    return v && { location: "item", stored: v };
  });
}
async function ve(e, r, n) {
  await Vo().mutate((s) => {
    if (s.coworkRemoteDevice?.[e]) return s;
    return { ...s, coworkRemoteDevice: { ...s.coworkRemoteDevice, [e]: r } };
  }, n);
  let i = (await Vo().readAsync(n))?.coworkRemoteDevice?.[e];
  return i && { location: "legacy", stored: i };
}
async function L(e, r, n) {
  let i = (await Vo().readAsync(r))?.coworkRemoteDevice?.[e];
  if (z(r)) {
    if (i || r?.inMemory === !0) return i && { location: "legacy", stored: i };
    let u = await D().read(),
      v = p(u) ? void 0 : w(u, e);
    return v && { location: "item", stored: v };
  }
  let s = await D().read();
  if (p(s)) {
    if (i && k(i)) {
      if (s === _i) a("device_key_store", "item_unreadable_using_legacy");
      return { location: "legacy", stored: i };
    }
    if (s === h && n === "load") return;
    return x(s);
  }
  let l = w(s, e);
  if (l) {
    if (i?.privateKeyPkcs8B64 === l.privateKeyPkcs8B64 && (n === "create" || !H.has(e)))
      await M(e, l.privateKeyPkcs8B64, r);
    return { location: "item", stored: l };
  }
  if (!i) return;
  if (n === "load" && H.has(e)) return { location: "legacy", stored: i };
  return { location: await we(e, i, r), stored: i };
}
function x(e) {
  if (e === h)
    throw (
      a("device_key_store", "no_keychain"),
      new A(
        "deviceRegistry: this account has no login keychain to hold a device key",
        "deviceRegistry: no login keychain",
        "no_keychain",
      )
    );
  throw (
    a("device_key_store", "item_read_failed"),
    new A(
      "deviceRegistry: the device-key store could not be read",
      "deviceRegistry: device-key store unreadable",
      "key_store_unreadable",
    )
  );
}
async function ge(e, r) {
  if (r?.inMemory !== !0) {
    let i = await D().read();
    if (p(i)) return x(i);
    let s = w(i, e);
    if (s && k(s)) return { location: "item", stored: s };
  }
  let n = Vo();
  for (let i of [{ inaccessibleAs: "failure" }, void 0]) {
    let s = await (n.readAsyncStrict?.(r, i) ?? n.readAsync(r));
    if (s === _i)
      throw (
        a("device_key_store", "legacy_read_failed"),
        new A(
          "deviceRegistry: the credentials store could not be read for a device key",
          "deviceRegistry: credentials store unreadable",
          "key_store_unreadable",
        )
      );
    let l = s?.coworkRemoteDevice?.[e];
    if (l && k(l)) return { location: "legacy", stored: l };
  }
  return;
}
async function we(e, r, n) {
  let i,
    s = D();
  try {
    i = await s.withWriteLock(async () => {
      let l = await s.read();
      if (p(l)) return S(e, l === h ? "no_keychain" : "item_read_failed");
      if (w(l, e) === void 0) {
        if (!(await s.write({ ...l, keys: { ...l?.keys, [e]: r } })))
          return S(e, "item_write_failed");
      }
      let u = await s.read(),
        v = p(u) ? void 0 : w(u, e);
      if (v === void 0) return S(e, "readback_mismatch");
      if (v.privateKeyPkcs8B64 !== r.privateKeyPkcs8B64 || v.rowPk !== r.rowPk)
        return S(e, "readback_foreign_key");
      return "item";
    });
  } catch (l) {
    return (
      t(`[deviceKey] could not take the device-key lock to move the device key: ${d(l)}`),
      S(e, "lock_unavailable")
    );
  }
  if (i === "item") await M(e, r.privateKeyPkcs8B64, n);
  return i;
}
function S(e, r) {
  return (
    H.add(e),
    t(`[deviceKey] device key stays in the credentials store for now (${r})`),
    a("device_key_store", r),
    "legacy"
  );
}
async function M(e, r, n) {
  let i = !1;
  try {
    if (
      (
        await Vo().mutate((l) => {
          if (l.coworkRemoteDevice?.[e]?.privateKeyPkcs8B64 !== r) return l;
          i = !0;
          let { [e]: u, ...v } = l.coworkRemoteDevice;
          return { ...l, coworkRemoteDevice: v };
        }, n)
      ).success
    ) {
      if (i)
        t("[deviceKey] moved the device key out of the credentials store into its own item"),
          c("device_key_store");
      return;
    }
  } catch (s) {
    t(`[deviceKey] could not clear the legacy device key: ${d(s)}`);
  }
  S(e, "legacy_delete_failed");
}
function k(e) {
  try {
    let r = de({ key: Buffer.from(e.privateKeyPkcs8B64, "base64"), format: "der", type: "pkcs8" });
    return r.asymmetricKeyType === "ec" && r.asymmetricKeyDetails?.namedCurve === "prime256v1"
      ? r
      : void 0;
  } catch {
    return;
  }
}
function C(e, { location: r, stored: n }, i, s) {
  return {
    rowPk: n.rowPk,
    publicKeySpkiB64: ye(i).export({ type: "spki", format: "der" }).toString("base64"),
    sign: async (l) => ue("sha256", l, { key: i, dsaEncoding: "ieee-p1363" }),
    setRowPk: (l) =>
      j(
        e,
        { location: r, stored: n },
        (u) => {
          if (u.rowPk === l) return u;
          if (l === void 0) {
            let { rowPk: v, ...g } = u;
            return g;
          }
          return { ...u, rowPk: l };
        },
        s,
      ),
    drop: () => V(e, { location: r, stored: n }, s),
  };
}
async function j(e, { location: r, stored: n }, i, s) {
  if (r === "legacy") {
    await Vo().mutate((u) => {
      let v = u.coworkRemoteDevice?.[e];
      if (v?.privateKeyPkcs8B64 !== n.privateKeyPkcs8B64) return u;
      let g = i(v);
      if (g === v) return u;
      let { [e]: _, ...P } = u.coworkRemoteDevice ?? {};
      return { ...u, coworkRemoteDevice: g === void 0 ? P : { ...P, [e]: g } };
    }, s);
    return;
  }
  let l = D();
  await l.withWriteLock(async () => {
    let u = await l.read();
    if (p(u))
      throw new A(
        `deviceRegistry: the ${l.name} device-key store could not be read`,
        "deviceRegistry: device-key store unreadable",
      );
    let v = w(u, e);
    if (u === null || v?.privateKeyPkcs8B64 !== n.privateKeyPkcs8B64) return;
    let g = i(v);
    if (g === v) return;
    let { [e]: _, ...P } = u.keys;
    if (!(await l.write({ ...u, keys: g === void 0 ? P : { ...P, [e]: g } })))
      throw new A(
        `deviceRegistry: the ${l.name} device-key store refused the write`,
        "deviceRegistry: device-key store write refused",
      );
  });
}
function V(e, r, n) {
  return j(
    e,
    r,
    () => {
      return;
    },
    n,
  );
}
var ke = "/api/organizations/:orgUUID/cowork/remote_devices",
  _e = "cowork_remote_device_limit_reached",
  De = "account_session_invalid",
  Ke = "cowork_remote_device_registration_revoked";
async function SAr(e, r) {
  return (await yyn(e, r))?.rowPk;
}
async function QGi(e, r) {
  let n = await R().load(e, r),
    i = ct(n?.rowPk)?.toLowerCase();
  return n && i ? { rowPk: i, key: n } : void 0;
}
async function yyn(e, r, n) {
  if (n?.accountUuid === e) return n;
  let i = await QGi(e, r);
  return i && { accountUuid: e, ...i };
}
function he() {
  return "linux";
}
function Se(e) {
  return Xa(e.trim(), 255) || Xa(Mht().trim(), 255);
}
async function g6t(e, r, n, { relearn: i = !1 } = {}) {
  try {
    if (!Jet()) throw new Xet("client egress policy");
    return await Pe(e, r, n, i);
  } catch (s) {
    throw (
      m("device_registry_register", (s instanceof A && s.errorClass) || "unexpected_error"), s
    );
  }
}
async function Pe(e, r, n, i) {
  let s = await R().loadOrCreate(e, n);
  if (s.rowPk && !i) return (c("device_registry_register"), { deviceUUID: s.rowPk, key: s });
  let l = await Qt.post(
    ke,
    { display_name: Se(r), platform: he(), public_key: s.publicKeySpkiB64 },
    {
      auth: "teleport-org",
      headers: { "anthropic-beta": Wp },
      timeout: 1e4,
      validateStatus: () => !0,
      credentials: n,
    },
  ).catch((_) => {
    throw new A(
      `deviceRegistry: register request failed (${d(_)})`,
      "deviceRegistry: register request failed",
      "request_failed",
    );
  });
  if (!l.ok)
    throw new A(
      `deviceRegistry: register not sent (${l.reason})`,
      "deviceRegistry: register not sent",
      "not_sent",
    );
  if (
    (t(
      `[deviceRegistry] register status=${l.status} request_id=${String(l.response.headers?.["request-id"] ?? "")}`,
    ),
    l.status === 400 && l.data?.error?.details?.error_code === _e)
  )
    throw new _yn();
  if ((l.status === 403 && l.data?.error?.details?.error_code !== De) || l.status === 404)
    throw new Xet(`HTTP ${l.status}`);
  let u = l.data?.error?.details?.error_code;
  if (u === Ke || (l.status === 409 && u === void 0)) throw new c6e(s.publicKeySpkiB64);
  let v = ct(l.data?.id);
  if (l.status !== 201 || v === null)
    throw new A(
      `deviceRegistry: register ${l.status}: ${ne(String(y(l.data) ?? ""), 200)}`,
      "deviceRegistry: register HTTP error",
      "http_error",
    );
  if (l.data?.revoked_at !== null && l.data?.revoked_at !== void 0)
    throw new c6e(s.publicKeySpkiB64);
  let g = v.toLowerCase();
  return (
    await s.setRowPk(g).catch((_) => {
      t(`[deviceRegistry] registered device row=${g} but could not cache it: ${d(_)}`);
    }),
    t(`[deviceRegistry] registered device row=${g}`),
    c("device_registry_register"),
    { deviceUUID: g, key: s }
  );
}
class _yn extends A {
  constructor() {
    super(
      "deviceRegistry: account device limit reached",
      "deviceRegistry: account device limit reached",
      "limit_reached",
    );
  }
}
class Xet extends A {
  constructor(e) {
    super(
      `deviceRegistry: device registration unavailable for this account or organization (${e})`,
      "deviceRegistry: device registration unavailable for this account or organization",
      "registration_unavailable",
    );
  }
}
class c6e extends A {
  refusedPublicKey;
  constructor(e) {
    super(
      "deviceRegistry: this machine's device registration was removed from the account",
      "deviceRegistry: device registration revoked",
      "registration_revoked",
    );
    this.refusedPublicKey = e;
  }
}
async function _Al(e, r, n, i) {
  return (await W(e, n, i, 2), g6t(e, r, i, { relearn: !0 }));
}
async function W(e, r, n, i) {
  let s = await R().load(e, n);
  if (s?.publicKeySpkiB64 !== r) return;
  if (i === 0) throw Y("it is still stored after being dropped");
  return (
    await s.drop().catch((l) => {
      throw Y(d(l));
    }),
    W(e, r, n, i - 1)
  );
}
function Y(e) {
  return new A(
    `deviceRegistry: the removed device's key could not be retired (${e})`,
    "deviceRegistry: device key not retired",
    "key_not_retired",
  );
}
async function wAr(e, r) {
  await (await R().load(e, r))?.setRowPk(void 0);
}
function Mht() {
  return `Claude Code on ${pe()} \xB7 ${SCt("linux")}`;
}
export { SAr, QGi, yyn, g6t, _yn, Xet, c6e, _Al, wAr, Mht };
