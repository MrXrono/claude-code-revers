// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gA } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { H, d, b, q, dn, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { eS, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Mr, nX, VEe, oZo, a0, FNn, oX, oC, em } from "/$bunfs/root/chunk-km97xqf9.js";
import { dln, t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { zz, MV } from "/$bunfs/root/chunk-43b9tehq.js";
import { AJe, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { JIe, Bi, oJe, Uz } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { qs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { dIe, At } from "/$bunfs/root/chunk-abt44fpx.js";
import { Eye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { L$e, iTt, lo, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { bE } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { Zjt } from "/$bunfs/root/chunk-bsm28qf6.js";
import { YOe } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Jd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import {
  h6e,
  zPo,
  g6e,
  aje,
  _Ce,
  hOs,
  LLo,
  fMr,
  ADt,
  pMr,
  $we,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { yYe } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { vx } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { o$ } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { rrt, fSt } from "/$bunfs/root/chunk-k5rps2cy.js";
import { tbe } from "/$bunfs/root/chunk-7s42x0a7.js";
import { qte, DYe } from "/$bunfs/root/chunk-5568ets4.js";
import { s9n } from "/$bunfs/root/chunk-g5z0r4bt.js";
import {
  KSs,
  Dvo,
  qSs,
  YSs,
  Lvo,
  zp,
  JSs,
  Nvo,
  ZSs,
  OOi,
  ews,
  tws,
  nws,
  IOi,
  rzn,
  hgr,
} from "/$bunfs/root/chunk-fq4v2wyv.js";
import { Ad, l_, h8 } from "/$bunfs/root/chunk-bbh90v3q.js";
import { x_r } from "/$bunfs/root/chunk-45vw9139.js";
import { bK, qk, z0 } from "/$bunfs/root/chunk-5geg76xb.js";
import { Uro, xkt, nIn, Bro, jro } from "/$bunfs/root/chunk-hbh2z188.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
import { uI } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { ql } from "/$bunfs/root/chunk-pdch4ewv.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { resolve as Yt } from "path";
var M = "<owner>/<repo>";
var ie = [
  "Validate the folder that holds its marketplace.json",
  `to have ${M} filled in,`,
  "and the name its marketplace lists it under.",
].join(" ");
import { join as ze } from "path";
function se({ name: r, listing: e }) {
  let n = e !== void 0 && e.entry === void 0;
  return [
    `This README has no line that installs "${r}"`,
    "from a marketplace.",
    ...(n
      ? [ze(e.root, ".claude-plugin", "marketplace.json"), "has no entry for it. Add one."]
      : []),
    `${n ? "Then add" : "Add"} the install line,`,
    "which works in one step on Claude Code 2.1.275 or later.",
  ].join(" ");
}
var ae = 128;
function N(r, e, n) {
  let l = r.get(e) ?? n(e);
  return (r.set(e, l), l);
}
var le = [`In it, replace ${M}`, "with the repository that holds the marketplace."].join(" ");
var B = 1024;
import { join as ce } from "path";
var pe = (r) =>
  L$e(r) ? "" : iTt(r, "remote", "origin", "pushurl") || iTt(r, "remote", "origin", "url") || "";
function me({ host: r, owner: e, name: n }) {
  let l = Gr(r),
    p = r.includes(":");
  return l ? `${e}/${n}` : p ? void 0 : `https://${r}/${e}/${n}.git`;
}
async function ue(r) {
  let e = ce(r, ".git"),
    l = (await bK(e))
      ? await z0(ce(e, "config")).catch(() => {
          return;
        })
      : void 0,
    p = pe(l ?? ""),
    a = /^(https|ssh):\/\//i.test(p) || !p.includes("://") ? bE(p) : null;
  return a === null ? void 0 : me(a);
}
function G(r) {
  let e = r.split("").map((n) => !"`'\"()<>[]*.,;:!?".includes(n));
  return r.slice(e.findIndex(Boolean), e.findLastIndex(Boolean) + 1);
}
var Q = (r, e) => r.byName.has(e) || r.bySource.has(G(e));
import { readdir as pt } from "fs/promises";
import { join as Pe } from "path";
var de = (r) =>
  r.some((e, n) =>
    e.startsWith("--marketplace=")
      ? /^--marketplace=[^<>]+$/.test(e)
      : e === "--marketplace" && /^[^-<>][^<>]*$/.test(r[n + 1] ?? ""),
  );
var ge = (r) =>
  r
    .split(/\s+/)
    .map(G)
    .filter((e) => e !== "");
var ye = Object.freeze(["--marketplace", "--scope", "-s", "--config", "--accept-command"]);
var he = (r) => r.find((e, n) => !e.startsWith("-") && !ye.includes(r[n - 1] ?? "")) ?? "";
function xe(r) {
  let e = r.find((p) => p.lastIndexOf("@") > 0) ?? "",
    n = e.indexOf("@");
  return n > 0 && e.length > n + 1 && !/[<>]/.test(e) ? e.slice(0, n) : "";
}
function ve(r) {
  let e = r
    .split(`
`)
    .flatMap((n) => n.split(/plugin[ \t]+(?:install|i)[ \t]+/).slice(1))
    .map(ge);
  return { bySource: new Set(e.filter(de).map(he)), byName: new Set(e.map(xe)) };
}
async function ee(r) {
  let e = (await pt(r, { withFileTypes: !0 }).catch(() => []))
      .filter((s) => s.isFile())
      .map((s) => s.name)
      .filter((s) => /^readme(\.[a-z0-9.-]+)?$/i.test(s)),
    n = e.find((s) => s.toLowerCase() === "readme.md") ?? e.toSorted()[0],
    l =
      n === void 0
        ? void 0
        : await z0(Pe(r, n)).catch(() => {
            return;
          });
  return n !== void 0 && l !== void 0 ? { file: Pe(r, n), installs: ve(l) } : void 0;
}
async function ke({ root: r, name: e, listing: n }, l) {
  let p = await N(l.readmes, r, ee),
    s = n?.entry !== void 0 && !Dvo(n.root, r),
    a = s && n.marketplace.plugins.length === 1,
    m = p !== void 0 && !Q(p.installs, e),
    h = s && (a || m) ? await N(l.readmes, n.root, ee) : void 0;
  return [p, h].some((g) => g !== void 0 && Q(g.installs, e)) ? void 0 : (p ?? (a ? h : void 0));
}
async function we(r, e) {
  let { name: n, listing: l } = r,
    s = n.length <= ae && oX(n) ? await ke(r, e) : void 0;
  if (s === void 0) return [];
  let a = l === void 0,
    m = a ? void 0 : await N(e.sources, l.root, ue),
    h = a ? [ie] : m !== void 0 ? [] : [le];
  return [
    {
      file: zp(s.file, B),
      message: zp([se(r), ...h].join(" "), B),
      installLine: zp(x_r({ plugin: n, marketplaceSource: m ?? M }), B),
    },
  ];
}
function Wwo(r) {
  return r.length === 0
    ? []
    : [
        `${Fe.info} Advice (does not change the verdict):`,
        "",
        ...r.flatMap((n) => [h8(`${n.file}: ${n.message}`), `      ${n.installLine}`]),
        "",
      ];
}
var Re = (r, e) =>
  r.reduce(async (n, l) => [...(await n), ...(await we(l, e))], Promise.resolve([]));
import { basename as Pt, dirname as je, resolve as kt } from "path";
import { join as Se } from "path";
async function U(r, e) {
  let n = Se(r, ".claude-plugin");
  return (await bK(n)) ? ((await z0(Se(n, e))) ?? "") : "";
}
async function z(r) {
  try {
    let e = u({ name: o() }).safeParse(te(qs(await U(r, "plugin.json"))));
    return e.success ? e.data.name : void 0;
  } catch {
    return;
  }
}
import { resolve as re } from "path";
var Ae = 64;
async function Ee(r) {
  try {
    let e = FNn().safeParse(te(qs(await U(r, "marketplace.json"))));
    return e.success ? e.data : void 0;
  } catch {
    return;
  }
}
async function be(r) {
  let e = await Ee(r),
    n = await Promise.all(
      (e?.plugins ?? [])
        .filter((a) => typeof a.source === "string")
        .slice(0, Ae)
        .map(async (a) => {
          let { source: m } = a;
          return e !== void 0 &&
            typeof m === "string" &&
            !m.split(/[\\/]/).includes("..") &&
            (await qk(r, re(r, m))) === "ok"
            ? [{ root: re(r, m), name: a.name, listing: { root: r, marketplace: e, entry: a } }]
            : [];
        }),
    ),
    l = (await z(r)) ?? "",
    p = e?.plugins.find((a) => qSs(a, r, { root: r, name: l }));
  return e !== void 0 && !n.flat().some((a) => a.root === re(r))
    ? [...n.flat(), { root: r, name: p?.name ?? l, listing: { root: r, marketplace: e, entry: p } }]
    : n.flat();
}
async function $e(r, e, n) {
  let l = je(e?.filePath ?? ""),
    p = je(l),
    s = Pt(l) === ".claude-plugin" && [e, ...n].every((h) => h?.errors.length === 0),
    a = s && e?.fileType === "plugin",
    f = s && e?.fileType === "marketplace" && Dvo(kt(r), p) ? await be(p) : [];
  return a ? [{ root: p, name: (await z(p)) ?? "", listing: void 0 }] : f;
}
function Te(r) {
  return (_n(r) ? t(`No install advice: ${d(r)}`) : i(r), []);
}
var Oe = (r, e, n) =>
  $e(r, e, n)
    .then((l) => Re(l, { readmes: new Map(), sources: new Map() }))
    .catch(Te);
import { readFile as Mt, stat as Ct } from "fs/promises";
import { dirname as K, join as Y, relative as I, resolve as Ft } from "path";
var W = 2000;
function rWn(r, e = []) {
  let n = { error: W, warning: W },
    l = [],
    p = 0;
  for (let a of r ? [r, ...e] : e) {
    let m = [];
    for (let [f, h, c] of [
      ["error", a.errors, Ad],
      ["warning", a.warnings, l_],
    ]) {
      let g = h.slice(0, n[f]);
      if (((n[f] -= g.length), (p += h.length - g.length), g.length > 0)) {
        let w = g.map((v) => h8(`${v.path}: ${v.message}`)),
          A = `${h.length} ${P(h.length, f)}`;
        m.push([c(`Found ${A}:`), "", ...w, ""]);
      }
    }
    if (a.notes !== void 0) m.push([...a.notes.map(h8), ""]);
    if (a !== r && (m.length > 0 || p === 0))
      l.push([`Validating ${a.fileType}: ${a.filePath}`, ""]);
    l.push(...m);
  }
  let s = `and ${p} more (claude plugin validate --json lists them all)`;
  return l.flat().concat(p === 0 ? [] : [s, ""]);
}
var Nt = "bot_protected_tengu_vivid_teacup";
async function Ce(r) {
  let e = await It(r);
  if (!e.ok) return e.error;
  let { pluginRoot: n, manifestPath: l, manifest: p } = e,
    s = typeof p.name === "string" && p.name.length > 0 ? await _t(n, p.name) : void 0,
    a = await Lvo(
      l,
      s !== void 0 && oZo(s.marketplaceName) ? { kind: "anthropic" } : { kind: "alone" },
    ),
    m = [a];
  if (a.success) m.push(...(await ZSs(n)));
  let { name: f, version: h } = a.success ? p : {},
    c = { version: s?.entry.version },
    g = s && { ...s, entry: c };
  return { ...e, manifest: { name: f, version: h }, listed: g, validation: m };
}
async function Gwo(r, e = {}) {
  let n = await rzn("tag", r, e);
  if (typeof n === "string") return { ok: !1, error: n, warnings: [] };
  let { pluginRoot: l, manifestPath: p, manifest: s, listed: a } = n,
    m = await JSs(l, n.validation, e.until),
    f = Me(m.flatMap((x) => x.warnings.map((S) => `${I(fe(), x.filePath)}: ${S.message}`))),
    h = m.find((x) => !x.success);
  if (h) {
    let x = Me(h.errors.map((S) => `  ${S.path}: ${S.message}`));
    return {
      ok: !1,
      error: `Plugin validation failed for ${h.filePath}:
${x.join(`
`)}`,
      warnings: f,
    };
  }
  let c = s.name;
  if (typeof c !== "string" || c.length === 0)
    return { ok: !1, error: `plugin.json at ${p} has no "name" field`, warnings: f };
  let g = typeof s.version === "string" && s.version.length > 0 ? s.version : void 0,
    w,
    A;
  if (g !== void 0) (w = g), (A = "plugin.json");
  else if (a?.entry.version) (w = a.entry.version), (A = "marketplace entry");
  else
    return {
      ok: !1,
      error:
        `No version to tag. Set "version" in ${I(fe(), p)}` +
        (a ? ` or in the marketplace entry at ${I(fe(), a.path)} plugins[${a.entryIndex}].` : ".") +
        " Tags are only used for dependency version constraints and for finding an older version that fits this Claude Code, which require an explicit semver \u2014 the git-SHA fallback does not need a tag.",
      warnings: f,
    };
  if (a?.entry.version && g !== void 0 && a.entry.version !== g)
    return {
      ok: !1,
      error: `Version mismatch: plugin.json says "${g}" but ${I(fe(), a.path)} plugins[${a.entryIndex}].version says "${a.entry.version}". plugin.json wins at install time, so update the marketplace entry to "${g}" (or remove it) before tagging.`,
      warnings: f,
    };
  if (uI(w) === null)
    return {
      ok: !1,
      error: `Version "${w}" is not valid semver. Dependency resolution (resolveVersionRange) ignores tags whose suffix doesn't parse as semver, so this tag would never be selected.`,
      warnings: f,
    };
  let v = hOs(c, w);
  if (!gA(v))
    return {
      ok: !1,
      error: `Computed tag name "${v}" is not a valid git ref. Check the plugin name for characters git rejects (spaces, ~, ^, :, ?, *, [, \\, or sequences like .., @{, //).`,
      warnings: f,
    };
  let E = lo(l);
  if (E === null)
    return {
      ok: !1,
      error: `${l} is not inside a git repository. Dependency tags are resolved via git ls-remote, so the plugin must live in a git repo.`,
      warnings: f,
    };
  if (!e.force) {
    let x = await Ht(E, a ? [l, a.path] : [l]);
    if (x.length > 0) {
      let S = x.slice(0, 5).join(`
  `),
        T =
          x.length > 5
            ? `
  \u2026and ${x.length - 5} more`
            : "";
      return {
        ok: !1,
        error: `Uncommitted changes affecting this release \u2014 commit them first so the tag points at the version you intend to release (or use --force):
  ${S}${T}`,
        warnings: f,
      };
    }
  }
  if (!e.force) {
    if (await Lt(E, v))
      return {
        ok: !1,
        error: `Tag "${v}" already exists locally. Bump the version in ${A}, or re-run with --force to move the tag.`,
        warnings: f,
      };
  }
  return {
    ok: !0,
    warnings: f,
    plan: {
      pluginName: c,
      version: w,
      versionFrom: A,
      tag: v,
      pluginRoot: l,
      gitRoot: E,
      marketplace: a
        ? { path: a.path, entryIndex: a.entryIndex, entryVersion: a.entry.version }
        : void 0,
    },
  };
}
function Me(r) {
  let e = r.splice(W).length;
  return e > 0 ? [...r, `and ${e} more`] : r;
}
async function zwo(r, e) {
  let n = es(void 0, { userLocale: !0 }),
    l = await fSt(r.gitRoot, Dt, { envPins: {}, base: n, repository: vx(r.gitRoot) });
  if (l === null)
    t(
      `[plugin tag] could not read the user's git signing configuration; ${r.tag} is created unsigned`,
      { level: "warn" },
    );
  let p = [
    "-C",
    r.gitRoot,
    ...[...Vt, ...(l ?? [])].flatMap(([f, h]) => ["-c", `${f}=${h}`]),
    "tag",
  ];
  if (e.force) p.push("-f");
  p.push("-a", "-m", sWn(r, e.message), "--", r.tag, "HEAD");
  let s = await At(Wt(), p, { env: n, useCwd: !0 });
  if (s.code !== 0)
    return {
      ok: !1,
      error: `git tag failed (exit ${s.code}): ${s.stderr.trim() || s.stdout.trim()}`,
    };
  if (!e.push) return { ok: !0, pushed: !1 };
  if (!/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(e.remote))
    return {
      ok: !1,
      error: `Tag created locally but not pushed: "${e.remote}" is not a valid remote name.`,
    };
  let a = ["-C", r.gitRoot, "push"];
  if (e.force) a.push("--force");
  a.push(e.remote, `refs/tags/${r.tag}`);
  let m = await At("git", a, {
    allowRepoGitHooks: !0,
    gitHooksAlsoLose: YOe(),
    allowGitTerminalPrompt: e.allowGitTerminalPrompt,
    useCwd: !0,
  });
  if (m.code !== 0)
    return {
      ok: !1,
      error: `Tag created locally but push failed (exit ${m.code}): ${m.stderr.trim() || m.stdout.trim()}`,
    };
  return { ok: !0, pushed: !0 };
}
function sWn(r, e) {
  return e === void 0 ? `${r.pluginName} ${r.version}` : e.replaceAll("%s", r.version);
}
async function It(r) {
  let e = Ft(r),
    n;
  try {
    n = await Ct(e);
  } catch (p) {
    return { ok: !1, error: q(p) ? `Path not found: ${e}` : `Cannot stat ${e}: ${d(p)}` };
  }
  let l = n.isFile()
    ? [[K(K(e)), e]]
    : [
        [e, Y(e, ".claude-plugin", "plugin.json")],
        [K(e), Y(e, "plugin.json")],
      ];
  for (let [p, s] of l) {
    let a;
    try {
      a = await Mt(s, { encoding: "utf-8" });
    } catch (f) {
      if (q(f)) continue;
      return { ok: !1, error: `Cannot read ${s}: ${d(f)}` };
    }
    let m;
    try {
      m = te(qs(a));
    } catch (f) {
      return { ok: !1, error: `Invalid JSON in ${s}: ${d(f)}` };
    }
    return {
      ok: !0,
      pluginRoot: p,
      manifestPath: s,
      manifest: typeof m === "object" && m !== null ? m : {},
    };
  }
  return {
    ok: !1,
    error: `No plugin manifest found. Expected ${Y(e, ".claude-plugin", "plugin.json")}.`,
  };
}
async function _t(r, e) {
  let n = lo(r) ?? void 0,
    l = r;
  for (;;) {
    let p = Y(l, ".claude-plugin", "marketplace.json"),
      s = await YSs(p);
    if (s) {
      for (let [m, f] of s.plugins.entries())
        if (qSs(f, l, { root: r, name: e }))
          return { path: p, marketplaceName: s.name, entryIndex: m, entry: f };
    }
    if (l === n) return;
    let a = K(l);
    if (a === l) return;
    l = a;
  }
}
async function Ht(r, e) {
  let n = e.map((f) => I(r, f) || "."),
    l = X(Nt, { safe: !0 }),
    p = l ? rrt(["lfs"]) : [],
    s = await At(
      Wt(),
      ["-C", r, ...p, "--no-optional-locks", "status", "--porcelain", eS, "--", ...n],
      { env: es(void 0, { userLocale: !0 }), useCwd: !0 },
    );
  if (s.code !== 0) return dIe(s.code) ? ["(git status failed)"] : [];
  let a = s.stdout
      .split(`
`)
      .map((f) => ({ row: f, path: f[3] === '"' ? tbe(f.slice(4, -1)) : f.slice(3) })),
    m = l
      ? await s9n(
          r,
          a.filter(({ row: f }) => f.startsWith(" M ")).map(({ path: f }) => f),
          (f) => At(Wt(), ["-C", r, ...p, ...f], { env: es(), useCwd: !0 }),
        )
      : new Set();
  return a.flatMap(({ row: f, path: h }) => {
    let c = f.slice(3).trim();
    return c.length > 0 && !(f.startsWith(" M ") && m.has(h)) ? [c] : [];
  });
}
async function Lt(r, e) {
  let n = await At(Wt(), ["-C", r, "tag", "-l", "--", e], { env: es(), useCwd: !0 });
  return n.code === 0 && n.stdout.trim() === e;
}
var Dt =
    "^(tag\\.(gpgsign|forcesignannotated)|user\\.signingkey|gpg\\.(format|program)|gpg\\.(openpgp|x509|ssh)\\.program|gpg\\.ssh\\.defaultkeycommand)$",
  Vt = [
    ["tag.gpgSign", "false"],
    ["tag.forceSignAnnotated", "false"],
    ["gpg.format", "openpgp"],
    ["gpg.program", "gpg"],
    ["gpg.x509.program", "gpgsm"],
    ["gpg.ssh.program", "ssh-keygen"],
    ["gpg.ssh.defaultKeyCommand", ""],
  ];
import { basename as Ne } from "path";
var oe = 1e4;
async function Ie(r, e = {}) {
  try {
    let n = await aje([r], "plugin directory"),
      l = new Set(),
      p = await rn(
        $we(
          r,
          `${Ne(r)}@${em}`,
          !0,
          Ne(r),
          !0,
          void 0,
          n,
          { noTelemetry: !0, maxBytes: a0 },
          n,
        ).then(({ plugin: s, errors: a }) => {
          for (let m of a) if (m.type === "component-load-failed") l.add(m.component);
          return ADt(s, l, void 0, a0, e);
        }),
        oe,
        "timed out",
      );
    if (l.size === 0) return p;
    t(`Could not list the plugin's ${[...l].join(", ")}`, { level: "error" });
  } catch (n) {
    t(`Could not list what the plugin provides: ${b(n) ?? H(n).name}`, { level: "error" });
  }
  return null;
}
function mhs(r) {
  return Object.entries(r).flatMap(([e, n]) =>
    n.map((l) => {
      let s = (typeof l === "string" ? [l] : Object.values(l)).map((a) => {
        let m = Zjt(y(a));
        return /^"[^\s\\[\]]+"$/.test(m) ? m.slice(1, -1) : m;
      });
      return zp(`${e}: ${s.join(" ")}`, 1 / 0);
    }),
  );
}
function SEi({ entries: r = [], ...e }) {
  let n = e.skillHooks.map(({ name: l, hook: p }) => ({ name: l, ...p }));
  return mhs({ ...e, skillHooks: n }).concat(
    r.flatMap(({ name: l, provides: p, runs: s, ...a }) =>
      Object.entries({ ...a, ...p })
        .flatMap(([m, f]) => mhs({ [m]: [f].flat() }))
        .concat(SEi(s))
        .map((m) => `entries: ${l} ${m.replace(":", "")}`),
    ),
  );
}
function _e(r, e, n, l) {
  let [p] = n.flatMap(({ filePath: s, modules: a }) =>
    (a ?? []).filter((m) => Uro(r, DYe(r, s, m.module)).path === e.modules[0]?.path),
  );
  return pMr(e, p?.uses ?? null, [], l);
}
function nnl({ named: r, unread: e, declared: n }) {
  let l = Bi(e, (s) => `${s.kind} ${s.name}`),
    p = {
      Hosts: r.map(({ host: s, sources: a }) =>
        a.every((m) => m.type === "declared") ? `${s} (declared)` : s,
      ),
      "Hosts not read for": Object.entries(JIe(l, (s) => s.kind)).map(([s, a]) => `${s} (${a})`),
      "Declared hosts not listed": n === void 0 ? ["the lists are too long together"] : [],
      "Hosts not declared":
        n?.plugin === !1 &&
        n.servers.length === 0 &&
        e.some(({ kind: s, reason: a }) => a === "process" && s !== "skills" && s !== "commands")
          ? ['list what these parts reach under "network.hosts" in plugin.json']
          : [],
    };
  return Object.entries(p).flatMap(([s, a]) => (a.length === 0 ? [] : `${s}: ${a.join(", ")}`));
}
import { lstat as Bt } from "fs/promises";
import { dirname as Gt, join as Ut, relative as zt, sep as Kt } from "path";
function j(r) {
  if (r) throw RangeError("not read in full");
}
function ne() {
  let r = performance.now() + oe,
    e = 0;
  return (n) => {
    j(performance.now() > r),
      y(n, (l, p) => {
        let s = typeof p === "string" ? p : " ";
        return (
          (e += l.length + s.length),
          j(e > fMr),
          j(Eye(s).replace(/[\p{Co}\p{Zs}\u2800]/gu, " ") !== s),
          p
        );
      });
  };
}
function He(r) {
  return r
    .map(([e, { env: n = {} }]) => ({ name: e, env: Object.keys(n) }))
    .filter(({ env: e }) => e.length > 0);
}
function _(r, e, n) {
  j(e.join("").length > fMr);
  let l = e.flatMap((p) => p.match(/\$\{user_config\.[^}]+\}/g) ?? []);
  return C(l.map((p) => p.slice(14, -1))).flatMap((p) =>
    n
      .flatMap((s = {}) => Mr(s, p) ?? [])
      .filter((s) => s.default !== void 0 || s.options)
      .map((s) => ql(s, s.sensitive ? [] : ["default", "options"]))
      .map((s) => ({ name: r, option: p, ...s })),
  );
}
function qt(r, e) {
  let n = g6e(r, "", !1, e, () => "\x00")
    .replace(/\$(?:\d+|ARGUMENTS\[\d+\]|\{[\w.]+\})/g, "\x00")
    .replace(/\0+/g, "\x00");
  j(/```!\s{64}/.test(r) || e.some((s) => /[\s`!]/.test(s)));
  let l = h6e(n),
    p = new Set(l.map((s) => s.at + s.raw.indexOf("!")));
  return (
    j(
      [...n.matchAll(/(?:^|[\s\0])!(?=[`\0])|(?:```|\0`*)!/gm)].some(
        (s) => !p.has(s.index + s[0].length - 1),
      ),
    ),
    C(h6e(r).map((s) => s.command))
  );
}
async function Z(r) {
  let { plugin: e, mcpServers: n, lspServers: l, prompts: p } = r,
    { userConfig: s, channels: a } = e.manifest,
    m = ne(),
    f = oC("subagentStatusLine").parse(e.settings?.subagentStatusLine),
    h = {
      mcpServerEnv: He(n),
      mcpHeadersHelpers: n.flatMap(([c, g]) =>
        "headersHelper" in g && g.headersHelper ? { name: c, command: g.headersHelper } : [],
      ),
      mcpBundlesNotListed: [],
      lspServerEnv: He(l),
      skillHooks: [],
      inlineShell: [],
      subagentStatusLine: f ? [{ command: f.command }] : [],
      optionDefaults: [
        ...[...n, ...l].flatMap(([c, g]) => {
          if (!("command" in g)) return [];
          let w = a?.find((x) => x.server === c)?.userConfig,
            [A = [], v = []] = [[g.command, ...(g.args ?? [])], Object.values(g.env ?? {})].map(
              (x) => _(c, x, [s, w]),
            ),
            E = oJe(v, A, (x) => x.option);
          return A.concat(C(E.map((x) => x.option)).map((x) => ({ name: c, option: x })));
        }),
        ...xkt(e.hooksConfig).flatMap((c) =>
          "args" in c && c.args ? _(c.event, [c.command, ...c.args], [s]) : [],
        ),
      ],
    };
  m(h),
    await Bt(Ut(e.path, "settings.json")).then(
      (c) => j(!c.isFile() || c.size > a0),
      (c) => j(!dn(c)),
    );
  for (let { name: c, path: g, isSkill: w, text: A } of Uz(p, y)) {
    let v = A ?? (await _Ce(g, LLo)),
      {
        frontmatter: E,
        content: x,
        notParsed: S,
      } = Jd(v, g, { normalizeKeys: !0, untrusted: v.split("---", 2).join().includes("*") });
    j(S === !0), VEe(E.hooks);
    let T = nX().safeParse(w && E.hooks),
      O = zt(e.path, Gt(g)).replaceAll(Kt, "/");
    j(w && /[^\w./-]/.test(O));
    let J = zPo(E.arguments),
      L = qt(x, J).map((F) => ({ name: c, command: F })),
      D = xkt(T.data).map((F) => ({ name: c, hook: F })),
      V = x.includes("!") && x.match(/\$\{user_config\.\w+\}/g),
      R = _(c, V || [], [s]);
    m([D, L, R]),
      (h.optionDefaults = h.optionDefaults.concat(R)),
      (h.skillHooks = h.skillHooks.concat(Bi(D, Ps))),
      (h.inlineShell = h.inlineShell.concat(L));
  }
  return (
    (h.optionDefaults = Bi(h.optionDefaults, Ps)),
    (h.mcpBundlesNotListed = C(
      [e.manifest.mcpServers]
        .flat()
        .filter((c) => typeof c === "string")
        .filter(o$)
        .map((c) => nIn(c).name),
    ).map((c) => ({ name: c }))),
    MV(h, zz)
  );
}
var Xt = ["env", "headers", "url", "settings", "initializationOptions"];
function Le(r = []) {
  return [r].flat().flatMap((e) => (typeof e === "string" ? [] : Object.entries(e)));
}
async function De(r, e) {
  let { plugins: n } = FNn().parse(te(qs(await _Ce(r, yYe)))),
    l = [],
    p = ne(),
    s = { path: r, source: r, repository: r };
  for (let a of [{ name: "", source: "./", strict: !0 }, ...n]) {
    let { name: m, source: f, headersHelper: h, hooks: c } = a;
    j(y(a).length > a0), j(typeof f === "string" && /[^\w./-]/.test(f));
    let { manifest: g = a } = qte(a, "marketplace-entry", { pluginName: m, manifestPath: r }),
      w = k(c) ? c : void 0,
      A = Le(g.mcpServers),
      v = Le(g.lspServers),
      E = {
        ...(typeof f === "object" && "command" in f && { sourceCommand: f.command }),
        ...(h && { headersHelper: h }),
        pathsNotRead: KSs(g).map((R) => R.relPath),
      },
      x = {
        hooks: xkt(w),
        mcpServers: A.map((R) => Bro(...R)),
        lspServers: v.map((R) => jro(...R)),
      },
      T = {
        plugin: { ...s, name: m, manifest: g, hooksConfig: w },
        mcpServers: A,
        lspServers: v,
        prompts: [],
      },
      O = await Z(T),
      J = [...A, ...v].map((R) => ql(R[1], Xt)),
      [, ...L] = y(J).split("${user_config."),
      D = new Set(L.map((R) => qe(R, "}")));
    O.optionDefaults = [g, ...(g.channels ?? [])]
      .flatMap(({ userConfig: R = {} }) =>
        Object.keys(R).flatMap((F) => _(m, [`\${user_config.${F}}`], [R])),
      )
      .map((R) => (D.has(y(R.option).slice(1, -1)) ? { name: m, option: R.option } : R))
      .concat(O.optionDefaults);
    let V = Object.values({ ...E, ...x, ...O }).flat();
    if ((p(V.map((R) => [m, R])), (e ??= O), V.length > 0))
      l.push({ name: m, ...E, provides: x, runs: O });
  }
  return e && { ...e, entries: MV(l, zz) };
}
var Zt = { validate: Jt, publish: (r) => OOi(r), tag: Ce };
async function Jt(r) {
  let e = await OOi(r),
    { manifest: n, contents: l, pluginRoot: p } = e,
    s = await Oe(r, n, l),
    a = l.some(
      (S) =>
        (S.fileType === "hooks" || S.fileType === "mcp") &&
        S.warnings.some((T) => T.path === "directory"),
    ),
    m = [n, ...l].every((S) => S?.success !== !1),
    f = p !== null && !a && m,
    h,
    c = { onRead: (S) => (h = S) },
    g = f ? await Ie(p, c) : null;
  e.runs = g && h && (await Z(h).catch(() => null));
  let w = p === null ? void 0 : e.runs;
  if (n?.fileType === "marketplace" && m && w !== null)
    e.runs = await De(e.resolvedPath, w).catch(() => null);
  let A = f && g !== null ? _e(p, g, l, c.declared) : null,
    v = await import("/$bunfs/root/chunk-1sfpsntn.js"),
    E = v.directoryChecksRoot(e),
    x = E === null ? null : await v.lintPluginForDirectory(E).catch((S) => (i(S), "threw"));
  return { ...e, advice: s, isListed: f, provides: g, hosts: A, directory: x };
}
function Ve(r) {
  let { name: e, message: n, stack: l, cause: p } = H(r);
  return { name: e, message: n, stack: l, cause: typeof p === "string" ? p : void 0, code: b(r) };
}
async function Gjd(r, e) {
  dln();
  let n = (await IOi(r)) ? { kind: "validate", path: r } : te(await Bun.stdin.text()),
    l = new Set();
  ao().validateChild = {
    ask: n,
    reads: (a) => {
      let m = (l.add(a).size - 1) * nws.folder;
      Atomics.store(e, 0, Math.min(m, nws.max));
    },
    types:
      n.kind === "validate"
        ? (a) =>
            new Promise((m) => {
              let f = `${tws}${y(a)}
`;
              process.stdout.write(f, () => m());
            })
        : void 0,
  };
  let p = await Zt[n.kind](n.path).then(
      (a) => ({ read: a }),
      (a) => ({ read: null, threw: Ve(a) }),
    ),
    s = AJe.queue.flatMap((a) => (a.type === "error" ? [Ve(a.error)] : []));
  return `${ews}${y({ version: { ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION, ...p, logged: s })}
`;
}
async function iWn(r, e) {
  let n = new AbortController(),
    { signal: l, cleanup: p } = xr(e.until, { signalB: n.signal }),
    s,
    a,
    m;
  try {
    let f = await rzn("validate", r, e, (c) => {
      (s = c),
        (a = Nvo(c, l)),
        (m = a.catch(() => {
          return;
        }));
    });
    if (typeof f === "string")
      return {
        manifest: hgr(r, f),
        contents: [],
        resolvedPath: Yt(r),
        pluginRoot: null,
        advice: [],
        isListed: !1,
        provides: null,
        hosts: null,
        directory: "threw",
      };
    let h = await JSs(f.pluginRoot ?? "", f.contents, e.until, async (c, g) => {
      let w = c.root === s?.root && c.entry === s.entry;
      if (a !== void 0 && w && !l.aborted) return a;
      return (n.abort(), await m, Nvo(c, g));
    });
    return { ...f, contents: h };
  } finally {
    n.abort(), await m, p();
  }
}
export { Wwo, rWn, Gwo, zwo, sWn, mhs, SEi, nnl, Gjd, iWn };
