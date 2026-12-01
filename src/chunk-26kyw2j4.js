// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { g0 } from "/$bunfs/root/chunk-mf6byc4a.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { vrn, _Y, EKe, lae, R7o } from "/$bunfs/root/chunk-pjr6yk99.js";
import { ov } from "/$bunfs/root/chunk-fpen4vnx.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { ox } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Ez } from "/$bunfs/root/chunk-mc37xbez.js";
import { rZr } from "/$bunfs/root/chunk-xy0xp9me.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readFileSync as R } from "fs";
import { homedir as ne } from "os";
import { join as v } from "path";
var _i = Symbol("secureStorage.READ_FAILED");
import { AsyncLocalStorage as x } from "async_hooks";
import { join as L } from "path";
var k = ".storage-write",
  A7o = ".storage-write.lock";
var m = new x(),
  D = Promise.resolve();
async function krn(e) {
  if (m.getStore()) return e();
  let r = D,
    n;
  D = new Promise((o) => {
    n = o;
  });
  try {
    if ((await r, K())) return await m.run(!0, e);
    let o = _Y();
    await re().mkdir(o);
    let s = L(o, k),
      i = await tc(s, {
        realpath: !1,
        retries: { retries: 10, minTimeout: 100, maxTimeout: 1000 },
        stale: 15000,
        onCompromised: (_) =>
          t(`[secureStorage] write lock compromised: ${d(_)}`, { level: "warn" }),
      });
    try {
      return await m.run(!0, e);
    } finally {
      await i().catch((_) =>
        t(`[secureStorage] write lock release failed: ${d(_)}`, { level: "warn" }),
      );
    }
  } finally {
    n();
  }
}
async function oZr(e) {
  return m.run(!0, e);
}
function g(e, r, n) {
  return krn(async () => {
    e.invalidateCache?.({ keepForFailedRead: !0 });
    let o = await (e.readAsyncStrict?.(n, { inaccessibleAs: "failureIfTransient" }) ??
      e.readAsync(n));
    if (o === _i)
      return (
        a("secure_storage_credentials_write", "read_failed_skip_write"),
        { success: !1, transient: !0 }
      );
    let s = o ?? {},
      i = r(s);
    return i === s ? { success: !0 } : await e.update(i, n);
  });
}
var Re = se({ tried: !1 }, (e) => {
  e.tried = !1;
});
var U = Symbol("secureStorage.fallbackLegs");
function EHa(e) {
  return e[U];
}
function Ykd(e) {
  let r = e?.slackTag;
  if (typeof r !== "object" || r === null || !("lastBinding" in r)) return e;
  let { lastBinding: n, ...o } = r;
  return { ...e, slackTag: o };
}
var A = 2000;
var Qe = Buffer.from("not a secret", "utf-8").toString("hex"),
  B = /^keychain: "(\/[^"\\\n]+)"(?:\n|$)/,
  j = /^ +"mdat"<timedate>=\S+ +"(\d{14})Z/m;
async function G(e, r) {
  let { stdout: n, exitCode: o } = await At(
    "security",
    ["find-generic-password", "-a", e, "-s", r],
    { useCwd: !1, timeout: A },
  );
  return {
    exitCode: o,
    keychainPath: o === 0 ? B.exec(n)?.[1] : void 0,
    modifiedSecond: o === 0 ? j.exec(n)?.[1] : void 0,
  };
}
async function Xkd(e) {
  return !1;
}
async function Jkd() {
  try {
    let { code: e } = await At(
      "security",
      ["find-generic-password", "-a", lae(), "-w", "-s", EKe()],
      { useCwd: !1, preserveOutputOnError: !1, timeout: A },
    );
    return e === R7o;
  } catch {
    return !1;
  }
}
var u;
function THa() {
  if (u !== void 0) return u;
  return ((u = Promise.resolve(!1)), u);
}
import { chmod as Y } from "fs/promises";
import { join as X } from "path";
function f() {
  let e = _Y(),
    r = ".credentials.json";
  return { storageDir: e, storagePath: X(e, ".credentials.json") };
}
function S() {
  return K() ? null : f().storagePath;
}
var Rri = "Warning: Storing credentials in plaintext.";
function V(e, r) {
  if (e === "ENOENT" || e === "EISDIR" || e === "ENOTDIR") return null;
  if ((e === "EACCES" || e === "EPERM") && r !== "win32") return null;
  return _i;
}
function z(e, r) {
  return e === "ENOENT" ? null : _i;
}
var J = {
    async read() {
      let { storagePath: e } = f();
      try {
        let r = await re().readFile(e, { encoding: "utf8" });
        return te(r);
      } catch {
        return null;
      }
    },
    async readStrict(e) {
      let { storagePath: r } = f(),
        n;
      try {
        n = await re().readFile(r, { encoding: "utf8" });
      } catch (o) {
        return (e ? z : V)(b(o), "linux");
      }
      try {
        return te(n);
      } catch {
        if (e) return _i;
        return null;
      }
    },
    async write(e) {
      let r;
      try {
        let { storageDir: n, storagePath: o } = f();
        return (
          await re().mkdir(n),
          await ox(o, y(e), { mode: 384, flush: !0, flushForgivesEbadf: !0 }),
          (r = !0),
          await Y(o, 384),
          { success: !0, warning: Rri }
        );
      } catch (n) {
        return (await rZr(n), { success: !1, fault: { code: b(n), at: "file", landed: r } });
      } finally {
        if (ae()) vKe();
      }
    },
    async remove() {
      let { storagePath: e } = f();
      try {
        return (await re().unlink(e), !0);
      } catch (r) {
        if (b(r) === "ENOENT") return !0;
        return !1;
      } finally {
        if (ae()) vKe();
      }
    },
  },
  q = {
    read: async () => null,
    readStrict: async () => null,
    write: async () => ({ success: !1 }),
    remove: async () => !0,
  };
