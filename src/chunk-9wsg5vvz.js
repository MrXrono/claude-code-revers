// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fxn } from "/$bunfs/root/chunk-psw496zp.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Wo, qe, f$n } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import {
  rme,
  O2,
  pwe,
  aLe,
  IO,
  OCr,
  rRl,
  uOo,
  sme,
  hCe,
  mwe,
  Kht,
  ICr,
  n4n,
  ime,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { EZt, PVo, A4r, C4r, R4r, TZt, x8e } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { mZ } from "/$bunfs/root/chunk-mv90kh52.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { statSync as re } from "fs";
import { join as ae } from "path";
var lUi = ["-verbose", "-debug"],
  b = ["-erroraction", "-warningaction", "-informationaction", "-progressaction"],
  w = ["-ea", "-wa", "-infa", "-proga"],
  P = [
    "-errorvariable",
    "-warningvariable",
    "-informationvariable",
    "-outvariable",
    "-pipelinevariable",
  ],
  F = ["-ev", "-wv", "-iv", "-ov", "-pv"],
  dUi = [...b, ...P, "-outbuffer", ...w],
  v = new Set([...lUi, ...dUi]);
function y(e) {
  if (e.length < 2) return !1;
  return w.includes(e) || b.some((t) => t.startsWith(e));
}
var L = new Set(["silentlycontinue", "0", "stop", "1", "continue", "2", "ignore", "4"]);
function R(e) {
  if (e.length < 2) return !1;
  return F.includes(e) || P.some((t) => t.startsWith(e));
}
var O = new Set(["global", "script", "local", "private", "variable"]),
  T = new Set([
    "psdefaultparametervalues",
    "confirmpreference",
    "debugpreference",
    "erroractionpreference",
    "errorview",
    "formatenumerationlimit",
    "informationpreference",
    "maximumhistorycount",
    "ofs",
    "outputencoding",
    "progresspreference",
    "psemailserver",
    "psmoduleautoloadingpreference",
    "psnativecommandargumentpassing",
    "psnativecommanduseerroractionpreference",
    "pssessionapplicationname",
    "pssessionconfigurationname",
    "pssessionoption",
    "psstyle",
    "transcript",
    "verbosepreference",
    "warningpreference",
    "whatifpreference",
    "logcommandhealthevent",
    "logcommandlifecycleevent",
    "logenginehealthevent",
    "logenginelifecycleevent",
    "logproviderhealthevent",
    "logproviderlifecycleevent",
    "maximumaliascount",
    "maximumdrivecount",
    "maximumerrorcount",
    "maximumfunctioncount",
    "maximumvariablecount",
  ]),
  D = [...b, ...P, "-outbuffer", "-verbose", "-debug"],
  Y = D.filter((e) => e !== "-progressaction");
function Z(e, t) {
  let n = null;
  for (let r of t)
    if (r.startsWith(e)) {
      if (n !== null) return null;
      n = r;
    }
  return n;
}
function J(e, t) {
  if (e.length < 2) return !1;
  for (let n of [D, Y]) {
    let r = Z(e, n);
    if (r !== null && t.includes(r)) return !0;
  }
  return !1;
}
var ee = new Set([...F, "-ea", "-wa", "-p"]),
  te = !1;
function ne(e, t, n, r) {
  if (!r && ee.has(e)) return !1;
  return t.includes(e) || J(e, n);
}
function N(e, t, n) {
  return ne(e, t, n, te);
}
function k(e) {
  return N(e, F, P);
}
function W(e) {
  return N(e, w, b);
}
var pAs = new Set([
    "add",
    "clear",
    "close",
    "copy",
    "enter",
    "exit",
    "find",
    "format",
    "get",
    "hide",
    "join",
    "lock",
    "move",
    "new",
    "open",
    "optimize",
    "pop",
    "push",
    "redo",
    "remove",
    "rename",
    "reset",
    "resize",
    "resume",
    "search",
    "select",
    "set",
    "show",
    "skip",
    "split",
    "step",
    "switch",
    "undo",
    "unlock",
    "watch",
    "connect",
    "disconnect",
    "read",
    "receive",
    "send",
    "write",
    "backup",
    "checkpoint",
    "compare",
    "compress",
    "convert",
    "convertfrom",
    "convertto",
    "dismount",
    "edit",
    "expand",
    "export",
    "group",
    "import",
    "initialize",
    "limit",
    "merge",
    "mount",
    "out",
    "publish",
    "restore",
    "save",
    "sync",
    "unpublish",
    "update",
    "debug",
    "measure",
    "ping",
    "repair",
    "resolve",
    "test",
    "trace",
    "approve",
    "assert",
    "build",
    "complete",
    "confirm",
    "deny",
    "deploy",
    "disable",
    "enable",
    "install",
    "invoke",
    "register",
    "request",
    "restart",
    "start",
    "stop",
    "submit",
    "suspend",
    "uninstall",
    "unregister",
    "wait",
    "block",
    "grant",
    "protect",
    "revoke",
    "unblock",
    "unprotect",
    "use",
    "sort",
    "tee",
    "where",
    "foreach",
  ]),
  se = ["-variable", "-sessionvariable", "-responseheadersvariable", "-statuscodevariable"];
