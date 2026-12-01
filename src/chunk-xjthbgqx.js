// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
function lRt(n) {
  return (
    typeof n === "object" &&
    n !== null &&
    (("name" in n && n.name === "AbortError") ||
      ("message" in n && String(n.message).includes("FetchRequestCanceledException")))
  );
}
var Qmo = (n) => {
  if (n instanceof Error) return n;
  if (typeof n === "object" && n !== null) {
    try {
      let e = Object.prototype.toString.call(n);
      if (e === "[object Error]" || e === "[object DOMException]") {
        let t = Error(n.message, n.cause ? { cause: n.cause } : {});
        if (n.stack) t.stack = n.stack;
        if (n.cause && !t.cause) t.cause = n.cause;
        if (n.name) t.name = n.name;
        return t;
      }
    } catch {}
    try {
      return Error(JSON.stringify(n));
    } catch {}
  }
  return Error(n);
};
var ss = (() => {
  class n extends Error {}
  return n;
})();
class $t extends ss {
  constructor(n, e, t, r, o) {
    super(`${$t.makeMessage(n, e, t)}`);
    (this.status = n),
      (this.headers = r),
      (this.requestID = r?.get("request-id")),
      (this.workspaceID = r?.get("anthropic-workspace-id")),
      (this.error = e),
      (this.type = o ?? null);
  }
  static makeMessage(n, e, t) {
    let r = e?.message
      ? typeof e.message === "string"
        ? e.message
        : JSON.stringify(e.message)
      : e
        ? JSON.stringify(e)
        : t;
    if (n && r) return `${n} ${r}`;
    if (n) return `${n} status code (no body)`;
    if (r) return r;
    return "(no status code or body)";
  }
  static generate(n, e, t, r) {
    if (!n || !r) return new km({ message: t, cause: Qmo(e) });
    let o = e,
      i = o?.error?.type;
    if (n === 400) return new Zmo(n, o, t, r, i);
    if (n === 401) return new tzt(n, o, t, r, i);
    if (n === 403) return new eho(n, o, t, r, i);
    if (n === 404) return new nzt(n, o, t, r, i);
    if (n === 409) return new tho(n, o, t, r, i);
    if (n === 422) return new nho(n, o, t, r, i);
    if (n === 429) return new oho(n, o, t, r, i);
    if (n >= 500) return new rho(n, o, t, r, i);
    return new $t(n, o, t, r, i);
  }
}
class sf extends $t {
  constructor({ message: n } = {}) {
    super(void 0, void 0, n || "Request was aborted.", void 0);
  }
}
class km extends $t {
  constructor({ message: n, cause: e }) {
    super(void 0, void 0, n || "Connection error.", void 0);
    if (e) this.cause = e;
  }
}
class qD extends km {
  constructor({ message: n } = {}) {
    super({ message: n ?? "Request timed out." });
  }
}
class Znr extends ss {
  constructor(n, { cause: e } = {}) {
    super(n ?? "Retryable error.");
    if (e !== void 0) this.cause = e;
  }
}
class Zmo extends $t {}
class tzt extends $t {}
class eho extends $t {}
class nzt extends $t {}
class tho extends $t {}
class nho extends $t {}
class oho extends $t {}
class rho extends $t {}
class dRt extends Error {
  constructor(n) {
    super(n);
    this.name = this.constructor.name || "Error";
  }
}
class nb extends Error {}
class CT extends Error {
  name = "CliUserError";
}
class Ie extends Error {
  constructor(n) {
    super(n);
    this.name = "AbortError";
  }
}
class Gm extends Ie {}
class sho extends Ie {}
function $e(n) {
  try {
    return (
      n instanceof Ie ||
      n instanceof sf ||
      (n instanceof Error &&
        (n.name === "AbortError" || ("__CANCEL__" in n && Boolean(n.__CANCEL__))))
    );
  } catch {
    return !1;
  }
}
class JW extends Error {
  filePath;
  defaultConfig;
  constructor(n, e, t) {
    super(n);
    (this.name = "ConfigParseError"), (this.filePath = e), (this.defaultConfig = t);
  }
}
class bR extends Error {
  stdout;
  stderr;
  code;
  interrupted;
  hadSandboxViolation;
  sandboxViolations;
  sandboxed;
  printedBytes;
  constructor(n) {
    super("Shell command failed");
    (this.name = "ShellError"),
      (this.stdout = n.stdout),
      (this.stderr = n.stderr),
      (this.code = n.code),
      (this.interrupted = n.interrupted),
      (this.hadSandboxViolation = n.hadSandboxViolation ?? !1),
      (this.sandboxViolations = n.sandboxViolations),
      (this.sandboxed = n.sandboxed),
      (this.printedBytes = n.printedBytes);
  }
}
class af extends Error {
  formattedMessage;
  constructor(n, e) {
    super(n);
    this.formattedMessage = e;
    this.name = "TeleportOperationError";
  }
}
class A extends Error {
  telemetryMessage;
  errorClass;
  constructor(n, e, t) {
    super(n);
    (this.name = "TelemetrySafeError"), (this.telemetryMessage = e ?? n), (this.errorClass = t);
  }
}
class Go extends A {}
var Ze = (n, e) => {
    try {
      if (
        n !== null &&
        typeof n === "object" &&
        !("telemetryMessage" in n) &&
        Object.isExtensible(n)
      )
        Object.assign(n, { telemetryMessage: e });
    } catch {}
    return n;
  },
  a = [
    "AggregateError",
    "Error",
    "EvalError",
    "RangeError",
    "ReferenceError",
    "SuppressedError",
    "SyntaxError",
    "TypeError",
    "URIError",
  ],
  eor = new Set(a);
