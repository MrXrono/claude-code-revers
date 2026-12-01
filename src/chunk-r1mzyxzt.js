// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { MD, hd } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { svr } from "/$bunfs/root/chunk-vzpqv27g.js";
import { YX, fa } from "/$bunfs/root/chunk-86xpxr4f.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { execFile as ne } from "child_process";
import { constants as A } from "fs";
import {
  access as x,
  chmod as O,
  lstat as I,
  mkdir as G,
  readdir as te,
  readFile as ie,
  readlink as oe,
  writeFile as P,
} from "fs/promises";
import {
  delimiter as se,
  dirname as k,
  isAbsolute as T,
  join as c,
  resolve as m,
  sep as H,
} from "path";
import { promisify as re } from "util";
var _ = re(ne),
  ae = /^[a-zA-Z0-9_-]+$/,
  U = [2, 34];
function J$n(e) {
  let n = /git version (\d+)\.(\d+)/.exec(e);
  if (!n) return null;
  return [Number(n[1]), Number(n[2])];
}
function ce(e) {
  let n = J$n(e);
  if (n === null) return null;
  let [t, o] = n,
    [i, r] = U;
  return t > i || (t === i && o >= r);
}
async function mBd(e, n = M) {
  let t;
  try {
    t = await j(n);
  } catch (i) {
    if (!(i instanceof YX)) throw i;
    return `\`git --version\` did not answer within ${n / 1000} s. Check for a git wrapper that waits, or a mount that hangs`;
  }
  let o = ce(t);
  if (o === null)
    e(
      `[runner:git] --configure-git: could not parse git version from "${t.trim()}"; proceeding without version check`,
    );
  else if (!o) {
    let [i, r] = U;
    return `--configure-git requires git >= ${i}.${r} for SSH commit signing (found: ${t.trim()}). Upgrade git in your runner image, or omit --configure-git and manage git identity yourself`;
  }
  return;
}
async function hBd(e) {
  let n = c(e.baseDir, ".runner");
  await G(n, { recursive: !0 });
  let t = c(n, "code-sign"),
    o = c(n, "commit_signing_key.pub"),
    i = K(e.execPath);
  await P(t, i, { mode: 493 }), await O(t, 493), await P(o, "");
  let r = [
      ["user.name", "Claude"],
      ["user.email", "noreply@anthropic.com"],
      ["gpg.format", "ssh"],
      ["gpg.ssh.program", t],
      ["user.signingkey", o],
      ["commit.gpgsign", "true"],
      ["tag.gpgsign", "true"],
      ["push.negotiate", "true"],
    ],
    a = e.gitConfigPath ? ["--file", e.gitConfigPath] : ["--global"];
  for (let [h, f] of r)
    await _("git", ["config", ...a, "--replace-all", h, f], { windowsHide: !0 });
  e.onStatus(
    `[runner:git] --configure-git: identity=Claude <noreply@anthropic.com>, gpg.ssh.program=${t}`,
  );
  let u = await me(n, a, e.onStatus);
  return u.installed ? { shimPath: t } : { shimPath: t, operatorHooksPath: u.existingHooksPath };
}
function K(e) {
  return `#!/bin/sh
BIN="$CLAUDE_RUNNER_CLAUDE_BIN"
[ -n "$BIN" ] || BIN='${Z(e)}'
exec "$BIN" self-hosted-runner code-sign "$@"
`;
}
function gBd(e, n) {
  let t = c(e, ".runner");
  return [
    { path: c(t, "code-sign"), content: K(n), mode: 493 },
    { path: c(t, "commit_signing_key.pub"), content: "", mode: 420 },
  ];
}
function gmi(e) {
  return por(c(e, ".runner"));
}
function por(e) {
  return [
    ["user.name", "Claude"],
    ["user.email", "noreply@anthropic.com"],
    ["user.signingkey", c(e, "commit_signing_key.pub")],
    ["gpg.format", "ssh"],
    ["gpg.ssh.program", c(e, "code-sign")],
    ["commit.gpgsign", "true"],
    ["tag.gpgsign", "true"],
    ["push.negotiate", "true"],
    ["core.hooksPath", c(e, "git-hooks")],
  ];
}
function zas(e, n, t) {
  let o = c(n, ".runner") + H;
  return e.map((i) => {
    if (!i.path.startsWith(o))
      throw Error("relocateConfigureGitArtifacts: artifact path is not under {baseDir}/.runner/");
    return { ...i, path: c(t, i.path.slice(o.length)) };
  });
}
var M = 15000;
function j(e) {
  return fa(
    _("git", ["--version"], { windowsHide: !0, timeout: e, killSignal: "SIGKILL" }).then(
      ({ stdout: n }) => n,
      (n) => {
        throw n instanceof Error && "killed" in n && n.killed === !0
          ? new YX("git --version", e)
          : n;
      },
    ),
    e,
    "git --version",
  );
}
async function hho(e = M) {
  try {
    return await j(e);
  } catch {
    return "";
  }
}
var oId = `#!/bin/sh
test "$1" = get || exit 0
${svr("CLAUDE_CODE_SESSION_ACCESS_TOKEN")}
printf "username=unused\\npassword=%s\\n" "$CLAUDE_CODE_SESSION_ACCESS_TOKEN"
`;
function rId(e) {
  return c(e, ".runner", "git-proxy-cred");
}
function yBd(e) {
  let n = c(e, ".runner", "git-hooks");
  return [
    ...z.map((t) => ({ path: c(n, t), content: X })),
    ...["commit-msg", "prepare-commit-msg"].map((t) => ({ path: c(n, t), content: Q })),
  ];
}
async function _Bd(e) {
  let n = e.apiBaseUrl.replace(/\/+$/, ""),
    t;
  try {
    t = new URL(n).host;
  } catch {
    throw Error(`--use-anthropic-git-proxy: apiBaseUrl is not a valid URL: ${n}`);
  }
  let o = c(e.baseDir, ".runner");
  await G(o, { recursive: !0 });
  let i = rId(e.baseDir);
  await P(i, oId, { mode: 448 }), await O(i, 448);
  let r = e.gitConfigPath ? ["--file", e.gitConfigPath] : ["--global"],
    a = [
      [`credential.https://${t}.helper`, `!'${Z(i)}'`],
      [`credential.https://${t}.useHttpPath`, "false"],
      [`credential.https://${t}.username`, "unused"],
      [`http.https://${t}/.proactiveAuth`, "basic"],
    ];
  for (let [u, h] of a)
    await _("git", ["config", ...r, "--replace-all", u, h], { windowsHide: !0 });
  return (
    e.onStatus(
      `[runner:git] --use-anthropic-git-proxy: credential helper registered for https://${t} (${i})`,
    ),
    n
  );
}
var R = 1e4;
function B(e, n, t) {
  return _("git", ["config", ...e, "--includes", "--type=path", "--get", n], {
    windowsHide: !0,
    timeout: R,
    ...(t && { env: t }),
  }).then(
    (o) => o.stdout.trim(),
    () => "",
  );
}
async function F(e, n) {
  let [t, o] = await Promise.all([ge(["--system"], e, n), B(["--global"], e, n)]);
  return {
    ...(t.value !== "" && { system: t.value }),
    ...(t.origin !== void 0 && { systemOrigin: t.origin }),
    ...(o !== "" && { global: o }),
  };
}
async function ue(e, n) {
  let { system: t, global: o } = await F(e, n);
  return [...(t !== void 0 ? ["system"] : []), ...(o !== void 0 ? ["global"] : [])];
}
async function ge(e, n, t) {
  let o = await _(
      "git",
      ["config", ...e, "--includes", "--show-origin", "-z", "--type=path", "--get", n],
      { cwd: "/", windowsHide: !0, timeout: R, ...(t && { env: t }) },
    ).then(
      (r) => r.stdout,
      () => "",
    ),
    i = o.indexOf("\x00");
  if (i < 0) return { value: o.trim() };
  return {
    value: o
      .slice(i + 1)
      .replace(/\0$/, "")
      .trim(),
    origin: V(o.slice(0, i)),
  };
}
var V = (e) => (e.startsWith("file:") ? e.slice(5) : e),
  W = (e) => (e.length > 1 ? e.replace(/[\\/]+$/, "") : e),
  N = (e) => T(e) && m(e) === W(e);
