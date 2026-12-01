// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { H, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { YJe, W$n, xas, nmi, KOd } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ap, XY, s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { ke, lr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Er, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { _s, py } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Tp } from "/$bunfs/root/chunk-fec5znh0.js";
import { cX } from "/$bunfs/root/chunk-h74qjyr6.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { _Y } from "/$bunfs/root/chunk-pjr6yk99.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { lk, jno, CVo } from "/$bunfs/root/chunk-y5yhn7bn.js";
import {
  Hdo,
  $Et,
  u0n,
  YQr,
  uHa,
  Nkd,
  Fkd,
  hri,
  w7o,
  f0n,
  p0n,
} from "/$bunfs/root/chunk-mv90kh52.js";
import { SK } from "/$bunfs/root/chunk-jmttc0gz.js";
import { Jy, _7o, J$, Yg, lHa, Mkd, dHa, c0n } from "/$bunfs/root/chunk-wpd5bq1b.js";
import { FB, zw, wUt } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { w9e, Of } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Np } from "/$bunfs/root/chunk-z48wzrc7.js";
import { oco, qye } from "/$bunfs/root/chunk-54d11n3h.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { lstatSync as an, realpathSync as be, statSync as un } from "fs";
import { homedir as Q } from "os";
import { join as dn, posix as v } from "path";
import { realpath as ae } from "fs/promises";
import { homedir as We } from "os";
import { win32 as R } from "path";
import { readlink as Ne, realpath as te, stat as Ue } from "fs/promises";
import { join as k } from "path";
function He(e) {
  let n = e
    .toLowerCase()
    .split(/[\\/]+/)
    .filter(Boolean);
  return n.at(-2) === "windowsapps" && n.at(-3) === "microsoft";
}
async function O(e) {
  try {
    return (await Ue(e)).isFile() ? e : null;
  } catch {
    return null;
  }
}
async function oe(e) {
  let n;
  try {
    n = await Ne(e);
  } catch {
    return null;
  }
  if (!KOd(n)) return null;
  return O(n);
}
async function ie(e) {
  if (K()) return null;
  let n = E() === "windows" ? (e ?? FWo()) : void 0,
    o = await re("pwsh", e);
  if (o && E() === "windows" && He(o)) {
    let l = await oe(o);
    if (l) return (a("shell_powershell_detect", "store_alias_on_path"), l);
    o = null;
  }
  if (o) {
    if (E() === "linux") {
      let l = await te(o).catch(() => o);
      if (o.startsWith("/snap/") || l.startsWith("/snap/")) {
        let d = (await O("/opt/microsoft/powershell/7/pwsh")) ?? (await O("/usr/bin/pwsh"));
        if (d) {
          let f = await te(d).catch(() => d);
          if (!d.startsWith("/snap/") && !f.startsWith("/snap/"))
            return (a("shell_powershell_detect", "snap_workaround"), d);
        }
      }
    }
    return (c("shell_powershell_detect"), o);
  }
  if (n) {
    let { programFiles: l, localAppData: d, userProfile: f } = n,
      u = qye(n.systemRoot),
      [p, h, A, T] = await Promise.all([
        oco(l) ? O(k(l, "PowerShell", "7", "pwsh.exe")) : null,
        oco(d) ? oe(k(d, "Microsoft", "WindowsApps", "pwsh.exe")) : null,
        oco(f) ? O(k(f, ".dotnet", "tools", "pwsh.exe")) : null,
        O(k(u, "System32", "WindowsPowerShell", "v1.0", "powershell.exe")),
      ]),
      x = p ?? h ?? A;
    if (x) return (a("shell_powershell_detect", "windows_fallback_path"), x);
    if (T) return (a("shell_powershell_detect", "fell_back_to_powershell_5"), T);
  }
  let r = await re("powershell", e);
  if (r) return (a("shell_powershell_detect", "fell_back_to_powershell_5"), r);
  return null;
}
async function re(e, n) {
  return n === void 0 ? Ap(e) : XY(e, n.path ?? "");
}
function FWo() {
  return {
    path: s.PATH,
    programFiles: s.ProgramFiles,
    localAppData: s.LOCALAPPDATA,
    userProfile: s.USERPROFILE,
    systemRoot: s.SYSTEMROOT,
  };
}
function szr(e) {
  if (K()) return Promise.resolve(null);
  let n = cX();
  return ((n.organizationsPowerShellPath ??= ie(e)), n.organizationsPowerShellPath);
}
function RN() {
  if (K()) return Promise.resolve(null);
  let e = cX();
  if (!e.powerShellPath) {
    e.resolvedPowerShellPath = void 0;
    let n = ie().then((o) => {
      if (e.powerShellPath === n) e.resolvedPowerShellPath = o;
      return o;
    });
    e.powerShellPath = n;
  }
  return e.powerShellPath;
}
function ufa() {
  return cX().resolvedPowerShellPath;
}
async function $Wo() {
  let e = await RN();
  return e ? le(e) : null;
}
function UXl() {
  let e = ufa();
  return typeof e === "string" ? le(e) : e;
}
function le(e) {
  return sl(e.split(/[/\\]/))
    .toLowerCase()
    .replace(/\.exe$/, "") === "pwsh"
    ? "core"
    : "desktop";
}
function BXl() {
  if (E() !== "windows") return [];
  let { result: e } = m,
    n = [e.settled ? e.documents : null, ...(e.settled && !e.failed ? e.kept : []), ...me()].filter(
      (o) => o !== null,
    );
  return C(
    n
      .flatMap((o) => [o, m.resolved.get(o) ?? o])
      .flatMap((o) => [R.join(o, "PowerShell"), R.join(o, "WindowsPowerShell")]),
  );
}
function jXl() {
  if (E() !== "windows") return [];
  let { result: e } = m,
    n = C([...fe(), Ve(), ...(e.settled && !e.failed ? y(e.autoRun) : [])]);
  return C(n.flatMap((o) => [o, m.resolved.get(o) ?? o]));
}
function fe() {
  return ["APPDATA", "LOCALAPPDATA"].flatMap((e) => {
    let n = F(w(e));
    return n === null ? [] : [n];
  });
}
function Ve() {
  let e = F(w("ProgramData") || w("PROGRAMDATA") || w("ALLUSERSPROFILE")) ?? Ke;
  return R.join(e, "Microsoft", "Windows", "Start Menu");
}
function me() {
  return [w("OneDrive"), w("OneDriveConsumer"), w("OneDriveCommercial")]
    .filter((e) => e !== void 0 && J$(e))
    .map((e) => R.join(e, "Documents"));
}
function w(e) {
  let n = Wc();
  return n !== void 0 ? n[e] : s[e];
}
function WXl() {
  return E() === "windows" && !m.result.settled;
}
function GXl() {
  let { result: e } = m;
  return E() === "windows" && e.settled && e.failed ? e.why : void 0;
}
var ffa = "served-profile-dirs-unreadable";
async function vYe() {
  if (E() !== "windows" || pe()) return;
  if (ge() && m.unresolved.length > 0) {
    (m.inFlight ??= B(m.unresolved)
      .then(async ({ resolved: e, unresolved: n, missing: o }) => {
        let { result: r } = m,
          l;
        try {
          l = r.settled && !r.failed ? await Qe(r, o) : void 0;
        } catch (d) {
          i(d),
            (l = j(
              P(
                `checking a missing profile folder against PowerShell threw (${d instanceof Error ? d.message : String(d)})`,
              ),
            ));
        }
        if (
          ((m.resolved = new Map([...m.resolved, ...e, ...(l?.its?.resolved ?? [])])),
          (m.unresolved = [...n, ...(l?.its?.unresolved ?? [])]),
          (m.unresolvedAskedAt = Date.now()),
          l !== void 0)
        )
          m.result = l.result;
        if (((m.inFlight = void 0), e.size > 0 || l !== void 0)) G();
      })
      .catch((e) => {
        (m.inFlight = void 0),
          (m.unresolvedAskedAt = Date.now()),
          i(e),
          t(
            `[toolHosts] Re-asking the unresolved folders threw (${e instanceof Error ? e.message : String(e)}); they are asked again the next time serving or a bind starts.`,
          );
      })),
      await m.inFlight;
    return;
  }
  (m.inFlight ??= qe()
    .catch((e) => ({
      settled: !0,
      documents: null,
      failed: !0,
      retry: !0,
      why: e instanceof Error ? e.message : "the read threw",
    }))
    .then(async (e) => {
      let { resolved: n, unresolved: o } = await B([
        ...(e.failed || e.documents === null ? [] : [e.documents]),
        ...(e.failed ? [] : e.kept),
        ...me(),
        ...(e.failed ? [] : y(e.autoRun)),
        ...fe(),
      ]);
      if (
        ((m.resolved = n),
        (m.unresolved = o),
        (m.unresolvedAskedAt = Date.now()),
        (m.result = e),
        (m.inFlight = void 0),
        e.failed)
      )
        t(
          `[toolHosts] Could not read where this machine keeps its profile folders (${e.why}); its tools are not offered to cloud sessions until the next start reads them.`,
        );
      G();
    })
    .catch((e) => {
      (m.result = {
        settled: !0,
        documents: null,
        failed: !0,
        retry: !0,
        why: e instanceof Error ? e.message : "settling the read threw",
      }),
        (m.inFlight = void 0),
        i(e),
        t(
          `[toolHosts] Settling the profile-folder read threw (${e instanceof Error ? e.message : String(e)}); serving stays off until the next start reads again.`,
        ),
        G();
    })),
    await m.inFlight;
}
function G() {
  try {
    m.settled.emit();
  } catch (e) {
    t(
      `[toolHosts] A profile-directory listener threw: ${e instanceof Error ? e.message : String(e)}`,
    );
  }
}
function pfa() {
  return E() !== "windows" || pe() ? void 0 : vYe();
}
function UWo(e) {
  return m.settled.subscribe(e);
}
var m = se(
  {
    result: { settled: !1 },
    resolved: new Map(),
    unresolved: [],
    unresolvedAskedAt: 0,
    inFlight: void 0,
    settled: ze(),
    volumeAnswers: new Map(),
    powershellAnswer: void 0,
  },
  (e) => {
    (e.result = { settled: !1 }),
      (e.resolved = new Map()),
      (e.unresolved = []),
      (e.unresolvedAskedAt = 0),
      (e.inFlight = void 0),
      e.settled.clear(),
      e.volumeAnswers.clear(),
      (e.powershellAnswer = void 0);
  },
);
function pe() {
  return ge() && (m.unresolved.length === 0 || Date.now() - m.unresolvedAskedAt < Ge);
}
var Ge = 60000;
function ge() {
  let { result: e } = m;
  return e.settled && (!e.failed || !e.retry);
}
function je(e, n, o) {
  let r = he(n)
    .exec(e)?.[1]
    ?.replace(/%([^%]+)%/g, (l, d) => o[d.toUpperCase()] ?? l);
  return F(r);
}
function he(e, n = "REG_(?:EXPAND_)?SZ") {
  return new RegExp(
    "^[ \\t]+" + e.replace(/ /g, "[ ]") + "[ \\t]+" + n + "[ \\t]+(.+?)[ \\t]*\\r?$",
    "im",
  );
}
function Be(e) {
  let n = e.trim().split(/\r?\n/).pop()?.trim() ?? "",
    o = F(/^\d{1,5}(,\d{1,5})*$/.test(n) ? String.fromCharCode(...n.split(",").map(Number)) : n);
  return o !== null && /\.ps1$/i.test(o) ? R.dirname(R.dirname(o)) : null;
}
function F(e) {
  return e === void 0 || /[%?\uFFFD]/.test(e) || !J$(e) ? null : e;
}
async function we() {
  let e = R.join(Ye, "System32", "reg.exe");
  if (await Tp(e)) return e;
  let n = w("SystemRoot") || w("SYSTEMROOT");
  return oco(n) ? R.join(n, "System32", "reg.exe") : void 0;
}
var Ye = "C:\\Windows",
  Ke = "C:\\ProgramData",
  _e = "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders";
