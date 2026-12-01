// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { Aa, Uct } from "/$bunfs/root/chunk-km97xqf9.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { wge, Eze, Zwa } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { vfa, AYe } from "/$bunfs/root/chunk-jmttc0gz.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
import { isAbsolute as A } from "path";
var S = String.raw`\.sw[a-p]|\.un~|\.rej|\.save\.\d+|\.save|\.tmp|\.temp|\.bak|\.old|\.orig|\.backup|\.~\d+~|~`,
  P = String.raw`\.part(?:ial)?|\.(?:cr)?download| copy| - copy| \d+| ?\(\d+\)| \((?=[^()/]*(?:conflict|copy))[^()/]*\)|\.sync-conflict-[\w-]+`,
  $1o = `${S}|${P}`,
  h = ".~ (";
var jla = [".ssh", ".aws", ".azure", ".gnupg", ".kube", ".docker"],
  Wla = [
    [".config", "git"],
    [".config", "gh"],
    [".config", "glab-cli"],
    [".config", "gcloud"],
    ["appdata", "roaming", "gcloud"],
    [".cargo", "credentials"],
    [".cargo", "credentials.toml"],
    [".gem", "credentials"],
    [".m2", "settings.xml"],
    [".gradle", "gradle.properties"],
    ["documents", "powershell", "profile.ps1"],
    ["documents", "windowspowershell", "profile.ps1"],
    [".config", "powershell", "profile.ps1"],
    [".claude", "settings.json"],
    [".claude", "settings.local.json"],
    [".claude", "state", "unattended-serving-consent.json"],
    [".claude", "state", "device-mcp-consent.json"],
    [".claude", "state", "device-mcp-snapshot.json"],
    [".claude", "state", "served-calls"],
    [".claude", "state", "settings-review.json"],
    [".claude", "state"],
    ["appdata", "roaming", "github cli"],
    ["appdata", "roaming", "gh"],
    ["appdata", "roaming", "glab-cli"],
    ["appdata", "roaming", "gnupg"],
    ["appdata", "local", "microsoft", "credentials"],
    ["appdata", "roaming", "microsoft", "credentials"],
    ["appdata", "local", "microsoft", "vault"],
    ["appdata", "roaming", "microsoft", "vault"],
    ["appdata", "roaming", "microsoft", "protect"],
    ["library", "keychains"],
  ],
  z = [
    ".netrc",
    "_netrc",
    ".git-credentials",
    ".gitconfig",
    wge,
    Eze,
    Zwa,
    ".envrc",
    ".mcp.json",
    ".npmrc",
    ".yarnrc",
    ".yarnrc.yml",
    ".pypirc",
    ".pgpass",
    ".my.cnf",
    ".mylogin.cnf",
    ".terraformrc",
    "terraform.rc",
    "credentials.tfrc.json",
    ".boto",
    ".s3cfg",
    "kubeconfig",
    "kubeconfig.yaml",
    "kubeconfig.yml",
    "kubeconfig.json",
    ".bashrc",
    ".bash_profile",
    ".bash_login",
    ".bash_logout",
    ".bash_aliases",
    ".profile",
    ".zshrc",
    ".zshenv",
    ".zprofile",
    ".zlogin",
    ".zlogout",
    "config.fish",
    "microsoft.powershell_profile.ps1",
    "microsoft.vscode_profile.ps1",
    "microsoft.powershellise_profile.ps1",
    ".bash_history",
    ".zsh_history",
    "fish_history",
    "consolehost_history.txt",
    ".python_history",
    ".node_repl_history",
    ".psql_history",
    ".mysql_history",
  ],
  b =
    /(?:\.(?:pem|key|p12|pfx|keystore|jks)|_(?:rsa|dsa|ecdsa|ed25519)(?:_sk(?:_rk(?:_.*)?)?)?|secrets?\.(?:ya?ml|json|toml))$/s,
  u = ".env",
  H = Zwa,
  cKs = ["example", "sample", "template", "dist"],
  F = new RegExp(`(?:${$1o})$`, "i"),
  W = new RegExp(`(?:${S})$`, "i"),
  K = new RegExp(`(?:${$1o})((?!(?:${$1o})$)(?!\\.\\d+$)\\.[^./]+)$`, "i"),
  PAn = 64,
  Xq = 255,
  U = [/(?!)/, /:[^:]*$/, /:[^:]*:[^:]*$/, /:.*$/s],
  Y = /~[^/~.][^/~]*$/,
  Gla = "(?:BACKUP|BASE|LOCAL|REMOTE)",
  U1o = `_${Gla}_(?:[LR]CONFL_)?\\d{2,}`,
  X = new RegExp(`^(.*)${U1o}(\\.[^./]*)?$`, "is"),
  V = ".git",
  O = "config";
