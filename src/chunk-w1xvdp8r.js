// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Bu } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Sy, Nf, Ua, pee, Ab } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ni, kI } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { Sl, qe, Co, Cc, GS } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { BC, u$ } from "/$bunfs/root/chunk-3ye2y2ps.js";
import { odt, Qp, st } from "/$bunfs/root/chunk-1qref4py.js";
import { E, gGt } from "/$bunfs/root/chunk-8a7artq4.js";
import { dC, Afe, wut, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { uMe } from "/$bunfs/root/chunk-53yfcdkr.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ho, dA } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { vf } from "/$bunfs/root/chunk-km97xqf9.js";
import {
  xxe,
  VGr,
  qGr,
  $ua,
  AXl,
  SWo,
  YGr,
  wwt,
  wqs,
  CXl,
  Uua,
  wWo,
  Bua,
  eJt,
  eZn,
  jua,
  LGe,
  PCn,
  bwt,
  RXl,
  bWo,
  XGr,
  Sst,
  Kk,
  lNt,
  Wua,
  kWo,
  JGr,
  zua,
  HGe,
} from "/$bunfs/root/chunk-2ak4x2h9.js";
import { L$e, Jg, Zrn, py } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { kUe, zn, uut, M_e, VVe, Bui, es, JZ } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { oii, rii, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { tss } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { Es, ST } from "/$bunfs/root/chunk-0pz3wppe.js";
import { vd, ojt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { zFa, ujt } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { iQn, Mte, $An, wHe, ojo } from "/$bunfs/root/chunk-ng8177a5.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { fg, jke } from "/$bunfs/root/chunk-rm6a714h.js";
import { ZLa, nbd, nrn, c$e } from "/$bunfs/root/chunk-h7erc8vx.js";
import { _3 } from "/$bunfs/root/chunk-dp7wk4z2.js";
import { hrt } from "/$bunfs/root/chunk-zp6z0yzh.js";
import { V0e, I4l } from "/$bunfs/root/chunk-vge397dc.js";
import { een } from "/$bunfs/root/chunk-fxfwt07w.js";
import { nat } from "/$bunfs/root/chunk-tebcn70n.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
import { kY } from "/$bunfs/root/chunk-bmr22ktw.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { realpathSync as ar } from "fs";
import { isAbsolute as Ze, parse as dr, resolve as lr } from "path";
var cr = /[*?[\]{}]/;
function BGs(e) {
  if (!Ze(e)) return null;
  let n = E() === "windows",
    r = e.split(n ? /[\\/]/ : "/"),
    i = r.findIndex((c) => cr.test(c)),
    a = (i === -1 ? r : r.slice(0, i)).join(n ? "\\" : "/").replace(n ? /[\\/]+$/ : /\/+$/, "");
  if (a === "") return dr(e).root || "/";
  return n && /^[A-Za-z]:$/.test(a) ? `${a}\\` : a;
}
function ur(e) {
  let n = E() === "windows" ? /^\/([A-Za-z])(?=\/|$)/.exec(e) : null;
  return n === null ? e : `${L(n, 1).toUpperCase()}:${e.slice(2) || "\\"}`;
}
function $n(e, n) {
  let r = ur(e);
  if (r !== e) return C([...ze(r, n), ...ze(e, n)]);
  return ze(e, n);
}
function ze(e, n) {
  let r = e.startsWith("~") || Ze(e) ? e : lr(n, e),
    i = YGr(eZn(r, n, { pattern: !0 }), n, HGe(), { pattern: !0 }),
    { spelling: o, verdict: a } = i;
  if (a !== "local")
    return (
      t(`[sandboxReach] write root ${r} cannot be vouched for (${a}): counted as every volume`, {
        level: "warn",
      }),
      [...bwt(a === "foreign" ? { ...i, verdict: "opaque" } : i, n)]
    );
  let c = BGs(o),
    u;
  try {
    u = BGs(BC(o));
  } catch {
    u = null;
  }
  let f = [c, u].filter((m) => m !== null),
    g = f.flatMap((m) => {
      try {
        let h = ar(m);
        return Ze(h) ? [h] : [];
      } catch {
        return [];
      }
    });
  return C([...f, ...g]);
}
function eGe(e, n, r) {
  let i;
  try {
    i = r === void 0 ? vd(e) : r;
  } catch {
    return [];
  }
  let o = [];
  for (let a of i?.permissions?.allow ?? [])
    try {
      let c = Mte(a);
      if (c.toolName === st && c.ruleContent && !tss(c.ruleContent)) o.push($An(c.ruleContent, e));
    } catch {}
  for (let a of i?.sandbox?.filesystem?.allowWrite ?? [])
    try {
      o.push(wHe(a, e));
    } catch {}
  for (let a of i?.permissions?.additionalDirectories ?? [])
    try {
      o.push(Dt(a, n));
    } catch {}
  return o;
}
function nrt(e) {
  let n = [fg(), jke()];
  try {
    n.push(...u$());
  } catch {}
  try {
    let r = ojo(e);
    if (r) n.push(r);
  } catch {}
  for (let r of Bu())
    try {
      n.push(Dt(r, e));
    } catch {}
  return C(n.flatMap((r) => $n(r, e)));
}
function tGe(e, n, r) {
  return C((r ?? eGe(n, e)).flatMap((i) => $n(i, e)));
}
function jUo(e) {
  return C([...nrt(e), ...Es.flatMap((n) => tGe(e, n, null))]);
}
var fr = ST;
function Qe(e) {
  let n = fr.map((r) => ({ source: r, read: gr(r) }));
  return n.some(({ read: r }) => r === "unreadable")
    ? "unreadable"
    : C(
        n.flatMap(({ source: r, read: i }) =>
          i === "unreadable"
            ? []
            : tGe(
                e,
                r,
                i.flatMap((o) => eGe(r, e, o)),
              ),
        ),
      );
}
function gr(e) {
  try {
    let n = ojt(e);
    if (n.kind === "unreadable" || n.kind === "unreadable_for_now") return "unreadable";
    if (n.kind === "in_effect") return [n.settings];
    return "unreadable";
  } catch {
    return "unreadable";
  }
}
import {
  access as _r,
  lstat as J,
  mkdir as an,
  mkdtemp as wr,
  open as Re,
  readdir as ye,
  readFile as at,
  realpath as pe,
  rm as _n,
  stat as yr,
  symlink as Er,
  writeFile as nn,
} from "fs/promises";
import {
  closeSync as br,
  constants as Pe,
  lstatSync as wn,
  openSync as kr,
  readdirSync as lt,
  readlinkSync as ct,
  readSync as Sr,
  realpathSync as ut,
  statfsSync as Tr,
} from "fs";
import { devNull as Rr, homedir as Ee, release as Or, tmpdir as Ir, userInfo as Cr } from "os";
import {
  basename as ke,
  delimiter as Fe,
  dirname as Y,
  isAbsolute as K,
  join as k,
  parse as Me,
  relative as dn,
  resolve as Le,
  sep as Q,
} from "path";
var xql = "git's own message is not shown, because it can quote private files";
function O3e(e) {
  return e.withheldStderr?.() ?? e.stderr;
}
function en(e) {
  let n = e.stderr;
  return n === ""
    ? e
    : {
        ...e,
        stderr: "git's own message is not shown, because it can quote private files",
        withheldStderr: () => n,
      };
}
var mr = [
    "GIT_CONFIG_GLOBAL",
    "GIT_CONFIG_SYSTEM",
    "GIT_CONFIG_NOSYSTEM",
    "HOME",
    "XDG_CONFIG_HOME",
    "HOMEDRIVE",
    "HOMEPATH",
    "USERPROFILE",
    "PROGRAMDATA",
    "PATH",
  ],
  hr = new Set(
    [
      ...mr,
      ...xxe,
      ...ZLa,
      ...kUe,
      "NO_PROXY",
      "GNUPGHOME",
      "SSH_AUTH_SOCK",
      "NoDefaultCurrentDirectoryInExePath",
    ].map((e) => e.toUpperCase()),
  ),
  pr = /^INPUT_|-/i;
function Mn(e) {
  let n = Gs(),
    r = [e, { CLAUDE_CODE_HOST_AUTH_ENV_VAR: s.CLAUDE_CODE_HOST_AUTH_ENV_VAR }].map((i) =>
      JZ(i)?.toUpperCase(),
    );
  return io(
    e,
    (i, o) =>
      (hr.has(o.toUpperCase()) && !r.includes(o.toUpperCase())) || (!pr.test(o) && Si(n, o) === i),
  );
}
function xe(e) {
  return e;
}
var Pr = [
  ["fatal: detected dubious ownership in repository at ", "git_refused_dubious_ownership"],
  ["fatal: unsafe repository (", "git_refused_dubious_ownership"],
  ["fatal: not a git repository", "git_refused_not_a_repository"],
  ["fatal: bad config ", "git_refused_bad_config"],
  ["fatal: bad numeric config value ", "git_refused_bad_config"],
  ["fatal: bad boolean config value ", "git_refused_bad_config"],
  ["fatal: unable to access ", "git_refused_config_unreadable"],
  ["fatal: unknown repository extension", "git_refused_unknown_extension"],
  ["fatal: Expected git repo version ", "git_refused_unknown_extension"],
];
function _ra(e) {
  return Pr.find(([n]) => e.startsWith(n))?.[1];
}
function gv(e, n, r) {
  let i = r.input === void 0 ? {} : { input: r.input };
  if (!r.hardened)
    return xXn([...zn, ...n], {
      cwd: e,
      abortSignal: r.signal,
      ...i,
      ...jGs(r.env),
      ...(r.maxBuffer !== void 0 && { maxBuffer: r.maxBuffer }),
    });
  let o =
    r.reach ??
    (r.reachRoots !== void 0 ? Ae(r.reachRoots) : r.layout === void 0 ? void 0 : Ct(r.layout));
  if (o === se) return Promise.resolve({ stdout: "", stderr: He, code: 126 });
  let a = r.probes ?? oGe(),
    c = r.screenMemo ?? a.screenMemo,
    u = e7t(o, c),
    f = be(u, a);
  if (f === null)
    return Promise.resolve({
      stdout: "",
      stderr:
        o === void 0 || be(o3(void 0), a) === null
          ? Ne
          : `${mo}${go(r.layout?.workTree ?? e)}. ${wra}`,
      code: 127,
    });
  let g = [];
  if (g === void 0) return Promise.resolve({ stdout: "", stderr: Ci, code: 126 });
  let m = [
    {
      file: f,
      startsOutside:
        o !== void 0 &&
        !(r.startsInProject || r.reachRoots?.startsInProject || r.layout?.startsInProject),
    },
    [...zn, ...Ko, ...g, ...n],
    {
      dir: r.layout?.workTree ?? e,
      abortSignal: r.signal,
      maxBuffer: Math.min(r.hardenedMaxBuffer ?? it, it),
      ...i,
      ...(r.stripFinalNewline === !1 && { stripFinalNewline: !1 }),
      ...(r.encoding !== void 0 && { encoding: r.encoding }),
      ...(r.stdoutFd !== void 0 && { stdout: r.stdoutFd }),
      env: {
        ...$r(
          es(
            {
              ...Sn(u),
              ...kn(u),
              ...Uo,
              ...(n[0] === "for-each-ref" && jo),
              ...(r.layout && $o(r.layout)),
              ...(r.layout?.borrowedObjects !== void 0 && {
                GIT_ALTERNATE_OBJECT_DIRECTORIES: iQn(r.layout.borrowedObjects),
              }),
              ...r.layout?.configPins,
              ...r.env,
            },
            { base: u },
          ),
        ),
        ...(r.layout && kY),
      },
    },
  ];
  return OXn(...m).then(en);
}
var Nr = new Set([
    ...M_e,
    "GIT_CONFIG_NOSYSTEM",
    "GIT_REFERENCE_BACKEND",
    "GIT_EXEC_PATH",
    "GIT_ATTR_SOURCE",
    "GIT_SSH",
    "GIT_SSH_COMMAND",
    "GIT_ASKPASS",
    "SSH_ASKPASS",
    "HOME",
    "XDG_CONFIG_HOME",
    "USERPROFILE",
    "HOMEDRIVE",
    "HOMEPATH",
    "PROGRAMDATA",
    "PATH",
    "GIT_EXTERNAL_DIFF",
    "GIT_DIFF_OPTS",
    "GIT_PAGER",
    "GIT_TEMPLATE_DIR",
    "GIT_SSH_VARIANT",
    "SSH_ASKPASS_REQUIRE",
    "GIT_HTTP_PROXY_AUTHMETHOD",
    "HTTP_PROXY",
    "HTTPS_PROXY",
    "ALL_PROXY",
    "NO_PROXY",
    "CURL_CA_BUNDLE",
    "SSL_CERT_FILE",
    "SSL_CERT_DIR",
    "NIX_SSL_CERT_FILE",
    "SSLKEYLOGFILE",
    "GIT_ALLOW_PROTOCOL",
    ...xxe,
    ...Object.keys(rii),
  ]),
  Ar = /^GIT_(?:CURL_|LFS_|TRACE|TRANSFER_TRACE$|REDIRECT_STD)/i,
  vr = (e) =>
    Nr.has(e.toUpperCase()) || VVe.test(e) || Ar.test(e) || Bui.test(e) || c$e(e) || nrn(e);
function jGs(e) {
  let n = { ...ft(), ...e },
    r = It({ ...process.env, ...n }),
    i = { ...n, ...r };
  return Object.keys(i).length > 0 ? { env: i } : {};
}
function Dr() {
  return be(PXn());
}
function xXn(e, n) {
  let r = Dr(),
    i = { ...n, encoding: n.encoding ?? zFa };
  return r === null
    ? Promise.resolve({ stdout: "", stderr: `${Ne}${To()}`, code: 127 })
    : dt(r, e, i).then(en);
}
function PXn() {
  return Ot({ ...process.env, ...ft() });
}
function ft() {
  if (Wc() === void 0) return {};
  let e = Se(),
    n = process.env,
    r = E() === "windows" ? (a) => a.toUpperCase() : (a) => a,
    i = new Map(Object.keys(n).map((a) => [r(a), a])),
    o = new Map(Object.keys(e).map((a) => [r(a), a]));
  return Object.fromEntries(
    C([...i.keys(), ...o.keys()]).flatMap((a) => {
      let c = i.get(a),
        u = o.get(a),
        f = c ?? u ?? a,
        g = u === void 0 ? void 0 : e[u];
      if (!vr(f) || (c === void 0 ? void 0 : n[c]) === g) return [];
      return [[f, g ?? Lr(f)]];
    }),
  );
}
var Fr = rii,
  Lr = (e) => Fr[e.toUpperCase()],
  WUo = { GIT_REFERENCE_BACKEND: void 0 };
function $r(e) {
  let n = new Set(["GIT_CONFIG", "GIT_ATTR_SOURCE", ...Object.keys(WUo)]),
    r = Object.keys(e).filter((i) => n.has(i.toUpperCase()));
  return {
    ...e,
    ...Object.fromEntries(r.map((i) => [i, void 0])),
    GIT_CONFIG: void 0,
    GIT_ATTR_SOURCE: void 0,
    ...WUo,
  };
}
function gt(e) {
  return e !== void 0 && e !== "files" && e !== "reftable";
}
function Mr(e, n, r) {
  return {
    path: e,
    kind: n.includes(e) ? "user_level" : r.fixed.includes(e) ? "repository" : "included",
    ground: e.includes("\uFFFD")
      ? "not_text"
      : !r.fixed.includes(e) && r.roots.some((i) => Kk(i, e))
        ? "inside"
        : "indirect",
  };
}
var Br = ["user_level", "system", "condition", "unknown", "repository"];
function Pql(e) {
  if (e === "ignored_setting")
    return "a git configuration file other than this repository\u2019s own config sets extensions.refStorage. git ignores that key there, but this upload does not start while git lists it with a location. The file is one of these: the system-wide git configuration, ~/.gitconfig, ~/.config/git/config (or $XDG_CONFIG_HOME/git/config), what GIT_CONFIG_GLOBAL or GIT_CONFIG_SYSTEM names, the repository\u2019s config.worktree, or a file that one of them or the repository\u2019s config includes. Remove the key from that file and retry";
  return e === "variable"
    ? "the variable GIT_REFERENCE_BACKEND tells git to keep branches and tags in another place, which this upload does not read; start claude without that variable (a Claude Code settings file may also set it, in its env block)"
    : "this repository\u2019s own git configuration (extensions.refStorage) keeps its branches and tags in another place, which this upload does not read; work from an ordinary clone of the repository";
}
async function WGs(
  e,
  n,
  {
    linkedTrees: r = !1,
    bound: i = r,
    startsInProject: o = !1,
    perWorktreeConfig: a = "refuse",
    notesBareRepository: c = !1,
    probes: u = oGe(),
    holder: f,
    namedCommonDirs: g = [],
    findKeyedFolder: m = py,
  } = {},
) {
  if (g.some((T) => !K(T)))
    return {
      kind: "failed",
      detail: "a common directory named for this tree is not an absolute path",
    };
  let h = u.screenMemo === void 0 ? new KEn("operation") : u,
    w = Nf(e) ? null : await pe(e).catch(() => null);
  if (w === null)
    return {
      kind: "failed",
      detail: "the launch directory could not be resolved",
      cause: "launch_folder_unresolved",
    };
  if (i) {
    if ((await zUr(w)).some((H) => Kk(H, w) || Kk(H, e)))
      return { kind: "tampered", misplaced: "temp_root", gitDir: "", commonDir: "" };
  }
  if ([o3(void 0), process.env].some((T) => gt(Si(T, "GIT_REFERENCE_BACKEND"))))
    return {
      kind: "tampered",
      misplaced: "ref_storage",
      keptBy: "variable",
      gitDir: "",
      commonDir: "",
    };
  let _ = await Oo(w);
  if (_.kind === "refuse" || (_.kind === "chain" && !r))
    return {
      kind: "tampered",
      misplaced: _.kind === "refuse" && _.why !== "git_file" ? "linked_worktree" : "git_file",
      gitDir: _.adminDir ?? "",
      commonDir: _.kind === "chain" ? _.commonDir : "",
      ...(_.kind === "refuse" && { detail: _.why }),
    };
  if (_.kind === "chain" && g.some((T) => T !== _.commonDir))
    return {
      kind: "tampered",
      misplaced: "common_dir",
      gitDir: _.adminDir,
      commonDir: _.commonDir,
    };
  let x = async (T) => {
    let H = await Promise.all(C([e, w]).map((X) => Po(T, w, m(X))));
    return H.includes(!1) ? !1 : H.includes("unresolved") ? "unresolved" : !0;
  };
  if (_.kind === "chain") {
    let T = await x({ resolved: _.commonDir });
    if (T !== !0)
      l("tengu_git_layout_keyed_elsewhere", { bound: i, unresolved: T === "unresolved" });
    if (T === "unresolved" && i)
      return {
        kind: "failed",
        detail: "the folder that keeps this tree\u2019s trust could not be resolved",
        cause: "keyed_folder_unresolved",
      };
    if (T === !1 && i)
      return {
        kind: "tampered",
        misplaced: "linked_worktree",
        gitDir: _.adminDir,
        commonDir: _.commonDir,
        detail: "keyed_elsewhere",
      };
  }
  if (_.kind === "not_file" && g.length > 0) {
    let T = k(w, ".git"),
      H = await Hn(w);
    if (H.kind === "unreadable") return { kind: "failed", detail: H.detail };
    return H.kind === "directory"
      ? { kind: "tampered", misplaced: "git_dir", gitDir: T, commonDir: T }
      : { kind: "failed", detail: "this linked working tree's .git file is missing" };
  }
  let [N = "not_held", I = "not_held"] =
      f === void 0
        ? []
        : await Promise.all(
            (_.kind === "chain" ? [_.adminDir, _.commonDir] : [k(w, ".git")]).map((T) => f.hold(T)),
          ),
    P = i ? Bi(w, [...KUo(w), ...(_.kind === "chain" ? [zEn(_.commonDir)] : [])]) : void 0,
    j = (T) =>
      gv(e, ["rev-parse", ...T], {
        hardened: !0,
        signal: n,
        probes: h,
        stripFinalNewline: !1,
        env: { GIT_CEILING_DIRECTORIES: Lo(w, e) },
        ...(P !== void 0 && { reach: P, startsInProject: o }),
      }),
    [R, O, G] = await Promise.all([
      j(["--absolute-git-dir"]),
      j(["--path-format=absolute", "--git-common-dir"]),
      j(["--show-toplevel"]),
    ]),
    B = sn(R.stdout),
    M = sn(O.stdout),
    ne = sn(G.stdout);
  if (
    [R, O, G].some(({ code: T }) => T !== 0) ||
    B === null ||
    M === null ||
    ne === null ||
    !K(B) ||
    !K(ne)
  ) {
    let T = [R, O, G].find(({ stderr: X }) => X !== ""),
      H =
        R.exitCode === 126 || R.exitCode === 127
          ? P !== void 0 && !o
            ? "git_did_not_run_from_outside"
            : "git_did_not_run"
          : T && _ra(O3e(T));
    return {
      kind: "failed",
      detail: Co((T?.stderr ?? R.stdout).trim()),
      ...(H !== void 0 && { cause: H }),
      ...(R.code === 127 &&
        R.stderr.startsWith(Ne) && {
          why: "git_not_found",
          ...(R.stderr !== Ne && { withinReach: !0 }),
        }),
      ...(R.stderr === He && { why: "settings_unreadable" }),
    };
  }
  if (Co(M) === "--path-format=absolute")
    return { kind: "tampered", misplaced: "old_git", gitDir: B, commonDir: M };
  if (!K(M)) return { kind: "tampered", misplaced: "common_dir", gitDir: B, commonDir: M };
  let S = await Hn(e);
  if (S.kind === "unreadable") return { kind: "failed", detail: S.detail };
  if (S.kind === "directory") {
    if (!on(N, S.id)) return nt(N);
    if (S.id !== (await vhe(B)))
      return { kind: "tampered", misplaced: "git_dir", gitDir: B, commonDir: M };
    if (M !== B) return { kind: "tampered", misplaced: "common_dir", gitDir: B, commonDir: M };
  }
  let D = await jUr(M);
  if (D !== null) return { kind: "tampered", misplaced: D, gitDir: B, commonDir: M };
  if (S.kind === "not_a_directory") {
    if (!r || _.kind !== "chain")
      return {
        kind: "tampered",
        misplaced: "git_file",
        gitDir: B,
        commonDir: M,
        detail: "git_file",
      };
    let T = await Io(w, B, M, _);
    if (T.kind !== "vouched")
      return T.kind === "unread"
        ? { kind: "failed", detail: T.detail, why: "changed_under_read" }
        : {
            kind: "tampered",
            misplaced: T.kind,
            gitDir: B,
            commonDir: M,
            detail: T.kind === "linked_worktree" ? T.detail : "git_file",
          };
    let H = { resolved: T.commonDir, id: T.commonDirId };
    if (i && !(Ut(H, { id: await vhe(_.commonDir), resolved: _.commonDir }) && (await x(H)) === !0))
      return {
        kind: "failed",
        detail: "the git directory changed while it was read",
        why: "changed_under_read",
      };
    if (!on(N, T.gitDirId) || !on(I, T.commonDirId)) return nt(N, I);
    return Bn(
      e,
      {
        gitDir: T.gitDir,
        gitDirId: T.gitDirId,
        ...(T.gitDirBorn !== void 0 && { gitDirBorn: T.gitDirBorn }),
        commonDir: T.commonDir,
        commonDirId: T.commonDirId,
        ...(T.commonDirBorn !== void 0 && { commonDirBorn: T.commonDirBorn }),
        workTree: ne,
        checkout: "linked",
        bound: i,
        ...(o && { startsInProject: o }),
      },
      w,
      n,
      h,
      { perWorktreeConfig: a, notesBareRepository: c },
    );
  }
  return Bn(
    e,
    {
      gitDir: B,
      gitDirId: S.id,
      ...(S.born !== void 0 && { gitDirBorn: S.born }),
      commonDir: M,
      workTree: ne,
      checkout: "main",
      bound: i,
      ...(o && { startsInProject: o }),
    },
    w,
    n,
    h,
  );
}
async function Bn(
  e,
  n,
  r,
  i,
  o,
  { perWorktreeConfig: a = "refuse", notesBareRepository: c = !1 } = {},
) {
  let { gitDir: u, commonDir: f, workTree: g } = n,
    [m, h] = await (g === t7t(r) ? vhe(r).then((P) => [P, P]) : Promise.all([vhe(g), vhe(r)]));
  if (h === null || m !== h)
    return {
      kind: "tampered",
      misplaced: "work_tree",
      gitDir: u,
      commonDir: f,
      ...(h === null && { unexamined: !0 }),
    };
  let w = { ...n, workTree: t7t(r), workTreeId: h, ...(g !== t7t(r) && { workTreeRespelled: !0 }) },
    _ = await ht(f);
  if (_.info === "absent" || _.pack === "absent")
    return {
      kind: "failed",
      detail:
        "objects/info or objects/pack is missing from the git directory (running git init again in the checkout puts them back)",
      cause: "git_dir_objects_folder_missing",
    };
  let x = w.checkout === "linked" ? await Ao(e, w, i, o) : "absent";
  if (x === "unread") return { kind: "failed", detail: "could not read extensions.worktreeConfig" };
  if (x === "file" || (x !== "absent" && a === "refuse"))
    return {
      kind: "tampered",
      misplaced: "linked_worktree",
      gitDir: u,
      commonDir: f,
      detail: "worktree_config",
    };
  let N = x === "absent" ? w : { ...w, worktreeConfig: x },
    I = await Yr(e, N, i, o);
  switch (I.kind) {
    case "unlistable":
      return { kind: "failed", detail: I.detail };
    case "many_includes":
      return { kind: "tampered", misplaced: "many_includes", gitDir: u, commonDir: f };
    case "ref_storage":
      return {
        kind: "tampered",
        misplaced: "ref_storage",
        keptBy: I.keptBy,
        gitDir: u,
        commonDir: f,
      };
    case "reftable":
      return { kind: "tampered", misplaced: "reftable", gitDir: u, commonDir: f };
    case "included":
      return {
        kind: "tampered",
        misplaced: "included_config",
        writable: `${I.configFile.kind}_${I.configFile.ground}`,
        configFile: I.configFile,
        ...(I.includedBy !== void 0 && { includedBy: I.includedBy }),
        gitDir: u,
        commonDir: f,
      };
    case "pins":
      return { kind: "read", layout: { ...N, storeStamps: _, ...I.pins, ...{} } };
  }
}
function Hr(e, { commonDir: n, workTree: r }) {
  let i = Te(e, r);
  return i !== null && ke(i) === "config" && Kk(n, i) && Kk(Y(i), n);
}
var Ur = /^hook\.(?:(.*)\.)?(?:command|event|enabled)$/s,
  jr = new Set(oii.map(([e]) => e));
function Wr(e) {
  return jr.has(e);
}
function Kr(e) {
  let n = Wr(e) ? null : Ur.exec(e);
  return n === null ? void 0 : (n[1] ?? "");
}
async function Yr(e, n, r, i) {
  let o = { kind: "unlistable", detail: "could not list the configuration in force" },
    a = GEn(n),
    c = i.screenMemo ?? KGs(),
    u = (A) =>
      gv(e, A, {
        hardened: !0,
        layout: n,
        signal: r,
        probes: i,
        ...(a !== void 0 && { reachRoots: a, screenMemo: c }),
      }),
    f = async (A) => {
      let [V, v] = await Promise.all([
          u(["config", "-z", "--show-origin", ...A, "--list"]),
          u(["config", "-z", "--show-origin", "--type=path", ...A, "--get-regexp", Kt]),
        ]),
        ee = A.length > 0 && V.exitCode === 128 && !xi(V);
      if ((V.code !== 0 && !ee) || (v.code !== 0 && v.exitCode === void 0)) return null;
      let te = ee ? [] : $e(V.stdout),
        le = [
          ...te.filter(({ key: z }) => Mo.test(z)),
          ...(v.code === 0 ? $e(v.stdout) : []),
        ].flatMap(({ origin: z, key: re, value: he }) =>
          mt(he, z, n.workTree).map((we) => ({ holder: z, key: re, target: we })),
        );
      return { keys: te, targets: le.map(({ target: z }) => z), directives: le };
    },
    [g, m, h] = await Promise.all([
      f([]),
      u(["var", "GIT_CONFIG_GLOBAL"]),
      u(["var", "GIT_CONFIG_SYSTEM"]),
    ]);
  if (g === null) return o;
  let w = g.keys.filter(({ key: A }) => A === "extensions.refstorage"),
    _ = (A) => Te(A, n.workTree) === null || Hr(A, n),
    x = w.filter(({ value: A }) => gt(A));
  if (x.length > 0)
    return {
      kind: "ref_storage",
      keptBy: x.some(({ origin: A }) => _(A)) ? "setting" : "ignored_setting",
    };
  if (ii(w, _)) return { kind: "reftable" };
  let N = await CXl(n.workTree, { GIT_DIR: n.gitDir, GIT_COMMON_DIR: n.commonDir }, n.workTree);
  if (N === null) return o;
  let I =
      h.code === 0
        ? h.stdout.split(`
`)
        : [],
    P = null,
    j = o3(void 0),
    R = [n.workTree, P, j],
    O = $ua(
      [
        ...(m.code === 0
          ? m.stdout.split(`
`)
          : []),
        ...I,
      ],
      ...R,
    ),
    G = AXl(I, ...R),
    B = [...g.keys.map(({ origin: A }) => Te(A, n.workTree)), ...O],
    M = (A) => ({
      kind: "included",
      configFile: Mr(A, O, N),
      ...(!O.includes(A) &&
        !N.fixed.includes(A) && {
          includedBy: Xr(A, g.directives, {
            workTree: n.workTree,
            userFiles: O,
            systemFiles: G,
            fromOwnConfig: _,
          }),
        }),
    }),
    ne = B.find((A) => A?.includes("\uFFFD"));
  if (ne !== void 0 && ne !== null) return M(ne);
  let S = await Bua(N, B);
  if (S !== void 0) return S === null ? o : M(S);
  let D = await qr(
    g.targets,
    (A) => f(["--file", A]),
    (A) => Bua(N, A),
  );
  if (D === null) return o;
  if ("tooMany" in D) return { kind: "many_includes" };
  if ("contributes" in D) return M(D.contributes);
  let T = [...g.keys, ...D.keys],
    X = ((A) =>
      C(
        T.flatMap(({ key: V }) => {
          let v = A.exec(V)?.[1];
          return v === void 0 ? [] : [v];
        }),
      ))(/^filter\.(.*)\.(?:clean|smudge|process|required)$/s),
    q = C(T.flatMap(({ key: A }) => Kr(A) ?? []));
  if ([...X, ...q].some((A) => A.includes("\uFFFD"))) return { kind: "unlistable", detail: Zr };
  let ge = [
    ...X.flatMap((A) => [
      [`filter.${A}.clean`, ""],
      [`filter.${A}.smudge`, ""],
      [`filter.${A}.process`, ""],
      [`filter.${A}.required`, "false"],
    ]),
    ...q.flatMap((A) => [
      [`hook.${A}.enabled`, "false"],
      [`hook.${A}.event`, ""],
    ]),
  ];
  return {
    kind: "pins",
    listed: g.keys,
    pins: {
      filterDrivers: X,
      attributeSetting: gi(g.keys, D.keys, O, n),
      configPins: Object.fromEntries([
        ["GIT_CONFIG_COUNT", String(ge.length)],
        ...ge.flatMap(([A, V], v) => [
          [`GIT_CONFIG_KEY_${v}`, A],
          [`GIT_CONFIG_VALUE_${v}`, V],
        ]),
      ]),
    },
  };
}
var Vr = 8,
  UUr = 32,
  Jr = 4096;
function Xr(e, n, { workTree: r, userFiles: i, systemFiles: o, fromOwnConfig: a }) {
  let c = Le(e),
    u = n.some(({ target: g }) => a(`file:${g}`)) ? "unknown" : "repository",
    f = new Set(
      n
        .filter(({ target: g }) => Le(g) === c)
        .map(({ holder: g, key: m }) => {
          let h = Te(g, r);
          if (h === null) return "unknown";
          if (!i.includes(h)) return a(g) ? u : "unknown";
          if (Bo.test(m)) return "condition";
          return o.includes(h) ? "system" : "user_level";
        }),
    );
  return Br.find((g) => f.has(g)) ?? "unknown";
}
async function qr(e, n, r) {
  let i = (f) => f !== null,
    o = new Set(e.filter(i)),
    a = [],
    c = [...o],
    u = 0;
  for (let f = 0; c.length > 0; f += 1) {
    if (f === Vr || o.size > Jr) return { tooMany: !0 };
    let g = c.find((_) => _.includes("\uFFFD"));
    if (g !== void 0) return { contributes: g };
    let m = await r(c);
    if (m !== void 0) return m === null ? null : { contributes: m };
    let h = await Promise.all(
      c.map(async (_) => (!eJt(_) && (await yr(_).catch(() => null))?.isFile() ? _ : null)),
    );
    if (((u += U(h, i)), u > UUr)) return { tooMany: !0 };
    let w = await Promise.all(h.filter(i).map(n));
    if (w.some((_) => _ === null)) return null;
    a.push(...w.flatMap((_) => _?.keys ?? [])),
      (c = C(w.flatMap((_) => _?.targets ?? []).filter(i)).filter((_) => !o.has(_))),
      c.forEach((_) => o.add(_));
  }
  return { files: [...o], keys: a };
}
function $e(e) {
  let n = e.split("\x00");
  return Array.from({ length: Math.floor(n.length / 2) }, (r, i) => {
    let o = L(n, 2 * i + 1),
      a = o.indexOf(`
`);
    return {
      origin: L(n, 2 * i),
      key: a < 0 ? o : o.slice(0, a),
      value: a < 0 ? "" : o.slice(a + 1),
      valueless: a < 0,
    };
  });
}
function mt(e, n, r) {
  let i = /^~[^/]*\//.exec(e);
  if (i !== null) return wqs(o3(void 0)).map((a) => Sst(r, `${a}${Q}${e.slice(i[0].length)}`));
  let o = zr(e, n, r);
  return K(o) ? [o] : [];
}
function Te(e, n) {
  return e.startsWith("file:") ? Sst(n, e.slice(5)) : null;
}
function zr(e, n, r) {
  let i = /^~([^/]*)\//.exec(e);
  if (i !== null) return i[1] === "" || i[1] === ei() ? `${Ee()}${Q}${e.slice(i[0].length)}` : e;
  if (K(e) || e.startsWith("%(prefix)/")) return e;
  return `${n.startsWith("file:") ? Y(Sst(r, n.slice(5))) : r}${Q}${e}`;
}
var Zr = "a configured filter driver or hook has a name that is not valid UTF-8";
var Qr = new Set(["unset", "unspecified"]);
function Oql(e, n = o3(void 0)) {
  let r = In(n);
  return (
    e.filterDrivers !== void 0 &&
    r !== null &&
    ![
      ...e.filterDrivers,
      ...r.flatMap(({ key: i }) => /^filter\.(.+)\.[^.]*$/is.exec(i.trim())?.[1] ?? []),
    ].some((i) => Qr.has(i))
  );
}
function ei() {
  try {
    return Cr().username;
  } catch {
    return null;
  }
}
async function ni(e) {
  return e.workTreeId !== void 0 && e.workTreeId !== (await vhe(e.workTree));
}
async function iSt(e, n) {
  return (await GUo(e, n)) === null;
}
async function GUo(e, n) {
  return (await ti(e, n)).fault;
}
async function ti(e, n, r = () => () => {}) {
  let i = { "git-dir-look-objects": 0, "git-dir-look-refs": 0 },
    o = async (O, G) => {
      let B = r(O);
      try {
        return await G((M) => {
          i[O] += M;
        });
      } finally {
        B();
      }
    },
    { gitDir: a, commonDir: c } = e,
    [u, f, g, m, h, w, _, x, N, ...I] = await Promise.all([
      Nn(a),
      de(k(c, "refs")),
      de(k(c, "objects")),
      de(k(c, "reftable")),
      d9(c, ["packed-refs"]),
      o("git-dir-look-objects", (O) => ri(c, O)),
      o("git-dir-look-refs", (O) => oi(c, O)),
      de(k(a, "HEAD")),
      Promise.all([d9(a, ["logs", "HEAD"]), ...n.map((O) => d9(c, ["logs", ...O.split("/")]))]),
      ...["info", "pack"].map((O) =>
        de(k(c, "objects", O)).then((G) => (G === "directory" ? "absent" : "other")),
      ),
      pt(c).then((O) => (O ? "other" : "absent")),
      ...n.map((O) => d9(c, O.split("/"))),
    ]),
    P = e.storeStamps === void 0 ? void 0 : await ht(c),
    j = (O) => O === "absent" || O === "file";
  return {
    fault:
      [
        ["work_tree_replaced", !(await ni(e))],
        [
          "git_dir_replaced",
          (e.gitDirId === void 0 || e.gitDirId === (await vhe(a))) &&
            (e.commonDirId === void 0 || e.commonDirId === (await vhe(c))) &&
            (P === void 0 || P.objects === e.storeStamps?.objects),
        ],
        ["git_dir_head_not_plain", x === "file"],
        ["git_dir_packed_refs_not_plain", j(h)],
        ["git_dir_refs_not_plain", _],
        ["git_dir_logs_not_plain", N.every(j)],
        [
          "git_dir_tampered",
          An(u, a) === c && f === "directory" && g === "directory" && m === "absent" && I.every(j),
        ],
        ["git_dir_objects_not_plain", w],
        [
          "git_dir_objects_changed",
          P === void 0 ||
            (P.info === e.storeStamps?.info &&
              P.pack === e.storeStamps?.pack &&
              P.alternates === e.storeStamps?.alternates &&
              P.httpAlternates === e.storeStamps?.httpAlternates),
        ],
      ].find(([, O]) => !O)?.[0] ?? null,
    objectEntries: i["git-dir-look-objects"],
    refEntries: i["git-dir-look-refs"],
  };
}
var zUo = 4096;
function BUr(e) {
  return e.includes("\uFFFD");
}
async function ri(e, n) {
  let r = async (i, o) => {
    let a = await ye(i).catch((u) => (b(u) === "ENOENT" ? [] : null));
    if (a === null || a.some(BUr)) return !1;
    return (
      n(a.length),
      (
        await Promise.all(
          a.map((u) =>
            J(k(i, u)).then(
              (f) =>
                f.isFile() || (f.isDirectory() && (o || u === "multi-pack-index.d"))
                  ? "file"
                  : "other",
              (f) => (b(f) === "ENOENT" ? "absent" : "other"),
            ),
          ),
        )
      ).every((u) => u !== "other")
    );
  };
  try {
    let i = await ye(k(e, "objects"));
    n(i.length);
    let o = await Promise.all(i.map((u) => de(k(e, "objects", u))));
    if (i.some(BUr) || !o.every((u) => u === "directory" || u === "file" || u === "absent"))
      return !1;
    let a = i.filter((u, f) => o[f] === "directory");
    if (a.length > zUo) return !1;
    return (
      await Promise.all(a.map((u) => r(k(e, "objects", u), !/^(?:pack|[0-9a-f]{2})$/i.test(u))))
    ).every(Boolean);
  } catch {
    return !1;
  }
}
async function ht(e) {
  let n = (...f) => J(k(e, "objects", ...f), { bigint: !0 }),
    r = (...f) =>
      n(...f).then(
        (g) => `${g.dev}:${g.ino}:${g.ctimeNs}:${g.mtimeNs}:${g.size}`,
        () => "absent",
      ),
    [i, o, a, c, u] = await Promise.all([
      n().then(
        (f) => `${f.dev}:${f.ino}`,
        () => "absent",
      ),
      r("info"),
      r("pack"),
      r("info", cn[0]),
      r("info", cn[1]),
    ]);
  return { objects: i, info: o, pack: a, alternates: c, httpAlternates: u };
}
var ln = {
  relative_config_home: "the configuration home (CLAUDE_CONFIG_DIR) is not an absolute path",
  settings_moved:
    "where your own settings are found (CLAUDE_CONFIG_DIR, the HOME it defaults from, or the cowork settings switch) changed after Claude Code started: set it in the shell, not a settings file, and restart",
  inside_tree: "~/.claude/seed-admin lies inside this working tree or its repository",
};
function ii(e, n) {
  return e.some(({ value: r, origin: i }) => r === "reftable" && n(i));
}
var cn = ["alternates", "http-alternates"];
async function jUr(e) {
  if ((await de(k(e, "reftable"))) !== "absent") return "reftable";
  return (await pt(e)) ? "borrowed_objects" : null;
}
async function pt(e) {
  return (
    await Promise.all(
      cn.map(async (r) => {
        let i = await d9(e, ["objects", "info", r]);
        if (i !== "file") return i !== "absent";
        let o = await J(k(e, "objects", "info", r)).catch(() => null);
        return !(o !== null && o.isFile() && o.nlink === 1 && o.size === 0);
      }),
    )
  ).some(Boolean);
}
async function oi(e, n) {
  return (
    await Promise.all(
      ["heads", "tags", "remotes"].map(async (i) => {
        let o = await de(k(e, "refs", i));
        return (
          o === "absent" || o === "file" || (o === "directory" && (await _t(k(e, "refs", i), n)))
        );
      }),
    )
  ).every(Boolean);
}
async function _t(e, n) {
  let r = await si(e);
  if (r === null) return !1;
  return (
    n(r.length),
    (
      await Promise.all(
        r.map(async (o) => {
          let a = await de(o);
          return a === "file" || (a === "absent" && typeof o === "string")
            ? !0
            : a === "directory"
              ? _t(o, n)
              : !1;
        }),
      )
    ).every(Boolean)
  );
}
async function si(e) {
  try {
    if (typeof e === "string") {
      let r = await ye(e).catch((i) => (b(i) === "ENOENT" ? [] : null));
      if (r === null || !r.some(BUr)) return r?.map((i) => k(e, i)) ?? null;
    }
    let n = Buffer.concat([Buffer.from(e), Buffer.from(Q)]);
    return (await ye(e, { encoding: "buffer" })).map((r) => Buffer.concat([n, r]));
  } catch {
    return null;
  }
}
async function de(e) {
  try {
    let n = await J(e);
    return n.isDirectory() ? "directory" : n.isFile() && n.nlink === 1 ? "file" : "other";
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR" ? "absent" : "other";
  }
}
async function Hn(e) {
  try {
    let n = await J(k(e, ".git"), { bigint: !0 });
    return n.isDirectory()
      ? { kind: "directory", id: `${n.dev}:${n.ino}`, born: nat(n) }
      : { kind: "not_a_directory" };
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR"
      ? { kind: "not_a_directory" }
      : { kind: "unreadable", detail: d(n) };
  }
}
var ai = new Set([
  "core.autocrlf",
  "core.eol",
  "core.safecrlf",
  "core.symlinks",
  "core.filemode",
  "core.ignorecase",
  "core.precomposeunicode",
  "core.checkstat",
  "core.trustctime",
]);
function di(e) {
  return `"${e
    .replace(/[\\"]/g, (n) => `\\${n}`)
    .replace(/\n/g, "\\n")
    .replace(/\t/g, "\\t")
    .replace(/\x08/g, "\\b")}"`;
}
var Un = ["core.excludesfile", "core.attributesfile"];
function li(e) {
  let n = e.split("\x00"),
    r = Array.from({ length: Math.floor((n.length - 1) / 3) }, (a, c) => n.slice(3 * c, 3 * c + 3)),
    i = ([a]) => a === "global" || a === "system",
    o = r.findLast(i);
  return { origin: o?.[1], value: o?.[2], passedOver: r.some((a) => !i(a)) };
}
var ci = /^[^\u0000-\u001f\u007f]{1,4096}$/,
  Be = 268435456,
  yn = 64,
  jn = 1073741824;
async function GGs(e, n) {
  let r = await wt();
  if ("unusable" in r) return { kind: "failed", reason: "placement", detail: ln[r.unusable] };
  let { configHome: i, root: o } = r;
  if (
    [o, k(i, "seed-admin")].some(
      (c) => Kk(e.workTree, c) || Kk(e.enclosingTree, c) || Kk(e.gitDir, c),
    )
  )
    return { kind: "failed", reason: "placement", detail: ln.inside_tree };
  try {
    let c = await J(o).catch(() => null),
      u;
    if (
      c !== null &&
      c.isFile() &&
      c.size === 0 &&
      c.nlink === 1 &&
      (E() === "windows" || c.uid === process.getuid?.())
    )
      await _n(o, { force: !0 }).catch((m) => {
        u = m;
      });
    await an(o, { recursive: !0, mode: 448 }).catch((m) => {
      throw b(m) === "EEXIST" ? (u ?? m) : m;
    });
    let f = await vhe(o);
    if (!En(await J(o)))
      return {
        kind: "failed",
        reason: "home",
        home: i,
        detail: `${k(i, "seed-admin")} is not a plain directory of this user`,
      };
    return (
      await Tt(o, f, n),
      {
        kind: "made",
        dir: await wr(k(o, `claude-seed-admin-${process.pid}-${await Rt(process.pid, n)}-`)),
        root: o,
        configHome: i,
      }
    );
  } catch (c) {
    let u = b(c);
    return bt(c, i, o)
      ? {
          kind: "failed",
          reason: "home",
          home: i,
          detail: d(c),
          ...(u !== void 0 && { errno: u }),
          thrown: c,
        }
      : {
          kind: "failed",
          reason: "other",
          detail: d(c),
          ...(u !== void 0 && { errno: u }),
          thrown: c,
        };
  }
}
async function wt() {
  let e = ot();
  if (!K(e)) return { unusable: "relative_config_home" };
  if (JGr(lNt) !== void 0) return { unusable: "settings_moved" };
  return { configHome: e, root: k(await pe(e).catch(() => e), "seed-admin") };
}
function En(e) {
  return (
    e.isDirectory() &&
    (E() === "windows" || ((e.uid === process.getuid?.() || e.uid === 0) && (e.mode & 18) === 0))
  );
}
async function Iql() {
  let e = { removed: 0, errors: 0, held: 0, refused: "no" },
    n = (c, u) => (
      t(`[builderGit] seed-admin is not swept: ${u}`, { level: "warn" }), { ...e, refused: c }
    ),
    r = await wt();
  if ("unusable" in r) return n(r.unusable, ln[r.unusable]);
  let i = await vhe(r.root),
    o = await J(r.root).catch((c) => ({ error: c }));
  if ("error" in o) {
    let c = b(o.error);
    if (c === "ENOENT" || c === "ENOTDIR") return e;
    return (
      t(`[builderGit] sweeping ${r.root}: could not examine it (${c ?? d(o.error)})`, {
        level: "warn",
      }),
      { ...e, errors: 1 }
    );
  }
  if (o.isFile()) return e;
  let a = Ui(k(r.configHome, "seed-admin"), r.configHome);
  if (a !== null) return n("inside_tree", `a git checkout (${a}) holds ${r.root}`);
  return En(o)
    ? { ...(await Tt(r.root, i, () => e7t(void 0, void 0))), refused: "no" }
    : n("shared_directory", `${r.root} is a link, or another user owns it or can write to it`);
}
async function Mql(e, n, r, i = oGe(), o = "linked") {
  let a = (v) => gv(e, v, { hardened: !0, layout: n, signal: r, probes: i }),
    c = (await ye(n.gitDir).catch(() => [])).filter((v) => yi.test(v)),
    u = bi(n, c),
    [f] = await ki(n, u);
  if (f !== void 0) return ie(f.why, f.cause);
  if (n.attributeSetting === void 0) return ie("the layout records no attribute settings", "other");
  let g = Sra(o3(void 0)) ?? n.attributeSetting;
  if (g !== null)
    return {
      kind: "failed",
      reason: "placement",
      cause: "attribute_source",
      source: g,
      detail: hi(g),
      [Symbol.asyncDispose]: async () => {},
    };
  let m = async () =>
      XGr(
        await I3e(k(n.gitDir, "HEAD")).catch(() => {
          return;
        }),
      ),
    h = await m(),
    [w, _, x, ...N] = await Promise.all([
      a(["rev-parse", "--show-object-format"]),
      a([
        "config",
        "-z",
        "--show-origin",
        "--no-includes",
        "--file",
        k(n.commonDir, "config"),
        "--list",
      ]),
      a([
        "for-each-ref",
        "--format=%(objectname) %(refname) %(symref)",
        "refs/heads/",
        "refs/tags/",
        "refs/remotes/",
      ]),
      ...Un.map((v) =>
        a([
          "config",
          "-z",
          "--includes",
          "--show-scope",
          "--show-origin",
          "--type=path",
          "--get-all",
          v,
        ]),
      ),
    ]),
    I = w.code === 0 ? w.stdout.trim() : "";
  if (I !== "sha1" && I !== "sha256") return ie("could not read the object format", "config");
  if (x.code !== 0)
    return ie(
      `could not list the refs (${fe(n, k(n.commonDir, "packed-refs"))} or a file under ${fe(n, k(n.commonDir, "refs"))} is unreadable or broken)`,
      "refs",
    );
  let { carried: P, symbolic: j } = wi(x.stdout);
  if (P.includes("\uFFFD"))
    return ie(
      `a branch or tag name in ${fe(n, k(n.commonDir, "packed-refs"))} or under ${fe(n, k(n.commonDir, "refs"))} is not valid UTF-8`,
      "refs",
    );
  let R = (await de(k(n.commonDir, "config"))) !== "absent";
  if (_.code !== 0 && R) return ie("could not read the repository configuration", "config");
  let O = n.checkout === "linked" ? !1 : await No(e, n, r, i);
  if (O === null) return ie("could not read extensions.worktreeConfig", "config");
  let G = O
    ? await a([
        "config",
        "-z",
        "--show-origin",
        "--no-includes",
        "--file",
        k(n.gitDir, "config.worktree"),
        "--list",
      ])
    : null;
  if (G !== null && G.code !== 0 && (await de(k(n.gitDir, "config.worktree"))) !== "absent")
    return ie("could not read the per-worktree configuration", "config");
  let B = [...(_.code === 0 ? $e(_.stdout) : []), ...(G?.code === 0 ? $e(G.stdout) : [])].filter(
    ({ key: v }) => ai.has(v),
  );
  if (N.some((v) => v.code !== 0 && v.exitCode !== 1))
    return ie(
      "could not read the core.excludesFile or core.attributesFile setting from this checkout's git configuration",
      "config",
    );
  let M = Un.flatMap((v, ee) => {
    let te = N[ee];
    if (te === void 0 || te.code !== 0) return [];
    let { origin: le, value: z, passedOver: re } = li(te.stdout);
    if (re)
      t(
        `[builderGit] ${v} from the repository, a worktree or the command line is ignored under the private git directory: only the user's or the system's own value applies there`,
      );
    return le?.startsWith("file:") === !0 &&
      z !== void 0 &&
      K(z) &&
      ci.test(z) &&
      !z.includes("\uFFFD")
      ? [{ key: v, value: z }]
      : [];
  });
  if (
    h === null ||
    !(
      /^ref: refs\/heads\/[^\u0000-\u0020\u007f]+$/.test(h) ||
      /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/.test(h)
    )
  )
    return ie(Ti(n), "head");
  if (j.has(h.replace(/^ref: /, ""))) return ie(Ri, "symbolic_head");
  if (
    h.startsWith("ref: ") &&
    !P.includes(` ${h.slice(5)}
`) &&
    (await m()) !== h
  )
    return ie(
      `${fe(n, k(n.gitDir, "HEAD"))} changed while the branches were being read: most likely a branch was switched, renamed or deleted meanwhile`,
      "other",
    );
  if (c.length > yn) return ie(Ei(n), "shared_index");
  if (
    (
      await Promise.all(
        c.map((v) =>
          J(k(n.gitDir, v)).then(
            (ee) => (ee.isFile() ? ee.size : 0),
            () => 0,
          ),
        ),
      )
    ).reduce((v, ee) => v + ee, 0) > jn
  )
    return ie(
      `the split-index files (sharedindex.*) in ${fe(n, n.gitDir)} are too large to copy`,
      "shared_index",
    );
  let D = E() === "windows" ? "junction" : void 0,
    T = Y(n.commonDir),
    H = GEn(n),
    X = () => e7t(H === void 0 ? void 0 : Ae(H), i.screenMemo),
    q = await GGs({ workTree: n.workTree, gitDir: n.gitDir, enclosingTree: T }, X);
  if (q.kind === "failed")
    return q.reason === "home" ? qn(q.detail, q.home) : ie(q.detail, q.reason);
  let { root: ge, configHome: A } = q,
    V = q.dir;
  try {
    let v = { left: jn + 2 * Be },
      ee = Promise.allSettled(
        u.map(([Z, oe, ce]) => zGs(k(Z, oe), k(V, oe), v, fe(n, k(Z, oe)), ce)),
      ),
      te = Promise.allSettled([
        nn(
          k(V, "config"),
          [
            "[core]",
            `	repositoryformatversion = ${I === "sha256" ? 1 : 0}`,
            "\tbare = false",
            "\tlogallrefupdates = false",
            "[gc]",
            "\tauto = 0",
            "\tautodetach = false",
            "\tpruneexpire = never",
            "[maintenance]",
            "\tauto = false",
            "[core]",
            ...B.map(
              ({ key: Z, value: oe, valueless: ce }) =>
                `	${Z.slice(5)}${ce ? "" : ` = ${di(oe)}`}`,
            ),
            ...M.map(
              ({ key: Z, value: oe }) =>
                `	${Z.slice(5)} = "${oe.replace(/[\\"]/g, (ce) => `\\${ce}`)}"`,
            ),
            "\tlongpaths = true",
            ...(I === "sha256" ? ["[extensions]", "\tobjectformat = sha256"] : []),
            "",
          ].join(`
`),
          { flag: "wx", mode: 384 },
        ),
        nn(
          k(V, "HEAD"),
          h +
            `
`,
          { flag: "wx", mode: 384 },
        ),
        bn
          .filter((Z) => Z !== "objects" || o !== "own")
          .reduce((Z, oe) => Z.then(() => Er(k(n.commonDir, oe), k(V, oe), D)), Promise.resolve()),
        ...(o === "own" ? [an(k(V, "objects"), { mode: 448 })] : []),
        an(k(V, "refs"), { mode: 448 }),
        nn(k(V, "packed-refs"), P, { flag: "wx", mode: 384 }),
      ]).then((Z) => {
        let oe = Z.find((ce) => ce.status === "rejected");
        return oe === void 0 ? null : { error: oe.reason };
      }),
      le = await ee,
      z = le.flatMap((Z) => (Z.status === "fulfilled" && Z.value !== null ? [Z.value] : []))[0];
    if (z !== void 0) return (await te, await Ie(V), ie(z.why, z.cause));
    let re = le.find((Z) => Z.status === "rejected");
    if (re !== void 0) throw (await te, re.reason);
    let he = await te;
    if (he !== null) {
      if (!_i.includes(b(he.error) ?? "") || !bt(he.error, A, ge)) throw he.error;
      return (await Ie(V), qn(d(he.error), A));
    }
    if (r?.aborted) throw Error("aborted");
    let we = V,
      Oe = async () => {
        await Ie(we);
      };
    return {
      kind: "made",
      path: we,
      ...(o === "own" && { borrowedObjects: k(n.commonDir, "objects") }),
      dispose: Oe,
      [Symbol.asyncDispose]: Oe,
    };
  } catch (v) {
    if (V !== null) await Ie(V);
    return ie(
      `${Co(d(v))} \u2014 while writing under ${k(A, "seed-admin")}, where the copies take up to 1.5 GiB`,
      "other",
    );
  }
}
var ui = ["core.attributesfile", "attr.tree"];
function un({ key: e }) {
  return ui.includes(e.toLowerCase());
}
function yt({ key: e }) {
  return e.toLowerCase() === "core.ignorecase";
}
var fi = ["GIT_CONFIG_GLOBAL", "GIT_CONFIG_SYSTEM", "XDG_CONFIG_HOME", "HOME"];
function gi(e, n, r, i) {
  let o = (m) => (E() === "windows" ? m.replaceAll("\\", "/").toLowerCase() : m),
    a = (m) => r.map(o).includes(o(Te(m.origin, i.workTree) ?? "")),
    c = (m) => m.key.toLowerCase() === "core.attributesfile" && a(m) && mi(m.value),
    u = n.find((m) => un(m) || yt(m)),
    f = u ?? e.find((m) => un(m) && !c(m));
  if (f === void 0) return null;
  let g = f.key.toLowerCase();
  return {
    ...(u === void 0 && g === "core.attributesfile" && a(f) && { relative: !0 }),
    ...(g === "attr.tree"
      ? { kind: "attr_tree", setting: "attr.tree" }
      : g === "core.ignorecase"
        ? { kind: "ignore_case", setting: "core.ignoreCase" }
        : { kind: "attributes_file", setting: "core.attributesFile" }),
    where: fe(i, Te(f.origin, i.workTree) ?? f.origin),
  };
}
function Sra(e) {
  if (Si(e, "GIT_ATTR_SOURCE") !== void 0)
    return { kind: "attr_source_env", setting: "GIT_ATTR_SOURCE" };
  let n = ["GIT_CONFIG_COUNT", "GIT_CONFIG_PARAMETERS"].find((g) => {
    let m = In({
      ...e,
      [g === "GIT_CONFIG_COUNT" ? "GIT_CONFIG_PARAMETERS" : "GIT_CONFIG_COUNT"]: void 0,
    });
    return (
      m === null || m.some(({ key: h }) => Gt(h.toLowerCase()) || un({ key: h }) || yt({ key: h }))
    );
  });
  if (n !== void 0) return { kind: "env_config", setting: n };
  let r = E() === "windows",
    i = (g) => g !== void 0 && g !== "" && !Et(g, r),
    o = fi.find((g) => i(Si(e, g))),
    a = Si(e, "HOME") ? void 0 : wqs(e).find(i),
    c =
      a === void 0
        ? void 0
        : a === `${Si(e, "HOMEDRIVE")}${Si(e, "HOMEPATH")}`
          ? "HOMEPATH"
          : "USERPROFILE",
    u = r && i(Si(e, "PROGRAMDATA")) ? "PROGRAMDATA" : void 0,
    f = o ?? c ?? u;
  return f === void 0 ? null : { kind: "config_location", setting: f };
}
function Et(e, n) {
  return n ? /^(?:[A-Za-z]:[\\/]|[\\/]{2})/.test(e) : K(e);
}
function mi(e) {
  return e === "" || /^~[^/]*\//.test(e) || Et(e, E() === "windows");
}
function hi({ kind: e, setting: n, where: r }) {
  return e === "config_location"
    ? `${n} is a relative path, which git under the private git directory resolves from another directory`
    : `${n} is set in ${r ?? "Claude Code\u2019s environment"}, which git does not read the same way under the private git directory`;
}
function aSt(e) {
  return e === void 0 ? {} : { GIT_INDEX_FILE: e };
}
function lSt(e) {
  return e === void 0 ? [] : ["-c", "core.splitIndex=false", "-c", "diff.autoRefreshIndex=true"];
}
async function Dql(e, n, r = oGe()) {
  let i = await gv(e, ["rev-parse", "--absolute-git-dir", "--git-common-dir"], {
      hardened: !1,
      signal: n,
    }),
    [o, a] = i.stdout.split(`
`);
  if (i.code !== 0 || o === void 0 || !K(o) || a === void 0)
    return { kind: "failed", cause: "git_dir", detail: "git could not say where its directory is" };
  let c = Le(e, a),
    u = await GGs({ workTree: e, gitDir: o, enclosingTree: Y(c) }, () => e7t(void 0, r.screenMemo));
  if (u.kind === "failed")
    return u.reason === "home"
      ? { kind: "failed", cause: "home", detail: u.detail, home: u.home }
      : { kind: "failed", cause: u.reason, detail: u.detail };
  let f = () => _n(u.dir, { recursive: !0, force: !0 }).catch(() => {});
  try {
    let g = await zGs(k(o, "index"), k(u.dir, "index"), { left: Be }, k(o, "index"), "index");
    if (g !== null) return (await f(), { kind: "failed", cause: "index", detail: g.why });
    let m = k(u.dir, "index"),
      h = await gv(e, ["-c", "core.splitIndex=false", "update-index", "--no-split-index"], {
        hardened: !1,
        signal: n,
        env: { GIT_INDEX_FILE: m },
      });
    if (h.code !== 0)
      return (
        await f(),
        {
          kind: "failed",
          cause: "index",
          detail: `git could not rewrite the copy as one file: ${Co(h.stderr)}`,
        }
      );
    return { kind: "made", indexFile: m, dispose: f };
  } catch (g) {
    return (await f(), { kind: "failed", cause: "index", detail: Co(d(g)) });
  }
}
async function Lql(e, n, r) {
  let i = (f) =>
      gv(e, [...lSt(n), "write-tree", "--missing-ok", ...f], {
        hardened: !1,
        signal: r,
        env: aSt(n),
      }),
    o = await J(n, { bigint: !0 }).catch((f) =>
      b(f) === "ENOENT" ? "absent" : { unexamined: b(f) ?? d(f) },
    );
  if (o !== "absent" && "unexamined" in o)
    return {
      kind: "failed",
      detail: `that copy could not be examined before its cached tree was rebuilt (${Co(o.unexamined)})`,
    };
  let a = await i(["--ignore-cache-tree"]);
  if (a.code !== 0)
    return {
      kind: "failed",
      detail: `git could not build a tree from it (${Co(a.stderr.trim())}) \u2014 an unfinished merge, with unmerged entries, does that: finish or abort it first`,
    };
  let c = await J(n, { bigint: !0 }).catch(() => null);
  if (c === null || (o !== "absent" && c.ino === o.ino))
    return {
      kind: "failed",
      detail: "its cached tree, rebuilt from its entries, could not be written back into the copy",
    };
  let u = await i([]);
  return u.code === 0 && u.stdout.trim() === a.stdout.trim()
    ? { kind: "honest", tree: a.stdout.trim() }
    : {
        kind: "failed",
        detail: "its cached tree could not be replaced by the one its entries give",
      };
}
var pi = [
    "EACCES",
    "EPERM",
    "EROFS",
    "EEXIST",
    "ENOTDIR",
    "ELOOP",
    "ENAMETOOLONG",
    "EOPNOTSUPP",
    "ENOTSUP",
  ],
  _i = ["EACCES", "EPERM", "EROFS", "EOPNOTSUPP", "ENOTSUP"];
function bt(e, n, r) {
  let i = b(e),
    o =
      typeof e !== "object" || e === null
        ? void 0
        : "dest" in e && typeof e.dest === "string"
          ? e.dest
          : "path" in e
            ? e.path
            : void 0;
  return i !== void 0 && pi.includes(i) && typeof o === "string" && (Kk(n, o) || Kk(Y(r), o));
}
function fe(e, n) {
  let r = Kk(e.workTree, n) ? dn(e.workTree, n) : n;
  return r.length > 160 ? `\u2026${Sl(r, 159)}` : r;
}
function wi(e) {
  let n = e
    .split(`
`)
    .flatMap((r) => {
      let [, i, o, a] =
        /^([0-9a-f]{40}(?:[0-9a-f]{24})?) (refs\/[^\u0000-\u0020\u007f]+) (.*)$/s.exec(r) ?? [];
      return i === void 0 || o === void 0 ? [] : [{ id: i, name: o, target: a }];
    });
  return {
    carried: n
      .filter(({ target: r }) => r === "")
      .map(
        ({ id: r, name: i }) => `${r} ${i}
`,
      )
      .join(""),
    symbolic: new Set(n.filter(({ target: r }) => r !== "").map(({ name: r }) => r)),
  };
}
var kt = (e, n) => Re(k(e, n), vf());
async function St(e, n, r, i, o = Be) {
  let a = (g, m) => ({
    why: `${n} ${g}`,
    cause:
      m === "replaced"
        ? "other"
        : r === "index"
          ? `index_${m}`
          : r === "shared_index"
            ? m === "too_large"
              ? "shared_index_too_large"
              : r
            : m === "link" || m === "second_name"
              ? `shallow_${m}`
              : "shallow_other",
  });
  if (E() === "windows") {
    let g = await J(e).catch(() => null);
    if (g !== null && !g.isFile())
      return g.isSymbolicLink()
        ? a("is a symbolic link", "link")
        : a("is not a regular file", "other");
  }
  let c;
  try {
    c = await i(Y(e), ke(e));
  } catch (g) {
    let m = b(g);
    if (m === "ENOENT") return null;
    return m === "ELOOP" || m === "EMLINK"
      ? a("is a symbolic link", "link")
      : a(`cannot be opened (${m ?? "no error code"})`, "other");
  }
  let u = await c.stat().catch(() => null),
    f =
      u === null || !u.isFile()
        ? a("is not a regular file", "other")
        : u.nlink > 1
          ? a("has a second name (a hard link)", "second_name")
          : u.nlink !== 1
            ? a("changed while it was read", "replaced")
            : u.size > o
              ? a(
                  `is larger than ${Math.floor(o / 1048576)} MiB, the most that is copied`,
                  "too_large",
                )
              : null;
  if (f !== null || u === null) return (await c.close(), f);
  return { source: c, entry: u };
}
var yi = /^sharedindex\.[0-9a-f]{40,64}$/;
function Ei(e) {
  return `more than ${yn} split-index files (sharedindex.*) stand in ${fe(e, e.gitDir)}`;
}
function bi(e, n) {
  return [
    [e.gitDir, "index", "index"],
    [e.commonDir, "shallow", "shallow"],
    ...n.slice(0, yn).map((r) => [e.gitDir, r, "shared_index"]),
  ];
}
async function ki(e, n, r = kt) {
  return (
    await Promise.all(
      n.map(async ([o, a, c]) => {
        let u = await St(k(o, a), fe(e, k(o, a)), c, r);
        if (u !== null && "source" in u) return (await u.source.close(), null);
        return u;
      }),
    )
  ).filter((o) => o !== null);
}
function Ti(e) {
  return `${fe(e, k(e.gitDir, "HEAD"))} is not a branch or an object id`;
}
var Ri =
  "it is checked out under a symbolic ref (a second name for another ref), and a branch is taken by its own name only";
async function zGs(e, n, r, i, o, a = Be) {
  let c = await St(e, i, o, kt, a);
  if (c === null || !("source" in c)) return c;
  let { source: u, entry: f } = c;
  try {
    if (((r.left -= f.size), r.left < 0))
      return {
        why: `${i} and the other files to copy grew past 1.5 GiB`,
        cause: o === "index" ? "index_too_large" : o === "shared_index" ? o : "shallow_other",
      };
    let g = await Re(n, "wx", 384);
    try {
      let m = Buffer.allocUnsafe(1048576),
        h = 0;
      while (h < f.size) {
        let { bytesRead: N } = await u.read(m, 0, Math.min(m.length, f.size - h), h);
        if (N === 0) break;
        await g.write(m, 0, N), (h += N);
      }
      let w = new Date(),
        _ = f.mtime.getTime(),
        x = _ >= 1000 && _ <= w.getTime() ? f.mtime : w;
      await g.utimes(x, x);
    } finally {
      await g.close();
    }
    return null;
  } finally {
    await u.close();
  }
}
var bn = ["info", "objects"];
async function Wn(e) {
  try {
    return await dC(e);
  } catch (n) {
    if (
      E() === "windows" ||
      !(await J(e).then(
        (r) => r.isDirectory(),
        () => !1,
      ))
    )
      throw n;
    return "directory";
  }
}
async function Ie(e, n = bn) {
  try {
    if ((await Wn(e)) !== "directory") return !0;
    let r = await n
      .toReversed()
      .reduce(
        (i, o) =>
          i.then(async () => {
            if (o === "objects") await Wn(k(e, o));
            else if ((await dC(k(e, o))) === "directory")
              throw Error("info is a non-empty directory, not a link");
          }),
        Promise.resolve(),
      )
      .then(
        () => null,
        (i) => ({ reason: i }),
      );
    if (r !== null)
      throw (
        await Promise.allSettled(
          (await ye(e)).filter((i) => !n.some((o) => o === i)).map((i) => dC(k(e, i))),
        ),
        r.reason
      );
    return (await _n(e, { recursive: !0, force: !0 }), !0);
  } catch (r) {
    return (
      t(`[builderGit] a private git directory is left in place (${b(r) ?? d(r)}): ${e}`, {
        level: "warn",
      }),
      !1
    );
  }
}
var Oi = 3600000;
async function Tt(e, n, r) {
  let i = Date.now(),
    o = async () => n !== null && (await vhe(e)) === n && En(await J(e)),
    a = async (m) => {
      let h = /^claude-seed-admin-([0-9]+)-([0-9a-z]*)-/.exec(m);
      if (h === null && !m.startsWith("claude-seed-stage-")) return "kept";
      let w = k(e, m);
      if (i - (await J(w)).mtimeMs < Oi) return "kept";
      if (h !== null && Ii(Number(h[1]))) {
        let _ = h[2] ?? "",
          x = _ === "" ? "" : await Rt(Number(h[1]), r);
        if (x === "" || odt(_, x)) return "held";
      }
      if (!(await o())) throw Error("seed-admin is no longer the directory that was checked");
      return (await Ie(w, h === null ? [] : bn)) ? "removed" : "failed";
    },
    c = (m, h) => (
      t(`[builderGit] sweeping ${e}: could not examine ${m} (${b(h) ?? d(h)})`, { level: "warn" }),
      "failed"
    ),
    u = await ye(e).catch((m) => c("the list of its entries", m));
  if (u === "failed") return { removed: 0, errors: 1, held: 0 };
  let f = await Promise.all(
      u.map((m) => a(m).catch((h) => (b(h) === "ENOENT" ? "kept" : c(m, h)))),
    ),
    g = U(f, (m) => m === "removed");
  if (g > 0) t(`[builderGit] removed ${g} folder(s) that killed builds left under ${e}`);
  return { removed: g, errors: U(f, (m) => m === "failed"), held: U(f, (m) => m === "held") };
}
function Ii(e) {
  try {
    return (process.kill(e, 0), !0);
  } catch (n) {
    return b(n) === "EPERM";
  }
}
async function Rt(e, n) {
  return ((await Qp(e, { env: n() })) ?? "")
    .replace(/[^0-9a-z]/gi, "")
    .toLowerCase()
    .slice(0, 24);
}
var se = Symbol("in-tree settings unreadable"),
  Ci = "",
  He =
    "this checkout's .claude/settings.json or .claude/settings.local.json cannot be read or parsed: fix or remove it (see /status), then retry \u2014 what it may grant a bound session is unknown, so no git runs";
function Ae(e) {
  let n = Qe(e.tree);
  return n === "unreadable" ? se : $i([...e.roots, ...n], e.tree);
}
function e7t(e, n, r = xe(Se())) {
  return o3(e === void 0 || e === se || n === void 0 ? e : Li(n, e), n, r);
}
function Ot(e) {
  let n = It(e);
  return n.OPENSSL_CONF_INCLUDE === void 0 ? e : { ...e, ...n };
}
function It(e) {
  let n = Si(e, "OPENSSL_CONF");
  return n === void 0 || !K(n) || Si(e, "OPENSSL_CONF_INCLUDE") !== void 0
    ? {}
    : { OPENSSL_CONF_INCLUDE: Y(n) };
}
function Pi(e) {
  let n = Object.keys(e).filter((r) =>
    E() === "windows" ? r.toUpperCase() === "PATH" : r === "PATH",
  );
  return { ...e, ...Object.fromEntries(n.map((r) => [r, e[r] === void 0 ? void 0 : wut(e[r])])) };
}
function o3(e, n, r = Se()) {
  let i = Pi(Ot(r));
  if (e === void 0) return i;
  let o = Object.keys(i).filter((S) =>
      E() === "windows" ? S.toUpperCase() === "PATH" : S === "PATH",
    ),
    a = Object.keys(i).flatMap((S) => {
      let D = E() === "windows" ? xxe.find((T) => T === S.toUpperCase()) : xxe.find((T) => T === S);
      return D === void 0 ? [] : [[S, D]];
    }),
    c = new Set(a.map(([S]) => S)),
    u = Object.keys(i).filter(
      (S) => !c.has(S) && c$e(S) && S.toUpperCase() !== "GIT_CONFIG_NOSYSTEM",
    ),
    f = u.map((S) => [S, nbd(S)]),
    g = f.flatMap(([S, D]) => (D === null ? [] : [[S, D]])),
    m = f.flatMap(([S, D]) => (D === null ? [S] : [])),
    h = new Set(u),
    w = Object.keys(i).filter(
      (S) =>
        !c.has(S) &&
        !h.has(S) &&
        (E() === "windows" ? S.toUpperCase() !== "PATH" : S !== "PATH") &&
        nrn(S),
    );
  if (e === se)
    return {
      ...hn(i, [...a.map(([S]) => S), ...w, ...u]),
      PATH: "",
      ...Object.fromEntries(o.map((S) => [S, ""])),
      ...Kn(i),
    };
  let _ = y(e),
    x = (S, D, T, H) => {
      if (S === void 0) return H();
      let X = y([D, T]) + _,
        q = S.get(X);
      if (q !== void 0) return q;
      let ge = H();
      return (S.set(X, ge), ge);
    },
    N = Lt(e),
    I = Eo(Si(i, "PATHEXT")),
    P = new Map(),
    j = (S, D) =>
      !K(S) ||
      qGr(D, S) ||
      x(n?.loaders, `loader:${D}`, S, () =>
        D === "GIT_EXEC_PATH"
          ? Bt(S, N, P)
          : D === "DEVELOPER_DIR"
            ? ko(S, N, P)
            : Fi.includes(D)
              ? _e(S, N, P)
              : pn(S, N, [], P),
      ),
    R = a.flatMap(([S, D]) => {
      let T = i[S];
      if (T === void 0 || T === "") return [];
      let H = VGr(D, T, E() === "windows").map((q) => uMe(q)),
        X = H.filter((q) => !j(q, D));
      if (X.length === H.length) return [];
      return Di.includes(D) ? [[S, null]] : [[S, X.length === 0 ? null : X.join(Ai)]];
    }),
    O = g.flatMap(([S, D]) => {
      let T = i[S];
      if (T === void 0) return [];
      let H = uMe(T);
      return !(
        (E() !== "windows" &&
          H === "/dev/null" &&
          !N("/dev") &&
          We(H)?.isCharacterDevice() === !0) ||
        (T === "" && ["GIT_CONFIG_GLOBAL", "GIT_CONFIG_SYSTEM"].includes(S.toUpperCase()))
      ) &&
        (!K(H) ||
          x(n?.loaders, `codepath:${S}`, H, () => (D === "file" ? _e(H, N, P) : pn(H, N, [], P))))
        ? [S]
        : [];
    }),
    G = R.flatMap(([S, D]) => (D === null ? [S] : [])),
    B = G.some((S) => S.toUpperCase() === "OPENSSL_CONF_INCLUDE")
      ? Object.keys(i).filter((S) => S.toUpperCase() === "OPENSSL_CONF")
      : [],
    M = [...G, ...w, ...m, ...O, ...B];
  return {
    ...(M.length === 0 ? i : hn(i, M)),
    ...Object.fromEntries(R.filter((S) => S[1] !== null)),
    ...Kn(i),
    ...Object.fromEntries(
      o.map((S) => [S, x(n?.paths, `path:${I.join(";")}`, i[S] ?? "", () => _o(i[S] ?? "", e, I))]),
    ),
  };
}
var Ai = Fe;
function vi() {
  let e = E() === "windows" ? Si(o3(void 0), "SystemRoot") : void 0;
  return e !== void 0 && /^[A-Za-z]:[\\/]/.test(e)
    ? `${e.slice(0, 2)}${Q}`
    : Me(process.execPath).root || Q;
}
function Ue({ file: e, startsOutside: n }, r, { dir: i, env: o }) {
  if (!n) return { file: e, args: [...r], cwd: i, env: o };
  let a = Object.keys(o).filter((c) => /^(?:OLD)?PWD$/i.test(c));
  return { file: e, args: ["-C", Le(i), ...r], cwd: vi(), env: hn(o, a) };
}
function OXn(e, n, { dir: r, env: i, ...o }) {
  return ujt(Ue(e, n, { dir: r, env: i }), o);
}
function xi(e) {
  return e.exitCode === 128 && /^fatal: cannot change to '/m.test(O3e(e));
}
var Gi = k(Rr, "no-classpath");
function Kn(e) {
  let n = Object.keys(e).filter((i) => i.toUpperCase() === "CLASSPATH"),
    r = E() === "windows" && n.length > 0 ? n : C(["CLASSPATH", ...n]);
  return Object.fromEntries(r.map((i) => [i, Gi]));
}
var Di = [
    "GIT_EXEC_PATH",
    "DEVELOPER_DIR",
    "GIT_TEXTDOMAINDIR",
    "OPENSSL_CONF_INCLUDE",
    "OPENSSL_MODULES",
    "OPENSSL_ENGINES",
  ],
  Fi = ["LD_PRELOAD", "LD_AUDIT", "DYLD_INSERT_LIBRARIES", "NLSPATH", "OPENSSL_CONF"];
function kn(e) {
  let n = (r, i) => {
    let o = Si(e, r);
    return o !== void 0 && o !== "" ? o : i;
  };
  return {
    GIT_TRACE2: n("GIT_TRACE2", "0"),
    GIT_TRACE2_EVENT: n("GIT_TRACE2_EVENT", "0"),
    GIT_TRACE2_PERF: n("GIT_TRACE2_PERF", "0"),
    GIT_TRACE2_ENV_VARS: n("GIT_TRACE2_ENV_VARS", Yn),
    GIT_TRACE2_CONFIG_PARAMS: n("GIT_TRACE2_CONFIG_PARAMS", Yn),
    GIT_TRACE2_MAX_FILES: n("GIT_TRACE2_MAX_FILES", "0"),
  };
}
var Yn = "-";
function Sn(e) {
  let n = Si(e, "GIT_CONFIG_GLOBAL"),
    r = Si(e, "GIT_CONFIG_SYSTEM");
  return {
    ...(n !== void 0 && { GIT_CONFIG_GLOBAL: n }),
    ...(r !== void 0 && { GIT_CONFIG_SYSTEM: r }),
  };
}
function nGe() {
  let e = Se(),
    n = Si(e, "CLAUDE_CODE_TMPDIR");
  if (n !== void 0 && n !== "") return n;
  let r = E();
  if (r === "windows") {
    let o = Si(e, "TEMP") ?? Si(e, "TMP");
    return o !== void 0 && o !== "" ? o : Ir();
  }
  let i = r === "macos" ? void 0 : (Si(e, "TMPDIR") ?? Si(e, "TMP") ?? Si(e, "TEMP"));
  return i !== void 0 && i !== "" ? (i.length > 1 && i.endsWith("/") ? i.slice(0, -1) : i) : "/tmp";
}
function Se() {
  let e = Wc();
  if (e === void 0) return process.env;
  let n = kWo();
  if (E() !== "windows") return { ...e, ...n };
  let r = new Set(Object.keys(n).map((i) => i.toUpperCase()));
  return { ...io(e, (i, o) => !r.has(o.toUpperCase())), ...n };
}
function Ct(e) {
  let n = GEn(e);
  return n === void 0 ? void 0 : Ae(n);
}
function Hql(e, n) {
  let r = Ct(e);
  if (r === void 0) return;
  let i = o3(void 0),
    o = e7t(r === se ? [] : r, n);
  return Wua.find(
    (a) =>
      Si(i, a) !== void 0 &&
      Si(o, a) !== Si(i, a) &&
      !(a === "GIT_CONFIG_SYSTEM" && SWo(Si(i, "GIT_CONFIG_NOSYSTEM"))),
  );
}
function GEn(e) {
  return e.bound === !0
    ? { ...Pt(e.workTree, e), ...(e.startsInProject && { startsInProject: !0 }) }
    : void 0;
}
function Tn(e, n) {
  return Ae(Pt(e, n));
}
function KGs(e = !0) {
  return { roots: new Set(), keepsVolumes: e, paths: new Map(), loaders: new Map() };
}
function Li(e, n) {
  let r = Nt.get(n) ?? new Set(),
    i = n.filter((o) => r.has(o) || (!e.keepsVolumes && Rn(o)));
  for (let o of n) if (!i.includes(o)) e.roots.add(o);
  return C([...e.roots, ...i]);
}
function Rn(e) {
  return e === Me(e).root;
}
function Pt(e, n) {
  let r = n?.workTree ?? e;
  return { tree: r, roots: At(r, [...KUo(r), ...(n === void 0 ? [] : [zEn(n.commonDir)])]) };
}
function $i(e, n) {
  let r = new Set(),
    i = new Set(),
    o = (u, f) => {
      let g = Mi(u, f, n);
      for (let m of g) r.add(m);
      return g;
    },
    a = C([
      ...e.filter((u) => !wWo(u, 0)),
      ...C(e).flatMap((u) => {
        if (wWo(u, 0)) return o(u, { spelling: u, verdict: "opaque" });
        let f = YGr(eZn(u, n), n, HGe());
        if (f.verdict !== "local") return o(u, f);
        let g = ue(f.spelling, n);
        if (g === null) return o(u, { ...f, verdict: "opaque" });
        return (i.add(g), [g]);
      }),
    ]),
    c = [...r].filter((u) => !e.includes(u) && !i.has(u));
  if (c.length > 0) Nt.set(a, new Set(c));
  return a;
}
var Nt = new WeakMap();
function Mi(e, n, r) {
  return (
    t(
      `[builderGit] reach root ${Cc(e, 256)} cannot be vouched for (${n.verdict}): counted as every volume`,
      { level: "warn" },
    ),
    bwt(n.verdict === "foreign" ? { ...n, verdict: "opaque" } : n, r)
  );
}
function Bi(e, n) {
  return Ae({ tree: e, roots: At(e, n) });
}
function At(e, n) {
  return C([e, ...n, ...Hi(e), ...zua(), ...jUo(e)]);
}
function Hi(e) {
  let n = je(e);
  return n.length === 0 ? [] : C([...n, Ee()].filter(K));
}
function zEn(e) {
  return ke(e).toLowerCase() === ".git" ? Y(e) : e;
}
function KUo(e) {
  let n = ue(Ee(), e) ?? Ee(),
    r = (i) => {
      let o = Y(i);
      return o === i || Kk(o, n) ? [] : [o, ...r(o)];
    };
  return r(e).filter(On);
}
function VGs(e) {
  return je(e).find((n) => Kk(n, e) && !Kk(e, n)) ?? null;
}
function je(e) {
  let n = Ee();
  return n === "" ? [] : vt(n, e);
}
function WUr(e) {
  return je(e)[0] ?? null;
}
function GUr(e, n) {
  let r = Ee();
  if (r === "") return "elsewhere";
  let i = ue(r, n) ?? r;
  return i === e || r === e ? "home" : Kk(e, i) || Kk(e, r) ? "above_home" : "elsewhere";
}
function vt(e, n) {
  let r = ue(e, n) ?? e;
  return C([...(K(r) ? fn(r) : []), ...(K(e) ? fn(e) : [])])
    .filter(xt)
    .filter(On)
    .sort((o, a) => o.split(Q).length - a.split(Q).length);
}
function Ui(e, n) {
  return vt(e, n).at(-1) ?? null;
}
function fn(e, n = ji) {
  let r = Y(e);
  return r === e || n === 0 ? [e] : [e, ...fn(r, n - 1)];
}
var ji = Uua;
async function Wi(e, n) {
  if (Sy(e) || !K(e)) return null;
  let r = Yi(e, n),
    i = C(r.nodes)
      .filter((a) => !r.links.has(a) && !r.cutAt.has(a) && xt(a))
      .filter(On)
      .sort((a, c) => c.split(Q).length - a.split(Q).length);
  for (let a of i) if (await Ki(r, a)) return { kind: "held", checkout: a };
  let [o] = r.cutAt;
  return o === void 0 ? null : { kind: "unvouched", at: o };
}
async function Ki(e, n) {
  let r = C(e.nodes).filter((a) => Kk(n, a));
  if (r.some((a) => e.cutAt.has(a))) return !0;
  let i = r.filter((a) => !e.links.has(a)),
    o = await Promise.all(i.map(Vi));
  return i.length === 0 || o.some((a) => a === !0);
}
function Yi(e, n) {
  let r = new Set(),
    i = new Set(),
    o = 0,
    a = (u, f) => {
      let { root: g } = Me(u),
        m = u
          .slice(g.length)
          .split(Q === "/" ? /\/+/ : /[\\/]+/)
          .filter((h) => h !== "");
      return [g, ...c(g, [...m, ...f])];
    },
    c = (u, f) => {
      let [g, ...m] = f;
      if (g === void 0) return [];
      let h = k(u, g),
        w = Cn(h);
      if (w === "missing") return [h, ...m.map((x, N) => k(h, ...m.slice(0, N + 1)))];
      if (w === "opaque") return (i.add(h), [h]);
      if (w.link === null) return [h, ...c(h, m)];
      r.add(h);
      let _ = ++o > $t ? null : YGr(jua(w.link, u, n), n, HGe());
      if (_ === null || _.verdict !== "local") return (i.add(h), [h]);
      return [h, ...a(_.spelling, m)];
    };
  return { nodes: a(e, []), links: r, cutAt: i };
}
async function Vi(e) {
  try {
    return (await _r(e, Pe.W_OK), !0);
  } catch (n) {
    let r = b(n);
    if (r === "ENOENT" || r === "ENOTDIR") return "absent";
    if (!(r === "EACCES" || r === "EPERM" || r === "EROFS")) return !0;
  }
  try {
    let n = process.getuid?.();
    return n === void 0 || (await J(e)).uid === n;
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR" ? "absent" : !0;
  }
}
function xt(e) {
  return !pee(e) && !Ji(e);
}
function Ji(e) {
  try {
    return Tr(e).type === Xi;
  } catch {
    return !1;
  }
}
var Xi = 391;
function On(e) {
  return Zi(k(e, ".git")) || qi(e);
}
function qi(e) {
  return (
    ke(e).toLowerCase() !== ".git" &&
    (["HEAD", "objects", "refs"].every((n) => zi(k(e, n))) ||
      (We(k(e, "worktrees"))?.isDirectory() === !0 && eo(k(e, "config"))))
  );
}
function zi(e) {
  return We(e) !== void 0;
}
function Zi(e) {
  try {
    return wn(e, { throwIfNoEntry: !1 }) !== void 0;
  } catch (n) {
    let r = b(n);
    return !(r === "ENOTDIR" || r === "ELOOP" || r === "ENAMETOOLONG");
  }
}
var Vn = 4096,
  Qi = /^[ \t]*\[core\]/im;
function eo(e) {
  if (We(e)?.isFile() !== !0) return !1;
  try {
    let n = kr(e, vf());
    try {
      let r = Buffer.alloc(Vn),
        i = Sr(n, r, 0, Vn, 0),
        o = r.toString("latin1", 0, i).replace(/^\xEF\xBB\xBF/, "");
      return Qi.test(o);
    } finally {
      br(n);
    }
  } catch {
    return !1;
  }
}
var no = 1048576;
async function Nql(e, n, r) {
  for (let R of ["config", "config.worktree"]) {
    let O = k(e, R),
      G = await Ge(O, !1);
    if (G.kind === "unread") return { kind: "unread", file: O };
    if (G.kind === "shared") return { kind: "second_name", file: O };
    if (G.kind === "read" && G.hasInclude) return { kind: "includes", file: O };
    if (G.kind === "read" && G.coreWorktree) return { kind: "work_tree", file: O };
    if (G.kind === "read" && r && G.worktreeConfigOn) return { kind: "worktree_config", file: O };
  }
  let i = je(n),
    o = i.length === 0 ? [] : C([Ee(), ...i].flatMap((R) => [R, ...rn(R, n)])),
    a = Qe(n);
  if (a === "unreadable") return { kind: "settings_unreadable", file: k(n, ".claude") };
  let c = (
      await Promise.all(
        C([...jUo(n), ...a]).map(async (R) => {
          let O = await wwt(await LGe(R, n), n, HGe());
          return O.verdict === "local"
            ? await Ft(C([R, O.spelling, ...rn(O.spelling, n)]))
            : bwt(O.verdict === "foreign" ? { ...O, verdict: "opaque" } : O, n);
        }),
      )
    ).flat(),
    u = C([
      ...[n, e, zEn(e)].flatMap((R) => [R, ...rn(R, n)]),
      ...c,
      ...(await ro(await zUr(n), n)),
      ...o,
    ]),
    f = async (R, O) => {
      if (Sy(O)) return !0;
      let G = await wwt(await LGe(O, n), n, HGe());
      if (G.verdict !== "local") return !0;
      let B = ue(G.spelling, n);
      return B === null || R.some((M) => Kk(M, O) || Kk(M, B));
    },
    g = (R) => f(u, R),
    m = (R) => Wi(R, n),
    h = async (R) => {
      for (let O of R) if (await g(O)) return O;
      return;
    },
    w = o3(void 0),
    _ = 0,
    x = async (R, O, G) => {
      for (let B of R) {
        let M = /^%\(prefix\)\/(.*)$/s.exec(B);
        if (M !== null && !K(M[1] ?? "") && B.split(/[/\\]/).includes("..")) return "includes";
        let ne = M !== null && K(M[1] ?? "") ? (M[1] ?? B) : B,
          S = mt(ne, O, n);
        if (S.some((D) => D.includes("\uFFFD") || eJt(D))) return "unread";
        if ((await h(S)) !== void 0) return "includes";
        for (let D of S) {
          let T = await m(D);
          if (T?.kind === "unvouched") return "unread";
          if (T !== null) return { kind: "config_in_checkout", checkout: T.checkout };
        }
        for (let D of S) {
          if ((_++, G >= to || _ > UUr)) return "unread";
          let T = await Ge(D, !0);
          if (T.kind === "unread") return "unread";
          if (T.kind === "shared") return "second_name";
          if (T.kind === "read") {
            let H = I(T);
            if (H !== "clear") return H;
            let X = await x(T.includes, `file:${D}`, G + 1);
            if (X !== "clear") return X;
          }
        }
      }
      return "clear";
    },
    N = (R, O) =>
      typeof R === "string"
        ? { kind: R, file: O }
        : { kind: "config_in_checkout", file: O, checkout: R.checkout },
    I = (R) =>
      R.coreWorktree ? "work_tree" : r && R.worktreeConfigOn ? "worktree_config" : "clear",
    P = In(w);
  if (P === null) return { kind: "unread", file: VUo };
  for (let { key: R, value: O } of P) {
    let G = R.toLowerCase();
    if (G === "core.worktree") return { kind: "work_tree", file: VUo };
    if (r && G === "extensions.worktreeconfig" && (O === void 0 || gn(O)))
      return { kind: "worktree_config", file: VUo };
    if (Gt(G) && O !== void 0) {
      let B = await x([O], "command line:", 0);
      if (B !== "clear") return N(B, VUo);
    }
  }
  let j = C($ua([], n, null, w));
  for (let R of j) {
    if (R.includes("\uFFFD") || eJt(R)) return { kind: "unread", file: R };
    if (i.length > 0 && (await f(o, R)))
      return { kind: "home_checkout", file: R, checkout: L(i, 0) };
    if (await g(R)) return { kind: "includes", file: R };
    let O = await m(R);
    if (O?.kind === "unvouched") return { kind: "unread", file: R };
    if (O !== null) return { kind: "config_in_checkout", file: R, checkout: O.checkout };
    if (ue(R, n) === R && (await so(R))) continue;
    let G = await Ge(R, !0);
    if (G.kind === "device") continue;
    if (G.kind === "unread") return { kind: "unread", file: R };
    if (G.kind === "shared") return { kind: "second_name", file: R };
    if (G.kind === "read") {
      let B = I(G);
      if (B !== "clear") return { kind: B, file: R };
      let M = await x(G.includes, `file:${R}`, 0);
      if (M !== "clear") return N(M, R);
    }
  }
  return { kind: "clear" };
}
var VUo = "the launch environment (GIT_CONFIG_*)",
  to = 4;
function Gt(e) {
  return e === "include.path" || (e.startsWith("includeif.") && e.endsWith(".path"));
}
function In(e) {
  let n = [],
    r = Si(e, "GIT_CONFIG_COUNT");
  if (r !== void 0 && r !== "") {
    if (!/^\d+$/.test(r.trim())) return null;
    for (let o = 0; o < Number(r); o++) {
      let a = Si(e, `GIT_CONFIG_KEY_${o}`),
        c = Si(e, `GIT_CONFIG_VALUE_${o}`);
      if (a === void 0 || c === void 0) return null;
      n.push({ key: a, value: c });
    }
  }
  let i = Si(e, "GIT_CONFIG_PARAMETERS");
  if (i !== void 0 && i.trim() !== "") {
    let o = oo(i);
    if (o === null) return null;
    n.push(...o);
  }
  return n;
}
async function ro(e, n) {
  let r = await Promise.all(
    e.map(async (i) => ({
      root: i,
      local: (await wwt(await LGe(i, n), n, HGe())).verdict === "local",
    })),
  );
  return [
    ...(await Ft(r.filter(({ local: i }) => i).map(({ root: i }) => i))),
    ...r.filter(({ local: i }) => !i).map(({ root: i }) => i),
  ];
}
async function Ft(e) {
  return (
    await Promise.all(
      e.map(async (r) => {
        if (!K(r)) return null;
        try {
          let i = await J(r);
          return i.isCharacterDevice() || i.isFIFO() || i.isSocket() ? null : r;
        } catch {
          return r;
        }
      }),
    )
  ).filter((r) => r !== null);
}
var tn = /[ \t\n\r]/;
function oo(e) {
  let n = [],
    r = 0,
    i = () => {
      if (e[r] !== "'") return null;
      let o = "";
      r++;
      for (;;) {
        let a = e.indexOf("'", r);
        if (a === -1) return null;
        if (
          ((o += e.slice(r, a)), (r = a + 1), e[r] === "\\" && r + 2 < e.length && e[r + 2] === "'")
        ) {
          (o += e[r + 1]), (r += 3);
          continue;
        }
        return o;
      }
    };
  while (r < e.length) {
    while (r < e.length && tn.test(e[r] ?? "")) r++;
    if (r >= e.length) break;
    let o = i();
    if (o === null) return null;
    if (e[r] === "=") {
      if ((r++, r >= e.length || tn.test(e[r] ?? ""))) {
        n.push({ key: o, value: void 0 });
        continue;
      }
      let a = i();
      if (a === null) return null;
      n.push({ key: o, value: a });
    } else {
      let a = o.indexOf("=");
      n.push(
        a === -1 ? { key: o, value: void 0 } : { key: o.slice(0, a).trim(), value: o.slice(a + 1) },
      );
    }
    if (r < e.length && !tn.test(e[r] ?? "")) return null;
  }
  return n;
}
async function so(e) {
  try {
    return (await J(e)).isCharacterDevice();
  } catch {
    return !1;
  }
}
async function Ge(e, n) {
  let r;
  try {
    if (!n && E() === "windows" && !(await J(e)).isFile()) return { kind: "unread" };
    r = await Re(e, n ? Pe.O_RDONLY | ao() : vf());
  } catch (i) {
    let o = b(i);
    return o === "ENOENT" || o === "ENOTDIR" ? { kind: "absent" } : { kind: "unread" };
  }
  try {
    let i = await r.stat();
    if (i.isCharacterDevice()) return { kind: "device" };
    if (!i.isFile() || i.size > no) return { kind: "unread" };
    if (await RXl(e, i)) return { kind: "shared" };
    let o = Buffer.alloc(i.size),
      { bytesRead: a } = await r.read(o, 0, i.size, 0);
    if (a !== i.size) return { kind: "unread" };
    let c = o.toString("utf8");
    return L$e(c) ? { kind: "unread" } : lo(c);
  } catch {
    return { kind: "unread" };
  } finally {
    await r.close().catch(() => {});
  }
}
function ao() {
  return E() === "windows" ? 0 : Pe.O_NONBLOCK;
}
function lo(e) {
  let n = [],
    r = !1,
    i = !1,
    o = !1,
    a = !1,
    c = !0,
    u = !1;
  return (
    een(
      e,
      {
        header(f) {
          (r ||= Jn(f.name)), (c &&= f.name === "core" && !f.quoted);
        },
        entry(f, g, m) {
          if (((c &&= f?.name === "core" && !f.quoted && co.has(g)), f === null)) return;
          if (Jn(f.name) && g === "path")
            if (m === void 0) u = !0;
            else n.push(m);
          if (f.name === "core" && !f.quoted && g === "worktree") i = !0;
          if (f.name === "extensions" && !f.quoted && g === "worktreeconfig")
            o = m === void 0 || gn(m);
          if (f.name === "core" && !f.quoted && g === "bare") a ||= m === void 0 || gn(m);
        },
        malformed() {
          u = !0;
        },
      },
      { maxLines: 1 / 0 },
    ),
    u
      ? { kind: "unread" }
      : {
          kind: "read",
          includes: n,
          hasInclude: r,
          coreWorktree: i,
          worktreeConfigOn: o,
          saysBare: a,
          inertWorktreeKeysOnly: c,
        }
  );
}
var co = new Set(["hookspath", "untrackedcache", "longpaths"]);
function gn(e) {
  let n = e.trim().toLowerCase();
  return !(["false", "no", "off", ""].includes(n) || /^[-+]?(0x)?0+[kmg]?$/.test(n));
}
function Jn(e) {
  let n = qe(e, ".");
  return n === "include" || n === "includeif";
}
function We(e) {
  try {
    return wn(e, { throwIfNoEntry: !1 });
  } catch {
    return;
  }
}
function ue(e, n) {
  if (wWo(e, 0)) return null;
  let [r, i] = uo(e),
    o = mn(r, n);
  return o === null ? null : k(o, i);
}
function uo(e) {
  let n = E() === "windows" ? null : E() === "macos" ? 1024 : 4096;
  if (n === null || Buffer.byteLength(e) < n) return [e, ""];
  let r = e.lastIndexOf(Q, n - 1);
  while (r > 0 && Buffer.byteLength(e.slice(0, r)) >= n) r = e.lastIndexOf(Q, r - 1);
  return r > 0 ? [e.slice(0, r), e.slice(r + 1)] : [e, ""];
}
function mn(e, n, r = [], i = 0) {
  if (wWo(e, r.length)) return null;
  try {
    return k(Ab(ut.native(e)), ...r);
  } catch {
    let o = i < fo ? po(e) : null;
    if (o !== null) {
      let { spelling: c, verdict: u } = jua(o.text, o.dir, n);
      return u === "local" ? mn(c, n, r, i + 1) : null;
    }
    let a = Y(e);
    return a === e ? k(e, ...r) : mn(a, n, [ke(e), ...r], i);
  }
}
function rn(e, n) {
  let r = ue(e, n);
  return r === null ? bwt({ spelling: e, verdict: "opaque" }, n) : [r];
}
var fo = 8,
  Ne = "git was not found on the PATH this process was started with";
function go(e) {
  let n = WUr(e);
  return n === null
    ? ""
    : `; the home directory counts here because it ${GUr(n, e) === "home" ? "is itself" : "lies inside"} a git checkout (${n})`;
}
var mo = `${Ne} (directories a cloud session bound here can write \u2014 inside this checkout or a checkout enclosing it, such as a worktree\u2019s main checkout; below your home directory when it is, or lies inside, a git checkout; a session temp directory; one whose git links into those \u2014 and directories that name or lead to another host are not searched)`,
  wra =
    "If one of the directories that a cloud session can write cannot be examined, or is too deep or too long to resolve, every directory is left out; the debug log names the one to fix.";
function qUo(e, n, r = n) {
  return Ua(e, r) || Jg(e, n, r);
}
function po(e) {
  try {
    let n = ct(e),
      r = K(n) ? Y(e) : ut(Y(e));
    return { text: n, dir: r };
  } catch {
    return null;
  }
}
function _o(e, n, r) {
  let i = Lt(n),
    o = new Map();
  return e
    .split(Fe)
    .map((a) => uMe(a))
    .filter((a) => a !== "" && K(a) && Ce(a, i, r, o))
    .join(Fe);
}
function Ce(e, n, r, i = new Map()) {
  if (_e(e, n, i)) return !1;
  let o = ue(e, n.anchor);
  if (o === null) return !1;
  return r.every((a) => {
    let c = `${e}${Q}${a}`;
    if (PCn(c, n.anchor)) return !1;
    let u = i.get(c) ?? Cn(c);
    if ((i.set(c, u), u === "missing")) return !n(c) && !n(k(o, a));
    if (u !== "opaque" && u.link === null) {
      let f = ue(c, n.anchor);
      return f !== null && !n(c) && !n(f);
    }
    return !_e(c, n, i);
  });
}
function Lt(e) {
  return Object.assign((n) => e.some((r) => Kk(r, n)), {
    beneath: (n) => e.some((r) => Kk(n, r) && !Kk(r, n)),
    anchor: e[0] ?? Q,
  });
}
function _e(e, n, r, i = $t) {
  if (!K(e) || eJt(e) || e.startsWith("\\\\?\\") || PCn(e, n.anchor) || n(e) || n.beneath(e))
    return !0;
  let { root: o } = Me(e),
    a = e
      .slice(o.length)
      .split(Q === "/" ? /\/+/ : /[\\/]+/)
      .filter((f) => f !== "" && f !== "."),
    c = o;
  for (let [f, g] of a.entries()) {
    c = g === ".." ? Y(c) : k(c, g);
    let m = r.get(c);
    if (m === void 0 && (n(c) || PCn(c, n.anchor))) return !0;
    let h = m ?? Cn(c);
    if ((r.set(c, h), h === "opaque")) return !0;
    if (h === "missing") {
      let w = ue(e, n.anchor);
      return (
        w === null ||
        n(w) ||
        n.beneath(w) ||
        a.slice(f + 1).some((_, x) => n(k(c, ...a.slice(f + 1, f + 2 + x))))
      );
    }
    if (h.link !== null) {
      if (i === 0) return !0;
      let w = K(h.link) ? h.link : `${Y(c)}${Q}${h.link}`;
      return _e([w, ...a.slice(f + 1)].join(Q), n, r, i - 1);
    }
  }
  let u = ue(e, n.anchor);
  return u === null || n(u) || n.beneath(u);
}
var $t = 40;
function Cn(e) {
  try {
    let n = wn(e, { throwIfNoEntry: !1 });
    if (n === void 0) return "missing";
    if (!n.isSymbolicLink()) return { link: null };
    let r = ct(e);
    return { link: Ab(r.replace(/^\\\?\?\\/, "\\\\?\\")) };
  } catch (n) {
    return b(n) === "ENOTDIR" ? "missing" : "opaque";
  }
}
var Mt = E() === "windows" ? ["git", "powershell.exe"] : ["git", "ps"],
  wo = [".exe", ".com", ".cmd", ".bat", ".vbs", ".vbe", ".js", ".jse", ".wsf", ".wsh", ".msc"],
  yo = 32;
function Eo(e) {
  let n =
    E() === "windows"
      ? C([
          ...wo,
          ...(e ?? "")
            .split(";")
            .map((r) => r.trim().toLowerCase())
            .filter((r) => /^\.[^.\\/]+$/.test(r))
            .slice(0, yo),
        ])
      : [];
  return Mt.flatMap((r) =>
    E() === "windows" && !r.includes(".") ? [r, ...n.map((i) => r + i)] : [r],
  );
}
function Bt(e, n, r) {
  return pn(e, n, Mt, r);
}
function pn(e, n, r, i) {
  if (_e(e, n, i)) return !0;
  let o = bo(e);
  return o === null || !Ce(e, n, [...o, ...r], i);
}
function bo(e) {
  try {
    let n = lt(e, { withFileTypes: !0 })
      .filter((r) => E() === "windows" || !r.isFile())
      .map((r) => r.name);
    return n.length > Ht ? null : n;
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR" ? [] : null;
  }
}
function ko(e, n, r) {
  return [e, k(e, "Contents", "Developer")].some((i) => {
    if (_e(i, n, r)) return !0;
    let o = _e(k(i, "Toolchains"), n, r) ? null : So(k(i, "Toolchains")),
      a = o === null ? null : [i, ...o.map((c) => k(i, "Toolchains", c))];
    return (
      a === null ||
      !Ce(k(i, "usr", "lib"), n, ["libxcrun.dylib"], r) ||
      !Ce(k(i, "usr", "bin"), n, ["xcrun", "xcodebuild"], r) ||
      a.some(
        (c) =>
          !Ce(k(c, "usr", "bin"), n, ["git"], r) || Bt(k(c, "usr", "libexec", "git-core"), n, r),
      )
    );
  });
}
function So(e) {
  try {
    let n = lt(e);
    return n.length > Ht ? null : n;
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR" ? [] : null;
  }
}
var Ht = 1024;
class KEn {
  #e = new Map();
  screenMemo;
  constructor(e = "host") {
    this.screenMemo = e === "host" ? void 0 : KGs(e === "operation");
  }
  gitExeOnPath(e) {
    let n = Si(e, "PATH") ?? "",
      r = this.#e.get(n);
    if (r !== void 0) return r;
    let i = Pn(n);
    if (i !== null) this.#e.set(n, i);
    return i;
  }
}
var Xn = /\.(?:exe|com)$/i;
function Pn(e, n = "linux") {
  let r = Afe("git", e);
  if (n !== "win32" || r === null || Xn.test(r)) return r;
  let i = Afe("git.exe", e);
  return i !== null && Xn.test(i) ? i : null;
}
function bra() {
  let e = Si(PXn(), "PATH") ?? "";
  return Pn(e) === null && Afe("git", e) !== null;
}
function To() {
  return E() === "windows"
    ? " (only git.exe counts; git.cmd and git.bat wrappers are skipped)"
    : "";
}
function kra() {
  return E() === "windows"
    ? " On Windows, that directory must hold git.exe itself, since git.cmd and git.bat wrappers are skipped."
    : "";
}
var Ro = new W(() => new KEn());
function oGe() {
  return Ro.of(F().host);
}
function be(e, n = oGe()) {
  return n.gitExeOnPath(e);
}
function qn(e, n) {
  return {
    kind: "failed",
    reason: "setup",
    cause: "home",
    home: n,
    detail: e,
    [Symbol.asyncDispose]: async () => {},
  };
}
function ie(e, n) {
  return {
    kind: "failed",
    reason: n === "placement" ? "placement" : "setup",
    cause: n,
    detail: e,
    [Symbol.asyncDispose]: async () => {},
  };
}
async function zUr(e) {
  let n = zua(),
    r = await Promise.all(
      n.map(async (i) => {
        let o = await wwt(await LGe(i, e), e, HGe());
        if (o.verdict === "local") {
          let a = await pe(o.spelling).catch(() => ue(o.spelling, e));
          return a === null ? bwt({ ...o, verdict: "opaque" }, e) : [a];
        }
        return (
          t(
            `[builderGit] session temp root ${Cc(i, 256)} cannot be vouched for (${o.verdict}): nothing under any volume is`,
            { level: "warn" },
          ),
          bwt(o.verdict === "foreign" ? { ...o, verdict: "opaque" } : o, e)
        );
      }),
    );
  return C([...n, ...r.flat()]);
}
async function Oo(e) {
  let n = k(e, ".git"),
    r = await J(n).catch(() => null);
  if (r === null || r.isDirectory()) return { kind: "not_file" };
  if (!r.isFile()) return { kind: "refuse", why: "git_file" };
  let i = bWo(
    await I3e(n, { oneName: !0 }).catch(() => {
      return;
    }),
  );
  if (i === void 0 || qUo(i, e) || Nf(Sst(e, i))) return { kind: "refuse", why: "git_file" };
  let o = await pe(Sst(e, i)).catch(() => null);
  if (o === null) return { kind: "refuse", why: "admin_dir" };
  if (Nf(o)) return { kind: "refuse", why: "admin_dir" };
  if (ke(Y(o)) !== "worktrees") return { kind: "refuse", why: "git_file", adminDir: o };
  let a = Y(Y(o));
  if (An(await Nn(o), o) !== a) return { kind: "refuse", why: "common_dir", adminDir: o };
  let c = XGr(
    await I3e(k(o, "gitdir")).catch(() => {
      return;
    }),
  );
  if (
    (c === null || qUo(c, o, e) || Nf(Sst(o, c)) ? null : await pe(Sst(o, c)).catch(() => null)) !==
    n
  )
    return { kind: "refuse", why: "back_link", adminDir: o };
  if (!(await jt(a, e))) return { kind: "refuse", why: "placement", adminDir: o };
  return { kind: "chain", adminDir: o, commonDir: a };
}
async function Io(e, n, r, i) {
  let o = (j) => ({ kind: "linked_worktree", detail: j });
  if (qUo(n, e) || qUo(r, e) || Nf(n) || Nf(r)) return o("admin_dir");
  let [a, c] = await Promise.all([pe(n).catch(() => null), pe(r).catch(() => null)]);
  if (a === null || c === null)
    return { kind: "unread", detail: "the git directory could not be resolved" };
  if (Nf(a) || Nf(c)) return o("admin_dir");
  let [u, f, g, m] = await Promise.all([Zn(a), vhe(i.adminDir), Zn(c), vhe(Y(Y(a)))]),
    h = u?.id ?? null,
    w = g?.id ?? null;
  if (h !== null && h === w) return { kind: "git_file" };
  if (h === null || f !== h || ke(Y(a)) !== "worktrees" || w === null || m !== w)
    return o("admin_dir");
  let [_, x] = await Promise.all([et(a), et(c)]),
    N = _ !== null && x !== null && "id" in _ && "id" in x;
  if (Do([_, x]) || (N && (_.identity !== h || x.identity !== w)))
    return { kind: "unread", detail: "the git directory changed while it was read" };
  if (!N && _ !== null) {
    let j = [_, x].flatMap((R) => (R !== null && "unread" in R ? [R.unread] : [])).join(", ");
    t(
      `[builderGit] ${a}: mount ids unread (${j}); the admin dir is compared with the common dir by device alone`,
    );
  }
  if (
    !Qn({ id: h, mountId: N ? _.id : null }, { id: w, mountId: N ? x.id : null }) &&
    !(
      N &&
      Qn({ id: h, mountId: null }, { id: w, mountId: null }) &&
      (await xo({ dir: a, mountId: _.id }, { dir: c, mountId: x.id }))
    )
  )
    return o("foreign_mount");
  if (An(await Nn(a), a) !== c) return o("common_dir");
  if (!(await jt(c, e))) return o("placement");
  let I = u?.born,
    P = g?.born;
  return {
    kind: "vouched",
    gitDir: a,
    gitDirId: h,
    ...(I !== void 0 && { gitDirBorn: I }),
    commonDir: c,
    commonDirId: w,
    ...(P !== void 0 && { commonDirBorn: P }),
  };
}
async function Po(e, n, r) {
  if (r === null || Nf(r)) return !1;
  let i = await pe(r).catch(() => null);
  if (i === null) return "unresolved";
  if (i === n) return !0;
  let o = k(r, ".git"),
    a = await vhe(r),
    c = await vhe(o),
    u = await pe(o).catch((m) =>
      ["ENOENT", "ENOTDIR"].includes(b(m) ?? "") ? null : "unresolved",
    ),
    f = { id: e.id ?? (await vhe(e.resolved)), resolved: e.resolved };
  return (
    [
      { id: a, resolved: i },
      { id: c, resolved: u === "unresolved" ? null : u },
    ].some((m) => Ut(m, f)) || (u === "unresolved" ? "unresolved" : !1)
  );
}
function Ut(e, n) {
  return e.id !== null && n.id !== null && IXn(e.id) === "an_object" && IXn(n.id) === "an_object"
    ? e.id === n.id
    : e.resolved !== null && e.resolved === n.resolved;
}
async function jt(e, n) {
  let r = e.split(Q).filter((c) => c !== ""),
    i = r.at(-1) ?? "",
    o = (c) => c.toLowerCase() === ".git" || c.toLowerCase().endsWith(".git");
  if (!o(i) || r.slice(0, -1).some(o)) return !1;
  if (Kk(n, e) || Kk(e, n)) return !1;
  return !(await zUr(n)).some((c) => Kk(c, e));
}
async function No(e, n, r, i) {
  let o = await gv(
    e,
    [
      "config",
      "--file",
      k(n.commonDir, "config"),
      "--bool",
      "--default=false",
      "extensions.worktreeConfig",
    ],
    { hardened: !0, layout: n, signal: r, probes: i },
  );
  return o.code !== 0 ? null : o.stdout.trim() === "true";
}
async function Ao(e, n, r, i) {
  let [o, a] = await Promise.all([
    gv(
      e,
      [
        "config",
        "--file",
        k(n.commonDir, "config"),
        "--bool",
        "--default=false",
        "extensions.worktreeConfig",
      ],
      { hardened: !0, layout: n, signal: r, probes: i },
    ),
    vra(n.gitDir),
  ]);
  if (o.code !== 0 || a === "unread") return "unread";
  if (a !== "absent") return (await vo(n.gitDir)) ? "inert" : "file";
  return o.stdout.trim() === "false" ? "absent" : "extension";
}
async function vo(e) {
  let n = await Ge(k(e, "config.worktree"), !1);
  return n.kind === "read" && n.inertWorktreeKeysOnly;
}
function vra(e) {
  return J(k(e, "config.worktree")).then(
    (n) => (n.isFile() && n.nlink === 1 && n.size === 0 ? "absent" : "standing"),
    (n) => {
      let r = b(n);
      return r === "ENOENT" || r === "ENOTDIR" ? "absent" : "unread";
    },
  );
}
async function Zn(e) {
  try {
    let n = await J(e, { bigint: !0 });
    return n.isDirectory() ? { id: `${n.dev}:${n.ino}`, born: nat(n) } : null;
  } catch {
    return null;
  }
}
function Qn(e, n) {
  let r = (i) => i.slice(0, i.indexOf(":"));
  return r(e.id) === r(n.id) && e.mountId === n.mountId;
}
async function xo(e, n) {
  let r;
  try {
    r = await at("/proc/self/mountinfo", "utf8");
  } catch {
    return !1;
  }
  let i = (h) => h.replace(/\\([0-7]{3})/g, (w, _) => String.fromCharCode(parseInt(_, 8))),
    o = new Map();
  for (let h of r.split(`
`)) {
    let w = h.split(" ");
    if (w.length >= 5 && (w[0] === e.mountId || w[0] === n.mountId))
      o.set(w[0], { device: L(w, 2), root: i(L(w, 3)), point: i(L(w, 4)) });
  }
  let a = o.get(e.mountId),
    c = o.get(n.mountId);
  if (a === void 0 || c === void 0) return !1;
  let u = (h, w) => {
      let _ = dn(w.point, h);
      return _.startsWith("..") || K(_) ? null : k(w.root, _);
    },
    f = u(e.dir, a),
    g = u(n.dir, c),
    m = dn(n.dir, e.dir);
  return (
    a.device === c.device &&
    f !== null &&
    g !== null &&
    !m.startsWith("..") &&
    !K(m) &&
    f === k(g, m)
  );
}
var Go = new Set(["ENOENT", "ENOTDIR", "ELOOP", "ENAMETOOLONG"]);
function Do(e) {
  return e.some((n) => n !== null && "unread" in n && n.stage === "open" && Go.has(n.unread));
}
var Wt = dA | Pe.O_DIRECTORY | Pe.O_NOFOLLOW | Ho;
async function et(e) {
  let n;
  try {
    n = await Re(e, Wt);
    let [r, i] = await Promise.all([
        at(`/proc/self/fdinfo/${n.fd}`, "utf8"),
        n.stat({ bigint: !0 }),
      ]),
      o = /^mnt_id:[ \t]*(\d+)$/m.exec(r)?.[1];
    return o === void 0
      ? { unread: "no mnt_id in fdinfo", stage: "fdinfo" }
      : { id: o, identity: `${i.dev}:${i.ino}` };
  } catch (r) {
    return { unread: b(r) ?? d(r), stage: n === void 0 ? "open" : "fdinfo" };
  } finally {
    await n?.close().catch(() => {});
  }
}
function on(e, n) {
  return e === "not_held" || (e !== "gone" && e.id === n);
}
function nt(...e) {
  return {
    kind: "failed",
    detail: "a git directory was replaced after the read opened it, or could not be opened",
    why: "changed_under_hold",
    unopened: e.includes("gone"),
  };
}
function Fo() {
  return gGt() === "1" && !Or().toLowerCase().includes("microsoft-standard");
}
function Era() {
  let e = [];
  return {
    hold: async (n) => {
      if (dA === 0 || Fo()) return "not_held";
      try {
        let r = await Re(n, Wt);
        e.push(r);
        let i = await r.stat({ bigint: !0 });
        return { id: `${i.dev}:${i.ino}` };
      } catch (r) {
        return (t(`[builderGit] could not open a directory to hold it: ${b(r) ?? d(r)}`), "gone");
      }
    },
    [Symbol.asyncDispose]: async () => {
      await Promise.all(e.splice(0).map((n) => n.close().catch(() => {})));
    },
  };
}
async function vhe(e) {
  try {
    let n = await J(e, { bigint: !0 });
    return n.isDirectory() ? `${n.dev}:${n.ino}` : null;
  } catch {
    return null;
  }
}
function IXn(e) {
  let [, n, r] = /^(-?\d+):(-?\d+)$/.exec(e) ?? [];
  return n === void 0 || r === void 0
    ? "unreadable"
    : BigInt(n) === 0n || Ni(BigInt(r))
      ? "none"
      : "an_object";
}
function Fql(e, n, r) {
  if (
    r === null ||
    e.workTreeId === void 0 ||
    IXn(r) === "unreadable" ||
    IXn(e.workTreeId) === "unreadable"
  )
    return "not_known";
  let i = e.workTree === t7t(n);
  return e.workTreeId === r && (i || IXn(r) === "an_object")
    ? "the_same"
    : i
      ? "another_at_the_path"
      : "another_elsewhere";
}
function t7t(e) {
  return E() === "windows" ? e.replaceAll("\\", "/") : e;
}
function Lo(e, n) {
  return C([e, n].flatMap((r) => [Y(r), t7t(Y(r))])).join(Fe);
}
async function d9(e, n) {
  let r = e;
  for (let i of n.slice(0, -1)) {
    r = k(r, i);
    let o = await de(r);
    if (o !== "directory") return o === "absent" ? "absent" : "other";
  }
  return de(k(r, n.at(-1)));
}
async function Tra(e) {
  return (await I3e(e, { oneName: !0 })) ?? (await I3e(e, { oneName: !0 }));
}
async function YUo(e, n) {
  if (n !== "file") return n === "other" ? "unread" : "plain";
  let r = await Tra(e).catch((i) => (b(i) === "ENOENT" ? "" : void 0));
  return r === void 0
    ? "unread"
    : r.startsWith("ref:") || /[\\/]/.test(r)
      ? "names_a_path"
      : "plain";
}
var tt = 4096;
async function Nn(e) {
  try {
    let n = await I3e(k(e, "commondir"));
    return XGr(n) ?? void 0;
  } catch (n) {
    return b(n) === "ENOENT" ? null : void 0;
  }
}
async function I3e(e, n = {}) {
  return ((await rt(e, n)) ?? (await rt(e, n)))?.text;
}
async function rt(e, { tail: n, oneName: r = !1 }) {
  let i = E() === "windows" ? await J(e, { bigint: !0 }) : null;
  if (i !== null && !i.isFile()) return { text: void 0 };
  let o = await Re(e, vf());
  try {
    let a = await o.stat({ bigint: !0 });
    if (i !== null && kI(i, a))
      return (
        t(
          `[builderGit] ${e}, once opened, had file number ${a.ino}, not the ${i.ino} that the lstat before it saw; nothing of it was read`,
        ),
        null
      );
    let c = Number(a.size);
    if (!a.isFile() || (r && a.nlink !== 1n) || (n === void 0 && c > tt)) return { text: void 0 };
    let u = Math.min(c, n ?? tt),
      f = Buffer.alloc(u),
      { bytesRead: g } = await o.read(f, 0, u, c - u);
    if (g !== u) return { text: void 0 };
    let m = r ? await o.stat({ bigint: !0 }) : a;
    return { text: m.nlink === a.nlink && m.ctimeNs === a.ctimeNs ? f.toString("utf8") : void 0 };
  } finally {
    await o.close();
  }
}
function An(e, n) {
  if (e === void 0) return;
  let r = e === null ? "." : e.length > 1 && e.endsWith("/") ? e.slice(0, -1) : e;
  return r === "." ? n : r === "../.." ? Y(Y(n)) : r;
}
function sn(e) {
  let n = E() === "windows" ? /\r?\n$/ : /\n$/;
  return n.test(e) ? e.replace(n, "") : null;
}
function $o({ gitDir: e, commonDir: n, workTree: r, adminDir: i, pinnedIndexFile: o }) {
  return i === void 0
    ? {
        GIT_DIR: e,
        GIT_COMMON_DIR: n,
        GIT_WORK_TREE: r,
        ...(o !== void 0 && { GIT_INDEX_FILE: o }),
      }
    : { GIT_DIR: i, GIT_WORK_TREE: r, GIT_INDEX_FILE: k(i, "index") };
}
var Kt = String.raw`^(include|includeif\..*)\.path$`,
  Mo = new RegExp(Kt, "s");
var Bo = /^includeif\.(?:gitdir(?:\/i)?|hasconfig):/s,
  MXn = { LC_ALL: "C", LANGUAGE: "C" },
  Yt = { GIT_TEST_COMMIT_GRAPH: "0", GIT_TEST_MULTI_PACK_INDEX: "0" },
  Uo = {
    ...Yt,
    GIT_ALLOW_PROTOCOL: uut,
    GIT_TERMINAL_PROMPT: "0",
    ...MXn,
    GIT_NO_LAZY_FETCH: "1",
    GIT_NO_REPLACE_OBJECTS: "1",
    GIT_GRAFT_FILE: E() === "windows" ? "\\\\.\\NUL\\no-grafts" : "/dev/null/no-grafts",
  },
  jo = { GIT_REF_PARANOIA: "1" },
  H0t = {
    ...Yt,
    GIT_NO_REPLACE_OBJECTS: "1",
    GIT_GRAFT_FILE: E() === "windows" ? "\\\\.\\NUL\\no-grafts" : "/dev/null/no-grafts",
  },
  Vt = ["core.useReplaceRefs", "false"],
  Wo = [
    ["core.commitGraph", "false"],
    ["core.multiPackIndex", "false"],
    ["pack.useBitmaps", "false"],
    ["pack.readReverseIndex", "false"],
    Vt,
  ],
  Jt = (e) => e.flatMap(([n, r]) => ["-c", `${n}=${r}`]),
  Ehe = Jt(Wo),
  n7t = Jt([Vt]),
  Ara = ["-c", "core.safecrlf=false"],
  Ko = ["-c", "submodule.recurse=false", ...Ara, ...Ehe],
  it = 67108864;
var VEn =
  "If this project is not on GitHub yet, you can create a repository at https://github.com/new and push to it.";
import { basename as qt, delimiter as sd, dirname as Ke, isAbsolute as Yo, join as Vo } from "path";
var Jo = new W(() => new Map()),
  Xo = new W(() => new Map()),
  qo = 15000;
function zo(e) {
  return new KEn("operation");
}
function zt(e) {
  let n = e[0] ?? "",
    r = Jo.of(F().host),
    i = r.get(n);
  if (i !== void 0) return i;
  let o = new KEn("checkout");
  return (r.set(n, o), o);
}
function xn(e, n = Fn()) {
  return e === void 0 || e === se ? o3(e, void 0, n) : e7t(e, zt(e).screenMemo, n);
}
function XUo(e) {
  return { file: Zo(e), startsOutside: e !== void 0 };
}
function Zo(e) {
  let n = e === void 0 || e === se ? be(o3(e)) : be(xn(e), zt(e));
  if (n !== null) return n;
  let r = e === se,
    i = typeof e === "object" ? e : [],
    o = typeof e === "object" ? be(o3(void 0)) : null,
    a = i.filter(Rn),
    c = o !== null && a.some((g) => Kk(g, o)),
    u = typeof e === "object" && !c && o !== null,
    f = r ? "settings_unreadable" : c ? "volume_in_reach" : u ? "only_inside_reach" : "not_on_path";
  if (_3().sayGitNotOnStartPath(f)) {
    let g = i[0] ?? "",
      m = f === "only_inside_reach" ? WUr(g) : null;
    t(`[screenedGit] ${Ve({ cause: f, tree: g, found: o, volumes: a, homeCheckout: m })}`, {
      level: "warn",
    }),
      Ye({
        only_inside_reach: u,
        settings_unreadable: r,
        volume_in_reach: c,
        home_checkout: m !== null,
      });
  }
  return Dn(e);
}
async function Gn(e, n) {
  let { dir: r, env: i, signal: o, startsInProject: a = !1 } = n,
    c = !a,
    u = { ...XUo(e), startsOutside: c },
    f = u.file,
    g = { file: Dn(e), startsOutside: c };
  if (f === g.file) return g;
  let m = await ts(
    async () => {
      let h = await OXn(u, ["version"], {
        dir: r,
        env: { ...i, ...MXn },
        abortSignal: o,
        timeout: qo,
        stdin: "ignore",
        preserveOutputOnError: !1,
      });
      return h.code === 0 ? h.stdout : null;
    },
    ns(u, r),
  );
  if (I4l(m === null ? null : V0e(m))) return u;
  if (m === null && o?.aborted) return g;
  if (_3().sayGitNotOnStartPath("old_git"))
    t(
      `[screenedGit] ${Ve({ cause: "old_git", tree: r, found: f, volumes: [], homeCheckout: null })}`,
      { level: "warn" },
    ),
      Ye({ old_git: !0 });
  return g;
}
var Qo = {
  only_inside_reach: !1,
  reach_unplaced: !1,
  settings_unreadable: !1,
  volume_in_reach: !1,
  home_checkout: !1,
  old_git: !1,
  did_not_run_from_outside: !1,
};
function Ye(e) {
  l("tengu_dir_sync_git_not_on_start_path", { ...Qo, ...e });
}
function Ve({ cause: e, tree: n, found: r, volumes: i, homeCheckout: o }) {
  let a = n === "" ? "" : ` (${n})`,
    c = r ?? "git";
  switch (e) {
    case "settings_unreadable":
      return He;
    case "volume_in_reach":
      return `no screened git runs here${a} this time: a whole volume (${i.filter((u) => Kk(u, c)).join(", ")}) counts as writable by the bound cloud session for now, so ${c} is not vouched for. If it persists, either a grant names a whole volume, or a directory the session can write could not be examined (the \xABcannot be vouched for\xBB line above names that directory)`;
    case "only_inside_reach":
      return o === null
        ? `no screened git runs here${a}: ${c}, the git on the PATH this process was started with, stands where the bound cloud session can write (this checkout, one enclosing it, a directory granted to the session, a linked tree's main checkout), links into such a place, or is on another host \u2014 and nothing there is searched. Install or link git elsewhere on that PATH and restart Claude Code`
        : `no screened git runs here${a}: your home directory is a git checkout, or lies in one (${o}), so a cloud session bound there could write everything beneath it, and ${c} stands there or somewhere else a session can write; nothing there is searched. Install or link git outside your home (the system's or a package manager's directory) and restart Claude Code, or move the .git directory out of ${o} (kept elsewhere, it keeps its history)`;
    case "not_on_path":
      return "git is not on the absolute entries of the PATH this process was started with; no screened git runs";
    case "did_not_run_from_outside":
      return "";
    case "old_git":
      return `git reads made before a cloud session starts (such as which remote this checkout uses, or which pushed commit to start from) were skipped here${a}: ${c} is older than 2.32, or its version could not be read, and only git 2.32 or newer can be told to ignore your personal git configuration file \u2014 a file a cloud session could change when your home directory is itself a git checkout. Update git to 2.32 or newer and restart Claude Code`;
    case "reach_unplaced":
      return `git reads made before a cloud session starts (such as which remote this checkout uses, or which pushed commit to start from) were skipped here${a} this time: what a bound cloud session can write could not be worked out from this checkout\u2019s git layout, or there is no usable git on the PATH to read it with (the \xABcould not work out\xBB line above, at debug level, says which)`;
  }
}
function Dn(e) {
  if (E() !== "windows") return "/nonexistent/git-not-on-the-PATH-this-process-was-started-with";
  let n = Si(o3(void 0), "SystemRoot");
  return Vo(
    n !== void 0 &&
      /^[A-Za-z]:[\\/]/.test(n) &&
      e !== se &&
      !(e ?? []).some((r) => Kk(r, n) || Kk(n, r))
      ? n
      : "C:\\Windows",
    "System32",
    "git-not-on-the-PATH-this-process-was-started-with.exe",
  );
}
function ns({ file: e, startsOutside: n }, r) {
  return `${e}\x00${r}\x00${n}`;
}
function ts(e, n) {
  let r = Xo.of(F().host),
    i = r.get(n);
  if (i !== void 0) return i;
  let o = () => (r.delete(n), null),
    a = e().then((c) => {
      if (c === null) return o();
      let u = V0e(c);
      try {
        l("tengu_dir_sync_git_version", {
          release: u !== null,
          major: u?.major ?? 0,
          minor: u?.minor ?? 0,
          in_shims_folder: qt(Ke(qe(n, "\x00"))) === "shims",
        });
      } catch {}
      return c;
    }, o);
  return (r.set(n, a), a);
}
function rs(e = Fn()) {
  return Sn(xn(void 0, e));
}
function Xt(e, n, r) {
  let i = r ?? Fn(),
    o = xn(n, i);
  return {
    ...es({ ...rs(i), ...ss, ...{}, ...kn(o), ...e }, { base: o }),
    GIT_CONFIG: void 0,
    ...WUo,
  };
}
var ve = Symbol("reach unplaced");
async function qGs(e, n, r = !1) {
  let i = performance.now(),
    o = await WGs(e, n, { linkedTrees: !0, bound: !0, startsInProject: r, probes: zo(e) }),
    a = os(e, o),
    c = n?.aborted === !0;
  try {
    l("tengu_cloud_launch_git_layout_read", {
      outcome: p(
        a === ve
          ? "unplaced"
          : a === se
            ? "nothing_vouched"
            : o.kind === "read"
              ? "placed"
              : "widened",
      ),
      reason: c ? void 0 : me(is(o)),
      cut_short: c,
      git_within_reach:
        o.kind === "failed" && o.why !== "changed_under_hold" && o.withinReach === !0,
      duration_ms: Math.round(performance.now() - i),
    });
  } catch {}
  return a;
}
function is(e) {
  if (e.kind === "read") return;
  if (e.kind === "tampered") return e.misplaced;
  return e.why === "changed_under_hold" ? e.why : (e.why ?? e.cause);
}
function os(e, n) {
  if (n.kind === "read") return Tn(e, n.layout);
  let r =
    n.kind === "tampered" && n.misplaced !== "temp_root"
      ? [n.commonDir, n.gitDir].find((o) => Yo(o))
      : void 0;
  if (r === void 0) {
    if (n.kind === "failed" && n.why === "settings_unreadable") return se;
    if (
      n.kind === "failed" &&
      n.why !== "changed_under_hold" &&
      n.cause === "git_did_not_run_from_outside" &&
      _3().sayGitNotOnStartPath("did_not_run_from_outside")
    )
      t(
        `[screenedGit] ${Ve({ cause: "did_not_run_from_outside", tree: e, found: null, volumes: [], homeCheckout: null })}`,
        { level: "warn" },
      ),
        Ye({ did_not_run_from_outside: !0 });
    let o = n.kind === "tampered" ? n.misplaced : n.detail.slice(0, 200) || "no message";
    return (
      t(
        ho(
          `[screenedGit] could not work out what a bound cloud session can write in ${e} (${n.kind}: ${o})`,
        ),
      ),
      ve
    );
  }
  let i = qt(Ke(r)).toLowerCase() === "worktrees" ? Ke(Ke(r)) : r;
  return Tn(e, { workTree: e, commonDir: i });
}
async function $ql(e, n, r, i = !1) {
  if (e === ve) {
    if (!r?.aborted && _3().sayGitNotOnStartPath("reach_unplaced"))
      t(
        `[screenedGit] ${Ve({ cause: "reach_unplaced", tree: n, found: null, volumes: [], homeCheckout: null })}`,
        { level: "warn" },
      ),
        Ye({ reach_unplaced: !0 });
    let c = JUo({}, se),
      u = { file: Dn(se), startsOutside: !i };
    return (f) => Ue(u, f, { dir: n, env: c });
  }
  let o = JUo({}, e),
    a = await Gn(e, { dir: n, env: o, signal: r, startsInProject: i });
  return (c) => Ue(a, c, { dir: n, env: o });
}
function JUo(e, n) {
  let r = xe(Se());
  if (n === void 0)
    return { ...Xt(e, void 0, r), GIT_REFERENCE_BACKEND: Si(r, "GIT_REFERENCE_BACKEND") };
  return { ...Xt({ ...e, GIT_CONFIG_GLOBAL: hrt }, n, r), GIT_CONFIG_SYSTEM: void 0 };
}
var ss = { GIT_ALLOW_PROTOCOL: uut, GIT_NO_LAZY_FETCH: "1", GIT_TERMINAL_PROMPT: "0" };
function Fn() {
  return Mn(Se());
}
var mbe = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/,
  as = /^0+$/;
var Zt = [
    "-z",
    "-m",
    "--raw",
    "--no-abbrev",
    "--no-renames",
    "--no-ext-diff",
    "--diff-filter=AMT",
    "--ignore-submodules=none",
  ],
  Rd = [
    "-c",
    "log.showRoot=true",
    "-c",
    "log.diffMerges=separate",
    "-c",
    "log.follow=false",
    "-c",
    "log.showSignature=false",
    "log",
    "--format=",
    ...Zt,
  ],
  Od = ["diff-tree", "--stdin", "--always", "--parents", "--root", "-r", ...Zt];
function Uql(e) {
  return !as.test(e);
}
var ds = 30000,
  ls = 1e4,
  Qt = 1e4,
  cs = 8,
  us = 4194304;
async function KUr({
  gitRoot: e,
  remoteName: n,
  branch: r,
  headCommit: i,
  namesTip: o = !0,
  nameContaining: a = !1,
  countAhead: c = !1,
  sessionRoot: u,
  sessionReach: f,
  startsInProject: g = !1,
  gitEnvPins: m = {},
  unsetInGitChildren: h = [],
  staleBranch: w,
  signal: _,
  deadlineMs: x,
  onSearchAmongAllRefs: N,
  withRefsAtHead: I = !0,
  onCreation: P,
}) {
  try {
    let j = u === void 0 ? void 0 : (f ?? (await qGs(u, _, g)));
    if (j === se || j === ve) return { kind: "unknown", cause: "nothing_vouched" };
    if (i !== void 0 && !mbe.test(i)) return { kind: "unknown", cause: "not_a_commit_id" };
    let R = i ?? "HEAD",
      O = {
        ...JUo({ ...m, GIT_GRAFT_FILE: "/dev/null", GIT_NO_REPLACE_OBJECTS: "1" }, j),
        ...Object.fromEntries(h.map((v) => [v, void 0])),
      },
      G =
        j === void 0 ? XUo(void 0) : await Gn(j, { dir: e, env: O, signal: _, startsInProject: g }),
      B = async (v, ee) => {
        let te = Math.max(1, Math.floor(x ?? v)),
          le = xr(_, { timeoutMs: te, refTimer: !0 });
        try {
          return await ee((z, re) =>
            OXn(G, [...zn, ...n7t, ...z], {
              dir: e,
              env: O,
              abortSignal: le.signal,
              timeout: te,
              maxBuffer: us,
              preserveOutputOnError: !1,
              ...(re === void 0 ? { stdin: "ignore" } : { input: re }),
            }),
          );
        } finally {
          le.cleanup();
        }
      },
      M = `refs/remotes/${n}/`,
      ne = w === void 0 ? null : `${M}${w}`,
      S = w !== void 0 && w === r,
      D = (v, ee) =>
        _s(v, {
          remoteName: n,
          pushed: ee,
          staleRef: ne,
          head: R,
          headCommit: i,
          namesTip: o,
          nameContaining: a,
        }),
      T = await B(ls, async (v) => {
        if (r !== "HEAD" && !S) {
          let ae = await v(["show-ref", "--verify", "--quiet", `${M}${r}`]);
          if (ae.exitCode === 0) {
            if (!c) return { kind: "on_remote" };
            let Xe = await or(v, `${M}${r}`, R);
            if (
              Xe === null ||
              (Xe > 0 &&
                (await v(["rev-parse", "--is-shallow-repository"])).stdout.trim() !== "false")
            )
              return { kind: "on_remote" };
            return { kind: "on_remote", aheadCount: Xe };
          }
          if (ae.exitCode !== 1) return { kind: "unknown", cause: "git_failed" };
        }
        let ee = S ? !0 : await ws(v, n);
        if (ee !== !0)
          return { kind: "unknown", cause: ee === null ? "git_failed" : "refspec_not_covering" };
        if (r === "HEAD") return { kind: "search_all_refs", defaultBranch: null };
        let [te, le, { creationRead: z, creation: re, refsAt: he }] = await Promise.all([
            Ss(v, M).catch(() => null),
            ms(v, M).catch(() => []),
            fs(v, r)
              .catch(() => "read_failed")
              .then(async (ae) => ({
                creationRead: ae,
                creation: typeof ae === "object" ? ae : null,
                refsAt: I
                  ? await hs(v, M, R, typeof ae === "object" ? ae.commit : null).catch(() => ({
                      atHead: [],
                      atCreation: [],
                    }))
                  : { atHead: [], atCreation: [] },
              })),
          ]),
          we = te?.name === w ? null : (te?.name ?? null),
          Oe = re === null ? null : gs(re.from, n),
          Z = await ps(
            v,
            C([
              ...(te?.refs ?? []),
              ...le,
              ...he.atHead.filter((ae) => ae !== ne).slice(0, 1),
              ...he.atCreation.filter((ae) => ae !== ne).slice(0, 1),
              ...(Oe === null ? [] : [Oe]),
            ]).filter((ae) => ae !== ne),
          ).catch(() => []),
          oe = Z.length === 0 ? null : await D(v, { kind: "own", present: Z });
        if (oe?.kind !== "pushed_ancestor")
          return (
            er(P, re === null ? nr(z) : "no_first_answer"),
            { kind: "search_all_refs", defaultBranch: we }
          );
        let ce = { ...oe, fromOwnRefs: !0 },
          Ln =
            re !== null &&
            (re.commit === ce.commit ||
              (await v(["merge-base", "--is-ancestor", re.commit, ce.commit])).exitCode === 0);
        return (
          er(P, re === null ? nr(z) : Ln ? "below_start" : "not_below_start"),
          Ln ? ce : { kind: "search_all_refs", defaultBranch: we, orElse: ce }
        );
      });
    if (T.kind !== "search_all_refs") return T;
    let H = () => _?.aborted === !0;
    if (H()) {
      if (T.orElse !== void 0) return T.orElse;
      return r === "HEAD"
        ? { kind: "unknown", cause: "git_failed" }
        : { kind: "not_on_remote", searchFailure: "git_failed", defaultBranch: T.defaultBranch };
    }
    let X = () => B(ds, (v) => D(v, { kind: "all" })),
      q = await X(),
      ge = q.kind === "unknown" && q.cause === "git_failed" && !H(),
      A = ge ? await X() : q;
    try {
      N?.(ge ? 2 : 1);
    } catch {}
    let V = T.orElse;
    if (V !== void 0) return A.kind === "pushed_ancestor" ? A : V;
    if (S && A.kind === "none")
      return {
        kind: "not_on_remote",
        searchFailure: "nothing_beneath",
        defaultBranch: T.defaultBranch,
      };
    return A.kind === "unknown" && r !== "HEAD"
      ? { kind: "not_on_remote", searchFailure: A.cause, defaultBranch: T.defaultBranch }
      : A;
  } catch {
    return { kind: "unknown", cause: "threw" };
  }
}
function er(e, n) {
  try {
    e?.(n);
  } catch {}
}
async function fs(e, n) {
  let r = await e([
    "-c",
    "log.showSignature=false",
    "log",
    "-g",
    "--format=%H%x00%gs",
    `refs/heads/${n}`,
    "--",
  ]);
  if (r.exitCode !== 0) return "read_failed";
  let i = r.stdout
      .split(`
`)
      .filter((u) => u.trim() !== "")
      .at(-1),
    [o = "", a = ""] = (i ?? "").split("\x00"),
    c = "branch: Created from ";
  return mbe.test(o) && a.startsWith(c) ? { commit: o, from: a.slice(c.length).trim() } : "none";
}
function nr(e) {
  return e === "read_failed" ? "read_failed" : "no_creation_entry";
}
function gs(e, n) {
  let r = `refs/remotes/${n}/`,
    i = `${n}/`,
    o = e.startsWith(r) ? e.slice(r.length) : e.startsWith(i) ? e.slice(i.length) : null;
  return o === null || o === "" || o === "HEAD" || /[\s~^:?*[\\]|\.\.|@\{/.test(o)
    ? null
    : `${r}${o}`;
}
async function ms(e, n) {
  let r = await e(["for-each-ref", "--format=%(refname)%00%(upstream)", "refs/heads/"]);
  if (r.exitCode !== 0) return [];
  return r.stdout
    .split(`
`)
    .filter(Boolean)
    .flatMap((i) => {
      let [o = "", a = ""] = i.split("\x00");
      return [`${n}${o.slice(11)}`, a];
    })
    .filter((i) => i.startsWith(n) && i.length > n.length && i !== `${n}HEAD`);
}
async function hs(e, n, r, i) {
  let o = await e([
    "for-each-ref",
    `--points-at=${r}`,
    ...(i === null ? [] : [`--points-at=${i}`]),
    "--format=%(objectname) %(refname)",
    n,
  ]);
  if (o.exitCode !== 0) return { atHead: [], atCreation: [] };
  let a = o.stdout
    .split(`
`)
    .flatMap((c) => {
      let [u = "", f = ""] = c.trim().split(" ");
      return f.startsWith(n) && f !== `${n}HEAD` ? [{ commit: u, ref: f }] : [];
    });
  return {
    atHead: a.filter((c) => c.commit !== i).map((c) => c.ref),
    atCreation: a.filter((c) => c.commit === i).map((c) => c.ref),
  };
}
async function ps(e, n) {
  let r = await ir(n, rr).reduce(async (o, a) => {
      let c = await o,
        u = await e(["for-each-ref", "--format=%(objectname) %(refname)", ...a]);
      if (u.exitCode !== 0) throw Error("for-each-ref failed");
      let f = u.stdout
        .split(`
`)
        .flatMap((g) => {
          let [m = "", h = ""] = g.trim().split(" ");
          return mbe.test(m) && a.includes(h) ? [{ ref: h, commit: m }] : [];
        });
      return (c.push(f), c);
    }, Promise.resolve([])),
    i = new Map(r.flat().map(({ ref: o, commit: a }) => [o, a]));
  return n.flatMap((o) => {
    let a = i.get(o);
    return a === void 0 ? [] : [{ ref: o, commit: a }];
  });
}
var rr = 64;
function ir(e, n) {
  return Array.from({ length: Math.ceil(e.length / n) }, (r, i) => e.slice(i * n, (i + 1) * n));
}
async function _s(
  e,
  { remoteName: n, pushed: r, staleRef: i, head: o, headCommit: a, namesTip: c, nameContaining: u },
) {
  let f = `refs/remotes/${n}/`;
  try {
    if (r.kind === "all") {
      let I = await e(["for-each-ref", "--count=3", "--format=%(refname)", f]);
      if (I.exitCode !== 0) return { kind: "unknown", cause: "git_failed" };
      if (
        I.stdout
          .split(`
`)
          .every(
            (P) => P.trim() === "" || (i !== null && (P.trim() === i || P.trim() === `${f}HEAD`)),
          )
      )
        return { kind: "none", defaultBranch: null };
    }
    let g = await e(
      [
        "--no-replace-objects",
        "rev-list",
        `--max-count=${Qt + 1}`,
        "--parents",
        o,
        ...(r.kind === "all"
          ? [
              "--not",
              ...(i === null ? [] : [`--exclude=${i.slice(13)}`, `--exclude=${n}/HEAD`]),
              `--remotes=${n}`,
            ]
          : ["--stdin"]),
        "--",
      ],
      r.kind === "all"
        ? void 0
        : r.present
            .map(({ commit: I }) => `^${I}`)
            .join(`
`),
    );
    if (g.exitCode !== 0) return { kind: "unknown", cause: "git_failed" };
    let m = g.stdout
      .split(`
`)
      .map((I) => I.trim().split(" ").filter(Boolean))
      .filter((I) => I.length > 0);
    if (m.length > Qt) return { kind: "none", defaultBranch: await Je(e, f) };
    if (m.some((I) => I.some((P) => !mbe.test(P)))) return { kind: "unknown", cause: "git_failed" };
    if (m.length > 0) {
      let I = await e(
        [...Ehe, "--no-replace-objects", "rev-list", "--no-walk=unsorted", "--parents", "--stdin"],
        m
          .map(([P]) => P)
          .join(`
`),
      );
      if (I.exitCode !== 0) return { kind: "unknown", cause: "git_failed" };
      if (I.stdout.trim() !== g.stdout.trim())
        return { kind: "unknown", cause: "parents_misstated" };
    }
    let h, w;
    if (m.length === 0 && a !== void 0) (h = a), (w = 0);
    else if (m.length === 0) {
      let I = await e(["rev-parse", "-q", "--verify", "HEAD^{commit}"]),
        P = I.stdout.trim();
      if (I.exitCode !== 0 || !mbe.test(P)) return { kind: "unknown", cause: "git_failed" };
      (h = P), (w = 0);
    } else {
      let I = new Set(m.map(([O]) => O)),
        P = C(m.flatMap(([, ...O]) => O.filter((G) => !I.has(G)))).slice(0, cs),
        [j, ...R] = P;
      if (j === void 0) return { kind: "none", defaultBranch: await Je(e, f) };
      if (R.length === 0) (h = j), (w = m.length);
      else {
        let O = await bs(e, P, o);
        if (O === null) return { kind: "unknown", cause: "git_failed" };
        (h = O.candidate), (w = Math.max(O.beyond, m.length));
      }
    }
    if (r.kind === "all") {
      let I = c || u ? await ks(e, f, [f], h, i) : null,
        P = u && I === null ? await tr(e, f, [f], h, i) : null;
      return {
        kind: "pushed_ancestor",
        commit: h,
        aheadCount: w,
        branch: I,
        ...(P !== null && { containedIn: P }),
      };
    }
    let _ = r.present.find(({ commit: I }) => I === h),
      x = _ === void 0 ? null : _.ref.slice(f.length),
      N =
        x ??
        (await ir(
          r.present.map(({ ref: I }) => I),
          rr,
        ).reduce(async (I, P) => (await I) ?? tr(e, f, P, h, i), Promise.resolve(null)));
    return {
      kind: "pushed_ancestor",
      commit: h,
      aheadCount: w,
      branch: x,
      ...(u && x === null && N !== null && { containedIn: N }),
      ...(N !== null && { foundOn: N }),
    };
  } catch {
    return { kind: "unknown", cause: "threw" };
  }
}
async function or(e, n, r) {
  let i = await e(["rev-list", "--count", `${n}..${r}`, "--"]),
    o = Number.parseInt(i.stdout.trim(), 10);
  return i.exitCode === 0 && Number.isSafeInteger(o) && o >= 0 ? o : null;
}
async function ws(e, n) {
  let r = await e(["config", "--get-all", `remote.${n}.fetch`]);
  if (r.exitCode === 1) return !1;
  if (r.exitCode !== 0) return null;
  return ys(
    r.stdout
      .split(`
`)
      .map((i) => i.trim())
      .filter(Boolean),
    n,
  );
}
function ys(e, n) {
  if (e.some((r) => r.startsWith("^"))) return !1;
  return e.some((r) => {
    let [i, o] = r.replace(/^\+/, "").split(":");
    return i === "refs/heads/*" && o === `refs/remotes/${n}/*`;
  });
}
async function bs(e, n, r) {
  let i = await Promise.all(n.map(async (a) => ({ candidate: a, beyond: await or(e, a, r) }))),
    o = null;
  for (let { candidate: a, beyond: c } of i) {
    if (c === null) return null;
    if (o === null || c < o.beyond) o = { candidate: a, beyond: c };
  }
  return o;
}
async function ks(e, n, r, i, o) {
  return sr(e, n, r, ["--points-at", i], o);
}
async function tr(e, n, r, i, o) {
  return sr(e, n, r, ["--contains", i], o);
}
async function sr(e, n, r, i, o) {
  let [a, c] = await Promise.all([
    e(["for-each-ref", ...i, "--format=%(refname)", ...r]),
    Je(e, n),
  ]);
  if (a.exitCode !== 0) return null;
  let u = (g) => (r.length === 1 && r[0] === n ? !0 : r.includes(g)),
    f = a.stdout
      .split(`
`)
      .map((g) => g.trim())
      .filter((g) => g.startsWith(n) && g !== `${n}HEAD` && g !== o && u(g))
      .map((g) => g.slice(n.length));
  return (c !== null && f.includes(c) ? c : null) ?? f[0] ?? null;
}
async function Je(e, n) {
  let r = await e(["symbolic-ref", "-q", `${n}HEAD`]),
    i = r.stdout.trim();
  if (r.exitCode !== 0 || !i.startsWith(n) || i.length <= n.length) return null;
  return (await e(["show-ref", "--verify", "--quiet", i])).exitCode === 0
    ? i.slice(n.length)
    : null;
}
async function Ss(e, n) {
  let r = await Je(e, n),
    i = C([...(r === null ? [] : [r]), ...Zrn]),
    o = await e(["for-each-ref", "--format=%(refname)", ...i.map((f) => `${n}${f}`)]);
  if (o.exitCode !== 0) return null;
  let a = o.stdout
      .split(`
`)
      .map((f) => f.trim()),
    c = i.filter((f) => a.includes(`${n}${f}`)),
    [u] = c;
  return u === void 0 ? null : { name: u, refs: c.map((f) => `${n}${f}`) };
}
function VUr(e) {
  let r = `${{ no_git: "This folder is not a git repository, so", trust_unconfirmed: "This folder's trust has not been confirmed, so its git remote was not read and", no_github_repository: "No GitHub repository was found for this folder, so" }[e]} the cloud session starts empty: nothing from this folder is copied into it.`;
  return e === "no_github_repository" ? `${r} ${VEn}` : r;
}
function Cra({ branch: e, host: n, revision: r, advisesPush: i = !0, goneFromGithub: o = !1 }) {
  let a = GS(r);
  return `Branch ${GS(e)} ${o ? "is not on GitHub" : `is not on ${Gr(n) ? "GitHub" : n} as of the last fetch`}, so the cloud session starts from the default branch, ${a}, instead, without the commits that ${a} lacks or any uncommitted changes.${i ? " Push the branch, then start a new session to use it." : ""}`;
}
function Rra({ branch: e, aheadCount: n, remoteName: r, advisesPush: i }) {
  let o = GS(e),
    a = n === 1;
  return `Branch ${o} is ${a ? "1 commit" : `${n.toLocaleString("en-US")} commits`} ahead of ${r}/${o} (as last fetched), so the cloud session starts without ${a ? "it" : "them"} and without any uncommitted changes.${i ? ` Push the branch and start a new session to have ${a ? "that commit" : "those commits"}.` : ""}`;
}
function xra({
  branch: e,
  start: n,
  remoteName: r,
  host: i,
  byName: o,
  carried: a,
  isAheadOfRemote: c = !1,
  advisesPush: u = !0,
}) {
  let f = GS(e),
    g = n.branch === null ? null : GS(n.branch),
    m = o === null ? null : GS(o),
    h =
      e === "HEAD"
        ? "This checkout is on a detached HEAD"
        : c
          ? `Branch ${f} is too far ahead of ${r}/${f} to start from there`
          : `Branch ${f} is not on ${Gr(i) ? "GitHub" : i}`,
    w = n.commit.slice(0, 12),
    _ = g === null ? `commit ${w}` : `${r}/${g} (${w})`,
    x = n.aheadCount === 1 ? "1 commit" : `${n.aheadCount} commits`,
    N =
      n.fromOwnRefs === !0 && n.foundOn !== void 0 && n.aheadCount > 0
        ? `${r}/${GS(n.foundOn)}`
        : null,
    I = n.fromOwnRefs === !0 && N === null && n.aheadCount > 0,
    P =
      n.aheadCount === 0
        ? `its own commit, which ${g === null ? "the remote has" : `${r}/${g} has`} (${w})`
        : N !== null
          ? `the newest commit beneath it that ${N} has (${w}), ${x} back`
          : I
            ? `a pushed commit beneath it, ${_}, ${x} back`
            : `the newest pushed commit beneath it, ${_}, ${x} back`,
    j =
      m === null
        ? `the cloud session starts from ${P}`
        : `the cloud session starts from the tip of ${m} on ${i} instead (a host other than github.com is not asked for a commit by id)`,
    R =
      a || (n.aheadCount === 0 && o === null)
        ? ""
        : `${N !== null ? ` Commits that ${N} lacks, and any uncommitted changes, stay on this machine` : I ? " Later commits and any uncommitted changes stay on this machine" : ` ${n.aheadCount === 0 ? "Uncommitted changes" : n.aheadCount === 1 ? "That commit and any uncommitted changes" : `Those ${n.aheadCount} commits and any uncommitted changes`} stay on this machine`}${u || n.aheadCount === 0 ? "; push the branch to start from it" : ""}.`;
  return `${h}, so ${j}.${R}`;
}
export {
  BGs,
  eGe,
  nrt,
  tGe,
  jUo,
  xql,
  O3e,
  _ra,
  gv,
  jGs,
  xXn,
  PXn,
  WUo,
  Pql,
  WGs,
  UUr,
  Oql,
  iSt,
  GUo,
  zUo,
  BUr,
  jUr,
  GGs,
  Iql,
  Mql,
  Sra,
  aSt,
  lSt,
  Dql,
  Lql,
  zGs,
  e7t,
  o3,
  OXn,
  nGe,
  Hql,
  GEn,
  KGs,
  zEn,
  KUo,
  VGs,
  WUr,
  GUr,
  Nql,
  VUo,
  wra,
  qUo,
  KEn,
  bra,
  kra,
  oGe,
  zUr,
  vra,
  Era,
  vhe,
  IXn,
  Fql,
  t7t,
  d9,
  Tra,
  YUo,
  I3e,
  MXn,
  H0t,
  Ehe,
  n7t,
  Ara,
  VEn,
  XUo,
  qGs,
  $ql,
  JUo,
  mbe,
  Uql,
  KUr,
  VUr,
  Cra,
  Rra,
  xra,
};