async function qe() {
  let e = await Xe();
  if (!e.failed && e.documents !== "unplaceable" && e.autoRun.every(([, o]) => o !== "unplaceable"))
    return de(e.autoRun, e.documents);
  let n = await Ee();
  if (n.failed)
    return P(
      `${e.failed ? e.why : `reg.exe could not place the key's ${Y(e.autoRun, e.documents).join(" and ")}`}; ${n.why}`,
      (e.failed ? e.retry : !0) || n.retry,
    );
  if (e.failed && n.autoRun === "unreadable")
    return P(`${e.why}; PowerShell could not read the User Shell Folders key`);
  return de(
    z(...(e.failed ? [] : [e.autoRun]), ...(n.autoRun === "unreadable" ? [] : [n.autoRun])),
    e.failed || e.documents === "unplaceable" ? { placed: [n.documents] } : e.documents,
  );
}
async function de(e, n) {
  let o = typeof n === "object" ? (n.placed[0] ?? null) : null,
    r = [...(o === null ? [] : [o]), ...y(e)],
    l = (await Promise.all(r.map(async (A) => ("missing" in (await Ae(A)) ? [A] : [])))).flat(),
    d = l.length > 0 ? await Re(o !== null && l.includes(o) ? o : null, l) : void 0;
  if (d !== void 0 && d.failed) return d;
  let f = d?.autoRun,
    u = f === void 0 ? e : z(e, f),
    p = Y(u, n);
  if (p.length > 0) return Se(p);
  let h = d?.documents ?? null;
  return {
    settled: !0,
    documents: h ?? o,
    kept: h !== null && o !== null && h !== o ? [o] : [],
    autoRun: u,
    failed: !1,
  };
}
async function Qe(e, n) {
  let o = [...(e.documents === null ? [] : [e.documents]), ...y(e.autoRun)].filter((h) =>
    n.includes(h),
  );
  if (o.length === 0) return;
  let r = e.documents !== null && o.includes(e.documents),
    l = await Re(r ? e.documents : null, o);
  if (l.failed) return j(l);
  let d = l.autoRun === void 0 ? e.autoRun : z(e.autoRun, l.autoRun),
    f = Y(d, "absent");
  if (f.length > 0) return j(Se(f));
  let u = l.documents !== null && l.documents !== e.documents ? l.documents : null,
    p = y(d).filter((h) => !y(e.autoRun).includes(h));
  if (u === null && p.length === 0) return;
  return {
    result: {
      ...e,
      documents: u ?? e.documents,
      kept: C([...e.kept, ...(u === null || e.documents === null ? [] : [e.documents])]),
      autoRun: d,
    },
    its: await B([...(u === null ? [] : [u]), ...p]),
  };
}
function j(e) {
  return (
    Pe(),
    t(
      `[toolHosts] Asked again where this machine keeps its profile folders and could not settle it \u2014 ${e.why}; its tools are not offered to cloud sessions until the next start reads again.`,
    ),
    { result: e }
  );
}
async function Re(e, n) {
  let o = await Ee();
  if (o.failed) return ce(n, o.why);
  let r = n.filter((l) => l !== e);
  if (o.autoRun === "unreadable" && r.length > 0)
    return ce(r, "its registry provider could not read the User Shell Folders key");
  return {
    failed: !1,
    documents: e === null ? null : o.documents,
    autoRun: o.autoRun === "unreadable" ? void 0 : o.autoRun,
  };
}
function ce(e, n) {
  return P(
    `${e.join(" and ")} ${e.length === 1 ? "does not exist on its volume" : "do not exist on their volumes"} as read, and PowerShell could not say where ${e.length === 1 ? "the folder is" : "they are"} (${n})`,
  );
}
function Y(e, n) {
  return [
    ...(n === "unplaceable" ? ["Personal"] : []),
    ...e.flatMap(([o, r]) => (r === "unplaceable" ? [o] : [])),
  ];
}
function z(...e) {
  return I.map((n) => {
    let o = Ze(e.map((r) => Je(r, n)));
    return [n, o];
  });
}
function y(e) {
  return C(e.flatMap(([, n]) => (typeof n === "object" ? n.placed : [])));
}
function Se(e) {
  return P(
    `the User Shell Folders key's ${e.join(" and ")} could not be placed by any source that read ${e.length === 1 ? "it" : "them"}`,
  );
}
function Ze(e) {
  let n = C(e.flatMap((o) => (typeof o === "object" ? o.placed : [])));
  if (n.length > 0) return { placed: n };
  return e.includes("unplaceable") ? "unplaceable" : "absent";
}
function Je(e, n) {
  return e.find(([o]) => o === n)?.[1] ?? "absent";
}
async function Xe() {
  let e = await we();
  if (e === void 0) return P("no reg.exe under a local Windows directory", !1);
  let {
    stdout: n,
    stderr: o,
    exitCode: r,
    timedOut: l,
  } = await At(e, ["query", _e], { cwd: R.dirname(e), timeout: 5000, stdin: "ignore" });
  if (l || r === void 0) return P(l ? "reg.exe took over five seconds" : "reg.exe did not run");
  if (r !== 0)
    return /unable to find/i.test(`${o}${n}`)
      ? { failed: !1, documents: "absent", autoRun: [] }
      : P(`reg.exe exited ${r}`);
  let d = {
      USERPROFILE: We(),
      USERNAME: w("USERNAME"),
      HOMESHARE: w("HOMESHARE"),
      HOMEDRIVE: w("HOMEDRIVE"),
      HOMEPATH: w("HOMEPATH"),
      APPDATA: w("APPDATA"),
      LOCALAPPDATA: w("LOCALAPPDATA"),
    },
    f = (u) => {
      let p = he(u, "REG_\\w+").exec(n)?.[1]?.trim();
      if (p === void 0 || p === "") return "absent";
      let h = je(n, u, d);
      return h === null ? "unplaceable" : { placed: [h] };
    };
  return { failed: !1, documents: f("Personal"), autoRun: I.map((u) => [u, f(u)]) };
}
var I = ["AppData", "Local AppData", "Start Menu", "Programs", "Startup"],
  en = [
    `$k='HKCU:\\${_e.slice(5)}'`,
    "$p=$null;$x='!';try{$p=Get-ItemProperty -LiteralPath $k -ErrorAction Stop;$x=''}catch{if($_.FullyQualifiedErrorId -like 'PathNotFound,*'){$x=''}}",
    `foreach($n in ${I.map((e) => `'${e}'`).join(",")}){$v=$x;if($null -ne $p -and $null -ne $p.$n){$v=([int[]][char[]][string]$p.$n) -join ','};$n+'='+$v}`,
    "([int[]][char[]]$PROFILE.CurrentUserAllHosts) -join ','",
  ].join(";");