function uKs(e, t = d(e)) {
  if (!A(e)) return !1;
  let o = `/${t.map(Aa).join("/")}`;
  if ((o === e ? [e] : [e, o]).some((i) => AYe(i) || x(i).some(AYe))) return !0;
  let r = `/${t.join("/")}`;
  if ((r === o ? [r] : [r, o]).some(J)) return !0;
  let s = `/${t.map((i, c) => (c === t.length - 1 ? i : y(i, m))).join("/")}`;
  if (s !== r && (AYe(s) || x(s).some(AYe))) return !0;
  return !1;
}
function OAn(e) {
  return q(e, { exceptFiles: D, withGitConfigBelowGitFolders: !0 });
}
var D = new Set();
function q(e, { exceptFiles: t, withGitConfigBelowGitFolders: n }) {
  let o = d(e);
  if (o.some((l) => l.length > Xq)) return !0;
  if (uKs(e, o)) return !0;
  let { readingsByFold: r, readings: s, present: i } = L(o),
    c = s.at(-1) ?? [];
  return (
    r.some((l) => l.some((a) => a.length > PAn)) ||
    s.some((l) => l.some((a) => jla.includes(a))) ||
    Wla.some((l) => nQn(s, l) || nQn(i, l)) ||
    (j(i) && T()) ||
    pKs(s) ||
    pKs(i) ||
    c.some((l) => Yla(l, t)) ||
    (n && fKs(s))
  );
}
function fKs(e) {
  return (e.at(-1) ?? []).some(ge) && e.slice(0, -1).some((t) => t.some((n) => n.endsWith(V)));
}
function L(e) {
  let t = e.map((o, r) => g(o, r === e.length - 1)),
    n = t.map((o) => C(o.flat()));
  return {
    readingsByFold: t,
    readings: n,
    present: n.filter((o, r) => r === e.length - 1 || !t[r]?.[0]?.some(pXt)),
  };
}
function g(e, t) {
  let n = Cbe(e, { leadingDot: t });
  return IAn(e).map((o) => C([...Cbe(o(e), { leadingDot: t }), ...n.map(o)]));
}
function lYe(e) {
  return C(g(e, !1).flat());
}
function zla(e) {
  return C(g(e, !0).flat());
}
function y(e, t) {
  if (e.length > Xq) return e;
  let n = e;
  for (;;) {
    let o = t.reduce((r, s) => (r === n ? s(r) : r), n);
    if (o === n || _.has(o)) return n;
    n = o;
  }
}
function VSt(e) {
  let t = e.split("/"),
    n = t.at(-1) ?? "",
    o = t.slice(0, -1),
    r = o.filter((l) => !pXt(l)).map((l) => y(l, v)),
    s = y(n, m),
    i = pXt(n) || pXt(s) || (n.length <= Xq && Cbe(n, { leadingDot: !0 }).some(pXt)) ? "" : s,
    c = (l, a) => [...l, a].join("/");
  return C([c(o, i), c(o, I(n)), c(o, f(n)), c(o, f(i)), c(r, n), c(r, i), c(r, f(i))]).filter(
    (l) => l !== e,
  );
}
function x(e) {
  let t =
    E() === "windows" ? Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")) : e.lastIndexOf("/");
  if (t === -1) return [];
  let n = e.slice(t + 1);
  return Cbe(n, { leadingDot: !0 })
    .filter((o) => o !== n)
    .map((o) => `${e.slice(0, t + 1)}${o}`);
}
function J(e) {
  let t = Rbe(e);
  return t === null ? !0 : t.some((n) => A(n) && AYe(n));
}
function Ex(e) {
  return [e, ...VSt(e)].some(OAn);
}
function Kla(e) {
  let t = d(e).at(-1);
  if (t === void 0) return !0;
  return IAn(t)
    .flatMap((n) => [n(t), B1o(n(B1o(t)))])
    .some((n) => k(n) || b.test(n));
}
function Vla() {
  return E() === "windows" ? /[\\/]/ : "/";
}
function d(e) {
  return e.split(Vla()).filter((t) => t !== "");
}
function nQn(e, t) {
  return e.some((n, o) => t.every((r, s) => e[o + s]?.includes(r) === !0));
}
function pKs(e) {
  return e.some(
    (t, n) =>
      t.includes(".claude") &&
      e[n + 1]?.some((o) => vfa.some((r) => o === r || o.startsWith(`${r}.`))) === !0,
  );
}
var w = [ne, re, M, I, B1o],
  v = [ee, ...w],
  m = [Z, te, ...w],
  Q = [...m, f],
  _ = new Set(["", ".", ".."]);
