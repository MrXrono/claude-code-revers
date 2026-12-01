// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke, Umo, k6a, v6a } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, HE, Cb } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xn } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Cy } from "/$bunfs/root/chunk-w7b06r1r.js";
import { Sba, Ma } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Q8, n$ } from "/$bunfs/root/chunk-eeesbz4w.js";
import { resolve as R } from "path";
function CUn() {
  for (let e of v6a()) {
    let { resolvedPath: o, isCanonical: d } = Ao(re(), R(e));
    if ((Umo(e, o), !d)) k6a(e);
  }
}
import { realpath as u, stat as _ } from "fs/promises";
import { isAbsolute as f } from "path";
var ngi = {
  is_cwd: "sad",
  already_registered: "sad",
  outside_scope: "bad_reported",
  not_directory: "bad",
  too_many: "bad",
  expansion_failed: "bad",
  resolve_failed: "bad",
  stat_failed: "bad",
  screened_nt_namespace: "bad_reported",
  screened_untrusted_unc: "bad_reported",
  screened_untrusted_automount: "bad_reported",
  screened_suspicious_windows_spelling: "bad_reported",
  screened_unvettable_chain: "bad_reported",
  screened_link_text_climbs: "bad_reported",
};
function p(e) {
  return `screened_${e}`;
}
function g(e) {
  return Object.hasOwn(ngi, e);
}
function wdn(e) {
  try {
    return e instanceof A &&
      e.telemetryMessage.startsWith("register_repo_root:") &&
      e.errorClass !== void 0 &&
      g(e.errorClass)
      ? e.errorClass
      : void 0;
  } catch {
    return;
  }
}
function Nho(e, o, d, c) {
  let r = { caseFold: !1, skipPrivateAlias: !0, uncShapeParity: !0 },
    s = f(o) && Ma(e, o, r);
  if (s && Ma(o, e, r))
    return {
      allowed: !1,
      code: "is_cwd",
      reason:
        "is the session's working directory, which is already registered; pass the cloned repo's own directory instead",
    };
  if (c.includes(e))
    return {
      allowed: !1,
      code: "already_registered",
      reason: "is already a registered working directory",
    };
  let l = d.some((i) => e !== i && Ma(e, i, r));
  if (!s && !l)
    return {
      allowed: !1,
      code: "outside_scope",
      reason:
        "is not a subdirectory of the session's working directory or of a launch-time --add-dir root that still leads where it first did",
    };
  return { allowed: !0 };
}
async function h(e) {
  return Promise.all(
    [...e.values()].map(async (o) => ({ path: o.path, source: o.source, resolved: await Sba(o) })),
  );
}
async function m(e) {
  return (await _(e)).isDirectory()
    ? { allowed: !0 }
    : { allowed: !1, code: "not_directory", reason: "is not a directory" };
}
var y = {
  nt_namespace: "register_repo_root: NT-namespace path rejected before filesystem access",
  untrusted_unc: "register_repo_root: UNC path rejected before filesystem access",
  untrusted_automount: "register_repo_root: automount path rejected before filesystem access",
  suspicious_windows_spelling: "register_repo_root: suspicious Windows path spelling rejected",
  unvettable_chain:
    "register_repo_root: unvettable path ancestry rejected before filesystem access",
  link_text_climbs:
    'register_repo_root: path through a symlink whose target has ".." past its leading "../" segments rejected',
};
async function ogi(e, o, d) {
  let c, r;
  try {
    c = Dt(e, d);
  } catch {
    throw new A(
      "register_repo_root: target path could not be resolved",
      "register_repo_root: path expansion failed",
      "expansion_failed",
    );
  }
  let s = Q8(e, c, o().trustedNetworkDirectories, { allowLinkTextClimbs: !0 });
  if (!s.ok)
    throw new A(
      "register_repo_root: target is a network path, an obfuscated spelling, or a path whose directories and symbolic links could not all be examined, which cannot be registered",
      y[s.reason],
      p(s.reason),
    );
  try {
    r = await u(c);
  } catch (a) {
    throw new A(
      "register_repo_root: target path could not be resolved",
      "register_repo_root: path resolution failed",
      Cb(a) || HE(a) ? "resolve_failed" : void 0,
    );
  }
  let l = n$(r, o().trustedNetworkDirectories);
  if (l !== void 0)
    throw new A(
      "register_repo_root: target is a network path, an obfuscated spelling, or a path whose directories and symbolic links could not all be examined, which cannot be registered",
      "register_repo_root: resolved path rejected by the spelling screen",
      p(l),
    );
  let i;
  try {
    i = await m(r);
  } catch (a) {
    throw new A(
      "register_repo_root: target path could not be resolved",
      "register_repo_root: target stat failed",
      Cb(a) || HE(a) ? "stat_failed" : void 0,
    );
  }
  if (!i.allowed)
    throw new A(
      `register_repo_root: ${xn(e)} ${i.reason}`,
      "register_repo_root: target is not a directory",
      i.code,
    );
  return r;
}
async function arr(e, o, d, c = !1) {
  let r = await ogi(e, o, d),
    s = await h(o().additionalWorkingDirectories),
    l = Cy().launchRootsAsFirstResolved,
    i = (
      await Promise.all(
        s
          .filter((n) => n.source === "cliArg")
          .map(async (n) => {
            if (c || (await l.get(n.path)) === n.resolved) return n.resolved;
            t(
              "register_repo_root: a launch-time --add-dir root no longer leads where it first did, so it anchors nothing",
              { level: "warn" },
            );
            return;
          }),
      )
    ).filter((n) => n !== void 0),
    a = Nho(
      r,
      ke(),
      i,
      s.map((n) => n.resolved),
    );
  if (!a.allowed)
    throw new A(
      `register_repo_root: ${xn(e)} ${a.reason}`,
      "register_repo_root: directory is outside the allowed registration scope",
      a.code,
    );
  return r;
}
export { CUn, ngi, wdn, Nho, ogi, arr };
