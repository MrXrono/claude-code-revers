// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fie, Ve, Qd, mue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { F, B, yy, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { dRt, Ze, d, b, Zo, vm, q, G6, _n, HE, Cb } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { Os } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { GW } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { MH } from "/$bunfs/root/chunk-k5vzsefg.js";
import { gU, Pa, Zza } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { ge, xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { jt, nZ } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { d8t, HLt, CJ } from "/$bunfs/root/chunk-j78hbbk5.js";
import { Lco, yXe, yTt } from "/$bunfs/root/chunk-r9jdad8m.js";
import { Qn } from "/$bunfs/root/chunk-65c7tjb8.js";
import { U1, yr, Il } from "/$bunfs/root/chunk-80fdvzwc.js";
import { jPo, WPo } from "/$bunfs/root/chunk-6tx77kpj.js";
import { eQ } from "/$bunfs/root/chunk-bd1pw15c.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { cO, nC, fw, r0, XTt } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { randomBytes as ht } from "crypto";
import { constants as Ie } from "fs";
import {
  access as Ne,
  copyFile as $e,
  readdir as N,
  rename as Ce,
  rm as _t,
  stat as K,
  unlink as V,
  writeFile as Ae,
} from "fs/promises";
import { homedir as U } from "os";
import { basename as j, dirname as Q, join as R } from "path";
function je(e) {
  return d8t(e) ? e.over.promise : Promise.resolve();
}
var de = 2000;
var L = () => Math.max(de - (Date.now() - yy()), 0);
var pe = () => L() > 0 || HLt();
var fe = 1000;
var me = () => (HLt() ? Math.max(L(), fe) : L());
async function he() {
  while (pe()) await G(me());
}
async function _e(e) {
  if ((await he(), jt())) return;
  e.say(),
    await e
      .shutDown()
      .catch((n) => t(`refusal after the flag fetch hold failed (${d(n)})`, { level: "error" })),
    e.hard();
}
function Qe(e, r, n) {
  return e.hasHeld && !ye() ? void _e(n) : r();
}
var et = (e) => e;
var ve = 1;
async function Pxs(e, r) {
  let n;
  for (let o = 1; o <= r.attempts; o++)
    try {
      return await e(AbortSignal.timeout(r.timeoutMs));
    } catch (u) {
      if (((n = u), o >= r.attempts)) break;
      r.onRetry?.(o, u);
      let f = 500 * 3 ** (o - 1);
      await G(f * (0.75 + Math.random() * 0.5));
    }
  throw n;
}
import { constants as Pe, existsSync as at } from "fs";
import { open as Se, readFile as st, stat as lt } from "fs/promises";
import { homedir as Re } from "os";
import { join as H } from "path";
import { access as tt, chmod as rt, writeFile as nt } from "fs/promises";
import { join as D } from "path";
function J() {
  return D(ot(), "local");
}
function Oxs() {
  return D(J(), "claude");
}
function HAl() {
  return (process.argv[1] || "").includes("/.claude/local/node_modules/");
}
async function Ee(e, r, n) {
  try {
    return (await nt(e, r, { encoding: "utf8", flag: "wx", mode: n }), !0);
  } catch (o) {
    if (b(o) === "EEXIST") return !1;
    throw o;
  }
}
async function it() {
  try {
    let e = J();
    await re().mkdir(e),
      await Ee(
        D(e, "package.json"),
        y({ name: "claude-local", version: "0.0.1", private: !0 }, null, 2),
      );
    let r = D(e, "claude");
    if (
      await Ee(
        r,
        `#!/bin/sh
exec "${e}/node_modules/.bin/claude" "$@"`,
        493,
      )
    )
      await rt(r, 493);
    return !0;
  } catch (e) {
    return (t(`Failed to set up local package environment: ${e}`, { level: "error" }), !1);
  }
}
async function Pyn(e, r, n) {
  try {
    if (!(await it()))
      return (m("update_apply", "update_apply_env_setup_failed"), "install_failed");
    let o = r ? r : e === "stable" ? "stable" : "latest",
      u = await dt(
        "npm",
        [
          "install",
          `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.PACKAGE_URL}@${o}`,
        ],
        { cwd: J(), maxBuffer: 1e6, useToolMemoryCgroup: !1 },
      );
    if (u.code !== 0)
      return (
        m("update_apply", "update_apply_local_npm_failed"),
        t(`Failed to install Claude CLI package: ${u.stderr}`, { level: "error" }),
        u.code === 190 ? "in_progress" : "install_failed"
      );
    return (await Ve((f) => ({ ...f, installMethod: "local" }), n), c("update_apply"), "success");
  } catch (o) {
    return (m("update_apply", "update_apply_local_exception"), i(o), "install_failed");
  }
}
async function SIt() {
  try {
    return (await tt(D(J(), "node_modules", ".bin", "claude")), !0);
  } catch {
    return !1;
  }
}
function qAr() {
  let e = s.SHELL || "";
  if (e.includes("zsh")) return "zsh";
  if (e.includes("bash")) return "bash";
  if (e.includes("fish")) return "fish";
  return "unknown";
}
var ke = /^\s*alias\s+claude\s*=/,
  ct = "bot_protected_tengu_quiet_muffin";
function R6t(e) {
  let r = e?.homedir ?? Re(),
    n = e?.env ?? process.env,
    o = e?.platform ?? "linux",
    u = e?.fileExists ?? at,
    f = n.ZDOTDIR || r,
    x =
      o === "darwin"
        ? ([".bash_profile", ".bash_login", ".profile"].find((g) => u(H(r, g))) ?? ".bash_profile")
        : ".bashrc";
  return {
    zsh: H(f, ".zshrc"),
    bash: H(r, x),
    ...(o === "darwin" && { bashrc: H(r, ".bashrc") }),
    fish: H(r, ".config/fish/config.fish"),
  };
}
function pt(e) {
  let r = !1;
  return {
    filtered: e.filter((o) => {
      if (ke.test(o)) {
        let u = o.match(/alias\s+claude\s*=\s*["']([^"']+)["']/);
        if (!u) u = o.match(/alias\s+claude\s*=\s*([^#\n]+)/);
        if (u && u[1]) {
          if (u[1].trim() === Oxs()) return ((r = !0), !1);
        }
      }
      return !0;
    }),
    hadAlias: r,
  };
}
async function Fe(e) {
  try {
    if (!X(ct, { safe: !0 }))
      return {
        lines: (await st(e, { encoding: "utf8" })).split(`
`),
      };
    let r = await Se(e, Pe.O_RDONLY | MH);
    try {
      let n = await r.stat({ bigint: !0 });
      if (n.isFile())
        return {
          lines: (await r.readFile({ encoding: "utf8" })).split(`
`),
          held: { fh: r, file: n },
        };
    } catch (n) {
      throw (await r.close(), n);
    }
    return (await r.close(), t(`Skipping ${e}: not a regular file`, { level: "warn" }), null);
  } catch (r) {
    if (_n(r)) return null;
    if (G6(r)) return (t(`Skipping ${e}: path is a directory`, { level: "warn" }), null);
    throw r;
  }
}
async function ft(e) {
  let r = await Fe(e);
  return (await r?.held?.fh.close(), r?.lines ?? null);
}
async function Ixs(e) {
  let r = await Fe(e);
  if (!r) return !1;
  try {
    let { filtered: n, hadAlias: o } = pt(r.lines);
    if (!o) return !1;
    let u = n.join(`
`),
      f = r.held?.file,
      x = await Se(e, f ? Pe.O_WRONLY | MH : "w");
    try {
      if (!f) await x.writeFile(u, { encoding: "utf8" });
      else {
        let g = await x.stat({ bigint: !0 });
        if (Ni(g.ino))
          throw Error(
            "this drive gives files no ID, so the file can't be confirmed and the alias was not removed",
          );
        if (g.dev !== f.dev || g.ino !== f.ino)
          throw Error(
            "the file changed during the clean-up, so the alias was not removed. Run the command again.",
          );
        let _ = Buffer.byteLength(u),
          S = Math.max(0, Number(f.size) - _);
        await x.writeFile(
          u +
            `
`.repeat(S),
          { encoding: "utf8" },
        ),
          await x.truncate(_);
      }
      await x.datasync();
    } finally {
      await x.close();
    }
    return !0;
  } finally {
    await r.held?.fh.close();
  }
}
var mt = new Set([
  "EBUSY",
  "EAGAIN",
  "EOPNOTSUPP",
  "ENOTSUP",
  "ENOMEM",
  "ERR_FS_FILE_TOO_LARGE",
  "ENOTCONN",
  "EHOSTDOWN",
  "EHOSTUNREACH",
  "ETIMEDOUT",
]);
async function Gzi(e) {
  let r = R6t(e);
  for (let n of Object.values(r)) {
    let o = await ft(n).catch((u) => {
      if (Cb(u) || HE(u) || mt.has(b(u) ?? ""))
        return (
          t(`Skipping unreadable shell config ${n} during alias scan: ${d(u)}`, { level: "warn" }),
          null
        );
      throw u;
    });
    if (!o) continue;
    for (let u of o)
      if (ke.test(u)) {
        let f = u.match(/alias\s+claude=["']?([^"'\s]+)/);
        if (f && f[1]) return f[1];
      }
  }
  return null;
}
async function NAl(e) {
  let r = await Gzi(e);
  if (!r) return null;
  let n = e?.homedir ?? Re(),
    o = r.startsWith("~") ? r.replace("~", n) : r;
  try {
    let u = await lt(o);
    if (u.isFile() || u.isSymbolicLink()) return r;
  } catch {}
  return null;
}
var wt = "https://downloads.claude.ai/claude-code-releases";
class Ue extends dRt {}
function Oyn(e) {
  switch (e) {
    case "windows_running_exe_lock":
      return "update_apply_exe_locked";
    case "native_binary_missing":
      return "update_apply_native_binary_missing";
    case "registry_session_refused":
      return "update_session_refused";
    case void 0:
      return null;
  }
}
async function FAl() {
  try {
    let e = CJ();
    await je(e);
    let r = await Fie("tengu_version_config", { minVersion: "0.0.0" });
    if (
      r.minVersion &&
      r0(
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
        r.minVersion,
      )
    ) {
      let n = Le(
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
        r.minVersion,
      );
      Qe(
        e,
        () => yt(r.minVersion),
        et({
          say: () => {
            nZ(), U1(n);
          },
          shutDown: () => yr(ve),
          hard: Qn,
        }),
      );
    }
  } catch (e) {
    i(e);
  }
}
function yt(e) {
  let r = Le(
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION,
    e,
  );
  if (
    (console.error(`
${r}
`),
    yXe() && Lco())
  )
    try {
      Os(
        y(yTt({ sessionId: B(), message: r, reason: "cli_version_too_old", resultIndex: null })) +
          `
`,
      );
    } catch (n) {
      t(`[assertMinVersion] startup failure result not written: ${d(n)}`, { level: "error" });
    }
  Il(ve);
}
function Le(e, r) {
  return `It looks like your version of Claude Code (${e}) needs an update.
A newer version (${r} or higher) is required to continue.

To update, please run:
    claude update

This will ensure you have access to the latest features and improvements.`;
}
var bt = 300000;
class De {
  lastAutoUpdateCheckAt = 0;
  updateRestoreFailure = null;
  mintedPreservedInodes = new Set();
}
var vt = new W(() => new De());
function ne() {
  return vt.of(F().host);
}
var Et = 1e4;
function zzi() {
  return Math.max(0, Et - process.uptime() * 1000);
}
function Iyn() {
  let e = ne(),
    r = Date.now();
  if (r - e.lastAutoUpdateCheckAt < bt)
    return (
      t(
        `auto-update check throttled (last check ${Math.round((r - e.lastAutoUpdateCheckAt) / 1000)}s ago)`,
      ),
      !0
    );
  return ((e.lastAutoUpdateCheckAt = r), !1);
}
async function YAr() {
  return (await wIt()).maxVersion;
}
async function wIt() {
  let e = await Be(),
    r = !1,
    n = e.external || void 0,
    o = n ? (cO(n)?.version ?? void 0) : void 0;
  if (n && !o)
    t(`tengu_max_version_config has invalid version '${n}' \u2014 ignoring`, { level: "error" }),
      l("tengu_max_version_config_invalid", { raw_value: Qd(n) });
  return { maxVersion: o, forceDowngradeEnabled: e.external_force_downgrade === !0 };
}
function x6t(e, r, n) {
  let o = n === "native_update" ? "Native installer" : "AutoUpdater",
    u = cO(e);
  if (u && u.compare(r) > 0)
    return (t(`${o}: force-downgrade active \u2014 moving from ${e} to ${r}`), !0);
  return (
    t(
      `${o}: force-downgrade flag set but current ${e} is not above ${r} \u2014 taking normal upgrade path`,
    ),
    !1
  );
}
async function $Al() {
  return (await Be()).external_message || void 0;
}
async function Be() {
  try {
    return await Fie("tengu_max_version_config", {});
  } catch (e) {
    return (i(e), {});
  }
}
function Mxs(e) {
  if (!cO(e))
    return (
      t("update target is not a valid semver version \u2014 skip checks constrain nothing", {
        level: "error",
      }),
      t(`update target (first 300 chars, JSON-encoded): ${GW(JSON.stringify(e.slice(0, 300)))}`),
      null
    );
  let r = xt()?.minimumVersion;
  if (r) {
    let o = cO(r)?.version;
    if (!o)
      t(
        `minimumVersion is not a valid semver version \u2014 ignoring. Value (first 300 chars, JSON-encoded): ${GW(JSON.stringify(r.slice(0, 300)))}`,
        { level: "error" },
      );
    else if (!fw(e, o)) return `below your minimumVersion setting (${r})`;
  }
  let n = ge("policySettings")?.requiredMaximumVersion;
  if (n) {
    let o = cO(n)?.version;
    if (!o)
      t(
        `requiredMaximumVersion is not a valid semver version \u2014 ignoring. Value (first 300 chars, JSON-encoded): ${GW(JSON.stringify(n.slice(0, 300)))}`,
        { level: "error" },
      );
    else if (!XTt(e, o)) return `above your organization's requiredMaximumVersion (${n})`;
  }
  return null;
}
function P6t(e) {
  let r = Mxs(e);
  if (r) t(`Skipping update to ${e}: ${r}`);
  return r !== null;
}
var Y = 300000;
function He() {
  return R(ot(), ".update.lock");
}
function Z() {
  return ut.state("update-lock");
}
async function Pt(e) {
  let r = Z(),
    n = await e.statMeta(r);
  if (n.ok) {
    if (Date.now() - n.value.mtimeMs < Y) return !1;
    let f = await e.statMeta(r);
    if (f.ok) {
      if (Date.now() - f.value.mtimeMs < Y) return !1;
      let x = await e.delete(r);
      if (!x.ok)
        return (
          t(`AutoUpdater: failed to remove stale update lock: ${x.error.code}`, { level: "error" }),
          !1
        );
    } else if (f.error.code !== "NotFound")
      return (
        t(`AutoUpdater: failed to re-stat stale update lock: ${f.error.code}`, { level: "error" }),
        !1
      );
  } else if (n.error.code !== "NotFound")
    return (t(`AutoUpdater: failed to stat update lock: ${n.error.code}`, { level: "error" }), !1);
  let o = await e.write(r, `${process.pid}`, {
    precondition: { type: "ifAbsent" },
    mode: 438 & ~process.umask(),
  });
  if (o.ok) return !0;
  if (o.error.code === "AlreadyExists") return !1;
  return (t(`AutoUpdater: failed to create update lock: ${o.error.code}`, { level: "error" }), !1);
}
async function St(e) {
  if (ae() && e) return Pt(e);
  let r = re(),
    n = He();
  try {
    let o = await r.stat(n);
    if (Date.now() - o.mtimeMs < Y) return !1;
    try {
      let f = await r.stat(n);
      if (Date.now() - f.mtimeMs < Y) return !1;
      await r.unlink(n);
    } catch (f) {
      if (!q(f)) return (i(f), !1);
    }
  } catch (o) {
    if (!q(o)) return (i(o), !1);
  }
  try {
    return (await Ae(n, `${process.pid}`, { encoding: "utf8", flag: "wx" }), !0);
  } catch (o) {
    let u = b(o);
    if (u === "EEXIST") return !1;
    if (u === "ENOENT")
      try {
        return (
          await r.mkdir(ot()), await Ae(n, `${process.pid}`, { encoding: "utf8", flag: "wx" }), !0
        );
      } catch (f) {
        if (b(f) === "EEXIST") return !1;
        return (t(`Failed to create config dir or update lock file: ${f}`, { level: "error" }), !1);
      }
    return (t(`AutoUpdater: failed to create update lock file ${n}: ${o}`, { level: "error" }), !1);
  }
}
async function Rt(e) {
  if (ae() && e) {
    let o = await e.read([Z()]);
    if (!o.ok) {
      t(`AutoUpdater: failed to release update lock: ${o.error.code}`, { level: "error" });
      return;
    }
    let u = o.value.items[0];
    if (!u.found) return;
    if (Buffer.from(u.value).toString("utf8") === `${process.pid}`) {
      let f = await e.delete(Z());
      if (!f.ok)
        t(`AutoUpdater: failed to release update lock: ${f.error.code}`, { level: "error" });
    }
    return;
  }
  let r = re(),
    n = He();
  try {
    if ((await r.readFile(n, { encoding: "utf8" })) === `${process.pid}`) await r.unlink(n);
  } catch (o) {
    if (q(o)) return;
    t(`AutoUpdater: failed to release update lock file ${n}: ${o}`, { level: "error" });
  }
}
function oe() {
  let e = process.execPath.replace(/\\/g, "/"),
    r = (s.BUN_INSTALL ?? "").replace(/\\/g, "/").replace(/\/+$/, "");
  if (e.includes("/.bun/install/global/") || (r && e.startsWith(r + "/install/global/")))
    return "bun";
  return s.isRunningWithBun() && !rg() ? "bun" : "npm";
}
async function We() {
  let e = oe() === "bun",
    r = null;
  if (e) r = await dt("bun", ["pm", "bin", "-g"], { cwd: U(), useToolMemoryCgroup: !1 });
  else
    r = await dt("npm", ["-g", "config", "get", "prefix"], { cwd: U(), useToolMemoryCgroup: !1 });
  if (r.code !== 0)
    return (
      t(`Failed to check ${e ? "bun" : "npm"} permissions (exit ${r.code}): ${r.stderr.trim()}`, {
        level: "error",
      }),
      null
    );
  return r.stdout.trim() || null;
}
async function kt() {
  let e = await We();
  if (!e) return null;
  if (oe() === "bun") {
    let n = R(e, "claude");
    return { execPaths: [n], imagePath: n };
  }
  if (E() === "windows")
    return {
      execPaths: [R(e, "claude.cmd"), R(e, "claude.exe")],
      imagePath: R(
        e,
        "node_modules",
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.PACKAGE_URL,
        "bin",
        "claude.exe",
      ),
    };
  let r = R(e, "bin", "claude");
  return { execPaths: [r], imagePath: r };
}
async function Me(e) {
  let r = Date.now(),
    n = await kt(),
    o = e ? cO(e)?.version : void 0,
    u = !1,
    f = !1;
  for (let g of n?.execPaths ?? []) {
    let _ = await dt(g, ["--version"], {
        abortSignal: AbortSignal.timeout(45000),
        cwd: U(),
        useToolMemoryCgroup: !1,
      }),
      S = cO(_.stdout.trim().split(/\s+/)[0])?.version;
    if (
      _.code === 0 &&
      S != null &&
      (o != null
        ? S === o
        : nC(
            S,
            {
              ISSUES_EXPLAINER:
                "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://code.claude.com/docs/en/overview",
              VERSION: "2.1.333",
              FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
              BUILD_TIME: "2026-11-30T17:08:29Z",
              GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
              HOOKS_WORKER_URL:
                "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
              DD_SOURCEMAP_GROUP: "default",
            }.VERSION,
          ))
    )
      return { outcome: "landed", version: S, durationMs: Date.now() - r };
    if (_.code !== 0)
      (u = !0),
        (f ||= `${_.stdout}
${_.stderr}`.includes(WPo));
  }
  return {
    outcome:
      f ||
      (u &&
        n !== null &&
        (await K(n.imagePath).then(
          (g) => g.isFile() && g.size < jPo,
          () => !1,
        )))
        ? "placeholder_stub"
        : "inconclusive",
    durationMs: Date.now() - r,
  };
}
async function UAl() {
  try {
    let e = await We();
    if (!e) return { hasPermissions: !1, npmPrefix: null };
    try {
      return (await Ne(e, Ie.W_OK), { hasPermissions: !0, npmPrefix: e });
    } catch {
      return (
        t("Insufficient permissions for global npm install.", { level: "error" }),
        { hasPermissions: !1, npmPrefix: e }
      );
    }
  } catch (e) {
    return (i(e), { hasPermissions: !1, npmPrefix: null });
  }
}
async function Myn(e) {
  let r = e === "stable" ? "stable" : "latest",
    n = await dt(
      "npm",
      [
        "view",
        `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.PACKAGE_URL}@${r}`,
        "version",
        "--prefer-online",
      ],
      { abortSignal: AbortSignal.timeout(5000), cwd: U(), useToolMemoryCgroup: !1 },
    );
  if (n.code !== 0) {
    let u = n.stdout.trim();
    if (u && cO(u)) {
      if (
        (a("update_check", "update_check_npm_view_stderr_warning"),
        t(
          `npm view exited ${n.code} but printed a valid version (${u}) \u2014 treating stderr as a warning`,
        ),
        n.stderr)
      )
        t(`npm stderr: ${n.stderr.trim()}`);
      return u;
    }
    if (
      (m("update_check", "update_check_npm_view_failed"),
      t(`npm view failed with code ${n.code}`),
      n.stderr)
    )
      t(`npm stderr: ${n.stderr.trim()}`);
    else t("npm stderr: (empty)");
    if (n.stdout)
      t(
        `npm stdout (first 300 chars, JSON-encoded): ${GW(JSON.stringify(n.stdout.trim().slice(0, 300)))}`,
      );
    return null;
  }
  let o = n.stdout.trim();
  if (o && !cO(o))
    return (
      m("update_check", "update_check_npm_view_invalid_stdout"),
      t("npm view exited 0 but stdout is not a valid semver version \u2014 treating as no result"),
      t(`npm stdout (first 300 chars, JSON-encoded): ${GW(JSON.stringify(o.slice(0, 300)))}`),
      null
    );
  return (c("update_check"), o || null);
}
var Oe = 5000,
  Te = 3;
async function Dxs(e) {
  if (gt()) return null;
  let r = 0;
  try {
    let o = (
      await Pxs(
        (u) => (r++, eQ.get(`${wt}/${e}`, { timeout: Oe, responseType: "text", signal: u })),
        {
          attempts: Te,
          timeoutMs: Oe,
          onRetry: (u, f) => {
            t(`Failed to fetch ${e} from GCS on attempt ${u}/${Te}, retrying: ${f}`);
          },
        },
      )
    ).data.trim();
    if (!cO(o))
      return (
        m("update_check", "update_check_gcs_invalid_response"),
        t(`GCS ${e} version response is not a valid semver version \u2014 treating as no result`),
        t(
          `GCS response body (first 300 chars, JSON-encoded): ${GW(JSON.stringify(o.slice(0, 300)))}`,
        ),
        null
      );
    if (r > 1) a("update_check", "update_check_gcs_retry");
    else c("update_check");
    return o;
  } catch (n) {
    return (
      m("update_check", "update_check_gcs_failed"),
      t(`Failed to fetch ${e} from GCS after ${r} attempt(s): ${n}`),
      null
    );
  }
}
async function Ft(e) {
  if (gt()) return null;
  try {
    let r = await ec.get(`https://formulae.brew.sh/api/cask/${e}.json`, {
        timeout: 5000,
        responseType: "json",
      }),
      n = r.data?.version,
      o = typeof n === "string" ? n.trim() : null;
    if (!o || !cO(o)) {
      m("update_check", "update_check_homebrew_invalid_version"),
        t(
          `formulae.brew.sh ${e} version is not a valid semver version \u2014 treating as no result`,
        );
      let u = typeof r.data === "string" ? r.data : String(y(r.data));
      return (
        t(`brew response (first 300 chars, JSON-encoded): ${GW(JSON.stringify(u.slice(0, 300)))}`),
        null
      );
    }
    return (c("update_check"), o);
  } catch (r) {
    return (
      m("update_check", "update_check_homebrew_failed"),
      t(`Failed to fetch ${e} from formulae.brew.sh: ${r}`),
      null
    );
  }
}
async function BPo(e, r) {
  let [n, o] = await Promise.all([Ft(e), Dxs(r)]);
  return n ?? o;
}
function O6t() {
  return ne().updateRestoreFailure;
}
async function $t(e) {
  if (!e.updateRestoreFailure) return;
  if (await ie(e.updateRestoreFailure.originalPath)) {
    e.updateRestoreFailure = null;
    return;
  }
  if (e.updateRestoreFailure.preservedPath !== null)
    e.updateRestoreFailure = {
      originalPath: e.updateRestoreFailure.originalPath,
      preservedPath: await Je(e, e.updateRestoreFailure.preservedPath),
    };
}
function ie(e) {
  return Ne(e, Ie.F_OK).then(
    () => !0,
    () => !1,
  );
}
function Ke() {
  let e = R(Q(process.execPath), "..", "..");
  return [R(e, ".."), e];
}
async function Ge() {
  return (
    await Promise.all(
      Ke().map((r) =>
        N(r, { withFileTypes: !0 })
          .then((n) =>
            n.filter((o) => o.isDirectory() && o.name.startsWith(".")).map((o) => R(r, o.name)),
          )
          .catch(() => []),
      ),
    )
  ).flat();
}
async function ee(e, r) {
  let n = await K(r, { bigint: !0 }).then(
    (o) => o.ino,
    () => 0n,
  );
  return n !== 0n && e.mintedPreservedInodes.has(n);
}
async function Je(e, r) {
  if (await ee(e, r)) return r;
  let n = j(r),
    o = (await Ge()).flatMap((u) => [R(u, n), R(u, "bin", n)]);
  for (let u of o) if (await ee(e, u)) return u;
  return null;
}
async function te(e, r) {
  await re().mkdir(Q(r));
  try {
    let o = Q(r),
      u = `${j(r)}.restoring.`;
    for (let f of await N(o)) if (f.startsWith(u)) await V(R(o, f)).catch(() => {});
  } catch {}
  let n = `${r}.restoring.${ht(4).toString("hex")}`;
  try {
    await $e(e, n);
    try {
      await Pa(n, r);
    } catch (o) {
      let u = b(o);
      if (u === void 0 || !gU.has(u)) throw o;
      if (!(await ie(r))) throw o;
      try {
        await $e(n, r);
      } catch (f) {
        if (Zza.has(b(f) ?? "")) await V(r).catch(() => {});
        throw f;
      }
      await V(n).catch(() => {});
    }
  } catch (o) {
    throw (await V(n).catch(() => {}), o);
  }
}
async function Ct(e, r) {
  let n = j(process.execPath).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    o = new RegExp(`^${n}\\.old\\.(\\d+)$`),
    u = (
      await Promise.all(
        r.flatMap((g) =>
          [g, R(g, "bin")].map(async (_) =>
            (
              await N(_).catch(() => [])
            )
              .map((S) => o.exec(S))
              .filter((S) => S !== null)
              .map((S) => ({ path: R(_, S[0]), ts: Number(S[1]) })),
          ),
        ),
      )
    ).flat(),
    x = (await Promise.all(u.map(async (g) => ((await ee(e, g.path)) ? [g] : []))))
      .flat()
      .reduce((g, _) => (g === null || _.ts > g.ts ? _ : g), null);
  if (!x) {
    t(
      `No preserved ${j(process.execPath)}.old.<ts> found in ${r.length} retired dir(s) \u2014 sweep restore skipped`,
    );
    return;
  }
  try {
    await te(x.path, process.execPath),
      c("update_apply_heal", { heal_kind: w("sweep") }),
      t(`Restored missing ${process.execPath} from preserved copy ${x.path} before update attempt`);
  } catch (g) {
    let _ = vm(g);
    m("update_apply_heal", "sweep_restore_failed", {
      ...(_ && { err_code: _ }),
      heal_kind: w("sweep"),
    }),
      t(`Failed to restore missing ${process.execPath} from preserved copy ${x.path}: ${g}`);
  }
}
async function Dyn(e, r) {
  let n = ne();
  if (!(await St(r)))
    return (
      a("update_apply", "update_apply_lock_contention"),
      t("Another process is currently installing an update", { level: "error" }),
      l("tengu_auto_updater_lock_contention", {
        pid: process.pid,
        currentVersion: Qd(
          {
            ISSUES_EXPLAINER:
              "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.1.333",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2026-11-30T17:08:29Z",
            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
            HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
            DD_SOURCEMAP_GROUP: "default",
          }.VERSION,
        ),
      }),
      { status: "in_progress" }
    );
  let o = n.updateRestoreFailure;
  try {
    await At();
    let u = oe();
    if (u === "npm" && s.isNpmFromWindowsPath())
      return (
        m("update_apply", "update_apply_wsl_windows_npm"),
        t("Windows NPM detected in WSL environment", { level: "error" }),
        l("tengu_auto_updater_windows_npm_in_wsl", {
          currentVersion: Qd(
            {
              ISSUES_EXPLAINER:
                "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://code.claude.com/docs/en/overview",
              VERSION: "2.1.333",
              FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
              BUILD_TIME: "2026-11-30T17:08:29Z",
              GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
              HOOKS_WORKER_URL:
                "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
              DD_SOURCEMAP_GROUP: "default",
            }.VERSION,
          ),
        }),
        console.error(`
Error: Windows npm found in WSL

You're running Claude Code in WSL but using the Windows npm installation from /mnt/c/, which can't be updated.

To fix this:
  1. Install Node.js within your Linux distribution: e.g. sudo apt install nodejs npm
  2. Make sure Linux npm is in your PATH before the Windows version
  3. Try updating again with 'claude update'
`),
        { status: "install_failed" }
      );
    let f = e
        ? `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.PACKAGE_URL}@${e}`
        : {
            ISSUES_EXPLAINER:
              "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.1.333",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2026-11-30T17:08:29Z",
            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
            HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
            DD_SOURCEMAP_GROUP: "default",
          }.PACKAGE_URL,
      x =
        E() === "windows" &&
        rg() &&
        process.execPath.replace(/\\/g, "/").includes("/node_modules/@anthropic-ai/"),
      g = [];
    if (x) {
      let [, v] = Ke(),
        P = (
          await Promise.all(
            (
              await Ge()
            ).map(async (h) =>
              (await Promise.all([N(h).catch(() => []), N(R(h, "bin")).catch(() => [])]).then(
                ([O, M]) => [...O, ...M].some((I) => /\.exe\.old\.\d+$/.test(I)),
              ))
                ? [h]
                : [],
            ),
          )
        ).flat();
      if (P.length > 0)
        if (await ie(process.execPath))
          await Promise.all(
            P.map((h) =>
              _t(h, { recursive: !0, force: !0 }).catch((k) =>
                t(`retired-dir cleanup failed: ${k}`),
              ),
            ),
          );
        else await Ct(n, P);
      let A = Date.now(),
        T = await K(process.execPath, { bigint: !0 })
          .then((h) => h.ino)
          .catch(() => 0n),
        C = [process.execPath];
      for (let h of await N(v).catch(() => []))
        for (let k of ["claude.exe", "cli.exe"]) {
          let O = R(v, h, k);
          if (O === process.execPath) continue;
          let M = await K(O, { bigint: !0 })
            .then((I) => I.ino)
            .catch(() => -1n);
          if (T && M === T) C.push(O);
        }
      for (let h of C) {
        let k = `${h}.old.${A}`;
        try {
          await Ce(h, k);
        } catch {
          continue;
        }
        g.push([h, k]);
        let O = await K(k, { bigint: !0 }).then(
          (M) => M.ino,
          () => 0n,
        );
        if (O !== 0n) n.mintedPreservedInodes.add(O);
      }
    }
    let _ = await dt(u, ["install", "-g", f], { cwd: U(), useToolMemoryCgroup: !1 }),
      S = 0,
      se = 0,
      z = [];
    if (g.length && _.code !== 0) {
      for (let [P, A] of g)
        try {
          await Ce(A, P);
        } catch (T) {
          try {
            await te(A, P),
              t(`Restored ${P} by copy after rename failed: ${T}`),
              await V(A).catch((C) => t(`Failed to remove ${A} after copy-restore: ${C}`));
          } catch (C) {
            let h = await Je(n, A),
              k;
            if (h !== null && h !== A)
              try {
                await te(h, P),
                  se++,
                  t(
                    `Restored ${P} from retired-dir copy ${h} after rename (${T}) and copy (${C}) both failed`,
                  );
                continue;
              } catch (M) {
                (k = M), t(`Failed to restore ${P} from retired-dir copy ${h}: ${M}`);
              }
            let O = h === null ? w("gone") : h === A ? w("original_dir") : w("retired_dir");
            if ((S++, z.length === 0)) {
              let M = vm(T),
                I = vm(C),
                ce = k === void 0 ? void 0 : vm(k);
              m("update_apply", "update_apply_restore_failed", {
                ...(M && { rename_err_code: M }),
                ...(I && { copy_err_code: I }),
                ...(ce && { relocate_err_code: ce }),
                preserved_state: O,
              });
            }
            z.push({ originalPath: P, preservedPath: h }),
              i(
                Ze(
                  new Ue(
                    `Failed to restore ${P} after install failure: rename: ${T}; copy: ${C}; preserved copy: ${h ?? "not found"}`,
                  ),
                  `Failed to restore executable after install failure: rename=${Zo(T) ?? "unknown"} copy=${Zo(C) ?? "unknown"} relocate=${k === void 0 ? (h === null ? "not_found" : "skipped") : (Zo(k) ?? "unknown")}`,
                ),
              );
          }
        }
      if (se > 0 && S === 0) c("update_apply_heal", { heal_kind: w("relocate") });
      let v = new Set(g.map(([P]) => P));
      n.updateRestoreFailure =
        z[0] ??
        (n.updateRestoreFailure && !v.has(n.updateRestoreFailure.originalPath)
          ? n.updateRestoreFailure
          : null);
    }
    if (_.code !== 0) {
      let v = `${_.stdout} ${_.stderr}`,
        P = Mt(v),
        A = g.length === 0 ? "not_attempted" : S === 0 ? "restored" : "partial";
      if (P === "warning_only") {
        let C = await Me(e);
        if (C.outcome === "landed")
          return (
            await Ve((h) => ({ ...h, installMethod: "global" }), r),
            (n.updateRestoreFailure = null),
            a("update_apply", "update_apply_npm_install_stderr_warning"),
            t(
              `npm/bun exited ${_.code} with only warnings on stderr but the install-prefix re-probe confirms the install landed (now ${C.version}): ${v}`,
            ),
            { status: "success", probeDurationMs: C.durationMs }
          );
      }
      if (
        (l("tengu_auto_updater_npm_failure", {
          npm_exit_code: _.code,
          package_manager: p(u),
          is_bundled_mode: rg(),
          platform: mue(E()),
          windows_self_rename: p(A),
          stderr_signature: p(P),
          npm_error_code: Ot(v) ?? w("none"),
        }),
        E() === "windows" &&
          /\b(?:claude|cli)\.exe\b/i.test(v) &&
          (/\bEBUSY\b|resource busy or locked/i.test(v) ||
            (/\bEPERM\b|operation not permitted/i.test(v) &&
              (g.length > 0 ||
                /\b(?:rename|copyfile|unlink)\b[^\r\n]*\b(?:claude|cli)\.exe\b/i.test(v)))))
      )
        return (
          m("update_apply", "update_apply_exe_locked"),
          t(`Failed to install new version of claude (running executable is locked): ${v}`, {
            level: "error",
          }),
          { status: "install_failed", failureHint: "windows_running_exe_lock" }
        );
      if (/\b(EACCES|EPERM|permission denied)\b/i.test(v))
        return (
          m("update_apply", "update_apply_no_permissions"),
          t("Insufficient permissions for global npm install.", { level: "error" }),
          { status: "no_permissions" }
        );
      if (P === "native_package_missing")
        return (
          m("update_apply", "update_apply_native_binary_missing"),
          t(
            `Failed to install new version of claude (platform-native package missing; npm should have restored the previous version): ${v}`,
            { level: "error" },
          ),
          { status: "install_failed", failureHint: "native_binary_missing" }
        );
      if (P === "warning_only")
        return (
          m("update_apply", "update_apply_npm_install_stderr_warning"),
          t(
            `npm/bun exited ${_.code} with only warnings on stderr but the re-probe did not confirm an advance: ${v}`,
            { level: "error" },
          ),
          { status: "install_failed" }
        );
      return (
        m("update_apply", "update_apply_npm_install_failed"),
        t(`Failed to install new version of claude: ${v}`, { level: "error" }),
        { status: "install_failed" }
      );
    }
    let le = await Me(e);
    switch (le.outcome) {
      case "placeholder_stub": {
        let v =
          u === "npm"
            ? await dt("npm", ["config", "get", "ignore-scripts"], {
                abortSignal: AbortSignal.timeout(1e4),
                cwd: U(),
                useToolMemoryCgroup: !1,
              })
            : null;
        if (v?.code === 0 && v.stdout.trim() === "true") {
          t(
            `${u} exited 0 and the installed claude is the placeholder stub, but npm install scripts are disabled on purpose; trusting the exit code`,
          );
          break;
        }
        return (
          m("update_apply", "update_apply_native_binary_missing"),
          t(
            `${u} exited 0 but the installed claude is still the placeholder stub: the platform-native package was not installed`,
            { level: "error" },
          ),
          { status: "install_failed", failureHint: "native_binary_missing" }
        );
      }
      case "inconclusive":
        t(
          `${u} exited 0; the install-prefix --version probe was inconclusive, trusting the exit code`,
        );
        break;
      case "landed":
        break;
    }
    return (
      await Ve((v) => ({ ...v, installMethod: "global" }), r),
      (n.updateRestoreFailure = null),
      c("update_apply"),
      { status: "success", probeDurationMs: le.durationMs }
    );
  } finally {
    if (n.updateRestoreFailure !== null && n.updateRestoreFailure === o) await $t(n);
    await Rt(r);
  }
}
async function At() {
  let e = R6t();
  for (let [, r] of Object.entries(e))
    try {
      if (await Ixs(r)) t(`Removed claude alias from ${r}`);
    } catch (n) {
      t(`Failed to remove alias from ${r}: ${n}`, { level: "error" });
    }
}
function Mt(e) {
  if (/\b(EACCES|EPERM|permission denied)\b/i.test(e)) return "eacces_eperm";
  if (/postinstall\] Native package "[^"]*" not found/.test(e)) return "native_package_missing";
  if (/\bENOTEMPTY\b/i.test(e)) return "enotempty";
  if (/\bETARGET\b/i.test(e)) return "etarget";
  if (/\bE403\b/i.test(e) || /\b403 forbidden\b/i.test(e)) return "e403_forbidden";
  if (/\bENOENT\b/i.test(e)) return "enoent";
  if (
    /\bE5\d\d\b/i.test(e) ||
    /\b5\d\d\s+(internal server error|bad gateway|service unavailable|gateway time-?out)\b/i.test(e)
  )
    return "registry_5xx";
  if (
    /\b(ETIMEDOUT|ESOCKETTIMEDOUT)\b/i.test(e) ||
    /\btimed[\s-]?out\b/i.test(e) ||
    /\btimeout\b/i.test(e)
  )
    return "network_timeout";
  if (/\bENOSPC\b/i.test(e)) return "disk_full";
  if (/\bEBUSY\b/i.test(e) || /\bresource busy or locked\b/i.test(e)) return "ebusy";
  let r = /npm warn/i.test(e) || /unknown user config/i.test(e) || /npm notice/i.test(e),
    n = /npm err/i.test(e) || /\b(EACCES|EPERM|ETARGET)\b/i.test(e) || /code E/i.test(e);
  if (r && !n) return "warning_only";
  return "unknown";
}
function Ot(e) {
  let r = /\bnpm (?:ERR!|error) code\s+([A-Z][A-Z0-9_]{1,29})(?![A-Za-z0-9_])/.exec(e)?.[1];
  return r === void 0 ? void 0 : ur(r);
}
export {
  Pxs,
  Oxs,
  HAl,
  Pyn,
  SIt,
  qAr,
  R6t,
  Ixs,
  Gzi,
  NAl,
  Oyn,
  FAl,
  zzi,
  Iyn,
  YAr,
  wIt,
  x6t,
  $Al,
  Mxs,
  P6t,
  UAl,
  Myn,
  Dxs,
  BPo,
  O6t,
  Dyn,
};
