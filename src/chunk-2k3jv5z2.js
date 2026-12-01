// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { cXe, Ec, lI, zKe, lo, hjt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { lstat as S, readdir as k } from "fs/promises";
import { join as p } from "path";
var x = 65536,
  I = 20,
  v = [
    ["pnpm-lock.yaml", "pnpm"],
    ["yarn.lock", "yarn"],
    ["bun.lock", "bun"],
    ["bun.lockb", "bun"],
    ["package-lock.json", "npm"],
    ["npm-shrinkwrap.json", "npm"],
    ["deno.lock", "deno"],
    ["poetry.lock", "poetry"],
    ["uv.lock", "uv"],
    ["Pipfile.lock", "pipenv"],
    ["requirements.txt", "pip"],
    ["Cargo.lock", "cargo"],
    ["go.sum", "go"],
    ["composer.lock", "composer"],
    ["Gemfile.lock", "bundler"],
    ["gradle.lockfile", "gradle"],
    ["packages.lock.json", "nuget"],
    ["Podfile.lock", "cocoapods"],
    ["Package.resolved", "swift"],
    ["mix.lock", "mix"],
    ["pubspec.lock", "pub"],
    ["conan.lock", "other"],
  ],
  O = /(?:registry|index-url)\s*=\s*["']?(https?:\/\/[^\s"'`]+)/g,
  N = /\[\[tool\.(?:poetry\.source|uv\.index)\]\][^[]*?url\s*=\s*["'](https?:\/\/[^\s"'`]+)/g,
  T = /npmRegistryServer\s*:\s*["']?(https?:\/\/[^\s"'`]+)/g,
  P = /(?:index|registry)\s*=\s*["']?(?:sparse\+)?(https?:\/\/[^\s"'`]+)/g,
  M = /\b(?:VAULT_ADDR|SOPS_[A-Z_]*|op read|aws secretsmanager|gcloud secrets)\b/,
  A = /\bcom\.android\.(?:application|library|test|dynamic-feature|tools\.build:gradle)\b/,
  W =
    /\b(?:enable_language\s*\(\s*CUDA|LANGUAGES\b[^)\n]{0,200}\bCUDA\b|find_package\s*\(\s*CUDA|cuda_add_(?:executable|library))/i,
  F =
    /^[^\S\r\n\u2028\u2029]*-[^\S\r\n\u2028\u2029]*(?:[a-z][\w.-]*::)?(?:cudatoolkit|cuda-toolkit|cudnn|pytorch-cuda)\b/m,
  U = ["settings.gradle", "settings.gradle.kts", "build.gradle", "build.gradle.kts"],
  G = ["environment.yml", "environment.yaml"],
  z = ["ios", "iosapp", "macos", "apple"],
  X = 5,
  B = 1048576,
  H = ["config", "configs", "configuration", "configurations", "xcconfig", "xcconfigs"],
  K = 20,
  Y = /\/\/.*$/gm,
  J = /^load\([^)]{0,500}(?:\/\/apple:ios\.bzl|["']ios_application)["']/m,
  V = new Set([
    "registry.npmjs.org",
    "registry.yarnpkg.com",
    "pypi.org",
    "pypi.python.org",
    "files.pythonhosted.org",
    "crates.io",
    "index.crates.io",
    "static.crates.io",
    "proxy.golang.org",
    "localhost",
    "127.0.0.1",
    "0.0.0.0",
    "[::1]",
    "registry.npmmirror.com",
    "registry.npm.taobao.org",
    "pypi.tuna.tsinghua.edu.cn",
    "mirrors.aliyun.com",
  ]);
function Z(t) {
  let e = t?.toLowerCase() ?? null;
  if (!e) return "none";
  if (e.includes("jfrog")) return "jfrog";
  if (e.includes("nexus") || e.includes("sonatype")) return "nexus";
  if (e.includes("github")) return "github";
  if (e.includes("gitlab")) return "gitlab";
  if (e === "pkgs.dev.azure.com" || e.endsWith(".visualstudio.com") || e.endsWith(".azure.com"))
    return "azure";
  if (e.endsWith(".amazonaws.com")) return "aws";
  if (e.endsWith(".pkg.dev") || e.endsWith(".googleapis.com")) return "gcp";
  return "other";
}
function q(t) {
  try {
    let e = new URL(t).hostname.toLowerCase();
    return e && /^[a-z0-9.[][a-z0-9.:\]-]*$/.test(e) ? e : null;
  } catch {
    return null;
  }
}
function Q(t) {
  try {
    let e = new URL(t);
    return Gr(e.hostname) && /^\/rust-lang\/crates\.io-index(?:\.git)?\/?$/.test(e.pathname);
  } catch {
    return !1;
  }
}
function ee(t, e) {
  let n = [],
    s = t
      .split(`
`)
      .filter((a) => !/^\s*[#;]/.test(a))
      .join(`
`),
    r = new RegExp(e.source, e.flags);
  for (let a of s.matchAll(r)) {
    if (a[1] === void 0 || Q(a[1])) continue;
    let i = q(a[1]);
    if (i !== null) n.push(i);
  }
  return n;
}
async function d(t, e) {
  try {
    let n = await lI(p(t, e), x, { noFollow: !0 });
    return typeof n === "string" ? n : null;
  } catch {
    return null;
  }
}
async function D(t) {
  try {
    return (await S(t)).isFile();
  } catch {
    return !1;
  }
}
async function te(t, e, n) {
  let s = [
    ...[".npmrc", "pip.conf", "pyproject.toml", "bunfig.toml"]
      .filter((r) => e.has(r))
      .map((r) => [r, O]),
    ...(e.has("pyproject.toml") ? [["pyproject.toml", N]] : []),
    ...(e.has(".yarnrc.yml") ? [[".yarnrc.yml", T]] : []),
    ...(n
      ? [
          [".cargo/config.toml", P],
          [".cargo/config", P],
        ]
      : []),
  ];
  for (let [r, a] of s) {
    if (r.startsWith(".cargo/") && !(await D(p(t, r)))) continue;
    let i = await d(t, r);
    if (i === null) continue;
    for (let c of ee(i, a))
      if (!V.has(c)) return { has_private_registry: !0, private_registry_host_class: Z(c) };
  }
  return { has_private_registry: !1, private_registry_host_class: "none" };
}
async function ne(t, e) {
  if (
    e.some((s) => {
      let r = s.toLowerCase();
      return r === ".sops.yaml" || r === ".sops.yml";
    })
  )
    return !0;
  let n = e
    .filter((s) => {
      let r = s.toLowerCase();
      return (
        r === ".envrc" ||
        r.endsWith(".yml") ||
        r.endsWith(".yaml") ||
        r.endsWith(".toml") ||
        r.endsWith(".sh")
      );
    })
    .sort()
    .slice(0, I);
  for (let s of n) {
    let r = await d(t, s);
    if (r !== null && M.test(r)) return !0;
  }
  return !1;
}
async function oe(t) {
  try {
    return (await S(t)).isDirectory();
  } catch {
    return !1;
  }
}
async function re(t) {
  try {
    let e = p(t, ".github", "workflows");
    if (!(await oe(e))) return !1;
    return (await k(e)).some((s) => s.endsWith(".yml") || s.endsWith(".yaml"));
  } catch {
    return !1;
  }
}
function se(t) {
  for (let [e, n] of v) if (t.has(e)) return n;
  return "none";
}
async function ie(t, e, n) {
  for (let s of U) {
    if (!e.has(s)) continue;
    let r = await d(t, s);
    if (r !== null && A.test(y(r))) return !0;
  }
  if (n) {
    let s = p(t, "gradle", "libs.versions.toml");
    if (await D(s)) {
      let r = await d(t, "gradle/libs.versions.toml");
      if (r !== null && A.test(y(r))) return !0;
    }
  }
  return !1;
}
function y(t) {
  return t.replace(/^[^\S\r\n\u2028\u2029]*(?:#|\/\/).*$/gm, "");
}
async function ae(t, e) {
  if (e.has("CMakeLists.txt")) {
    let n = await d(t, "CMakeLists.txt");
    if (n !== null && W.test(y(n))) return !0;
  }
  for (let n of G) {
    if (!e.has(n)) continue;
    let s = await d(t, n);
    if (s !== null && F.test(y(s))) return !0;
  }
  return !1;
}
function le(t, e) {
  return (
    [...t, ...e].some((n) => {
      let s = n.toLowerCase();
      return s.endsWith(".xcodeproj") || s.endsWith(".xcworkspace");
    }) || t.includes("Podfile")
  );
}
async function _(t) {
  let e = await k(t, { withFileTypes: !0 }).catch((n) => (zKe(n) ? [] : null));
  if (e === null) return null;
  return {
    dir: t,
    fileNames: e.filter((n) => n.isFile()).map((n) => n.name),
    dirNames: e.filter((n) => n.isDirectory()).map((n) => n.name),
  };
}
function E(t, e) {
  return e.flatMap((n) => {
    let s = t.dirNames.find((r) => r.toLowerCase() === n);
    return s === void 0 ? [] : [p(t.dir, s)];
  });
}
async function ce(t) {
  let e = t.fileNames.find((s) => s.toLowerCase() === "project.pbxproj");
  if (e === void 0) return "";
  let n = await lI(p(t.dir, e), B, { noFollow: !0, fromTail: !0 });
  if (n === "unreadable") return null;
  return n?.content ?? "";
}
async function C(t) {
  if (t.fileNames.includes("AndroidManifest.xml")) return !0;
  return ie(t.dir, new Set(t.fileNames), t.dirNames.includes("gradle"));
}
async function ue(t, e, n) {
  if (await C({ dir: t, fileNames: e, dirNames: n }))
    return { hasAndroidProject: !0, hasAndroidAppProject: !0 };
  let s = n.find((a) => a.toLowerCase() === "android"),
    r = s === void 0 ? null : await _(p(t, s));
  return { hasAndroidProject: !1, hasAndroidAppProject: r !== null && (await C(r)) };
}
async function de(t, e, n) {
  let s = { dir: t, fileNames: e, dirNames: n },
    r = E(s, z),
    a = [...(await Promise.all(r.map(_))), s],
    i = a.includes(null),
    c = a.filter((o) => o !== null),
    f = c.some((o) => le(o.fileNames, o.dirNames)),
    b = c
      .flatMap((o) =>
        o.dirNames
          .filter((l) => l.toLowerCase().endsWith(".xcodeproj"))
          .sort()
          .map((l) => ({ parent: o, path: p(o.dir, l) })),
      )
      .slice(0, X),
    m = new Set();
  for (let { parent: o, path: l } of b) {
    let u = await _(l),
      h = u === null ? null : await ce(u);
    if (h === null) i = !0;
    else if (iAs.test(h)) return { hasXcodeProject: f, hasIosAppProject: !0 };
    else if (h.includes("baseConfigurationReference")) m.add(o);
  }
  let g = await Promise.all([...m].flatMap((o) => [o, ...E(o, H).map(_)]));
  i ||= g.includes(null);
  let w = g
    .filter((o) => o !== null)
    .flatMap((o) =>
      o.fileNames
        .filter((l) => l.toLowerCase().endsWith(".xcconfig"))
        .sort()
        .map((l) => ({ dir: o.dir, name: l })),
    )
    .slice(0, K);
  for (let { dir: o, name: l } of w) {
    let u = await d(o, l);
    if (u === null) i = !0;
    else if (iAs.test(u.replace(Y, ""))) return { hasXcodeProject: f, hasIosAppProject: !0 };
  }
  for (let { dir: o, fileNames: l } of c) {
    let u = ["BUILD.bazel", "BUILD"].find((j) => l.includes(j));
    if (u === void 0) continue;
    let h = await d(o, u);
    if (h === null) i = !0;
    else if (J.test(h)) return { hasXcodeProject: f, hasIosAppProject: !0 };
  }
  return { hasXcodeProject: f, hasIosAppProject: i ? null : !1 };
}
async function pe(t, e, n, s, r) {
  let a = e.map((i) => i.toLowerCase());
  if (s) return "xcode";
  if (r) return "android";
  if (a.some((i) => i.endsWith(".cu") || i.endsWith(".cuh")) || (await ae(t, n))) return "cuda";
  if (a.some((i) => i.endsWith(".sln") || i.endsWith(".csproj"))) return "dotnet";
  if (
    a.some(
      (i) =>
        (i.endsWith(".bat") || i.endsWith(".cmd") || i.endsWith(".ps1")) &&
        i !== "gradlew.bat" &&
        i !== "gradlew.cmd" &&
        i !== "mvnw.bat" &&
        i !== "mvnw.cmd",
    )
  )
    return "windows_scripts";
  return "none";
}
async function me(t) {
  let e = await k(t, { withFileTypes: !0 }),
    n = e.filter((o) => o.isFile()).map((o) => o.name),
    s = e.filter((o) => o.isDirectory()).map((o) => o.name),
    r = new Set(n),
    a = n.map((o) => o.toLowerCase()),
    i = new Set(s.map((o) => o.toLowerCase())),
    [c, f, b, m, g] = await Promise.all([
      te(t, r, s.includes(".cargo")),
      ne(t, n),
      s.includes(".github") ? re(t) : Promise.resolve(!1),
      de(t, n, s),
      ue(t, n, s),
    ]),
    w = await pe(t, n, r, m.hasXcodeProject, g.hasAndroidProject);
  return {
    has_dockerfile: a.some(
      (o) => o === "dockerfile" || o.startsWith("dockerfile.") || o.endsWith(".dockerfile"),
    ),
    has_compose: a.some((o) => /^(docker-)?compose(\..+)?\.ya?ml$/.test(o)),
    has_devcontainer: i.has(".devcontainer") || a.includes(".devcontainer.json"),
    has_nix: ["flake.nix", "default.nix", "shell.nix"].some((o) => r.has(o)),
    has_bazel: [
      "WORKSPACE",
      "WORKSPACE.bazel",
      "MODULE.bazel",
      "BUILD",
      "BUILD.bazel",
      ".bazelrc",
    ].some((o) => r.has(o)),
    lockfile_family: se(r),
    has_env_file: a.some(
      (o) =>
        (o === ".env" || o.startsWith(".env.")) && !/\.(example|sample|template|dist)$/.test(o),
    ),
    has_ci_config:
      b ||
      i.has(".circleci") ||
      i.has(".buildkite") ||
      a.some((o) =>
        [
          ".gitlab-ci.yml",
          "jenkinsfile",
          "azure-pipelines.yml",
          ".travis.yml",
          "bitbucket-pipelines.yml",
        ].includes(o),
      ),
    ...c,
    has_secrets_manager_refs: f,
    has_xcode_project: m.hasXcodeProject,
    has_ios_app_project: m.hasIosAppProject,
    has_android_project: g.hasAndroidProject,
    has_android_app_project: g.hasAndroidAppProject,
    os_locked_toolchain: w,
  };
}
async function ge(t) {
  try {
    return await me(t);
  } catch {
    return null;
  }
}
async function Ekr(t) {
  try {
    if (vt()) return null;
    let e = lo(fe());
    if (e === null) return null;
    if (await hjt(e)) return null;
    let n = Ec().markersByRoot;
    if (t?.fresh === !0) n.delete(e);
    let s = cXe(n, e, ge),
      r = await s;
    if ((r === null || r.has_ios_app_project === null) && n.peek(e) === s) n.delete(e);
    return r;
  } catch {
    return null;
  }
}
var Pwl = 500,
  R = String.raw`(?:\[[^\]\n]{0,100}\]){0,4}["']?\]?[ \t]{0,20}(?:=>|[=:])[ \t]{0,20}[\["' ]{0,8}`,
  L = String.raw`iphone(?:os|simulator)[\d.]{0,12}\b`,
  iAs = new RegExp(
    [
      String.raw`\bSDKROOT${R}${L}`,
      String.raw`\bTARGETED_DEVICE_FAMILY${R}(?:\d,){0,8}[12]\b`,
      String.raw`\bSUPPORTED_PLATFORMS${R}[^;\n]{0,200}?\b${L}`,
    ].join("|"),
  );
export { Ekr, Pwl, iAs };