function Cbe(e, { leadingDot: t = !0, copyMarks: n = !0 } = {}) {
  let o = t ? Q : n ? m : v;
  if (o.every((s) => s(e) === e)) return [e];
  let r = (s, i) => {
    if (i.length === 0 || s.size > PAn) return s;
    let c = C(i.flatMap((l) => o.map((a) => a(l)))).filter((l) => !s.has(l) && !_.has(l));
    return r(new Set([...s, ...c]), c);
  };
  return [...r(new Set([e]), [e])];
}
function Z(e) {
  let t = F.exec(e);
  return t === null || t.index === 0 ? e : e.slice(0, t.index);
}
function ee(e) {
  let t = W.exec(e);
  return t === null || t.index === 0 ? e : e.slice(0, t.index);
}
function te(e) {
  let t = K.exec(e);
  return t === null ? e : e.slice(0, t.index) + (t[1] ?? "");
}
function ne(e) {
  let t = Y.exec(e);
  return t === null || t.index === 0 ? e : e.slice(0, t.index);
}
function re(e) {
  let t = X.exec(e),
    n = t === null ? "" : `${t[1]}${t[2] ?? ""}`;
  return n === "" ? e : n;
}
function M(e) {
  return e.length > 2 && e.startsWith("#") && e.endsWith("#") ? e.slice(1, -1) : e;
}
function I(e) {
  return e.length > 2 && e.startsWith(".#") ? e.slice(2) : e;
}
function f(e) {
  return e.replace(/^\.(?=.)/s, "");
}
var G = `
\r\u2028\u2029. `;
function B1o(e) {
  let t = e.length;
  while (t > 0 && G.includes(e[t - 1] ?? "")) t -= 1;
  return e.slice(0, t);
}
function pXt(e) {
  if (_.has(e) || !mKs.includes(e[0] ?? "") || e.length > Xq) return !1;
  let t = e;
  for (;;) {
    let n = B1o(t.replace(F, "")),
      o = M(n),
      r = o === n ? I(n) : o;
    if (r === "") return !0;
    if (r === t) return !1;
    t = r;
  }
}
var mKs = `${h}#${G}`;
function Rbe(e) {
  if (xbe(e)) return null;
  let t = N(e);
  if (t === null) return null;
  let n = qla(e);
  if (n.length === 0) return t;
  let o = n.map(N);
  return o.some((r) => r === null)
    ? null
    : C([...t, ...n, ...o.flatMap((r) => r ?? [])]).filter((r) => r !== e);
}
function xbe(e) {
  let t = e.split("/");
  return e.length > ae || t.length > ue || t.some((n) => n.length > Xq);
}
function N(e) {
  let t = e.split("/"),
    n = t.map((r, s) => {
      let i = s === t.length - 1,
        c = Cbe(r, { leadingDot: i, copyMarks: i });
      return { readings: c, absentToo: !i && c.some(pXt) };
    });
  if (n.every((r) => r.readings.length === 1 && !r.absentToo)) return [];
  let o = n.reduce(
    (r, { readings: s, absentToo: i }) => {
      if (r === null || s.length > PAn) return null;
      let c = r.flatMap((l) => [...s.map((a) => [...l, a]), ...(i ? [l] : [])]);
      return c.length > PAn ? null : c;
    },
    [[]],
  );
  return o === null ? null : C(o.map((r) => r.join("/"))).filter((r) => r !== e);
}
function qla(e) {
  if (ie.test(e)) return [];
  let t = e.split("/");
  return C(
    oe.map((n) =>
      t
        .map((o) => {
          let r = n(o);
          return r !== o && se(r, o) ? r : o;
        })
        .join("/"),
    ),
  ).filter((n) => n !== e);
}
var R = (e) => e.replace(le, ""),
  oe = [
    R,
    (e) => R(e).normalize("NFKC"),
    (e) =>
      R(e)
        .normalize("NFKD")
        .toLowerCase()
        .toUpperCase()
        .toLowerCase()
        .replace(/i\u0307/g, "i")
        .replace(/\u03c2/g, "\u03C3")
        .normalize("NFC"),
  ];
