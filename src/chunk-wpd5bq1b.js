// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { qnr } from "/$bunfs/root/chunk-8e8ebty4.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { f0n } from "/$bunfs/root/chunk-mv90kh52.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { hostname as U, networkInterfaces as le } from "os";
import { posix as f } from "path";
var Z = /(^|\/)\.[^/]*$/,
  k = /(^|\/)\.(?!\.\/)(?!claude[^/]*\/|config\/)[^/]+\//i,
  Y = ["shell-snapshots", "session-env", "projects", "file-history", "backups", ...[]],
  J = new RegExp(String.raw`(^|/)\.claude[^/]*/(?:${Y.join("|")})/`, "i");
function y(e) {
  let t = e.slice(e.lastIndexOf("/") + 1);
  return x.test(t) || (t !== "" && !t.includes("."));
}
function R(e, t) {
  return { text: e, quote: t, start: 0, end: e.length };
}
var ue = new Set(["python3", "python", "bash", "sh", "node"]);
function Q(e) {
  return ue.has(e);
}
var pri =
    /^(?:sh|bash|zsh|dash|ash|ksh\d*|mksh|rbash|fish|csh|tcsh|python(?:\d+(?:\.\d+)?)?|pypy\d*(?:\.\d+)?|node(?:js)?\d*|deno|bun|perl|ruby|irb|erb|php|lua|tclsh[\d.]*|wish[\d.]*|expect|m4|Rscript|R|script|osascript|pwsh|env)$/iu,
  K = /^[A-Za-z_][A-Za-z0-9_]*\+?=/,
  ce = /^(?:~|\$HOME|\$\{HOME\})\//,
  de = /^(?:\$HOME|\$\{HOME\})\//,
  pe =
    /^(?:\$HOME|\$\{HOME\}|\$CLAUDE_PROJECT_DIR|\$\{CLAUDE_PROJECT_DIR\}|\$CLAUDE_PLUGIN_ROOT|\$\{CLAUDE_PLUGIN_ROOT\})$/,
  q = /^(?:\$CLAUDE_PROJECT_DIR|\$\{CLAUDE_PROJECT_DIR\})\//,
  v = /^(?:\$CLAUDE_PLUGIN_ROOT|\$\{CLAUDE_PLUGIN_ROOT\})\//,
  fe = /\$\{?CLAUDE_PLUGIN_ROOT\b/,
  he = "${CLAUDE_PLUGIN_ROOT}",
  T = /[$~*?[\]()\{\}#!|&;<>`\\\p{Cc}\p{Cf}]|[^\S ]/u,
  ee = /[\p{Cc}\p{Cf}]/u;
function ge(e) {
  let t = [],
    n = 0;
  while (n < e.length) {
    if (e[n] === " ") {
      n += 1;
      continue;
    }
    let r = e[n],
      a = r === '"' || r === "'" ? r : null;
    if (a) {
      let s = e.indexOf(a, n + 1);
      if (s === -1) return null;
      let o = e.slice(n + 1, s),
        l = e[s + 1];
      if (l !== void 0 && l !== " ") {
        let i = s + 1;
        while (i < e.length && e[i] !== " ") {
          if (e[i] === '"' || e[i] === "'") return null;
          i += 1;
        }
        if (a !== '"' || !pe.test(o)) return null;
        t.push({ text: o + e.slice(s + 1, i), quote: a, start: n, end: i }), (n = i);
        continue;
      }
      t.push({ text: o, quote: a, start: n, end: s + 1 }), (n = s + 1);
    } else {
      let s = n;
      while (s < e.length && e[s] !== " ") {
        if (e[s] === '"' || e[s] === "'") return null;
        s += 1;
      }
      t.push({ text: e.slice(n, s), quote: null, start: n, end: s }), (n = s);
    }
  }
  return t;
}
function me(e) {
  return e.quote === null ? ce : e.quote === '"' ? de : null;
}
function h(e) {
  let t = me(e);
  if (t !== null && t.test(e.text))
    return { rest: e.text.replace(t, ""), hadPrefix: !0, base: "home" };
  if (e.quote !== "'" && q.test(e.text))
    return { rest: e.text.replace(q, ""), hadPrefix: !0, base: "project" };
  if (e.quote !== "'" && v.test(e.text))
    return { rest: e.text.replace(v, ""), hadPrefix: !0, base: "plugin" };
  return { rest: e.text, hadPrefix: !1, base: null };
}
var _e = /[\s*?[\]]/u;
function Ee(e, t) {
  return e.quote !== null || e.text.startsWith("~/") || !_e.test(t);
}
var x = /\.(?:py|sh|bash|zsh|js|mjs|cjs|ts|rb|pl)$/iu,
  be = new Set(["/usr/bin", "/bin", "/usr/local/bin", "/opt/homebrew/bin"]),
  g = /(^|\/)\.\.(\/|$)/;
function I(e) {
  return g.test(e.replace(/^(?:\.\.?\/)+/, ""));
}
function m(e) {
  if (e.quote === null && K.test(e.text)) return !1;
  let { rest: t, hadPrefix: n } = h(e);
  if (
    t.startsWith("-") ||
    Z.test(t) ||
    k.test(t) ||
    J.test(t) ||
    t.endsWith("/") ||
    (!y(t) && !T.test(t))
  )
    return !1;
  return (
    n ||
    t.startsWith("/") ||
    t.startsWith("./") ||
    t.startsWith("../") ||
    (t.includes("/") && x.test(t))
  );
}
function w(e) {
  let { rest: t } = h(e);
  return m(e) || t.includes("/") || x.test(t);
}
function A(e, t, n, r = { form: "shell", start: t.start, end: t.end }) {
  let { rest: a, base: s } = h(t),
    o = te(s, n);
  if (o === null) return { kind: "opaque", reason: "shell_syntax" };
  return {
    kind: "script",
    interpreter: e,
    rawPath: t.text,
    resolvedPath: f.resolve(n.hookCwd, o === "" ? a : `${o}/${a}`),
    site: r,
  };
}
function te(e, t) {
  switch (e) {
    case "home":
      return t.home;
    case "project":
      return t.projectDir;
    case "plugin":
      return t.pluginRoot ?? null;
    case null:
      return "";
  }
}
function Re(e) {
  let [t, n] = e;
  if (t === void 0) return { interpreter: null, path: void 0, refusal: null };
  if (t.quote === null && t.text === "uv" && n?.text === "run")
    return { interpreter: null, path: void 0, refusal: "uv_project" };
  let r = t.text.toLowerCase();
  if (t.quote === null && Q(r)) {
    let s = n !== void 0 && m(n) && e.slice(2).some(w);
    return { interpreter: r, path: n, refusal: s ? "ambiguous_program" : null };
  }
  let a = e.slice(1).some(w);
  if (m(t)) {
    let s = t.text.slice(t.text.lastIndexOf("/") + 1);
    if (n === void 0 && pri.test(s)) return { interpreter: null, path: void 0, refusal: null };
    return {
      interpreter: null,
      path: t,
      refusal: a || (n !== void 0 && !x.test(s)) ? "ambiguous_program" : null,
    };
  }
  return { interpreter: null, path: void 0, refusal: a ? "unsupported_interpreter" : null };
}
function FEt(e, t) {
  if ([e.command, ...(e.args ?? [])].some((c) => ee.test(c)))
    return { kind: "opaque", reason: "shell_syntax" };
  if (t.pluginRoot === void 0 && [e.command, ...(e.args ?? [])].some((c) => fe.test(c)))
    return { kind: "opaque", reason: "shell_syntax" };
  let { pluginRoot: n } = t,
    r =
      e.args !== void 0 && n !== void 0
        ? { ...e, command: j(e.command, n), args: e.args.map((c) => j(c, n)) }
        : e;
  if ((r.shell ?? t.defaultShell) !== "bash")
    return { kind: "opaque", reason: "unsupported_shell" };
  if (t.shellPrefix !== void 0 && t.shellPrefix !== "" && r.args === void 0)
    return { kind: "opaque", reason: "shell_prefix" };
  if (
    !t.hookCwd.startsWith("/") ||
    !t.home.startsWith("/") ||
    !t.projectDir.startsWith("/") ||
    (t.pluginRoot !== void 0 && (!t.pluginRoot.startsWith("/") || g.test(t.pluginRoot)))
  )
    return { kind: "opaque", reason: "unsupported_platform" };
  if (r.args !== void 0) {
    let c = r.command.startsWith("/") && !g.test(r.command) ? f.normalize(r.command) : r.command,
      W = c.startsWith("/") ? c.slice(0, c.lastIndexOf("/")) : null,
      C =
        W === null
          ? c.toLowerCase()
          : be.has(W.toLowerCase())
            ? c.slice(c.lastIndexOf("/") + 1).toLowerCase()
            : "";
    if (C === "uv")
      return { kind: "opaque", reason: r.args[0] === "run" ? "uv_project" : "args_form" };
    if (r.args.some((b) => b.includes("${")) || /\/\.?$/u.test(r.command))
      return { kind: "opaque", reason: "args_form" };
    let P = Q(C) ? C : null;
    if (P === null) {
      let b =
          r.command.startsWith("/") || r.command.startsWith("./") || r.command.startsWith("../"),
        H = r.command.slice(r.command.lastIndexOf("/") + 1),
        ie =
          (r.args.length === 0 && !pri.test(H)) ||
          (r.args.length > 0 && x.test(H) && !r.args.some((ae) => w(R(ae, "'"))));
      return b && ie && m(R(r.command, null)) && !T.test(r.command) && !I(r.command)
        ? A(null, R(r.command, null), t, { form: "exec", slot: "command" })
        : { kind: "opaque", reason: "args_form" };
    }
    let _ = r.args[0];
    if (_ === void 0 || r.args.slice(1).some((b) => w(R(b, "'"))))
      return { kind: "opaque", reason: "args_form" };
    let N = R(_, "'");
    return m(N) && y(_) && !T.test(_) && !I(_)
      ? A(P, N, t, { form: "exec", slot: "arg0" })
      : { kind: "opaque", reason: "args_form" };
  }
  let a = ge(r.command);
  if (a === null) return { kind: "opaque", reason: "shell_syntax" };
  let [s] = a;
  if (s !== void 0 && s.quote === null && K.test(s.text))
    return { kind: "opaque", reason: "shell_syntax" };
  let { interpreter: o, path: l, refusal: i } = Re(a);
  if (i !== null) return { kind: "opaque", reason: i };
  if (l === void 0 || !m(l)) {
    let c = l ?? s;
    return {
      kind: "opaque",
      reason: c !== void 0 && k.test(h(c).rest) ? "private_dotdir" : "no_path",
    };
  }
  let d = r.command.slice(0, l.start),
    u = r.command.slice(l.end);
  if ([d, h(l).rest, u].some((c) => T.test(c))) return { kind: "opaque", reason: "shell_syntax" };
  let { rest: p, hadPrefix: D, base: oe } = h(l);
  if ((D && !Ee(l, te(oe, t) ?? "")) || (D ? g.test(p) : I(p)))
    return { kind: "opaque", reason: "shell_syntax" };
  return A(o, l, t);
}
function j(e, t) {
  return e.split(he).join(t);
}
var ZK = "/",
  xe = /^[A-Za-z]:[\\/]/,
  Te = /^[\\/]{2}[^\\/]+[\\/]+[^\\/]+/,
  we = /^(?:[\\/]{2,}[?.][\\/]+|\\\?\?\\)(?=[A-Za-z]:)/,
  z = /^(?:[\\/]{2,}[?.][\\/]+|\\\?\?\\)UNC[\\/]+/i,
  ne = /^(?:[\\/]{2}[?.]|[\\/]\?\?)(?:[\\/]|$)/;
function Jy(e, t) {
  return E() === "windows" ? Se(e, t) : prn(e, t);
}
function prn(e, t) {
  let n = t.length > 1 && t.endsWith("/") ? t.slice(0, -1) : t;
  return e === n || e.startsWith(n === "/" ? "/" : `${n}/`);
}
function Se(e, t) {
  let n = F(t).replace(/\\+$/, "");
  if (n === "") return !0;
  let r = F(e);
  return r === n || r.startsWith(`${n}\\`);
}
function F(e) {
  return e.replace(/\//g, "\\").replace(/^[a-z](?=:)/, (t) => t.toUpperCase());
}
function mri(e) {
  return z.test(e) ? `\\\\${e.replace(z, "")}` : e.replace(we, "");
}
function _7o(e) {
  let t = mri(e),
    n = Ce.exec(t);
  return n !== null && re(L(n, 1), !1) ? `${n[2]}:\\${t.slice(n[0].length)}` : t;
}
var Ce = /^[\\/]{2,}([^\\/]+)[\\/]+([A-Za-z])\$(?:[\\/]+|$)/;
function re(e, t = !0) {
  let n = e.toLowerCase().replace(/\.$/, ""),
    r = E() === "windows",
    a = r && t ? se : (l) => l.toLowerCase(),
    s = a(U()),
    o = qe(s, ".");
  return (
    n === "localhost" ||
    /^127(?:\.\d{1,3}){3}$/.test(n) ||
    n === s ||
    (r && (n === o || (t && (n === o.slice(0, S) || n === a(qe(U(), ".").slice(0, S)))))) ||
    n.startsWith(`${o}.`) ||
    ($e.test(n) && (aHa()?.has(n) ?? t))
  );
}
var $e = /^\d{1,3}(?:\.\d{1,3}){3}$|\.ipv6-literal\.net$/;
function aHa() {
  let e = Ie();
  if (e === null) return null;
  return new Set(
    Object.values(e).flatMap((t) =>
      (t ?? []).flatMap(({ address: n }) => [
        n.toLowerCase(),
        `${n.toLowerCase().replaceAll(":", "-").replaceAll("%", "s")}.ipv6-literal.net`,
      ]),
    ),
  );
}
function Ie() {
  try {
    return le();
  } catch {
    return null;
  }
}
function J$(e) {
  if (E() !== "windows") return e.startsWith("/");
  let t = mri(e);
  return !ne.test(t) && (xe.test(t) || Te.test(t));
}
function Yg(e) {
  switch (E()) {
    case "macos":
      return O(e);
    case "windows":
      return S7o(e);
    default:
      return e;
  }
}
function S7o(e) {
  let t = _7o(e),
    n = /^[\\/]+/.exec(t)?.[0] ?? "",
    r = t.slice(n.length).split(/[\\/]+/),
    a = n === "" && /^[A-Za-z]:$/.test(r[0] ?? ""),
    s = n === "" && /^[A-Za-z]:./.test(r[0] ?? ""),
    o = [];
  r.forEach((i, d) => {
    if (d === 0 && a) o.push(i.toLowerCase());
    else if (d === 0 && s) o.push(i.toLowerCase());
    else if (d === 0 && n.length >= 2) o.push(se(i));
    else if (i === "..") {
      if (o.length > (a || s ? 1 : n.length >= 2 ? 2 : 0)) o.pop();
    } else if (/^[. ]+$/.test(i) && i !== ".") o.push("");
    else if (i !== "." && i !== "") o.push(Aa(i.toLowerCase().toUpperCase().toLowerCase()));
  });
  let l = o.filter((i) => i !== "");
  return (
    (n.length >= 2 ? "\\\\" : n.length === 1 ? "\\" : "") +
    l.join("\\") +
    (/[\\/]$/.test(t) && l.length > 0 ? "\\" : "")
  );
}
function se(e) {
  if (/^[?.]$/.test(e)) return e;
  let t = e.toLowerCase().toUpperCase().toLowerCase();
  return e.includes(":") ? t.replace(/[. ]+$/, "") : Aa(t);
}
function O(e) {
  return e.normalize("NFC").toLowerCase().toUpperCase().toLowerCase().normalize("NFC");
}
function j1t(e, t) {
  return Pdt(Yg(e), Yg(t));
}
function Pdt(e, t) {
  return (
    Jy(e, t) ||
    (E() === "windows" && (Ae(e, t) || (e.startsWith("\\\\") && t.startsWith("\\\\")))) ||
    f0n(e, t)
  );
}
function Ae(e, t) {
  return [e, t].some(ke) || lHa(e, t);
}
function lHa(e, t) {
  return G.test(e) !== G.test(t);
}
function Mkd(e, t) {
  let n = B.exec(e),
    r = B.exec(t);
  return (
    n !== null &&
    r !== null &&
    n[1] === r[1] &&
    n[2] !== r[2] &&
    (M.test(L(n, 2)) || M.test(L(r, 2)))
  );
}
var B = /^\\\\([^\\]+)\\([^\\]+)/,
  M = /^[a-z]\$$/;
function dHa(e, t) {
  if (!Oe(e, t)) return e;
  let n = /^\\\\([^\\]+)(?=\\|$)/.exec(t)?.[1];
  return n === void 0 ? e : e.replace(/^\\\\[^\\]+/, () => `\\\\${n}`);
}
function Oe(e, t) {
  let n = qe(qe(/^\\\\([^\\]+)(?=\\)/.exec(e)?.[1] ?? "", "@"), "."),
    r = qe(qe(/^\\\\([^\\]+)(?=\\|$)/.exec(t)?.[1] ?? "", "@"), ".");
  return (
    n !== "" && r !== "" && (n === r || (V(n) && r.startsWith(n)) || (V(r) && n.startsWith(r)))
  );
}
var S = 15;
function V(e) {
  let t = E() === "windows" ? (e.match(/ss/g)?.length ?? 0) : 0;
  return e.length >= S && e.length - t <= S;
}
function ke(e) {
  return c0n(e) !== void 0;
}
function c0n(e) {
  let t = /^\\\\([^\\]+)\\/.exec(e)?.[1],
    n = t === void 0 ? void 0 : ye.exec(t)?.[1];
  if (t !== void 0 && re(n ?? t)) return "own_host";
  if (t !== void 0 && We.has(t)) return "wsl_host";
  if (e.split("\\").some(De)) return "short_name";
  if (ne.test(e)) return "device_namespace";
  if (Le.test(e)) return "drive_relative";
  if (t === void 0) return;
  if (n !== void 0) return X.test(n) ? "numeric_host" : "webdav_host";
  if (Pe.test(t)) return "odd_host";
  if (X.test(t)) return "numeric_host";
  return;
}
var ye = /^((?=[^@]*[a-z])[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(?:@ssl(?:@\d+)?|@\d+)$/i;
function De(e) {
  return /^[\x20-\x7e]*$/.test(e) ? qnr(e.replaceAll("ss", "s")) : /~\d+(?:\.[^.]*)?$/.test(e);
}
var G = /^\\[^\\]/,
  Le = /^[a-z]:(?![\\/]|$)/,
  We = new Set(["wsl.localhost", "wsl$"]),
  Pe = /[:@]|[^\x21-\x7e]|^\.+$/,
  X = /^(?:(?:0x[0-9a-f]*|\d+)(?:\.(?:0x[0-9a-f]*|\d+)){0,3}|.*\.ipv6-literal\.net)$/i;
function Ne(e) {
  return f.isAbsolute(e) && !Z.test(e) && !k.test(e) && !J.test(e) && !ee.test(e) && y(e);
}
async function Dkd(e, t, n) {
  let r;
  try {
    r = await n.realpath(e);
  } catch (o) {
    return { location: "elsewhere", realPath: null, missing: dn(o) };
  }
  if (!Ne(r)) return { location: "elsewhere", realPath: null, missing: !1 };
  if (f.isAbsolute(t.configHomeReal) && Y.some((o) => Jy(O(r), O(f.join(t.configHomeReal, o)))))
    return { location: "elsewhere", realPath: null, missing: !1 };
  let s = [
    ["in_checkout", t.launchDirReal],
    ["in_config_home", t.configHomeReal],
  ]
    .filter(([, o]) => f.isAbsolute(o) && Jy(r, o))
    .sort(([, o], [, l]) => l.length - o.length)[0];
  return { location: s ? s[0] : "elsewhere", realPath: r };
}
var He = 262144;
async function Ldo(e, t, n = He) {
  let r;
  try {
    r = await t.open(e);
  } catch {
    return { ok: !1, reason: "unreadable" };
  }
  try {
    let a = await r.stat();
    if (!a.isFile()) return { ok: !1, reason: "not_regular" };
    if (a.nlink > 1) return { ok: !1, reason: "multiply_linked" };
    let s = Buffer.alloc(n + 1),
      o = 0;
    while (o < s.length) {
      let { bytesRead: i } = await r.read(s, o, s.length - o, o);
      if (i === 0) break;
      o += i;
    }
    if (o > n) return { ok: !1, reason: "too_large" };
    let l = Buffer.from(s.subarray(0, o));
    return { ok: !0, sha256: Qe(l), bytes: l };
  } catch {
    return { ok: !1, reason: "unreadable" };
  } finally {
    await r.close().catch(() => {});
  }
}
var Ue = new Set(["/usr/bin/env", "/bin/env"]),
  ve = [
    {
      names: /^(?:bash|dash|ash|sh|rbash|mksh|ksh[0-9]*)$/,
      letters: "aefhiklmnprtuvxBCEHPT",
      long: new Set(["login", "posix", "norc", "noprofile", "restricted"]),
      ends: ["-", "--"],
    },
    {
      names: /^zsh$/,
      letters: "aefhiklmnprtuvxBCEHPT",
      long: new Set(["login"]),
      ends: ["-", "--", "-b"],
    },
    {
      names: /^node(?:js)?$/,
      letters: "",
      long: new Set([
        "enable-source-maps",
        "no-warnings",
        "no-deprecation",
        "throw-deprecation",
        "trace-warnings",
        "trace-deprecation",
        "pending-deprecation",
        "experimental-strip-types",
      ]),
    },
    {
      names: /^rscript$/,
      letters: "",
      long: new Set([
        "vanilla",
        "no-save",
        "no-restore",
        "no-site-file",
        "no-init-file",
        "no-environ",
      ]),
      inReachNeeds: [["vanilla"], ["no-init-file", "no-environ", "no-site-file"]],
    },
    { names: /^osascript$/, letters: "", valued: "l" },
    { names: /^fish$/, letters: "N", long: new Set(["no-config"]) },
    { names: /^(?:tclsh|wish)[0-9.]*$/, letters: "" },
    { names: /^(?:python|pypy)[0-9.]*$/, letters: "bBdEIOPqRsSuvx", ends: ["--"] },
    { names: /^perl[0-9.]*$/, letters: "acnpsTtwWX", ends: ["--"] },
    { names: /^ruby[0-9.]*$/, letters: "acdlnpsvwy", ends: ["--"] },
    { names: /^[gnm]?awk$/, letters: "", nextWord: "fE" },
    { names: /^g?sed$/, letters: "nEru", nextWord: "f" },
    { names: /^php[0-9.]*$/, letters: "nqeH" },
    { names: /^t?csh$/, letters: "efnvx", ends: ["-b"] },
    { names: /^expect$/, letters: "", ends: ["--"], nextWord: "f" },
    { names: /^(?:g|b|p|gnu)?make$/, letters: "", nextWord: "f", requiresTerminal: !0 },
  ];
function VQr(e, t, { childStartsInReach: n = !0 } = {}) {
  let r = ve.find((u) => u.names.test(t.toLowerCase()));
  if (r === void 0) return !n && e.length === 0;
  if (
    n &&
    r.inReachNeeds !== void 0 &&
    !r.inReachNeeds.some((u) => u.every((p) => e.includes(`--${p}`)))
  )
    return !1;
  let a = (u) =>
      u.startsWith("--")
        ? (r.long?.has(u.slice(2)) ?? !1)
        : /^-[A-Za-z]{1,3}$/.test(u) &&
          u
            .slice(1)
            .split("")
            .every((p) => r.letters.includes(p)),
    s = (u) =>
      (r.ends?.includes(u) ?? !1) ||
      (r.nextWord !== void 0 &&
        /^-[A-Za-z]{1,3}$/.test(u) &&
        r.nextWord.includes(u.at(-1)) &&
        u
          .slice(1, -1)
          .split("")
          .every((p) => r.letters.includes(p))),
    o = (u) => r.valued !== void 0 && new RegExp(`^-[${r.valued}]$`).test(u);
  if (e.length > 0 && o(sl(e))) return !1;
  let l = e.filter((u, p) => !(p > 0 && o(e[p - 1]))),
    i = l.at(-1),
    d = i !== void 0 && !a(i) && s(i);
  if (r.requiresTerminal && !(d && i !== "--" && i !== "-")) return !1;
  return l.every((u, p) => a(u) || o(u) || (p === l.length - 1 && s(u)));
}
function qQr(e, { childStartsInReach: t = !0 } = {}) {
  let n = e.subarray(0, 512).toString("utf8");
  if (!n.startsWith("#!")) return null;
  let r = n.indexOf(`
`),
    a = n
      .slice(2, r === -1 ? void 0 : r)
      .replace(/^[ \t]+|[ \t]+$/g, "")
      .split(/[ \t]+/),
    s = a[0];
  if (s === void 0 || s === "") return null;
  if (a.some((d) => /[^\x21-\x7e]/.test(d))) return "unjudgeable";
  if (!s.startsWith("/") || g.test(s)) return { kind: "cwd" };
  let o = f.normalize(s);
  if (!Ue.has(Yg(o))) {
    if (Yg(f.basename(o)) === "env") return "unjudgeable";
    return VQr(a.slice(1), f.basename(o), { childStartsInReach: t })
      ? { kind: "absolute", path: o }
      : a.slice(1).some((d) => !d.startsWith("-"))
        ? { kind: "cwd" }
        : "unjudgeable";
  }
  let l = a[1] === "-S" ? a.slice(2) : a.slice(1),
    i = l[0];
  if (i === void 0 || i.startsWith("-") || i.includes("=")) return "unjudgeable";
  if (!VQr(l.slice(1), f.basename(i), { childStartsInReach: t }))
    return l.slice(1).some((d) => !d.startsWith("-")) ? { kind: "cwd" } : "unjudgeable";
  if (i.startsWith("/"))
    return g.test(i) || /[\\$"'#\s]/.test(i)
      ? "unjudgeable"
      : { kind: "absolute", path: f.normalize(i) };
  if (i.includes("/")) return { kind: "cwd" };
  return /^[\w.+-]+$/.test(i) ? { kind: "env", program: i } : "unjudgeable";
}
export {
  pri,
  FEt,
  ZK,
  Jy,
  prn,
  mri,
  _7o,
  aHa,
  J$,
  Yg,
  S7o,
  j1t,
  Pdt,
  lHa,
  Mkd,
  dHa,
  c0n,
  Dkd,
  Ldo,
  VQr,
  qQr,
};
