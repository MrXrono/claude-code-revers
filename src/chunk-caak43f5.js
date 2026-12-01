// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, OFn, Tf, M, ce, x, I, Te, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { m1, sUe, Din, p_e, YEe, oC } from "/$bunfs/root/chunk-km97xqf9.js";
import { sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { cr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { EE, xAt, dr } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Wn, PD } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Jt, VK } from "/$bunfs/root/chunk-146dcaqz.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { _en } from "/$bunfs/root/chunk-t7bdwc06.js";
import { OL } from "/$bunfs/root/chunk-kbbmkpst.js";
import { Oce, Wit, v8s } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Mne } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { x4t, C1e, CRo, RRo, QKn } from "/$bunfs/root/chunk-mxywjcc7.js";
import { MRe } from "/$bunfs/root/chunk-yr9fp3em.js";
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { K4e, zUi, gbl } from "/$bunfs/root/chunk-y599fsff.js";
import { IN } from "/$bunfs/root/chunk-5b82hs6r.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ta, Wbd } from "/$bunfs/root/chunk-efszt7ay.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { To, go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { gh, Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
var T = 1,
  EAs = 2147483648,
  Kkr = 8388608,
  N = 32,
  ue = 1e5,
  de = 1024,
  F = 4096,
  pe = N + 16,
  R = new Set(["__proto__", "constructor", "prototype"]),
  me = new Set([
    "language",
    "outputStyle",
    "attribution",
    "includeCoAuthoredBy",
    "includeGitInstructions",
    "alwaysThinkingEnabled",
    "showThinkingSummaries",
    "permissions",
  ]),
  fe = new Set(["commit", "pr", "sessionUrl", "commitTrailers"]),
  he = new Set(["allow", "deny", "ask"]),
  ge = 32,
  _e = 64,
  D = f(() => Tf().min(0)),
  p = f(() => Tf().min(0).default(0)),
  ye = f(() => u({ version: Tf() })),
  Se = f(() => u({ generation: Tf().min(1).max(EAs) })),
  Re = f(() =>
    u({
      withheldSensitive: p(),
      withheldReadDenied: p(),
      rulesUnreadable: M().default(!1),
      includesNotSent: p(),
      symlinksNotSent: p(),
      notDestinations: p(),
      overCap: p(),
      unreadable: p(),
      settingsKeysWithheld: p(),
      credentialTextsWithheld: p(),
      rulesCoveringDeviceTools: p(),
      droppedRules: u({
        rooted: p(),
        device: p(),
        invalid: p(),
        overCap: p(),
        credential: p(),
        credentialRestrictions: p(),
        guarded: p(),
      }).default(() => ({
        rooted: 0,
        device: 0,
        invalid: 0,
        overCap: 0,
        credential: 0,
        credentialRestrictions: 0,
        guarded: 0,
      })),
    }),
  ),
  Ee = f(() => Ne({ path: o().min(1).max(de), size: D(), sha256: o().regex(gh), content: OFn() })),
  H = f(() =>
    u({
      version: x(T),
      generation: Tf().min(1).max(EAs),
      writtenAtMs: D(),
      files: I(Ee()).max(F),
      settings: Te(o(), ce()).nullable(),
      summary: Re(),
      forRunner: x(!0).optional(),
    }),
  );
function z(e) {
  let t = e.map(RRo),
    n = new Set(
      t.flatMap((r) =>
        r
          .split("/")
          .slice(0, -1)
          .map((s, i, d) => d.slice(0, i + 1).join("/")),
      ),
    );
  return new Set(t).size === t.length && t.every((r) => !n.has(r));
}
function $Ui(e, t) {
  return { path: e, content: t, sha256: Qe(t) };
}
function B(e) {
  return e.length <= x4t && e.every((t) => t <= C1e) && e.reduce((t, n) => t + n, 0) <= CRo;
}
function Ae(e) {
  return B(e.map((t) => t.content.length));
}
function pbl(e) {
  let { kept: t, droppedOverCap: n } = e.reduce(
    (r, s) => {
      if (r.kept.length < x4t && s.content.length <= C1e && r.keptBytes + s.content.length <= CRo)
        r.kept.push(s), (r.keptBytes += s.content.length);
      else r.droppedOverCap.push(s);
      return r;
    },
    { kept: [], droppedOverCap: [], keptBytes: 0 },
  );
  return { kept: t, droppedOverCap: n };
}
function ngn(e) {
  if (!Ae(e.files)) throw Error("home pack files exceed the caps");
  if (!z(e.files.map((i) => i.path)))
    throw Error("home pack lists two paths that are one file, or one as a directory of another");
  if (e.files.some((i) => Qe(i.content) !== i.sha256))
    throw Error("home pack file digest is stale");
  if (!e.files.every((i) => QKn(i.path)))
    throw Error("home pack names a path that is no destination");
  if (e.settings !== null && !G(e.settings))
    throw Error("home pack settings nest too deep or hold too much");
  if (e.settings !== null && !j(e.settings))
    throw Error("home pack settings hold a value JSON cannot carry");
  let t = W(e.settings);
  if (t === "over_bounds")
    throw Error("home pack settings carry more or longer keys than the portable filter writes");
  if (t === "not_portable_key")
    throw Error("home pack settings carry a key the portable filter never writes");
  let n = {
      version: T,
      generation: e.generation,
      writtenAtMs: e.writtenAtMs,
      files: e.files
        .toSorted(ve)
        .map((i) => ({
          path: i.path,
          size: i.content.length,
          sha256: i.sha256,
          content: i.content.toString("base64"),
        })),
      settings: e.settings === null ? null : b(e.settings),
      summary: e.summary,
      ...(e.forRunner && { forRunner: e.forRunner }),
    },
    r = H().safeParse(n);
  if (!r.success) throw Error("home pack is off its own schema");
  let s = Buffer.from(y(r.data));
  if (s.length > Kkr) throw Error("home pack exceeds the row byte cap");
  return s;
}
function z4e(e) {
  if (e.length > Kkr) return { ok: !1, reason: "oversize" };
  let t = e.toString("utf8");
  if (K(t)) return { ok: !1, reason: "malformed" };
  let n = ARo(t),
    r = ye().safeParse(n);
  if (r.success && r.data.version !== T) return { ok: !1, reason: "unsupported_version" };
  if (be(n)) return { ok: !1, reason: "malformed" };
  if (!Oe(n)) return { ok: !1, reason: "malformed" };
  let s = H().safeParse(n);
  if (!s.success) return { ok: !1, reason: "malformed" };
  let i = s.data,
    d = i.files.filter(Pe);
  if (!z(d.map((h) => h.path))) return { ok: !1, reason: "malformed" };
  let a = d.filter((h) => h.size <= C1e);
  if (!B(a.map((h) => h.size))) return { ok: !1, reason: "over_cap" };
  let l = a.map(Ce),
    m = l.filter((h) => h !== null);
  if (m.length !== l.length) return { ok: !1, reason: "content_mismatch" };
  let c = W(i.settings);
  return {
    ok: !0,
    pack: {
      generation: i.generation,
      writtenAtMs: i.writtenAtMs,
      files: m,
      settings: i.settings === null ? null : c === "none" ? b(i.settings) : UUi(i.settings),
      summary: i.summary,
      ...(i.forRunner && { forRunner: i.forRunner }),
    },
    refused: { destination: i.files.length - d.length, overCap: d.length - a.length, settings: c },
  };
}
function mbl(e) {
  if (e.length > Kkr) return null;
  let t = e.toString("utf8");
  if (K(t)) return null;
  let n = Se().safeParse(ARo(t));
  return n.success ? n.data.generation : null;
}
function W(e) {
  if (e === null) return "none";
  let t = Object.keys(e).filter((r) => !R.has(r));
  if (t.length > ge || t.some((r) => r.length > _e)) return "over_bounds";
  return t.every((r) => me.has(r)) &&
    L(e.attribution, fe) &&
    L(e.permissions, he) &&
    (!k(e.permissions) || Object.entries(e.permissions).every(([r, s]) => R.has(r) || we(s)))
    ? "none"
    : "not_portable_key";
}
function UUi(e) {
  let { permissions: t } = e;
  if (!k(t)) return null;
  let n = ["deny", "ask"].flatMap((r) => {
    let s = t[r],
      i = Array.isArray(s) ? s.filter((d) => typeof d === "string") : [];
    return i.length === 0 ? [] : [[r, i]];
  });
  return n.length === 0 ? null : { permissions: Object.fromEntries(n) };
}
function L(e, t) {
  return e === void 0 || (k(e) && Object.keys(e).every((n) => t.has(n) || R.has(n)));
}
function we(e) {
  return Array.isArray(e) && e.every((t) => typeof t === "string");
}
function ARo(e) {
  try {
    return te(e);
  } catch {
    return;
  }
}
function K(e) {
  let t = 0,
    n = !1;
  for (let r = 0; r < e.length; r++) {
    let s = e[r];
    if (n) {
      if (s === "\\") r++;
      else if (s === '"') n = !1;
    } else if (s === '"') n = !0;
    else if (s === "[" || s === "{") {
      if ((t++, t > pe)) return !0;
    } else if (s === "]" || s === "}") t--;
  }
  return !1;
}
function be(e) {
  let t = k(e) ? e.files : void 0;
  return Array.isArray(t) && t.length > F;
}
function Oe(e) {
  return !k(e) || (G(e.settings) && j(e.settings));
}
function Pe(e) {
  return QKn(e.path);
}
function Ce(e) {
  if (e.content.length !== Math.ceil(e.size / 3) * 4) return null;
  let t = Buffer.from(e.content, "base64");
  return t.length === e.size && Qe(t) === e.sha256
    ? { path: e.path, content: t, sha256: e.sha256 }
    : null;
}
function G(e) {
  let t = [{ value: e, depth: 0 }],
    n = 1;
  for (let r = t.pop(); r !== void 0; r = t.pop()) {
    let { value: s, depth: i } = r;
    if (i > N) return !1;
    if (typeof s !== "object" || s === null) continue;
    let d = Array.isArray(s) ? s : Object.values(s);
    if (((n += d.length), n > ue)) return !1;
    for (let a of d) t.push({ value: a, depth: i + 1 });
  }
  return !0;
}
function j(e) {
  let t = [e];
  while (t.length > 0) {
    let n = t.pop();
    if (
      n === null ||
      typeof n === "string" ||
      typeof n === "boolean" ||
      (typeof n === "number" && Number.isFinite(n))
    )
      continue;
    if (Array.isArray(n)) {
      for (let r = 0; r < n.length; r++) t.push(n[r]);
      continue;
    }
    if (k(n)) {
      let r = Object.getPrototypeOf(n);
      if (r === Object.prototype || r === null) {
        for (let s of Object.values(n)) t.push(s);
        continue;
      }
    }
    return !1;
  }
  return !0;
}
function b(e) {
  return Object.fromEntries(
    Object.keys(e)
      .filter((t) => !R.has(t))
      .toSorted()
      .map((t) => [t, V(e[t])]),
  );
}
function V(e) {
  return Array.isArray(e) ? e.map(V) : k(e) ? b(e) : e;
}
function ve(e, t) {
  return e.path < t.path ? -1 : e.path > t.path ? 1 : 0;
}
var ke = [
    "language",
    "outputStyle",
    "attribution",
    "includeCoAuthoredBy",
    "includeGitInstructions",
    "alwaysThinkingEnabled",
    "showThinkingSummaries",
    "permissions",
  ],
  Le = ["commit", "pr", "sessionUrl", "commitTrailers"],
  Ie = ["allow", "deny", "ask"],
  Fe = PD,
  Me = 256,
  De = 8192,
  He = 1024,
  Z = 1000,
  ze = 1048576,
  re = new Set([...Din.filePatternTools, vo, "MultiEdit", "LS"]),
  oe = [
    xe,
    vo,
    sr,
    OL,
    ...VK,
    Uc,
    IN,
    nl,
    ...Wbd.map((e) => go(Ta, e)),
    ...[...sUe].flatMap((e) => _en.map((t) => go(e, t))),
    "NotebookRead",
    "LS",
    ...Din.bashPrefixTools,
    kt,
    is,
  ],
  Be = VK,
  X = [...Din.bashPrefixTools, is],
  We = [st, Bt, si, ...VK, "MultiEdit", MRe, ...oe];
function Ke(e) {
  if (e === st) return We;
  if (e === Jt) return Be;
  if (e === xe) return oe;
  if (X.includes(e)) return X;
  let t = To(e);
  if (t !== null && t.toolName === void 0 && !EE(e)) return [`${go(t.serverName, "")}*`];
  return [e];
}
var $e = new Set([...Din.bashPrefixTools, kt]),
  Ue = new Set([Kn, "WebBrowser"]),
  Ge = "/",
  se = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/u,
  je = /[\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]|[^\P{Cc}\t\n\r]|\r(?!\n)/u,
  Ve = /^[\w*-]+$/,
  Ze = /\*{3,}/,
  Xe = 8;
function Vkr(
  e,
  { settingsToCloud: t = Mne, preToolUseHookActiveHere: n, hasLostAnAllowEntryAtParse: r },
) {
  if (!Ye(t))
    return {
      document: null,
      reason: "flag_off",
      counts: { forwardedKeys: 0, withheldKeys: 0, withheldCredentialTexts: 0, rules: P() },
    };
  if (!k(e))
    return {
      document: null,
      reason: "settings_unreadable",
      counts: { forwardedKeys: 0, withheldKeys: 0, withheldCredentialTexts: 0, rules: P() },
    };
  let s = ht(g(e, "permissions"), n, r),
    i = g(e, "language"),
    d = {
      language: ee(typeof i === "string" ? i.trim() : i),
      outputStyle: ee(g(e, "outputStyle")),
      attribution: wt(g(e, "attribution")),
      includeCoAuthoredBy: E(g(e, "includeCoAuthoredBy")),
      includeGitInstructions: E(g(e, "includeGitInstructions")),
      alwaysThinkingEnabled: E(g(e, "alwaysThinkingEnabled")),
      showThinkingSummaries: E(g(e, "showThinkingSummaries")),
      permissions: s.value,
    },
    a = ae(ke.reduce((w, le) => bt(w, d, le), {})),
    l = a.kept ?? {},
    m = Object.keys(e),
    c = {
      forwardedKeys: Object.keys(l).length,
      withheldKeys: U(m, (w) => !Object.hasOwn(l, w)),
      withheldCredentialTexts: a.withheld,
      rules: s.counts,
    };
  if (c.forwardedKeys === 0) return { document: null, reason: "nothing_to_send", counts: c };
  let h = {
    ...c,
    forwardedKeys: 0,
    withheldKeys: m.length,
    rules: { ...c.rules, kept: 0, coveringDeviceTools: 0 },
  };
  if (!YEe(l).safeParse(l).success) return { document: null, reason: "schema_rejected", counts: h };
  if (Buffer.byteLength(BUi(l), "utf8") > ze)
    return { document: null, reason: "settings_too_large", counts: h };
  return { document: l, counts: c };
}
function Ye(e) {
  try {
    return e();
  } catch {
    return !1;
  }
}
function BUi(e) {
  return (
    y(m1(e), null, 2) +
    `
`
  );
}
function qe(e, t) {
  if (e.length > He) return "over_cap";
  if (Oce(e)) return "credential";
  if (se.test(e) || Ze.test(e) || U([...e], (s) => s === "*") > Xe || !p_e(e, t).valid)
    return "invalid";
  let { toolName: n, ruleContent: r } = dr(e);
  if (!Ve.test(n)) return "invalid";
  if (To(n)?.serverName === Wn) return t === "allow" ? "device" : "keep_covers_device_tools";
  if (r !== void 0 && (re.has(n) || EE(n))) {
    if ((n === xe || n === st) && v8s(r)) return "invalid";
    let s = ft(r);
    if (s === "machine" || (s === "home" && t === "allow")) return "rooted";
  }
  if (r !== void 0 && t === "allow" && $e.has(n) && !nt(r, n)) return "rooted";
  if (r !== void 0 && t === "allow" && Ue.has(n) && ct(r)) return "rooted";
  if (t !== "allow" && mt(n)) return "keep_covers_device_tools";
  return "keep";
}
var Y = "[A-Za-z0-9_.@*+][A-Za-z0-9_.@*+:~-]*",
  Je = new RegExp(`^(?:(?:\\./)?${Y}(?:/${Y})*/?|-{1,2}(?:[A-Za-z0-9][A-Za-z0-9_.-]*)?)$`),
  et = new Set([
    "curl",
    "wget",
    "nc",
    "ncat",
    "netcat",
    "telnet",
    "ssh",
    "scp",
    "sftp",
    "rsync",
    "ping",
    "ping6",
    "traceroute",
    "dig",
    "nslookup",
    "host",
    "socat",
    "psql",
    "mysql",
    "redis-cli",
    "mongosh",
    "ftp",
    "http",
    "https",
    "xh",
    "nmap",
    "mtr",
    "mosh",
    "grpcurl",
    "websocat",
    "aria2c",
    "w3m",
    "lynx",
    "whois",
    "iwr",
    "irm",
    "invoke-webrequest",
    "invoke-restmethod",
    "test-netconnection",
    "tnc",
    "test-connection",
    "resolve-dnsname",
    "pg_dump",
    "pg_dumpall",
    "pg_restore",
    "pg_isready",
    "createdb",
    "dropdb",
    "mysqldump",
    "mysqladmin",
    "mariadb",
    "mariadb-dump",
    "mongo",
    "mongodump",
    "mongorestore",
    "mongoexport",
    "mongoimport",
    "redis-benchmark",
    "pgcli",
    "mycli",
    "mysqlsh",
    "clickhouse-client",
    "mongostat",
    "mongotop",
    "mongofiles",
  ]),
  q = new Set([
    "sudo",
    "doas",
    "env",
    "time",
    "timeout",
    "gtimeout",
    "watch",
    "xargs",
    "command",
    "builtin",
    "exec",
    "nohup",
    "nice",
    "caffeinate",
    "setsid",
    "stdbuf",
    "ionice",
    "chrt",
    "strace",
    "unbuffer",
    "sshpass",
    "proxychains",
    "proxychains4",
    "torsocks",
    "tsocks",
    "taskset",
    "numactl",
    "setpriv",
    "flock",
    "runuser",
  ]),
  tt = new Set([
    cr,
    "gitlab.com",
    "bitbucket.org",
    "ssh.dev.azure.com",
    `ssh.${cr}`,
    "altssh.gitlab.com",
    "altssh.bitbucket.org",
    "codeberg.org",
  ]);
function nt(e, t) {
  if (/(?:^|[\s:=])\d{4,}:\*$/.test(e.trim())) return !1;
  let n = e
      .trim()
      .replace(/(?::\*|\s+\*)$/, "")
      .split(/\s+/)
      .filter((i) => i !== ""),
    r = it(n),
    s = r === null && S(n, 0) !== null && !n.some((i) => A(i) || /[*/\\]/.test(i));
  return (
    n.length > 0 &&
    n.every(
      (i, d) =>
        (s && ot(n, d)) ||
        (Je.test(i) &&
          !i.endsWith(":") &&
          !i.split(/[/:@]/).some(at) &&
          !(i.startsWith("-") && i.includes("..")) &&
          !/\*[A-Za-z]*\.\./.test(i) &&
          !/^\*+-[A-Za-z]*\.\.(?:\/|$)/.test(i) &&
          !/^~|:\**~/.test(i) &&
          !/^[A-Za-z]:(?!:)/.test(i) &&
          !/[:@]\//.test(i) &&
          !(t === kt && /^\**[A-Za-z][\w*]*:/.test(i)) &&
          !lt(i, r !== null && d > r && !i.startsWith("-"))),
    )
  );
}
var J = new Set(["--host", "--hostname", "--bind", "--listen", "--addr", "--address", "-H", "-b"]),
  rt = new Set(["HOST", "HOSTNAME", "BIND", "BIND_ADDR", "BIND_ADDRESS"]);
function ot(e, t) {
  let n = e[t] ?? "",
    r = /^(--[a-z-]+)=(.+)$/.exec(n);
  if (r !== null) return J.has(r[1] ?? "") && O(r[2] ?? "");
  let s = /^([A-Z_]+)=(.+)$/.exec(n);
  if (s !== null) return rt.has(s[1] ?? "") && O(s[2] ?? "");
  return t > 0 && J.has(e[t - 1] ?? "") && O(n);
}
function O(e) {
  let t = e.toLowerCase();
  return [t, t.replace(/:\d{1,5}$/, "")].some(
    (n) =>
      n === "0.0.0.0" ||
      n === "127.0.0.1" ||
      n === "localhost" ||
      /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+localhost$/.test(n) ||
      n === "::" ||
      n === "[::]" ||
      n === "::1" ||
      n === "[::1]",
  );
}
function it(e) {
  let t = S(e, 0);
  if (t !== null && A(e[t] ?? "")) return t;
  let n = e.findIndex((r, s) => s > (t ?? 0) && /^-(?:exec|execdir|ok|okdir)$/.test(r));
  if (n >= 0) {
    let r = S(e, n + 1);
    return r !== null && A(e[r] ?? "") ? r : null;
  }
  return null;
}
function A(e) {
  return et.has(e.toLowerCase().replace(/\.(?:exe|cmd|bat|ps1)$/, ""));
}
function S(e, t) {
  let n = e[t];
  if (n === void 0) return null;
  if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(n)) return S(e, t + 1);
  let r = n.toLowerCase().replace(/\.exe$/, "");
  if (!q.has(r)) return t;
  let s = t + 1;
  while (s < e.length) {
    let i = e[s] ?? "";
    if (i.startsWith("-")) {
      let d =
        (/^(?:-[A-Za-z]|--[A-Za-z][A-Za-z-]*)$/.test(i) ||
          ((r === "sudo" || r === "doas") && /^-[A-Za-z]+[ugUCDrtTph]$/.test(i))) &&
        !(e[s + 1] ?? "").startsWith("-") &&
        !A(e[s + 1] ?? "") &&
        !q.has((e[s + 1] ?? "").toLowerCase().replace(/\.exe$/, ""));
      s += d ? 2 : 1;
    } else if (/^\d[\d.]*[smhd]?$/.test(i)) s += 1;
    else break;
  }
  return S(e, s);
}
function at(e) {
  return /^[.*]+$/.test(e) && !/^(?:\.|\.{3,}|\*{1,2}|\*\.\*)$/.test(e);
}
function lt(e, t = !1) {
  let n = /^-[A-Za-z][A-Za-z0-9_.-]+$/.test(e)
      ? Array.from({ length: e.length - 2 }, (a, l) => l + 2)
          .filter((a) => /^[A-Za-z]+$/.test(e.slice(1, a)))
          .map((a) => e.slice(a))
      : [],
    r = n[0],
    s = t || /[:@]/.test(e) || r !== void 0,
    i = e.startsWith("--")
      ? e
          .replace(/^--[^=]*=|^--/, "")
          .split(/[/:@]/)
          .filter((a) => a !== "")
      : e.startsWith("-")
        ? n
        : e.split(/[/:@]/).filter((a) => a !== ""),
    d = e.split("@").slice(e.startsWith("@") ? 2 : 1);
  return (
    (t && e.includes("*")) ||
    e.split("/").some((a) => {
      let l = a.split(":");
      return l.length > 1 && l.some((m) => /^(?:\d{4,}|\*+)$/.test(m));
    }) ||
    e
      .split(/[/@]/)
      .flatMap(ut)
      .some(
        (a) => /\d/.test(a) && /^[0-9a-f:*]+$/i.test(a) && (a.includes("::") || It(a, ":") >= 2),
      ) ||
    d.some((a) => {
      let l = a.replace(/[/:].*$/, "").toLowerCase();
      if (tt.has(l)) return !1;
      return (
        /^[a-z0-9*-]+(?:\.[a-z0-9*-]+)*\.[a-z*][a-z0-9*-]*$/.test(l) ||
        K4e(l.replace(/\*/g, "")) ||
        /^(?:0+|0x[0-9a-f]*)$/.test(l) ||
        (t && l !== "")
      );
    }) ||
    /^0+\//.test(e) ||
    (t && /^0+:/.test(e)) ||
    i.some(
      (a, l) =>
        dt(a) ||
        ((t || (r !== void 0 && l === 0)) &&
          !e.startsWith("--") &&
          /^(?:0+|0x[0-9a-f]*|[0-9a-fx]*\.[0-9a-fx.]*)$/i.test(a) &&
          /\d/.test(a)),
    ) ||
    (e.includes("*") &&
      (e.includes(":") ||
        i.some((a) => /^[0-9a-fx.*]+$/i.test(a) && /\d/.test(a) && a.includes("*")))) ||
    i.some((a) => (s ? K4e(a.replace(/\*/g, "")) : zUi(a.replace(/\*/g, ""))))
  );
}
function ut(e) {
  let t = [e],
    n = e;
  for (;;) {
    let r = n.replace(/^[a-z][\w-]*:/i, "");
    if (r === n || r === "") return t;
    t.push(r), (n = r);
  }
}
function dt(e) {
  let t = e.replace(/\.+$/, "");
  return (
    /^(?:(?:\d+|0x[0-9a-f]+)\.){3}(?:\d+|0x[0-9a-f]+)$/i.test(t) ||
    /^(?:127\.|0\d+\.|0x[0-9a-f]*\.)[0-9a-fx.]*$/i.test(t) ||
    /^0x[0-9a-f]+$/i.test(t) ||
    /^\d{8,}$/.test(t)
  );
}
function ct(e) {
  let t = e
      .replace(/^domain:/i, "")
      .trim()
      .toLowerCase()
      .replace(/%.*$/, ""),
    n = t
      .replace(/\.+(?=(?::(?:\d+|\*))*$)/, "")
      .replace(/(?::(?:\d+|\*))+$/, "")
      .replace(/\.+$/, "");
  return (
    K4e(n) ||
    (n === "*" && n !== t) ||
    (/^[\[\]0-9a-fx.:*]+$/.test(n) && /[\d:]/.test(n)) ||
    (n.includes("*") && n !== "*" && !/^\*\.[^*]+$/.test(n)) ||
    (/^\*\./.test(n) && gbl(n.slice(2)))
  );
}
function pt(e) {
  return (
    e.startsWith("~\\") ||
    (e.startsWith("\\") && e[1] !== "!" && e[1] !== "#") ||
    /^[A-Za-z]:[/\\]/.test(e)
  );
}
function mt(e) {
  return EE(e) && xAt(e, Fe);
}
function ft(e) {
  let t = e.replace(/^\s+/, "").replace(/^[!#]/, "").trim();
  if (t.split("/").includes("..") || pt(t) || /^~[^/]/.test(t)) return "machine";
  if (t === "~" || t.startsWith("~/")) return "home";
  return Wit(t, Ge).root !== null ? "machine" : "none";
}
function jUi(e) {
  let t = k(e) ? g(e, "PreToolUse") : void 0;
  return Array.isArray(t) ? t.length > 0 : t != null;
}
function ht(e, t, n) {
  if (!k(e)) return { value: void 0, counts: P() };
  let r = Ie.map((a) => {
      let l = St(g(e, a), a);
      return a === "allow" && typeof t === "function" ? _t(l, t) : l;
    }),
    s =
      t === !0 ||
      n ||
      r.some(({ behavior: a, counts: l, carveOutLost: m }) => (a === "allow" ? m : gt(l) > 0)),
    i = r.map((a) => (a.behavior === "allow" && s ? yt(a) : a)),
    d = i.reduce((a, { behavior: l, rules: m }) => {
      if (m.length > 0) a[l] = m;
      return a;
    }, {});
  return {
    value: i.some(({ rules: a }) => a.length > 0) ? d : void 0,
    counts: i.map(({ counts: a }) => a).reduce(Et),
  };
}
function gt(e) {
  return (
    e.droppedRooted + e.droppedDevice + e.droppedInvalid + e.droppedOverCap + e.droppedCredential
  );
}
function _t(e, t) {
  let n = (s) => Ke(dr(s).toolName).some(t),
    r = e.rules.filter(n);
  if (r.length === 0) return e;
  return {
    ...e,
    rules: e.rules.filter((s) => !n(s)),
    carveOutLost: e.carveOutLost || r.some(ie),
    counts: {
      ...e.counts,
      kept: e.counts.kept - r.length,
      droppedGuarded: e.counts.droppedGuarded + r.length,
    },
  };
}
function yt(e) {
  return {
    behavior: e.behavior,
    rules: [],
    carveOutLost: e.carveOutLost,
    counts: {
      ...e.counts,
      kept: 0,
      coveringDeviceTools: 0,
      droppedGuarded: e.counts.droppedGuarded + e.rules.length,
    },
  };
}
function St(e, t) {
  let n = Array.isArray(e) ? e : [],
    r = n.slice(0, Z),
    s = r.filter((c) => typeof c === "string"),
    i = C(s),
    d = new Set(i),
    a = U(n.slice(Z), (c) => typeof c !== "string" || !d.has(c)),
    l = i.map((c) => ({ rule: c, verdict: qe(c, t) })),
    m = l.filter(({ verdict: c }) => Q(c));
  return {
    behavior: t,
    rules: m.map(({ rule: c }) => c),
    carveOutLost: t === "allow" && (a > 0 || l.some(({ rule: c, verdict: h }) => !Q(h) && ie(c))),
    counts: {
      kept: m.length,
      duplicates: s.length - i.length + (n.length - r.length - a),
      droppedRooted: _(l, "rooted"),
      droppedDevice: _(l, "device"),
      droppedInvalid:
        _(l, "invalid") + (r.length - s.length) + (e !== void 0 && !Array.isArray(e) ? 1 : 0),
      droppedOverCap: _(l, "over_cap") + a,
      droppedCredential: _(l, "credential"),
      droppedCredentialRestrictions: t === "allow" ? 0 : _(l, "credential"),
      droppedGuarded: 0,
      coveringDeviceTools: _(m, "keep_covers_device_tools"),
    },
  };
}
function Q(e) {
  return e === "keep" || e === "keep_covers_device_tools";
}
function ie(e) {
  return /^\s*(?:\.\/)?!/.test(Rt(e) ?? "");
}
function Rt(e) {
  let { toolName: t, ruleContent: n } = dr(e);
  return re.has(t) || EE(t) ? n : void 0;
}
function _(e, t) {
  return U(e, ({ verdict: n }) => n === t);
}
function P() {
  return {
    kept: 0,
    duplicates: 0,
    droppedRooted: 0,
    droppedDevice: 0,
    droppedInvalid: 0,
    droppedOverCap: 0,
    droppedCredential: 0,
    droppedCredentialRestrictions: 0,
    droppedGuarded: 0,
    coveringDeviceTools: 0,
  };
}
function Et(e, t) {
  return {
    kept: e.kept + t.kept,
    duplicates: e.duplicates + t.duplicates,
    droppedRooted: e.droppedRooted + t.droppedRooted,
    droppedDevice: e.droppedDevice + t.droppedDevice,
    droppedInvalid: e.droppedInvalid + t.droppedInvalid,
    droppedOverCap: e.droppedOverCap + t.droppedOverCap,
    droppedCredential: e.droppedCredential + t.droppedCredential,
    droppedCredentialRestrictions:
      e.droppedCredentialRestrictions + t.droppedCredentialRestrictions,
    droppedGuarded: e.droppedGuarded + t.droppedGuarded,
    coveringDeviceTools: e.coveringDeviceTools + t.coveringDeviceTools,
  };
}
var At = { commit: ne, pr: ne, sessionUrl: v, commitTrailers: v };
function wt(e) {
  if (!k(e)) return;
  let t = Le.reduce((n, r) => Tt(n, e, r), {});
  return Object.keys(t).length > 0 ? t : void 0;
}
function ae(e) {
  if (typeof e === "string")
    return Oce(e) ? { kept: void 0, withheld: 1 } : { kept: e, withheld: 0 };
  if (typeof e !== "object" || e === null) return { kept: e, withheld: 0 };
  let t = Object.entries(e).map(([r, s]) => [r, Oce(r) ? { kept: void 0, withheld: 1 } : ae(s)]),
    n = t.flatMap(([r, s]) => (s.kept === void 0 ? [] : [[r, s.kept]]));
  return {
    kept: n.length === 0 ? void 0 : Array.isArray(e) ? n.map(([, r]) => r) : Object.fromEntries(n),
    withheld: t.reduce((r, [, s]) => r + s.withheld, 0),
  };
}
function Tt(e, t, n) {
  let r = g(t, n);
  if (At[n](r)) e[n] = r;
  return e;
}
function bt(e, t, n) {
  let r = t[n];
  if (r !== void 0 && oC(n).safeParse(r).success) e[n] = r;
  return e;
}
function ee(e) {
  return typeof e === "string" && e.trim() !== "" && e.length <= Me && !se.test(e) ? e : void 0;
}
function E(e) {
  return v(e) ? e : void 0;
}
function v(e) {
  return typeof e === "boolean";
}
function ne(e) {
  return typeof e === "string" && Buffer.byteLength(e, "utf8") <= De && !je.test(e);
}
function g(e, t) {
  return Object.hasOwn(e, t) ? e[t] : void 0;
}
export { EAs, Kkr, $Ui, pbl, ngn, z4e, mbl, UUi, ARo, Vkr, BUi, jUi };