function se(e, t) {
  return (
    !_.has(e) &&
    !e.includes("/") &&
    e.length <= Xq &&
    [...ce].every((n) => e.split(n).length - 1 <= t.split(n).length - 1)
  );
}
var ie = /^[\x00-\x7f]*$/,
  le = /\p{Default_Ignorable_Code_Point}/gu,
  ce = '\\:*?"<>|',
  ae = 4096,
  ue = 256;
function Yla(e, t = D) {
  return (
    (z.includes(e) && !t.has(e)) ||
    b.test(e) ||
    k(e) ||
    e.startsWith(`${H}.`) ||
    e.startsWith(".config.json.") ||
    e.startsWith(`${wge}.`) ||
    e.startsWith(`${Eze}.`) ||
    pe(e) ||
    Re(e)
  );
}
function k(e) {
  return e === u || (e.startsWith(`${u}.`) && !cKs.includes(e.slice(u.length + 1))) || de(e);
}
function ge(e) {
  return e === O || e.startsWith(`${O}.`);
}
function de(e) {
  return e.endsWith(u) && !p(e.slice(0, -u.length));
}
var fe = /^(.*)\.tfvars(?:\.json)?$/s;
function pe(e) {
  let t = fe.exec(e)?.[1];
  return t !== void 0 && !p(t);
}
var Ee = [
    "deploy_key",
    "credentials.json",
    "application_default_credentials.json",
    "fish_variables",
    "htpasswd",
    ".htdigest",
    ".msmtprc",
    ".fetchmailrc",
    ".sentryclirc",
    ".dev.vars",
    ".secrets",
    ".vault-token",
    ".dockercfg",
    ".clasprc.json",
    ".transifexrc",
    ".databrickscfg",
    ".ftpconfig",
    ".remote-sync.json",
    ".wakatime.cfg",
  ],
  me =
    /^(?:service[-_]account(?:[-_]?key)?\.json|serviceaccountkey\.json|client_secret_.+\.apps\.googleusercontent\.com\.json|ssh_host_(?:rsa|dsa|ecdsa|ed25519)_key|fishd\.[0-9a-f]{12})$/s,
  _e = /^\.(?:dev\.vars\.|vault_pass)/,
  Se = /^(.*)\.(?:tfstate(?:\.\d+)?|kdbx|ovpn)$/s;
function Re(e) {
  return Kjr(e) && T();
}
function T() {
  if (We()) return !0;
  if (sd()) return !0;
  return !1;
}
var mXt = [
  ["git", "credentials"],
  ["gh", "hosts.yml"],
  ["gcloud", "credentials.db"],
  ["gcloud", "access_tokens.db"],
];
function j(e) {
  return mXt.some((t) => nQn(e.slice(-t.length), t));
}
function mK(e) {
  return [e, ...VSt(e)].some((t) => {
    let n = d(t);
    if (n.some((i) => i.length > Xq)) return !0;
    let o = g(n.at(-1) ?? "", !0).flat();
    if (!mXt.some(([, i]) => o.includes(i))) return !1;
    let { readingsByFold: r, present: s } = L(n);
    return r.some((i) => i.some((c) => c.length > PAn)) || j(s);
  });
}
function Xla(e) {
  return mK(e) && T();
}
function Kjr(e) {
  let t = Se.exec(e)?.[1];
  return Ee.includes(e) || me.test(e) || (_e.test(e) && !p(e)) || (t !== void 0 && !p(t));
}
function TN(e) {
  return [e, ...VSt(e)].some((t) =>
    g(d(t).at(-1) ?? "", !0)
      .flat()
      .some(Kjr),
  );
}
function p(e) {
  return cKs.includes(e.split(".").at(-1) ?? "");
}
function IAn(e) {
  return e.includes(":") ? [Aa, ...U.map((t) => (n) => Uct(n.replace(t, "")))] : [Aa];
}
export {
  $1o,
  jla,
  Wla,
  cKs,
  PAn,
  Xq,
  Gla,
  U1o,
  uKs,
  OAn,
  fKs,
  lYe,
  zla,
  VSt,
  Ex,
  Kla,
  Vla,
  nQn,
  pKs,
  Cbe,
  B1o,
  pXt,
  mKs,
  Rbe,
  xbe,
  qla,
  Yla,
  mXt,
  mK,
  Xla,
  Kjr,
  TN,
  IAn,
};