function Ee() {
  return (m.powershellAnswer ??= nn());
}
async function nn() {
  let e = await RN();
  if (e === null || !R.isAbsolute(e)) return P("no PowerShell was found to ask for $PROFILE");
  let n = Wc(),
    {
      stdout: o,
      exitCode: r,
      timedOut: l,
    } = await At(e, ["-NoProfile", "-NonInteractive", "-Command", en], {
      cwd: R.dirname(e),
      timeout: 5000,
      stdin: "ignore",
      ...(n === void 0 ? {} : { env: n, extendEnv: !1 }),
    });
  if (l || r !== 0)
    return P(
      l ? "PowerShell took over five seconds to name $PROFILE" : "PowerShell did not name $PROFILE",
    );
  let d = Be(o);
  if (d === null) return P("PowerShell's $PROFILE could not be placed");
  let f = I.map((u) => [u, new RegExp(`^${u.replace(/ /g, "[ ]")}=(.*?)\\r?$`, "m").exec(o)?.[1]]);
  return {
    failed: !1,
    documents: d,
    autoRun: f.some(([, u]) => u === void 0 || u === "!")
      ? "unreadable"
      : f.flatMap(([u, p]) => (p === void 0 ? [] : [[u, tn(p)]])),
  };
}
function tn(e) {
  let n = /^\d{1,5}(,\d{1,5})*$/.test(e) ? String.fromCharCode(...e.split(",").map(Number)) : e;
  if (n.trim() === "") return "absent";
  let o = F(n === e ? void 0 : n);
  return o === null ? "unplaceable" : { placed: [o] };
}
function P(e, n = !0) {
  return { settled: !0, documents: null, failed: !0, retry: n, why: e };
}
async function B(e) {
  if (E() !== "windows") return { resolved: new Map(), unresolved: [], missing: [] };
  let n = await Promise.all(
    e.map(async (o) => {
      let r = await Ae(o);
      return { folder: o, outcome: "unresolved" in r ? await sn(o) : r };
    }),
  ).finally(Pe);
  return {
    resolved: new Map(
      n.flatMap(({ folder: o, outcome: r }) =>
        "resolved" in r && r.resolved !== o ? [[o, r.resolved]] : [],
      ),
    ),
    unresolved: n.flatMap(({ folder: o, outcome: r }) => ("unresolved" in r ? [o] : [])),
    missing: n.flatMap(({ folder: o, outcome: r }) => ("missing" in r ? [o] : [])),
  };
}
var on = 5000;
function Pe() {
  m.volumeAnswers.clear(), (m.powershellAnswer = void 0);
}
function Ae(e) {
  let n = m.volumeAnswers.get(e);
  if (n !== void 0) return n;
  let o = ue(rn(e), on).then((r) => r ?? { unresolved: !0 });
  return (m.volumeAnswers.set(e, o), o);
}
async function rn(e) {
  try {
    return { resolved: await ae(e) };
  } catch (n) {
    let o = b(n);
    if (o !== "ENOENT" && o !== "ENOTDIR") return { unresolved: !0 };
    let r = R.parse(e).root;
    if (r === "" || r === e) return { unresolved: !0 };
    return ae(r).then(
      (l) => ({ resolved: R.join(l, e.slice(r.length)), missing: !0 }),
      () => ({ unresolved: !0 }),
    );
  }
}
async function sn(e) {
  let n = /^([A-Za-z]):[\\/]/.exec(e)?.[1]?.toUpperCase();
  if (n === void 0) return { unresolved: !0 };
  let o = e.slice(2),
    r = ve(w("HOMESHARE"));
  if (r !== null && w("HOMEDRIVE")?.toUpperCase() === `${n}:`) return { resolved: R.join(r, o) };
  let l = await we();
  if (l === void 0) return { unresolved: !0 };
  let {
      stdout: d,
      exitCode: f,
      timedOut: u,
    } = await At(l, ["query", `HKCU\\Network\\${n}`, "/v", "RemotePath"], {
      cwd: R.dirname(l),
      timeout: 5000,
      stdin: "ignore",
    }),
    p = !u && f === 0 ? ln(d) : null;
  return p === null ? { unresolved: !0 } : { resolved: R.join(p, o) };
}
function ln(e) {
  return ve(/^[ \t]+RemotePath[ \t]+REG_SZ[ \t]+(.+?)[ \t]*\r?$/im.exec(e)?.[1]);
}
function ve(e) {
  return e !== void 0 && /^\\\\(?![?.][\\/])[^\\/]+[\\/]+[^\\/]+/.test(e) ? F(e) : null;
}
async function jHe() {
  return IR() && (Of() || (await FB()));
}
function Kbe() {
  return IR() && (Of() || zw());
}
function IR() {
  return w9e();
}
var cn = "tengu_violin_tailpiece";
function mZn() {
  try {
    return S(cn, !0) !== !1;
  } catch (e) {
    return (i(H(e)), !1);
  }
}
function hZn() {
  return Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID);
}
function BWo() {
  if (!hZn()) return;
  if (!IR()) return "disabled_switch_off";
  return wUt() ? "disabled_flag_off" : "not_ready";
}
function vst() {
  return !1;
}
function XJ() {
  return Nr.CLAUDE_CODE_REMOTE_TOOLS_SESSION_CHANNEL === !1;
}
function mfa() {
  try {
    return Nr.CLAUDE_CODE_REMOTE_TOOLS_JUMP_QUEUE ?? S("tengu_valiant_rain", !1) === !0;
  } catch (e) {
    return (i(H(e)), !1);
  }
}
function EYe() {
  let e = lr();
  return e !== null && Khe(e) === void 0;
}
function rJt() {
  return zw() && EYe();
}
function _Nt(e) {
  return e === "launched_from_home";
}
var fn = "tengu_violin_mute",
  FCn = "served-tools-muted",
  gZn = "served-tools-unmuted",
  mn = "tengu_violin_plan_classifier";