async function le(e) {
  let n;
  try {
    n = (
      await _("git", ["config", "--system", "--includes", "--show-origin", "-z", "--list"], {
        cwd: "/",
        windowsHide: !0,
        timeout: R,
        maxBuffer: 4194304,
        ...(e && { env: e }),
      })
    ).stdout;
  } catch (i) {
    let r = i,
      a =
        b(i) ??
        (r !== null && typeof r === "object"
          ? typeof r.signal === "string"
            ? `killed by ${r.signal}${r.killed === !0 ? ", timed out" : ""}`
            : r.code !== void 0
              ? `exit ${String(r.code)}`
              : "error"
          : "error");
    return { files: [], unverifiable: `the system configuration could not be listed (${a})` };
  }
  let t = n.split("\x00"),
    o = [];
  for (let i = 0; i + 1 < t.length; i += 2) {
    let r = V(L(t, i));
    if (!L(t, i).startsWith("file:") || !N(r))
      return {
        files: o,
        unverifiable: `git reports a source that is not a plainly spelled absolute file path (${KUe(r)}; write [include] paths absolute, without '.' or '..' components)`,
      };
    if (!o.includes(r)) o.push(r);
  }
  return { files: o };
}
async function Y(e) {
  let n = e;
  for (;;)
    try {
      return (await x(n, A.W_OK), !0);
    } catch (t) {
      if (q(t)) {
        let i = k(n);
        if (i === n) return !1;
        n = i;
        continue;
      }
      let o = process.getuid?.();
      if (o !== void 0 && o !== 0)
        try {
          if ((await I(n)).uid === o) return !0;
        } catch {}
      return !1;
    }
}
var v = (e, n) => n !== void 0 && n !== "" && (m(e) === m(n) || m(e).startsWith(m(n) + H));
async function SBd(e) {
  let n = e?.sessionReachable ?? Y,
    t = e?.env ? e.env.HOME : s.HOME,
    o = e?.env ? e.env.PATH : s.PATH,
    i = [],
    r = (o ?? "").split(se).filter((l) => {
      if (l === "" || !T(l)) return !1;
      if (v(l, t) || v(l, e?.baseDir)) return (i.push(l), !1);
      return !0;
    }),
    a = async (l) => {
      for (let d of r) {
        let g = c(d, l);
        try {
          await x(g, A.X_OK);
        } catch {
          continue;
        }
        if ((await p(g, n)) !== void 0 || (await p(d, n)) !== void 0) {
          i.push(g);
          continue;
        }
        return g;
      }
      return;
    },
    u = "/nonexistent-gpg";
  for (let l of ["/bin/false", "/usr/bin/false"]) {
    try {
      await x(l, A.X_OK);
    } catch {
      continue;
    }
    if ((await p(l, n)) === void 0 && (await p(k(l), n)) === void 0) {
      u = l;
      break;
    }
  }
  let [h, f, S] = await Promise.all([a("gpg"), a("gpgsm"), a("ssh-keygen")]);
  return { gpg: h ?? u, gpgsm: f ?? u, sshKeygen: S ?? u, inert: u, skipped: i };
}
function J(e, n) {
  let t = (o) => m(o).replace(/[\\/]+$/, "");
  return (n !== void 0 && t(e) === t(n)) || t(e).endsWith(c(H + ".runner", "git-hooks"));
}
async function wBd(e) {
  let n = e?.sessionReachable ?? Y,
    t = e?.systemConfigFiles ?? le,
    o = e?.env ? e.env.HOME : s.HOME;
  function i(g) {
    return e?.lifecycleHooks ? ue(g, e.env) : [];
  }
  let [{ system: r, systemOrigin: a, global: u }, h, f, S] = await Promise.all([
      F("core.hooksPath", e?.env),
      i("core.sshCommand"),
      i("core.askPass"),
      i("filter.lfs.clean"),
    ]),
    l = (g) => g !== void 0 && !J(g),
    d = {
      ...(l(u) && { ignoredGlobalHooksPath: u }),
      ...(h.length > 0 && { sshCommandScopes: h }),
      ...(f.length > 0 && { askPassScopes: f }),
      ...(S.length > 0 && { lfsFilterScopes: S }),
    };
  if (l(r)) {
    let g;
    if (a === void 0 || !N(a))
      g = `git does not report a plainly spelled absolute file path as its origin (${KUe(a ?? "")}) \u2014 cannot verify it is out of the sessions' reach`;
    else {
      let w = await t(e?.env);
      if (w.unverifiable !== void 0)
        g = `${w.unverifiable} \u2014 cannot verify it is out of the sessions' reach`;
      else if (!w.files.includes(a))
        g = `the system configuration changed while it was being read (${KUe(a)} is no longer among its files) \u2014 cannot verify it is out of the sessions' reach`;
      else
        for (let E of w.files) {
          let D = await I(E).then(
              () => {
                return;
              },
              (ee) => b(ee) ?? "error",
            ),
            C =
              D !== void 0
                ? `is listed by git but cannot be found as reported (${D}) \u2014 cannot verify it is out of the sessions' reach`
                : await p(E, n);
          if (C !== void 0) {
            g =
              E === a
                ? `it comes from ${KUe(E)}, which ${C}`
                : `one of the files the system configuration reads, ${KUe(E)}, ${C}`;
            break;
          }
        }
    }
    if (g === void 0)
      if (!T(r)) g = "it is relative (git would resolve it inside each repository)";
      else if (!N(r))
        g = `it is not spelled as a plain absolute path (${KUe(r)}) \u2014 write it without '.' or '..' components`;
      else if (v(r, o) || v(r, e?.baseDir))
        g = "it points under the runner HOME / --base-dir, which sessions can write";
      else {
        let w = await p(r, n);
        g = w !== void 0 ? `its target directory ${w}` : await fe(r, n);
      }
    if (g === void 0) d.hooksPath = r;
    else d.ignoredSystemHooksPath = { value: r, reason: g };
  }
  return d;
}
var he = 32;
async function fe(e, n) {
  let t;
  try {
    t = (await te(e)).sort();
  } catch (o) {
    return q(o)
      ? "its target directory does not exist"
      : `its target directory cannot be listed (${b(o) ?? "error"})`;
  }
  for (let o of t) {
    let i = await p(c(e, o), n);
    if (i !== void 0) return `${KUe(o)} in it ${i}`;
  }
  return;
}
async function p(e, n, t = { hops: he }) {
  let o = W(e),
    i = o;
  for (;;) {
    if (await n(i))
      return i === o
        ? "is writable by (or belongs to) this runner's user"
        : `resolves to ${KUe(i)}, which this runner's user can write or owns`;
    let r;
    try {
      r = (await I(i)).isSymbolicLink();
    } catch (h) {
      if (i === o) {
        if (q(h)) return;
        return `cannot be examined (${b(h) ?? "error"})`;
      }
      return `is a link that does not resolve (${KUe(i)})`;
    }
    if (!r) return;
    if (t.hops <= 0) return "is a link with too many levels of indirection";
    t.hops--;
    let a;
    try {
      a = await oe(i);
    } catch (h) {
      return `is a link that cannot be read (${b(h) ?? "error"})`;
    }
    i = m(k(i), a);
    let u = await p(k(i), n, t);
    if (u !== void 0)
      return t.hops <= 0
        ? `is a link with too many levels of indirection (through ${KUe(k(i))})`
        : `resolves into ${KUe(k(i))}, a directory that ${u} (the target could be replaced)`;
  }
}
var de = /^\p{Cf}$/u;
function KUe(e) {
  let n = y(e),
    t = "";
  for (let o of n) {
    let i = o.codePointAt(0);
    if ((i >= 127 && i <= 159) || i === 8232 || i === 8233 || de.test(o))
      for (let r = 0; r < o.length; r++) t += `\\u${o.charCodeAt(r).toString(16).padStart(4, "0")}`;
    else t += o;
  }
  return t;
}
function bBd(
  e,
  {
    isRoot: n,
    operatorSshInEnv: t = !1,
    askpassSource: o = "none",
    postSessionHook: i = !1,
    envHooksPath: r = !1,
  },
) {
  let a = [];
  if (e.ignoredSystemHooksPath !== void 0) {
    let u = e.ignoredSystemHooksPath;
    a.push(
      `[runner:warn] the system git config sets core.hooksPath=${KUe(u.value)}, which is NOT applied inside lifecycle hooks because ${u.reason}. ` +
        (n
          ? "This runner runs as root, so no configuration file is out of the sessions' reach: export it as a GIT_CONFIG_KEY_n/GIT_CONFIG_VALUE_n pair in the runner's environment instead \u2014 and run the runner as an unprivileged user."
          : "Use an absolute path outside the runner's HOME/--base-dir in a root-owned file, naming a directory whose hook files are root-owned too (or export it as a GIT_CONFIG_KEY_n/GIT_CONFIG_VALUE_n pair in the runner's environment)."),
    );
  }
  if (e.ignoredGlobalHooksPath !== void 0)
    a.push(
      `[runner:warn] the global git config sets core.hooksPath=${KUe(e.ignoredGlobalHooksPath)}, which is NOT applied inside lifecycle hooks (checkout / post-session): every session this runner hosts can write that file. Git run by those hooks takes core.hooksPath only from the system git config (git config --system) or from a GIT_CONFIG_KEY_n/GIT_CONFIG_VALUE_n pair exported in the runner's own environment; move it there if your hooks need it. The session's own git is unaffected.`,
    );
  if (e.sshCommandScopes !== void 0 && !t)
    a.push(
      `[runner:warn] core.sshCommand is set in the ${e.sshCommandScopes.join(" and ")} git config but is NOT used inside lifecycle hooks (checkout / post-session): git run by those hooks uses plain ssh unless the runner's own environment sets GIT_SSH_COMMAND (or GIT_SSH). If your hooks reach git remotes over ssh and need that command (a deploy key, a jump host), copy its value into GIT_SSH_COMMAND in the runner's environment; if they do not, no action is needed. ` +
        (e.sshCommandScopes.includes("global")
          ? "Copy only a command you set yourself: every session this runner hosts can write the global file. "
          : "") +
        "The session's own git is unaffected.",
    );
  if (e.askPassScopes !== void 0 && o !== "own")
    a.push(
      `[runner:warn] core.askPass is set in the ${e.askPassScopes.join(" and ")} git config but is NOT used inside lifecycle hooks (checkout / post-session): git run by those hooks takes a credential-prompt program only from the runner's own environment, as GIT_ASKPASS (an SSH_ASKPASS there is handed on as GIT_ASKPASS) or as a core.askPass GIT_CONFIG_KEY_n/GIT_CONFIG_VALUE_n pair. ` +
        (o === "handedOn"
          ? "Here hook git will use the SSH_ASKPASS program from the runner's environment in its place. "
          : "") +
        "If your hooks get https credentials from the program core.askPass names, copy its path into GIT_ASKPASS in the runner's environment; if they do not, no action is needed. " +
        (e.askPassScopes.includes("global")
          ? "Copy only a path you set yourself: every session this runner hosts can write the global file. "
          : "") +
        "The session's own git is unaffected.",
    );
  if (e.lfsFilterScopes !== void 0 && i && e.hooksPath === void 0 && !r)
    a.push(
      `[runner:warn] git-lfs is set up in the ${e.lfsFilterScopes.join(" and ")} git config and this runner has a post-session hook. Git run inside the runner's lifecycle hooks runs no repository or global git hooks, so git-lfs's pre-push hook does not run there and a plain "git push" from the post-session hook sends LFS pointers WITHOUT their objects. The runner cannot see whether your hook already handles this: in it, run "git-lfs push <remote> <branch>" BEFORE "git push" (or "git-lfs push --all <remote> <branch>" after it), or point core.hooksPath, ${n ? "as" : "in the system git config or as"} a GIT_CONFIG_KEY_n/GIT_CONFIG_VALUE_n pair in the runner's environment, at a root-owned directory that holds git-lfs's pre-push hook. The session's own git is unaffected.`,
    );
  return a;
}
async function me(e, n, t) {
  let o = c(e, "git-hooks"),
    i;
  if (n[0] === "--file") i = await B(n, "core.hooksPath");
  else {
    let r = await F("core.hooksPath");
    i = r.global ?? r.system ?? "";
  }
  if (i !== "" && !J(i, o))
    return (
      t(
        `[runner:git] --configure-git: core.hooksPath already set (${KUe(i)}); skipping Co-authored-by hook install so existing hooks keep running for the session's own git (lifecycle ` +
          "hooks follow the system config / runner environment only \u2014 see " +
          "the lifecycle-hooks status line)",
      ),
      { installed: !1, existingHooksPath: i }
    );
  await G(o, { recursive: !0 });
  for (let r of z) {
    let a = c(o, r);
    await P(a, X, { mode: 493 }), await O(a, 493);
  }
  for (let r of ["commit-msg", "prepare-commit-msg"]) {
    let a = c(o, r);
    await P(a, Q, { mode: 493 }), await O(a, 493);
  }
  return (
    await _("git", ["config", ...n, "--replace-all", "core.hooksPath", o], { windowsHide: !0 }),
    t(`[runner:git] --configure-git: core.hooksPath=${o}`),
    { installed: !0 }
  );
}
var z = [
    "applypatch-msg",
    "pre-applypatch",
    "post-applypatch",
    "pre-commit",
    "pre-merge-commit",
    "post-commit",
    "pre-rebase",
    "post-checkout",
    "post-merge",
    "pre-push",
    "reference-transaction",
    "fsmonitor-watchman",
    "pre-auto-gc",
    "post-rewrite",
    "sendemail-validate",
    "post-index-change",
  ],
  X = `#!/bin/sh
common_dir=$(git rev-parse --git-common-dir 2>/dev/null) || common_dir=.git
local_hook="$common_dir/hooks/$(basename "$0")"
[ -x "$local_hook" ] && exec "$local_hook" "$@"
exit 0
`,
  Q = `#!/bin/sh
common_dir=$(git rev-parse --git-common-dir 2>/dev/null) || common_dir=.git
local_hook="$common_dir/hooks/$(basename "$0")"
if [ -x "$local_hook" ]; then
  "$local_hook" "$@" || exit $?
fi
email="$CCR_SESSION_ACCOUNT_EMAIL"
nl='
'
case "$email" in
  ''|*'<'*|*'>'*|*"$nl"*) email='' ;;
esac
if [ -n "$email" ] && printf %s "$email" | LC_ALL=C grep -q '[^ -~]'; then
  email=''
fi
if [ -n "$email" ]; then
  name="\${email%%@*}"
  git interpret-trailers --in-place \\
    --if-exists addIfDifferent \\
    --trailer "Co-authored-by: $name <$email>" "$1"
fi
exit 0
`;
function Z(e) {
  return e.replace(/'/g, "'\\''");
}
function pe(e) {
  let n = !1,
    t,
    o,
    i;
  for (let r = 0; r < e.length; r++) {
    let a = L(e, r);
    if (a === "-Y" && e[r + 1] === "sign") (n = !0), r++;
    else if (a === "-n") t = e[++r];
    else if (a === "-f") o = e[++r];
    else if (a.startsWith("-")) {
      if (e[r + 1] !== void 0 && !L(e, r + 1).startsWith("-")) r++;
    } else if (i === void 0) i = a;
  }
  if (!n)
    throw Error(`code-sign: only SSH-style signing (-Y sign) is supported; got: ${e.join(" ")}`);
  if (!i) throw Error("code-sign: no file specified to sign");
  return { bufferFile: m(i), namespace: t, keyFile: o };
}
async function ye(e, n) {
  let t =
      n.env.CLAUDE_CODE_REMOTE_SESSION_ID ||
      n.env.CLAUDE_RUNNER_SESSION_ID?.replace(/^session_/, "cse_"),
    o = n.env.CLAUDE_CODE_SESSION_ACCESS_TOKEN,
    i = (
      n.env.SESSION_INGRESS_URL ||
      n.env.ANTHROPIC_BASE_URL ||
      n.env.CLAUDE_RUNNER_API_BASE_URL ||
      ""
    ).replace(/\/+$/, "");
  if (!t || !ae.test(t))
    throw Error(
      "code-sign: CLAUDE_CODE_REMOTE_SESSION_ID (child) / CLAUDE_RUNNER_SESSION_ID (lifecycle hook) is unset or malformed \u2014 " +
        "is this process a descendant of a runner-spawned session or hook?",
    );
  if (!o) throw Error("code-sign: CLAUDE_CODE_SESSION_ACCESS_TOKEN is unset");
  if (!i)
    throw Error(
      "code-sign: ANTHROPIC_BASE_URL (child) / CLAUDE_RUNNER_API_BASE_URL (lifecycle hook) is unset",
    );
  let r = await ie(e.bufferFile, "utf8"),
    a = await Se(),
    u = JSON.stringify({ contents: r, source: { type: "git_repository" }, git_object_format: a }),
    h = `${i}/v1/code/sessions/${t}/sign-commit`,
    f = await n.fetchFn(h, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "anthropic-version": "2023-06-01",
        "x-environment-runner-version": `shr-${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}`,
        authorization: `Bearer ${o}`,
      },
      body: u,
      ...hd({ url: h }),
      ...MD(void 0),
      signal: AbortSignal.timeout(30000),
    });
  if (!f.ok) {
    let d = await f.text().catch(() => "");
    throw Error(`code-sign: sign-commit returned HTTP ${f.status}` + (d ? `: ${we(d, 200)}` : ""));
  }
  let S = await f.json();
  if (!S.signature) throw Error("code-sign: response missing signature");
  let l = `${e.bufferFile}.sig`;
  return (await P(l, S.signature), l);
}
async function Se() {
  let { stdout: e, code: n } = await At("git", ["rev-parse", "--show-object-format"], {
    useCwd: !1,
    stdin: "ignore",
    stderr: "ignore",
    maxBuffer: 1048576,
  });
  return n === 0 && e.trim() === "sha256" ? "sha256" : "sha1";
}
function we(e, n) {
  return e.length > n ? e.slice(0, n) + "\u2026" : e;
}
async function kBd(e) {
  try {
    let n = pe(e);
    await ye(n, { env: process.env, fetchFn: fetch }), process.exit(0);
  } catch (n) {
    process.stderr.write(`${n instanceof Error ? n.message : String(n)}
`),
      process.exit(1);
  }
}
export { J$n, mBd, hBd, gBd, gmi, por, zas, hho, oId, rId, yBd, _Bd, SBd, wBd, KUe, bBd, kBd };