function zTe(n) {
  try {
    let e = n instanceof Error ? n.name : void 0,
      t = a.find((r) => r === e);
    if (t !== void 0) return t;
  } catch {}
  return "a value that is not a built-in error";
}
var vX = (n, e) => {
    try {
      if (n !== null && typeof n === "object" && Object.isExtensible(n)) {
        let t = n,
          r = Object.entries(e).filter(([o, i]) => i !== void 0 && !(o in t));
        Object.assign(t, Object.fromEntries(r));
      }
    } catch {}
    return n;
  },
  s = Symbol("telemetryChildExitStatus"),
  O5a = (n, e) => {
    try {
      if (
        e !== void 0 &&
        n !== null &&
        typeof n === "object" &&
        !Object.hasOwn(n, s) &&
        Object.isExtensible(n)
      )
        Object.defineProperty(n, s, { value: e, enumerable: !1, writable: !1, configurable: !1 });
    } catch {}
    return n;
  };
function Zz(n) {
  try {
    if (
      n !== null &&
      typeof n === "object" &&
      "telemetryMessage" in n &&
      typeof n.telemetryMessage === "string"
    )
      return n.telemetryMessage;
  } catch {}
  return;
}
function EF(n, e) {
  return n instanceof Error && n.message === e;
}
function H(n) {
  return n instanceof Error ? n : Error(String(n));
}
function d(n) {
  return n instanceof Error ? n.message : String(n);
}
function b(n) {
  if (n && typeof n === "object" && "code" in n && typeof n.code === "string") return n.code;
  return;
}
function Zo(n) {
  return i_(b(n));
}
function i_(n) {
  return n && /^[A-Z][A-Z0-9_]{0,63}$/.test(n) ? ur(n) : void 0;
}
var l = -2147483648,
  E = 4294967295;
function I5a(n) {
  try {
    if (n === null || typeof n !== "object") return;
    let e = Object.getOwnPropertyDescriptor(n, s),
      t = e !== void 0 && Object.hasOwn(e, "value") ? e.value : void 0;
    return typeof t === "number" && Number.isInteger(t) && t >= l && t <= E ? t : void 0;
  } catch {
    return;
  }
}
var rdn = "did not become reachable within",
  sdn = "exited before it became reachable",
  tor = "The socket connection was closed unexpectedly";