function hfa() {
  try {
    return S(mn, !0) !== !1;
  } catch {
    return !1;
  }
}
var pn = "tengu_unified_waterfall";
function gfa() {
  let e = Nr.CLAUDE_CODE_REMOTE_TOOLS_ASK_SEATS;
  if (e !== void 0) return e;
  try {
    return S(pn, !0) !== !1;
  } catch (n) {
    return (i(H(n)), !1);
  }
}
var gn = "tengu_eventual_haven";
function jWo() {
  try {
    return S(gn, !0) !== !1;
  } catch (e) {
    return (i(H(e)), !1);
  }
}
var hn = "tengu_proud_glade";
function yfa(e) {
  try {
    let n = S(hn, e);
    return typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : e;
  } catch (n) {
    return (i(H(n)), 0);
  }
}
var wn = "tengu_violin_bassbar";
function _fa() {
  try {
    return S(wn, !0) !== !1;
  } catch (e) {
    return (i(H(e)), !1);
  }
}
var _n = "bot_protected_tengu_moonlit_anchor";
function WWo() {
  return X(_n, { safe: !0 });
}
var Rn = "tengu_violin_speculative_classifier";
function Sfa(e) {
  try {
    if (!(Nr.CLAUDE_CODE_REMOTE_TOOLS_SPECULATIVE_CLASSIFIER ?? S(Rn, !1) === !0)) return !1;
    return !1;
  } catch (n) {
    return (i(H(n)), !1);
  }
}
function TYe() {
  try {
    return S(fn, !1) === !0;
  } catch {
    return !1;
  }
}
var Sn = 300000;
function En(e) {
  try {
    e();
  } catch (n) {
    i(H(n));
  }
}
function WHe(e) {
  let n = Er(e),
    o = setInterval(En, Math.round(Sn * (0.8 + Math.random() * 0.4)), e);
  return (
    o.unref(),
    () => {
      clearInterval(o), n();
    }
  );
}
function Khe(e = ke(), n = {}) {
  if (E() === "windows") return "windows";
  if (!n.ignoringMute && TYe()) return "muted";
  if (!Pn()) return "switch_off";
  let o = Hdo();
  if ($Cn(e)) return "launched_from_home";
  if (o || Hdo()) return "mount_table_unreadable";
  if (WXl()) return "profile_dirs_unread";
  if (GXl() !== void 0) return "profile_dirs_unreadable";
  return;
}
function jVd() {
  let e = Nr.CLAUDE_CODE_REMOTE_TOOLS_ADOPT_MCP;
  return e === void 0 || Le(e);
}
function Pn() {
  let e = Nr.CLAUDE_CODE_REMOTE_TOOLS_SERVE;
  return e === void 0 || Le(e);
}
function $Cn(e = ke()) {
  return Z(e, "all");
}
function wfa(e = ke()) {
  return E() === "wsl" && Z(e, "all") && !Z(e, "drives_only");
}
function Fe(e) {
  let n = D(e),
    o = e === n ? [e] : [e, n],
    r = o.map((u) => _s(u)).filter((u) => u !== null);
  if (
    r.some((u) => {
      try {
        return an(dn(u, ".git")).isSymbolicLink();
      } catch {
        return !1;
      }
    })
  )
    return "refused_outright";
  let l = r.flatMap((u) => [u, py(u)]).filter((u) => u !== null),
    d = l.map((u) => D(u)),
    f = [...l, ...d];
  if (E() === "windows" && [n, ...d].some((u) => An(Yg(u)))) return "refused_outright";
  return C([...o, ...f]);
}
function Te(e) {
  let n = E() === "wsl" ? Fe(e) : void 0;
  if (n === void 0 || n === "refused_outright") return;
  return {
    bases: n.map((o) => v.normalize(o)),
    mountPoints: [
      ...[...n, ...SK(lk())].flatMap((o) => p0n(o).slice(1)),
      ...De([Q(), D(Q())], "all"),
      ...Me("all").map(({ mountPoint: o }) => o),
    ],
  };
}
function bfa(e = ke()) {
  let n = Te(e);
  return (
    n !== void 0 &&
    (n.bases.some((o) => uHa(o, "except_two_drive_mounts")) ||
      n.mountPoints.some((o) => uHa(o, "all")))
  );
}
function kfa(e = ke()) {
  let n = Te(e);
  return n !== void 0 && [...n.bases, ...n.mountPoints].some(Nkd);
}
function Z(e, n) {
  let o = Q(),
    r = ot(),
    l = _Y();
  if (!J$(o) || !J$(r) || !J$(l)) return !0;
  let d = Fe(e);
  if (d === "refused_outright") return !0;
  if (yn(d, n) || bn(d, n)) return !0;
  let f = On(d),
    u = D(o),
    p = [o, u],
    h = [...p, ...f],
    A = xe(p),
    T = SK(lk()),
    x = E() === "windows" ? T.map((g) => D(g)) : [],
    V = C([...T, ...x]);
  if (
    E() === "windows" &&
    ([...h, ...V].some((g) => {
      let _ = c0n(Yg(g));
      return _ === "own_host" || _ === "wsl_host";
    }) ||
      [u, ...x].some((g) => c0n(Yg(g)) === "short_name"))
  )
    return !0;
  let Ie = p.map((g) => Yg(g)),
    M = C(d.flatMap(p0n));
  return (
    [...h, ...V.flatMap(p0n)].some((g) => d.some((_) => W(g, _))) ||
    M.some((g) => V.some((_) => W(g, _))) ||
    M.some((g) => [g, _7o(g)].some((_) => J(_, p, A)) || Ie.some((_) => J(dHa(Yg(g), _), [_]))) ||
    De(p, n).some((g) => M.some((_) => f0n(_, g) || f0n(g, _))) ||
    Me(n).some(({ mountPoint: g, place: _ }) =>
      M.some((ne) => f0n(g, ne) || w7o(ne, g).some(($e) => Ce(v.join(_, ...$e)))),
    ) ||
    xn([...BXl(), ...jXl()], d)
  );
}
function xe(e) {
  return E() === "wsl"
    ? e.filter((n) => {
        let o = v.normalize(n);
        return $Et(o).length > 0 || YQr(o).length > 0;
      })
    : [];
}
function De(e, n) {
  let o = xe(e);
  return C([
    ...e.flatMap((r) => p0n(r).slice(1)).filter((r) => J(r, e, o)),
    ...p0n("/")
      .slice(1)
      .filter((r) =>
        ee(r, n).some((l) => v.normalize(l) !== "/" && jno(l, ["/"], "windows_on_wsl")),
      ),
  ]);
}
function Me(e) {
  return p0n("/")
    .slice(1)
    .flatMap((n) =>
      ee(n, e)
        .filter((o) => o === "/" || CVo(o, ["/"], "windows_on_wsl"))
        .map((o) => ({ mountPoint: n, place: o })),
    );
}
function J(e, n, o = []) {
  return (
    jno(e, n) || (E() === "windows" && CVo(e, n)) || (o.length > 0 && jno(e, o, "windows_on_wsl"))
  );
}
function W(e, n) {
  let o = Yg(n),
    r = dHa(Yg(e), o);
  return Jy(r, o) || (E() === "windows" && (lHa(r, o) || Mkd(r, o))) || f0n(e, n);
}
function An(e) {
  switch (c0n(e)) {
    case void 0:
    case "webdav_host":
      return !1;
    case "numeric_host":
      return !vn.test(/^\\\\([^\\@]+)/.exec(e)?.[1] ?? "");
    default:
      return !0;
  }
}
var vn = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d?)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
function On(e) {
  if (E() !== "wsl") return [];
  return C(
    e.flatMap((n) =>
      $Et(v.normalize(n)).flatMap((o) => {
        let r = o.beneath.split("/").filter(Boolean),
          l = U(o.within.split("/"), Boolean);
        return r.length >= 2 && l <= 2 && W$n(YJe(L(r, 0)))
          ? [[o.mountPoint, ...r.slice(l, 2)].join("/").replace(/^\/\//, "/")]
          : [];
      }),
    ),
  );
}
function yn(e, n) {
  if (E() !== "wsl") return !1;
  return e.some((o) => ee(o, n).some(Ce));
}
function Ce(e) {
  return e === "/" || jno(e, ["/"], "windows_on_wsl") || CVo(e, ["/"], "windows_on_wsl");
}
function ee(e, n) {
  let o = v.normalize(e);
  return (n === "all" ? [...$Et(o), ...YQr(o)] : $Et(o)).flatMap((l) =>
    nmi(l.beneath).flatMap((d) =>
      d.length >= 2 && W$n(L(d, 0)) ? [`/${d.slice(2).join("/")}`] : [],
    ),
  );
}
function bn(e, n) {
  if (E() !== "wsl") return !1;
  return e.some((o) => {
    let r = v.normalize(o),
      l = $Et(r),
      d =
        n === "all"
          ? YQr(r).filter(
              (f) =>
                !l.some(
                  (u) =>
                    u.within === "" && u.mountPoint === f.mountPoint && u.beneath === f.beneath,
                ),
            )
          : [];
    return (
      Fn.has(Np(r.length > 1 ? r.replace(/\/+$/, "") : r)) ||
      [...l, ...d].some((f) => {
        let u = xas(f.beneath);
        return u.length === 1 && W$n(L(u, 0));
      }) ||
      u0n(r).some((f) => Oe(f.within)) ||
      (n === "all" && hri(r).some((f) => Oe(f.within))) ||
      u0n(r).some((f) => q(f.within) && N(f.mountPoint)) ||
      l.some((f) => q(f.beneath) && N(f.mountPoint)) ||
      d.some((f) => {
        if (!q(f.beneath)) return !1;
        let u = Fkd(f.mountPoint);
        if (u === void 0) return N(f.mountPoint);
        let p = `${f.mountPoint}
${u}`,
          h = ye.get(p);
        if (h !== void 0) return h;
        let A = N(f.mountPoint);
        return (ye.set(p, A), A);
      })
    );
  });
}
function q(e) {
  return xas(e).length === 0;
}
function Oe(e) {
  let n = xas(e);
  return n.length > 0 && W$n(L(n, 0));
}
var ye = se(new Map(), (e) => e.clear()),
  Fn = new Set(["/", "/mnt"]);
function N(e) {
  return Tn.some((n) => {
    try {
      return un(`${e}/${n}`).isDirectory();
    } catch (o) {
      let r = b(o);
      return r !== "ENOENT" && r !== "ENOTDIR";
    }
  });
}
var Tn = ["Users", "Documents and Settings", "Dokumente und Einstellungen"];
function xn(e, n) {
  return e.some((o) => n.some((r) => W(r, o) || W(o, r)));
}
function sJt(e) {
  try {
    return be(e);
  } catch {
    return e;
  }
}
function D(e) {
  if (E() !== "windows") return sJt(e);
  try {
    return be.native(e);
  } catch {
    return sJt(e);
  }
}
function yZn() {
  let e = Nr.CLAUDE_CODE_REMOTE_TOOLS_POLICY;
  return e === void 0 || e === "parity" ? "parity" : "interim";
}
function izr() {
  return Nr.CLAUDE_CODE_REMOTE_TOOLS_CALLER_SESSIONS_MAX;
}
export {
  FWo,
  szr,
  RN,
  ufa,
  $Wo,
  UXl,
  BXl,
  jXl,
  WXl,
  GXl,
  ffa,
  vYe,
  pfa,
  UWo,
  jHe,
  Kbe,
  IR,
  mZn,
  hZn,
  BWo,
  vst,
  XJ,
  mfa,
  EYe,
  rJt,
  _Nt,
  FCn,
  gZn,
  hfa,
  gfa,
  jWo,
  yfa,
  _fa,
  WWo,
  Sfa,
  TYe,
  WHe,
  Khe,
  jVd,
  $Cn,
  wfa,
  bfa,
  kfa,
  sJt,
  yZn,
  izr,
};