function M(e) {
  if (e.length < 3) return !1;
  return se.some((t) => t.startsWith(e));
}
var oe = new Set(["--list-runtimes", "--list-sdks"]);
function mre(e, t) {
  let n = (t?.elementTypes ?? []).slice(1),
    r = t?.args ?? [],
    a = t?.children;
  for (let i = 0; i < n.length; i++) {
    if (n[i] !== "StringConstant" && n[i] !== "Parameter") {
      if (!/[$(@{[]/.test(r[i] ?? "")) continue;
      return !0;
    }
    if (n[i] === "Parameter") {
      let l = a?.[i];
      if (l) {
        if (l.some((f) => f.type !== "StringConstant")) return !0;
      } else {
        let f = r[i] ?? "",
          o = f.indexOf(":");
        if (o > 0 && /[$(@{[]/.test(f.slice(o + 1))) return !0;
      }
    }
  }
  return !1;
}
var mAs = Object.assign(Object.create(null), {
    "get-childitem": {
      safeFlags: [
        "-Path",
        "-LiteralPath",
        "-Filter",
        "-Include",
        "-Exclude",
        "-Recurse",
        "-Depth",
        "-Name",
        "-Force",
        "-Attributes",
        "-Directory",
        "-File",
        "-Hidden",
        "-ReadOnly",
        "-System",
      ],
    },
    "get-content": {
      safeFlags: [
        "-Path",
        "-LiteralPath",
        "-TotalCount",
        "-Head",
        "-Tail",
        "-Raw",
        "-Encoding",
        "-Delimiter",
        "-ReadCount",
      ],
    },
    "get-item": { safeFlags: ["-Path", "-LiteralPath", "-Force", "-Stream"] },
    "get-itemproperty": { safeFlags: ["-Path", "-LiteralPath", "-Name"] },
    "test-path": {
      safeFlags: [
        "-Path",
        "-LiteralPath",
        "-PathType",
        "-Filter",
        "-Include",
        "-Exclude",
        "-IsValid",
        "-NewerThan",
        "-OlderThan",
      ],
    },
    "resolve-path": { safeFlags: ["-Path", "-LiteralPath", "-Relative"] },
    "get-filehash": { safeFlags: ["-Path", "-LiteralPath", "-Algorithm", "-InputStream"] },
    "get-acl": {
      safeFlags: ["-Path", "-LiteralPath", "-Audit", "-Filter", "-Include", "-Exclude"],
    },
    "set-location": { safeFlags: ["-Path", "-LiteralPath", "-PassThru", "-StackName"] },
    "push-location": { safeFlags: ["-Path", "-LiteralPath", "-PassThru", "-StackName"] },
    "pop-location": { safeFlags: ["-PassThru", "-StackName"] },
    "select-string": {
      safeFlags: [
        "-Path",
        "-LiteralPath",
        "-Pattern",
        "-InputObject",
        "-SimpleMatch",
        "-CaseSensitive",
        "-Quiet",
        "-List",
        "-NotMatch",
        "-AllMatches",
        "-Encoding",
        "-Context",
        "-Raw",
        "-NoEmphasis",
      ],
    },
    "convertto-json": {
      safeFlags: ["-InputObject", "-Depth", "-Compress", "-EnumsAsStrings", "-AsArray"],
    },
    "convertfrom-json": { safeFlags: ["-InputObject", "-Depth", "-AsHashtable", "-NoEnumerate"] },
    "convertto-csv": {
      safeFlags: ["-InputObject", "-Delimiter", "-NoTypeInformation", "-NoHeader", "-UseQuotes"],
    },
    "convertfrom-csv": { safeFlags: ["-InputObject", "-Delimiter", "-Header", "-UseCulture"] },
    "convertto-xml": { safeFlags: ["-InputObject", "-Depth", "-As", "-NoTypeInformation"] },
    "convertto-html": {
      safeFlags: [
        "-InputObject",
        "-Property",
        "-Head",
        "-Title",
        "-Body",
        "-Pre",
        "-Post",
        "-As",
        "-Fragment",
      ],
    },
    "format-hex": {
      safeFlags: ["-Path", "-LiteralPath", "-InputObject", "-Encoding", "-Count", "-Offset"],
    },
    "get-member": {
      safeFlags: ["-InputObject", "-MemberType", "-Name", "-Static", "-View", "-Force"],
    },
    "get-unique": { safeFlags: ["-InputObject", "-AsString", "-CaseInsensitive", "-OnType"] },
    "compare-object": {
      safeFlags: [
        "-ReferenceObject",
        "-DifferenceObject",
        "-Property",
        "-SyncWindow",
        "-CaseSensitive",
        "-Culture",
        "-ExcludeDifferent",
        "-IncludeEqual",
        "-PassThru",
      ],
    },
    "join-string": {
      safeFlags: [
        "-InputObject",
        "-Property",
        "-Separator",
        "-SingleQuote",
        "-DoubleQuote",
        "-FormatString",
      ],
    },
    "get-random": {
      safeFlags: ["-InputObject", "-Minimum", "-Maximum", "-Count", "-SetSeed", "-Shuffle"],
    },
    "convert-path": { safeFlags: ["-Path", "-LiteralPath"] },
    "join-path": { safeFlags: ["-Path", "-ChildPath", "-AdditionalChildPath"] },
    "split-path": {
      safeFlags: [
        "-Path",
        "-LiteralPath",
        "-Qualifier",
        "-NoQualifier",
        "-Parent",
        "-Leaf",
        "-LeafBase",
        "-Extension",
        "-IsAbsolute",
      ],
    },
    "get-itempropertyvalue": { safeFlags: ["-Path", "-LiteralPath", "-Name"] },
    "get-psprovider": { safeFlags: ["-PSProvider"] },
    "get-computerinfo": { allowAllFlags: !0 },
    "get-host": { allowAllFlags: !0 },
    "get-date": { safeFlags: ["-Date", "-Format", "-UFormat", "-DisplayHint", "-AsUTC"] },
    "get-location": { safeFlags: ["-PSProvider", "-PSDrive", "-Stack", "-StackName"] },
    "get-psdrive": { safeFlags: ["-Name", "-PSProvider", "-Scope"] },
    "get-module": {
      safeFlags: ["-Name", "-ListAvailable", "-All", "-FullyQualifiedName", "-PSEdition"],
      additionalCommandIsDangerousCallback: (e, t) =>
        Dkr() || t?.name.toLowerCase() !== "get-module",
    },
    "get-alias": { safeFlags: ["-Name", "-Definition", "-Scope", "-Exclude"] },
    "get-history": { safeFlags: ["-Id", "-Count"] },
    "get-culture": { allowAllFlags: !0 },
    "get-uiculture": { allowAllFlags: !0 },
    "get-timezone": { safeFlags: ["-Name", "-Id", "-ListAvailable"] },
    "get-uptime": { allowAllFlags: !0 },
    "write-output": {
      safeFlags: ["-InputObject", "-NoEnumerate"],
      additionalCommandIsDangerousCallback: mre,
    },
    "write-host": {
      safeFlags: ["-Object", "-NoNewline", "-Separator", "-ForegroundColor", "-BackgroundColor"],
      additionalCommandIsDangerousCallback: mre,
    },
    "start-sleep": {
      safeFlags: ["-Seconds", "-Milliseconds", "-Duration"],
      additionalCommandIsDangerousCallback: mre,
    },
    "format-table": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "format-list": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "format-wide": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "format-custom": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "measure-object": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "select-object": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "sort-object": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "group-object": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "where-object": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "out-string": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "out-host": { allowAllFlags: !0, additionalCommandIsDangerousCallback: mre },
    "get-netadapter": {
      safeFlags: ["-Name", "-InterfaceDescription", "-InterfaceIndex", "-Physical"],
    },
    "get-netipaddress": {
      safeFlags: ["-InterfaceIndex", "-InterfaceAlias", "-AddressFamily", "-Type"],
    },
    "get-netroute": {
      safeFlags: ["-InterfaceIndex", "-InterfaceAlias", "-AddressFamily", "-DestinationPrefix"],
    },
    "get-dnsclient": { safeFlags: ["-InterfaceIndex", "-InterfaceAlias"] },
    "get-winevent": {
      safeFlags: [
        "-LogName",
        "-ListLog",
        "-ListProvider",
        "-ProviderName",
        "-Path",
        "-MaxEvents",
        "-FilterXPath",
        "-Force",
        "-Oldest",
      ],
    },
    git: {},
    gh: {},
    docker: {},
    ipconfig: {
      safeFlags: ["/all", "/allcompartments"],
      additionalCommandIsDangerousCallback: (e, t) =>
        (t?.args ?? []).some((n) => !n.startsWith("/") && !n.startsWith("-")),
    },
    netstat: {
      safeFlags: ["-a", "-b", "-e", "-f", "-n", "-o", "-p", "-q", "-r", "-s", "-t", "-x", "-y"],
    },
    systeminfo: { safeFlags: ["/FO", "/NH"] },
    tasklist: { safeFlags: ["/M", "/SVC", "/V", "/FI", "/FO", "/NH"] },
    "where.exe": { allowAllFlags: !0 },
    hostname: {
      safeFlags: ["-a", "-d", "-f", "-i", "-I", "-s", "-y", "-A"],
      additionalCommandIsDangerousCallback: (e, t) =>
        (t?.args ?? []).some((n) => !n.startsWith("-")),
    },
    whoami: {
      safeFlags: ["/user", "/groups", "/claims", "/priv", "/logonid", "/all", "/fo", "/nh"],
    },
    ver: { allowAllFlags: !0 },
    arp: {
      safeFlags: ["-a", "-g", "-v", "-n"],
      additionalCommandIsDangerousCallback: (e, t) =>
        (t?.args ?? []).some((n) => !n.startsWith("-")),
    },
    route: {
      safeFlags: ["print", "PRINT", "-4", "-6"],
      additionalCommandIsDangerousCallback: (e, t) => {
        if (!t) return !0;
        return t.args.find((r) => !r.startsWith("-"))?.toLowerCase() !== "print";
      },
    },
    getmac: { safeFlags: ["/FO", "/NH", "/V"] },
    tree: { safeFlags: ["/F", "/A", "/Q", "/L"] },
    findstr: {
      safeFlags: [
        "/B",
        "/E",
        "/L",
        "/R",
        "/S",
        "/I",
        "/X",
        "/V",
        "/N",
        "/M",
        "/O",
        "/P",
        "/C",
        "/G",
        "/D",
        "/A",
      ],
    },
    dotnet: {},
  }),
  ie = new Set(["out-null"]),
  le = new Set([
    "format-table",
    "format-list",
    "format-wide",
    "format-custom",
    "measure-object",
    "select-object",
    "sort-object",
    "group-object",
    "where-object",
    "out-string",
    "out-host",
  ]),
  ce = new Set(["where.exe"]),
  U = new Set(["git", "gh", "docker", "dotnet"]);
function cUi(e) {
  let t = MT(e.name),
    [n = "", r] = t.split("-");
  return e.nameType === "application" || (!U.has(t) && (r === void 0 || !pAs.has(n)));
}
function Ikr(e) {
  return e === "" || e === "--%";
}
var ue = [
  "",
  ".exe",
  ".bat",
  ".cmd",
  ".com",
  ".ps1",
  ".vbs",
  ".js",
  ".wsf",
  ".vbe",
  ".jse",
  ".wsh",
  ".msc",
  ".cpl",
];
class z {
  listByPathext = new Map();
  regexByPathext = new Map();
  list() {
    let e = s.PATHEXT ?? "",
      t = this.listByPathext.get(e);
    if (t === void 0) {
      let n = new Set(ue);
      for (let r of e.split(";").slice(0, 64)) {
        let a = r.trim().toLowerCase();
        if (a.startsWith(".") && a.length <= 16) n.add(a);
      }
      (t = [...n]), this.listByPathext.set(e, t);
    }
    return t;
  }
  regex() {
    let e = s.PATHEXT ?? "",
      t = this.regexByPathext.get(e);
    if (t === void 0) {
      let n = this.list()
        .filter((r) => r !== "")
        .map((r) => Wo(r.slice(1)));
      (t = new RegExp(`\\.(${n.join("|")})$`, "i")), this.regexByPathext.set(e, t);
    }
    return t;
  }
}
var Q = new z();
function ge() {
  return Q.list();
}
function de() {
  return Q.regex();
}
function hAs(e) {
  let t = new Set(gAs(e).map((n) => n.stem));
  return (t.delete(""), Array.from(t));
}
function gAs(e) {
  let t = de(),
    n = new Set(),
    r = [];
  for (let a of [(i) => i, O2, pwe, aLe]) {
    let i = me(e, a);
    if (n.has(i)) continue;
    n.add(i), r.push({ base: i, stem: i.replace(t, "") });
  }
  return r;
}
function me(e, t) {
  let r = t(e).replace(/^[A-Za-z]:(?![\\/])/, ""),
    a = [];
  for (let i of r.split(/[\\/]+/)) {
    let l = mZ(f$n(i));
    if (l === "." || l === "") continue;
    if (l === "..") {
      if (a.length > 0 && a.at(-1) !== "..") a.pop();
      else a.push("..");
      continue;
    }
    a.push(l);
  }
  return (a.at(-1) ?? "").toLowerCase();
}
function pe(e) {
  if (E() !== "windows") return null;
  let t = fe(),
    n = new Set();
  for (let { base: r, stem: a } of gAs(e))
    for (let i of r === a ? [a] : [a, r]) {
      if (i === "" || n.has(i)) continue;
      n.add(i);
      for (let l of ge()) {
        let f = ae(t, i + l);
        try {
          if (re(f).isFile()) return i + l;
        } catch {}
      }
    }
  return null;
}
var he = /\.(exe|cmd|bat|com)$/;
function MT(e, t = (n) => n.toLowerCase()) {
  let n = t(e);
  if (!n.includes("\\") && !n.includes("/")) n = n.replace(he, "");
  let r = hCe[n];
  if (r) return r.toLowerCase();
  return n;
}
function Mkr(e) {
  let t = e.toLowerCase();
  if (t === "cd.." || t === "cd\\" || t === "cd/" || t === "cd~" || /^[a-z]:$/.test(t)) return !0;
  let n = MT(e);
  return (
    n === "set-location" ||
    n === "push-location" ||
    n === "pop-location" ||
    n === "new-psdrive" ||
    (E() === "windows" && (n === "ndr" || n === "mount"))
  );
}
function jKn(e) {
  let t = MT(e);
  return ie.has(t);
}
function uUi(e, t) {
  let n = MT(e.name);
  if (!le.has(n)) return !1;
  return FOt(e, t);
}
function fUi(e) {
  if (e.statementType !== "PipelineAst") return !1;
  if (e.commands.length === 0) return !1;
  for (let t of e.commands) if (t.elementType !== "CommandAst") return !1;
  return !0;
}
function Ce(e) {
  let t = nht(),
    n = t(e),
    r = mAs[n] ? n : MT(n, t);
  if (r === "convertfrom-csv" && X(Ae, { safe: !0 })) return;
  return mAs[r];
}
function nbl(e) {
  let t = e.trim();
  if (!t) return !1;
  if (/\$\(/.test(t)) return !0;
  if (/(?:^|[^\w.])@\w+/.test(t)) return !0;
  if (/\.\w+\s*\(/.test(t)) return !0;
  if (/\$\w+\s*[+\-*/]?=/.test(t)) return !0;
  if (/--%/.test(t)) return !0;
  if (/\\\\/.test(t) || /(?<!:)\/\//.test(t)) return !0;
  if (/::/.test(t)) return !0;
  return !1;
}
function Qhn(e, t, n) {
  if (!e.trim()) return !1;
  if (!t) return !1;
  if (!t.valid) return !1;
  let a = ime(t);
  if (
    a.hasScriptBlocks ||
    a.hasSubExpressions ||
    a.hasExpandableStrings ||
    a.hasSplatting ||
    a.hasMemberInvocations ||
    a.hasAssignments ||
    a.hasStopParsing
  )
    return !1;
  let i = ICr(t);
  if (i.length === 0) return !1;
  if (i.reduce((f, o) => f + o.commands.length, 0) > 1) {
    if (i.some((o) => o.commands.some((u) => Mkr(u.name)))) return !1;
  }
  for (let f of i) {
    if (!f || f.commands.length === 0) return !1;
    if (f.redirections.length > 0) {
      if (f.redirections.some((c) => !c.isMerging && !n4n(c.target))) return !1;
    }
    let o = f.commands[0];
    if (!o) return !1;
    if (!FOt(o, e, n)) return !1;
    for (let u = 1; u < f.commands.length; u++) {
      let c = f.commands[u];
      if (!c || c.nameType === "application") return !1;
      if (jKn(c.name) && c.args.length === 0) continue;
      if (!FOt(c, e, n)) return !1;
    }
    if (f.nestedCommands && f.nestedCommands.length > 0) return !1;
  }
  return !0;
}
var A = (e, t = !1) => (t && e.length > 1 && e[1] === "-" ? e : e.replace(/(?!^)[-']/g, ""));
function WKn(e, t, n = "full") {
  let r = n === "full" ? y : W;
  for (let a = 0; a < e.length; a++) {
    let i = e[a];
    if (!mwe.has(i[0])) continue;
    if (t !== void 0 && t[a + 1] !== void 0 && t[a + 1] !== "Parameter") continue;
    let l = i[0] === "-" ? i : "-" + i.slice(1),
      f = l.indexOf(":"),
      o = (f > 0 ? l.slice(0, f) : l).toLowerCase(),
      u = null;
    if (!r(o) && !r(A(o, n === "exact"))) {
      let m = IO(o.replace(/`[\r\n]+\s*/g, "")).toLowerCase(),
        p = m.indexOf(":", 1),
        h = p > 0 ? m.slice(0, p) : m;
      if (!r(h) && !r(A(h, n === "exact")) && !/[^\x20-\x7e]/.test(m)) continue;
      if (p > 0) {
        let S = m.slice(p + 1);
        u = S.trim() !== "" ? S : (e[a + 1] ?? "");
      }
    }
    let c = f > 0 ? l.slice(f + 1) : null,
      d = (u ?? (c !== null && c.trim() !== "" ? c : (e[a + 1] ?? "")))
        .toLowerCase()
        .replace(/^['"]|['"]$/g, "")
        .trim();
    if (d.length > 0 && !L.has(d)) return !0;
  }
  return !1;
}
function GKn(e, t, n = "full") {
  let r = n === "full" ? R : k,
    a = (i) => r(i) || (n === "full" && (i.endsWith("variable") || M(i)));
  for (let i = 0; i < e.length; i++) {
    let l = e[i];
    if (!mwe.has(l[0])) continue;
    if (t !== void 0 && t[i + 1] !== void 0 && t[i + 1] !== "Parameter") continue;
    let f = l[0] === "-" ? l : "-" + l.slice(1),
      o = x(f),
      u = (o !== null ? f.slice(0, o.colonIdx) : f).toLowerCase();
    if (!a(u) && !a(A(u, n === "exact"))) {
      let h = IO(u.replace(/`[\r\n]+\s*/g, "")).toLowerCase();
      if (h !== u && (a(h) || a(A(h, n === "exact")))) return !0;
      let S = h.indexOf(":", 1);
      if (S > 0 && a(A(h.slice(0, S), n === "exact"))) return !0;
      if (/[^\x20-\x7e]/.test(h)) return !0;
      continue;
    }
    let c;
    if (o !== null) {
      if (o.isHereString) return !0;
      if (o.post.includes("$") || o.post.includes("`")) return !0;
      c = o.postResolved !== "" ? o.postResolved : (e[i + 1] ?? "");
    } else c = e[i + 1] ?? "";
    if (c.includes("$") || c.includes("`")) return !0;
    let g = O2(rme(c)).toLowerCase().trim();
    if (g.length === 0) continue;
    let d = g.startsWith("+") ? g.slice(1) : g,
      m = d.lastIndexOf(":"),
      p = d;
    if (m >= 0) {
      let h = d.slice(0, m);
      if (!O.has(h) && !/^[0-9]+$/.test(h)) return !0;
      p = d.slice(m + 1);
    }
    if (!/^[a-z0-9_]+$/.test(p)) return !0;
    if (T.has(p)) return !0;
  }
  return !1;
}
function C(e) {
  return (
    e.includes('"') || (/[\s\u0085\u180e]/.test(e) && (e.match(/\\+$/)?.[0].length ?? 0) % 2 === 1)
  );
}
function x(e) {
  if (e.length === 0 || !(mwe.has(e.charAt(0)) || e[0] === "/")) return null;
  let t = e.indexOf(":", 1);
  if (t <= 0) return null;
  let n = rme(e.slice(t + 1)),
    r = rme(n.replace(/`[\r\n]+\s*/g, "")),
    a = /^@['"\u2018-\u201F]/.test(n) || /^@['"\u2018-\u201F]/.test(r);
  return { colonIdx: t, post: n, postResolved: r, isHereString: a };
}
function pUi(e) {
  let t = x(e);
  return t !== null && (t.isHereString || sme(IO(O2(t.postResolved))) === "--%");
}
function _(e, t = !0) {
  let n = e.replace(/`[\r\n]+\s*/g, "");
  if (C(e) || C(OCr(n))) return !0;
  if (t) {
    let r = x(e);
    if (r !== null) {
      let { post: a, postResolved: i } = r;
      if (r.isHereString) return !0;
      let l = O2(i),
        f = O2(a),
        o = pwe(i),
        u = pwe(a),
        c = aLe(i),
        g = aLe(a);
      if (C(l) || C(f) || C(OCr(l)) || C(o) || C(u) || C(OCr(o)) || C(c) || C(g) || C(OCr(c)))
        return !0;
    }
  }
  return !1;
}
var Se = "tengu_hazy_peach";
function mUi() {
  return X(Se, { safe: !0 });
}
var Ae = "bot_protected_tengu_enumerated_brooks",
  be = "tengu_steady_treehouse";
function nht(e = yAs()) {
  return e ? Fxn : (t) => t.toLowerCase();
}
function yAs() {
  return X(be, { safe: !0 });
}
function hUi() {
  return yAs() ? (e) => e.toLowerCase().toUpperCase().toLowerCase() : (e) => e.toLowerCase();
}
var Ee = "bot_protected_tengu_sienna_grebe";
function Dkr() {
  return X(Ee, { safe: !0 });
}
function FOt(e, t, n) {
  if (e.nameType === "application") {
    let o = mUi() ? uOo : /\s/,
      c = nht()(e.text.split(o, 1)[0] ?? "");
    if (!ce.has(c)) return !1;
  }
  let r = Ce(e.name);
  if (!r) return !1;
  if (r.regex && !r.regex.test(t)) return !1;
  if (r.additionalCommandIsDangerousCallback?.(t, e)) return !1;
  if (!e.elementTypes) return !1;
  for (let o = 1; o < e.elementTypes.length; o++) {
    let u = e.elementTypes[o];
    if (u !== "StringConstant" && u !== "Parameter") {
      if (!/[$(@{[]/.test(e.args[o - 1] ?? "")) continue;
      return !1;
    }
    if (u === "Parameter") {
      let c = e.children?.[o - 1];
      if (c) {
        if (c.some((g) => g.type !== "StringConstant")) return !1;
      } else {
        let g = e.args[o - 1] ?? "",
          d = g.indexOf(":");
        if (d > 0 && /[$(@{[]/.test(g.slice(d + 1))) return !1;
      }
    }
  }
  let a = MT(e.name),
    i = U.has(a),
    l = a.includes("-");
  if (
    !n?.ignoreConvertibleArguments &&
    e.typedArgs !== void 0 &&
    Lkr(e) &&
    (e.typedArgs.some(bRo) || !FOt({ ...e, args: e.typedArgs, typedArgs: void 0 }, t, n))
  )
    return !1;
  let f = e.nameType !== "cmdlet";
  if (E() === "windows") {
    if (
      !n?.ignoreConvertibleArguments &&
      cUi(e) &&
      (e.dashFolded || e.args.some((o) => /[\u0080-\uffff]/.test(o)))
    )
      return !1;
    if (f || i) {
      for (let o of e.args) if (_(o, !l || e.nameType === "application")) return !1;
    }
    if (pe(e.name) !== null) return !1;
  }
  if (!l || e.nameType === "application")
    for (let o = 1; o < e.elementTypes.length; o++) {
      let u = e.elementTypes[o];
      if (u !== "StringConstant" && u !== "Parameter") return !1;
      if (Ikr(e.args[o - 1])) return !1;
      if (u === "Parameter" && !i && (e.args[o - 1] ?? "").includes(":")) return !1;
    }
  if (i) {
    let o = null;
    for (let u = 1; u < e.elementTypes.length; u++) {
      let c = e.args[u - 1] ?? "";
      if (e.elementTypes[u] === "Parameter") {
        let g = x(c);
        if (g !== null) {
          if (g.isHereString) return !1;
          o ??= e.args.slice(0, u - 1);
          let d = IO(O2(g.postResolved));
          if (Ikr(d)) return !1;
          o.push(c.slice(0, g.colonIdx), d);
          continue;
        }
      }
      o?.push(c);
    }
    if (o !== null && !V(a, o)) return !1;
    return V(a, e.args);
  }
  if (l && WKn(e.args, e.elementTypes)) return !1;
  if (l && GKn(e.args, e.elementTypes)) return !1;
  if (r.allowAllFlags) return !0;
  if (!r.safeFlags || r.safeFlags.length === 0)
    return !e.args.some((u, c) => {
      if (l) return Kht(u, e.elementTypes?.[c + 1]);
      return u.startsWith("-") || !1;
    });
  for (let o = 0; o < e.args.length; o++) {
    let u = e.args[o];
    if (l ? Kht(u, e.elementTypes?.[o + 1]) : u.startsWith("-") || !1) {
      let g = l ? "-" + u.slice(1) : u;
      if (l || u.startsWith("/")) {
        let p = g.indexOf(":");
        if (p > 0) g = g.substring(0, p);
      }
      let d = g.toLowerCase();
      if (l && v.has(d)) continue;
      if (!(l ? r.safeFlags.some((p) => p.toLowerCase() === d) : r.safeFlags.includes(g)))
        return !1;
    }
  }
  return !0;
}
function V(e, t) {
  if (t.some(bRo)) return !1;
  switch (e) {
    case "git":
      return we(t);
    case "gh":
      return Fe(t);
    case "docker":
      return Ie(t);
    case "dotnet":
      return ve(t);
    default:
      return !1;
  }
}
var Pe = new Set([
    "-c",
    "-C",
    "--exec-path",
    "--config-env",
    "--git-dir",
    "--work-tree",
    "--bare",
    "--attr-source",
    "--help",
    "-h",
    "--shallow-file",
  ]),
  K = new Set([
    "-c",
    "-C",
    "--exec-path",
    "--config-env",
    "--git-dir",
    "--work-tree",
    "--namespace",
    "--super-prefix",
    "--shallow-file",
  ]),
  xe = ["-c", "-C"];
function j(e) {
  return !e.includes("=") && K.has(e);
}
function q(e, t) {
  for (let n = 0; n < e.length; n++) {
    let r = e[n] ?? "",
      a = t[n] ?? "";
    if (a.includes("\x00") || rRl(r).includes("\x00")) return !1;
    if (TZt(a) !== TZt(r) || (a === "--") !== (r === "--")) return !1;
    if (TZt(r) && r !== a && j(r) !== j(a)) return !1;
  }
  return !0;
}
function I(e) {
  return e.map((t) => sme(IO(t.replace(/`[\r\n]+\s*/g, ""))));
}
function we(e) {
  let t = I(e);
  if (!q(e, t)) return !1;
  return B(e) && B(t);
}
function B(e) {
  if (e.length === 0) return !0;
  if (E() === "windows") {
    for (let c of e) if (_(c)) return !1;
  }
  for (let c of e) if (c.includes("$")) return !1;
  let t = 0;
  while (t < e.length) {
    let c = e[t];
    if (!c || !c.startsWith("-")) break;
    for (let m of xe)
      if (c.length > m.length && c.startsWith(m) && (m === "-C" || c[m.length] !== "-")) return !1;
    let g = c.includes("="),
      d = g ? qe(c, "=") : c;
    if (Pe.has(d)) return !1;
    if (!g && K.has(d)) t += 2;
    else t++;
  }
  if (t >= e.length) return !0;
  let n = nht(),
    r = n(e[t] ?? ""),
    a = t + 1 < e.length ? n(e[t + 1] ?? "") : "",
    i = `git ${r} ${a}`,
    l = `git ${r}`,
    f = EZt[i],
    o = 2;
  if (!f) (f = EZt[l]), (o = 1);
  if (!f) return !1;
  let u = e.slice(t + o);
  if (r === "ls-remote") {
    let c = !1;
    for (let g of u) {
      if (!c && g === "--") {
        c = !0;
        continue;
      }
      if (c || g === "-" || !g.startsWith("-")) return !1;
    }
  }
  if (f.additionalCommandIsDangerousCallback && f.additionalCommandIsDangerousCallback("", u))
    return !1;
  return x8e(u, 0, f, { commandName: "git" });
}
function Fe(e) {
  let t = I(e);
  if (!q(e, t)) return !1;
  return H(e) && H(t);
}
function H(e) {
  return !1;
}
var G = new Set(A4r.filter((e) => /^-[^-]$/.test(e)).map((e) => e[1])),
  _e = [...A4r.filter((e) => e.startsWith("--")), "--tls"];
function Ie(e) {
  if (e.length === 0) return !0;
  let t = I(e);
  if (e.some((l) => sme(l) !== l)) return !1;
  if (E() === "windows") {
    for (let l of e) if (_(l)) return !1;
  }
  for (let l of t) if (l.includes("$")) return !1;
  for (let l of t) {
    if (l[0] === "-" && l[1] !== "-")
      for (let o = 1; o < l.length; o++) {
        let u = l.charAt(o);
        if (G.has(u)) return !1;
        if (u !== "h" && G.has(u.toLowerCase())) return !1;
      }
    let f = l.toLowerCase();
    if (_e.some((o) => f.startsWith(o))) return !1;
  }
  let r = `docker ${nht()(t[0] ?? "")}`;
  if (R4r.includes(r)) return !0;
  let a = C4r[r];
  if (!a) return !1;
  let i = t.slice(1);
  if (a.additionalCommandIsDangerousCallback && a.additionalCommandIsDangerousCallback("", i))
    return !1;
  return x8e(i, 0, a);
}
function ve(e) {
  if (e.length === 0) return !1;
  let t = nht();
  for (let n of e) if (!oe.has(t(n))) return !1;
  return !0;
}
var ye = new Set([
  "ac",
  "cat",
  "ci",
  "clear",
  "cp",
  "gsv",
  "help",
  "icim",
  "iwmi",
  "kill",
  "ls",
  "man",
  "md",
  "mkdir",
  "mv",
  "ogv",
  "ps",
  "rm",
  "rmdir",
  "sleep",
  "start",
  "tee",
  "write",
]);
function Lkr(e) {
  return (
    !MT(e.name).includes("-") ||
    e.nameType === "application" ||
    (E() !== "windows" && ye.has(e.name.toLowerCase()))
  );
}
function bRo(e) {
  let t = e[0] ?? "";
  return t !== "-" && mwe.has(t);
}
export {
  lUi,
  dUi,
  pAs,
  mre,
  mAs,
  cUi,
  Ikr,
  hAs,
  gAs,
  MT,
  Mkr,
  jKn,
  uUi,
  fUi,
  nbl,
  Qhn,
  WKn,
  GKn,
  pUi,
  mUi,
  nht,
  yAs,
  hUi,
  Dkr,
  FOt,
  Lkr,
  bRo,
};