function Bas(n) {
  return [...n.matchAll(/\bE\d?[A-Z]{2,14}\b/g)]
    .filter((e) => !"/\\".includes(n[e.index - 1] ?? "."))
    .map((e) => e[0]);
}
function xu(n) {
  let e = n?.name;
  return typeof e === "string" && /^[A-Z][a-zA-Z]{0,63}$/.test(e) ? ur(e) : void 0;
}
function vm(n) {
  return Zo(n) ?? xu(n);
}
function W6(n) {
  return ur(Zo(n)?.toLowerCase() ?? "other");
}
function QW(n) {
  return xu(n);
}
function R1(n) {
  return n !== void 0 && /^[A-Z][A-Za-z0-9_]{0,63}$/.test(n) ? ur(n) : void 0;
}
function iho(n) {
  let e = R1(n);
  return e === void 0 ? void 0 : ur(e.toLowerCase());
}
function zH(n) {
  return typeof n === "string" && /^[A-Z][a-zA-Z]{0,63}$/.test(n) ? ur(n) : void 0;
}
function nor(n) {
  return typeof n === "string" && /^[a-z][a-z_]{0,39}$/.test(n) ? ur(n) : w("unparseable");
}
function SP(n) {
  return /^[a-z][a-z0-9_]{0,39}$/.test(n) ? ur(n) : w("unparseable");
}
function l8(n) {
  if (typeof n !== "string") return;
  return /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(n) ? ur(n) : w("nonconforming");
}
function M5a(n) {
  if (n === void 0) return;
  let e = n.indexOf(":"),
    t = e === -1 ? n : n.slice(0, e);
  if (!/^[a-z][a-z0-9_]{0,39}$/.test(t)) return w("unparseable");
  if (e === -1) return ur(t);
  let r = n.slice(e + 1),
    o = i_(r) ?? zH(r) ?? (r === "string" || r === "non-error" ? r : "Error");
  return ur(`${t}:${o}`);
}
function D5a(n) {
  return zH(n);
}
function GUe(n) {
  let e = n?.constructor?.name;
  return typeof e === "string" && /^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(e) ? ur(e) : w("unparseable");
}
function aho(n) {
  return p.test(n) ? ur(n) : void 0;
}
var p =
    /^(?:<user-code>|(?:[\w$.\-<>[\]]{1,72}\.(?:[cm]?[jt]sx?|json|node|wasm|exe)|node:internal(?:\/[a-z0-9_-]{1,40}){1,4}|node:[a-z0-9_]{1,30}(?:\/(?:promises|web|consumers|posix|win32|types|strict|reporters))?|bun:[a-z0-9_]{1,20}|internal:[a-z0-9_-]{1,30}(?:\/[a-z0-9_-]{1,40}){0,3}|<anonymous>|\[eval\](?:-wrapper)?|native|unknown|cli|claude|ws|undici|node-fetch|isomorphic-fetch|vercel_fetch|utf-8-validate)(?::\d{1,8}){2})$/,
  JJe = new Set(["ENOSPC", "EDQUOT", "ENFILE", "EMFILE"]);