function Z(e) {
  switch (e.state) {
    case "present":
      return e.data;
    case "absent":
    case "corrupt":
      return null;
    case "refused-symlink":
    case "read-failed":
      return _i;
    default: {
      let r = e;
      return _i;
    }
  }
}
function Q(e) {
  return {
    async read() {
      let r = S(),
        n = l(),
        o = n.generation,
        s = await p(e.readCredentials(), n);
      return (E(n, s, r, o), s.state === "present" ? s.data : null);
    },
    async readStrict(r) {
      let n = S(),
        o = l(),
        s = o.generation,
        i = await p(r ? e.readCredentials() : e.readCredentialsStrict(), o);
      if ((E(o, i, n, s), r))
        return i.state === "present" ? i.data : i.state === "absent" ? null : _i;
      return Z(i);
    },
    async write(r) {
      let n = S(),
        o = l(),
        s = o.generation,
        i = await p(e.writeCredentials(r), o);
      if (i.state === "written" && s === o.generation) w(o, n, y(r));
      else c(o);
      return i.state === "written"
        ? { success: !0, warning: Rri }
        : { success: !1, fault: { code: i.code, at: "file" } };
    },
    async remove() {
      let r = S(),
        n = l(),
        o = n.generation,
        s = await p(e.deleteCredentials(), n);
      if (s.state === "deleted" && o === n.generation) w(n, r, null);
      else c(n);
      return s.state === "deleted";
    },
  };
}
async function p(e, r) {
  try {
    return await e;
  } catch (n) {
    throw (c(r), n);
  }
}
class I {
  copy = void 0;
  generation = 0;
}
var ee = new W(() => new I());
function l() {
  return ee.of(F().host);
}
function w(e, r, n) {
  (e.copy = { storagePath: r, text: n }), e.generation++;
}
function E(e, r, n, o) {
  if (o !== e.generation) {
    c(e);
    return;
  }
  switch (r.state) {
    case "present":
      w(e, n, y(r.data));
      return;
    case "absent":
    case "corrupt":
    case "refused-symlink":
      w(e, n, null);
      return;
    case "read-failed":
      c(e);
      return;
    default: {
      let s = r;
      c(e);
    }
  }
}
function c(e) {
  (e.copy = void 0), e.generation++;
}
function vKe() {
  c(l());
}
function h(e) {
  return ae() && e !== void 0 ? Q(e) : K() ? q : J;
}
var C = {
  name: "plaintext",
  osGuarded: !1,
  read(e) {
    let r = S();
    try {
      let n = ae() && e?.fromStoreCopy === !0 ? l().copy : void 0;
      if (n !== void 0 && n.storagePath === r) {
        if (n.text === null) return null;
        return JSON.parse(n.text);
      }
      if (r === null) return null;
      let o = re().readFileSync(r, { encoding: "utf8" });
      return te(o);
    } catch {
      return null;
    }
  },
  invalidateCache() {
    vKe();
  },
  readAsync(e) {
    return h(e).read();
  },
  readAsyncStrict(e, r) {
    return h(e).readStrict(r?.unreadableFileAs === "failure");
  },
  mutate(e, r) {
    return g(C, e, r);
  },
  update(e, r) {
    return h(r).write(e);
  },
  delete(e) {
    return h(e).remove();
  },
};
class P {
  memo;
  handedIn;
  prime(e, r) {
    if (this.memo !== void 0) return;
    this.handedIn = { enabled: e, ...r() };
  }
  resolve(e, r) {
    if (this.memo !== void 0) return this.memo;
    try {
      let n = e(),
        o = this.handedIn;
      if (o !== void 0 && o.legacyPath === n.legacyPath && o.configPath === n.configPath)
        this.memo = o.enabled;
      else this.memo = r(n);
    } catch {
      this.memo = !1;
    }
    return this.memo;
  }
  reset() {
    (this.memo = void 0), (this.handedIn = void 0);
  }
}
var oe = new W(() => new P());
function T() {
  return oe.of(F().host);
}
function O() {
  return {
    legacyPath: v(ot(), ".config.json"),
    configPath: v(process.env.CLAUDE_CONFIG_DIR || ne(), `.claude${g0()}.json`),
  };
}
function AHa() {
  if (process.env.CLAUDE_CODE_FORCE_WINDOWS_CREDMAN === "1") return !0;
  return T().resolve(O, ie);
}
function ie({ legacyPath: e, configPath: r }) {
  let n = "";
  try {
    n = R(e, "utf8");
  } catch (s) {
    let i = b(s);
    if (i !== "ENOENT" && i !== "ENOTDIR" && i !== "EISDIR" && i !== "ELOOP") throw s;
  }
  if (n === "") n = R(r, "utf8");
  let o = JSON.parse(n);
  return Ez(o)?.tengu_windows_credman === !0;
}
function CHa(e) {
  T().prime(e, O);
}
function ZOe() {
  return "file";
}
function Vo() {
  return C;
}
function xri() {
  return [];
}
export { _i, A7o, krn, oZr, EHa, Ykd, Xkd, Jkd, THa, Rri, vKe, AHa, CHa, ZOe, Vo, xri };