function bI(n) {
  let e = b(n);
  return e === "ENOSPC" || e === "EDQUOT";
}
var oor = new Set(["EACCES", "EPERM", "EROFS"]);
function ka(n) {
  return n !== null && typeof n === "object" && "errno" in n && typeof n.errno === "number";
}
function TF(n, e, t = 5) {
  let r = n;
  for (let o = 0; o < t; o++) {
    if (!(r instanceof Error)) return;
    if (e(r)) return r;
    r = r.cause;
  }
  return;
}
function q(n) {
  return b(n) === "ENOENT";
}
function dn(n) {
  let e = b(n);
  return e === "ENOENT" || e === "ENOTDIR";
}
function G6(n) {
  return b(n) === "EISDIR";
}
function L5a(n) {
  return b(n) === "E2BIG";
}
function H5a(n) {
  try {
    if (b(n) !== "ECONNRESET") return !1;
    let e = n instanceof Error ? n.stack : void 0;
    if (typeof e !== "string") return !1;
    let t = e
      .split(`
`)
      .find((r) => r.trim().startsWith("at "));
    return t !== void 0 && t.includes("node:_http_server");
  } catch {
    return !1;
  }
}
function q$n(n) {
  if (n && typeof n === "object" && "path" in n && typeof n.path === "string") return n.path;
  return;
}
function lho(n) {
  let e = n.message && n.name !== "" ? `${n.name}: ${n.message}` : n.message || n.name,
    t = n.stack;
  if (!t) return e;
  if (t.startsWith(e)) return t;
  let r = t.split(`
`),
    o = r[0] ?? "",
    i = o === n.name || o.startsWith(`${n.name}:`) ? r.slice(1) : r;
  return [e, ...i].join(`
`);
}
var u = new Set(["ENOENT", "EACCES", "EPERM", "ENOTDIR", "ELOOP", "ENAMETOOLONG", "EROFS"]);
function _n(n) {
  return AF(b(n));
}
function AF(n) {
  return n !== void 0 && u.has(n);
}
function YD(n) {
  let e = n instanceof Error ? n.cause : void 0;
  if (typeof e !== "object" || e === null || !("telemetryCode" in e)) return;
  return typeof e.telemetryCode === "string" ? e.telemetryCode : void 0;
}
var c = new Set(["ENOSPC", "EDQUOT", "ENFILE", "EIO"]);
function HE(n) {
  return cmi(b(n));
}
function cmi(n) {
  return (
    n === "EDEADLK" ||
    n === "EINTR" ||
    n === "ENXIO" ||
    n === "ENODEV" ||
    n === "ECANCELED" ||
    n === "ENEEDAUTH" ||
    n === "ESTALE" ||
    n === "EUNKNOWN" ||
    n === "ENOMEM" ||
    (n !== void 0 && f(n))
  );
}
function f(n) {
  return n === "UNKNOWN" || n.startsWith("Unknown system error");
}
function dho(n, e = "linux") {
  if (e !== "win32") return !1;
  try {
    return ka(n) && n.code === "EBADF" && n.syscall === "read";
  } catch {
    return !1;
  }
}
function ole(n) {
  if (typeof n !== "string") return;
  return /^E[A-Z0-9]+$/.test(n) || f(n) ? n : void 0;
}
function ror(n) {
  let e = b(n);
  return e !== void 0 && c.has(e);
}
function Cb(n) {
  return cho(b(n));
}
function cho(n) {
  return n !== void 0 && (u.has(n) || n === "EISDIR" || c.has(n));
}
function zS(n, e) {
  if (e?.(n)) return !0;
  if (!n || typeof n !== "object" || !("isAxiosError" in n) || !n.isAxiosError) return !1;
  let t = n.response?.status;
  return t === void 0 || t === 401 || t === 403 || t === 429;
}
function PM(n) {
  return n instanceof Error && /maxContentLength size of .* exceeded/.test(n.message);
}
function oa(n) {
  let e = d(n);
  if (!n || typeof n !== "object" || !("isAxiosError" in n) || !n.isAxiosError)
    return { kind: "other", message: e };
  let t = n,
    r = t.response?.status;
  if (r === 401 || r === 403) return { kind: "auth", status: r, message: e };
  if (t.code === "ECONNABORTED") return { kind: "timeout", status: r, message: e };
  if (t.code === "ECONNREFUSED" || t.code === "ENOTFOUND")
    return { kind: "network", status: r, message: e };
  return { kind: "http", status: r, message: e };
}
function Uoe(n) {
  return n !== void 0 && n >= 400 && n < 500 && n !== 408 && n !== 409 && n !== 429;
}
export {
  lRt,
  Qmo,
  ss,
  $t,
  sf,
  km,
  qD,
  Znr,
  Zmo,
  tzt,
  eho,
  nzt,
  tho,
  nho,
  oho,
  rho,
  dRt,
  nb,
  CT,
  Ie,
  Gm,
  sho,
  $e,
  JW,
  bR,
  af,
  A,
  Go,
  Ze,
  eor,
  zTe,
  vX,
  O5a,
  Zz,
  EF,
  H,
  d,
  b,
  Zo,
  i_,
  I5a,
  rdn,
  sdn,
  tor,
  Bas,
  xu,
  vm,
  W6,
  QW,
  R1,
  iho,
  zH,
  nor,
  SP,
  l8,
  M5a,
  D5a,
  GUe,
  aho,
  JJe,
  bI,
  oor,
  ka,
  TF,
  q,
  dn,
  G6,
  L5a,
  H5a,
  q$n,
  lho,
  _n,
  AF,
  YD,
  HE,
  cmi,
  dho,
  ole,
  ror,
  Cb,
  cho,
  zS,
  PM,
  oa,
  Uoe,
};
