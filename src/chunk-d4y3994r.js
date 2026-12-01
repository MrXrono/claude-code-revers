// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { B, ke, Pr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { lo, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Xo, vt, Yd } from "/$bunfs/root/chunk-3e8h0aht.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Gse, SZt, AVo, MPn } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Lte, EXt, ece } from "/$bunfs/root/chunk-hcqt3bna.js";
import { WAl, nme, xPs, ig, Q8i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { k4t } from "/$bunfs/root/chunk-2m2dvh9k.js";
import { BKn, Pkr } from "/$bunfs/root/chunk-pnt4e5db.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { Pp, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { statSync as N } from "fs";
import * as h from "path";
function O() {
  return {
    fileIndex: null,
    fileListRefreshPromise: null,
    cacheGeneration: 0,
    untrackedFetchPromise: null,
    cachedTrackedFiles: [],
    cachedConfigFiles: [],
    cachedTrackedDirs: [],
    directoriesListed: null,
    ignorePatternsCache: null,
    ignorePatternsCacheKey: null,
    ignoreReincludeGlobs: [],
    lastReincludedFiles: [],
    reincludeRetryAtMs: 0,
    trackedBuildPromise: null,
    lastRefreshMs: 0,
    lastScanDurationMs: null,
    lastGitIndexMtime: null,
    loadedTrackedSignature: null,
    loadedMergedSignature: null,
    loadedWalk: null,
    normalizedTrackedInputs: null,
    indexBuildComplete: ze(),
    indexBaseDir: null,
    indexLoadCount: 0,
  };
}
var Zmt = O();
function K$i(e) {
  (e.fileIndex = null),
    (e.fileListRefreshPromise = null),
    e.cacheGeneration++,
    (e.untrackedFetchPromise = null),
    (e.cachedTrackedFiles = []),
    (e.cachedConfigFiles = []),
    (e.cachedTrackedDirs = []),
    (e.directoriesListed = null),
    (e.ignorePatternsCache = null),
    (e.ignorePatternsCacheKey = null),
    (e.ignoreReincludeGlobs = []),
    (e.lastReincludedFiles = []),
    (e.reincludeRetryAtMs = 0),
    (e.trackedBuildPromise = null),
    (e.lastRefreshMs = 0),
    (e.lastScanDurationMs = null),
    (e.lastGitIndexMtime = null),
    (e.loadedTrackedSignature = null),
    (e.loadedMergedSignature = null),
    (e.loadedWalk = null),
    (e.normalizedTrackedInputs = null),
    (e.indexBaseDir = null),
    e.indexLoadCount++;
}
function _(e, r, o, n) {
  let a = ++e.indexLoadCount,
    s = r.loadFromFileListAsync(o);
  return (
    s.queryable.then(() => {
      if (e.indexLoadCount === a) e.indexBaseDir = n;
    }),
    s.done
  );
}
function z(e) {
  let r = e.length,
    o = Math.max(1, Math.floor(r / 500)),
    n = -2128831035;
  for (let a = 0; a < r; a += o) {
    let s = e[a];
    for (let u = 0; u < s.length; u++) n = ((n ^ s.charCodeAt(u)) * 16777619) | 0;
    n = (n * 16777619) | 0;
  }
  if (r > 0) {
    let a = e[r - 1];
    for (let s = 0; s < a.length; s++) n = ((n ^ a.charCodeAt(s)) * 16777619) | 0;
  }
  return `${r}:${(n >>> 0).toString(16)}`;
}
function M(e, r) {
  return `${e}\x00${z(r)}`;
}
function q() {
  let e = lo(fe());
  if (!e) return null;
  try {
    return N(h.join(e, ".git", "index")).mtimeMs;
  } catch {
    return null;
  }
}
async function G(e, r, o) {
  if (o === r) return e;
  let n = Array(e.length),
    a = performance.now();
  for (let s = 0; s < e.length; s++) {
    let u = h.join(r, e[s]);
    if (((n[s] = h.relative(o, u)), (s & 255) === 255 && performance.now() - a > BKn))
      await ei(), (a = performance.now());
  }
  return n;
}
async function U(e, r, o) {
  if (r.length === 0) return;
  if (!e.fileIndex) return;
  let n = await j(r);
  if (e.normalizedTrackedInputs?.cwd !== o) return;
  let a = [...e.cachedTrackedFiles, ...e.cachedConfigFiles, ...e.cachedTrackedDirs, ...r, ...n],
    s = M(o, a);
  if (s === e.loadedMergedSignature) {
    t("[FileIndex] skipped index rebuild \u2014 merged paths unchanged");
    return;
  }
  if (await _(e, e.fileIndex, a, o))
    (e.loadedMergedSignature = s),
      t(
        `[FileIndex] rebuilt index with ${e.cachedTrackedFiles.length} tracked + ${r.length} untracked files`,
      );
}
async function A(e, r, o) {
  let n = `${r}:${o}`;
  if (e.ignorePatternsCacheKey === n) return e.ignorePatternsCache;
  let a = re(),
    s = [".ignore", ".rgignore"],
    u = C([r, o]),
    m = Gse(),
    g = !1,
    c = !1,
    p = [],
    f = [],
    x = s.flatMap((S) => u.map((k) => h.join(k, S))),
    I = await Promise.all(x.map((S) => a.readFile(S, { encoding: "utf8" }).catch(() => null)));
  for (let [S, k] of I.entries()) {
    if (k === null) continue;
    let w = AVo(MPn(k), "file_suggestions_ignore");
    m.add(w), (g = !0);
    let y = H(w, h.relative(r, h.dirname(x[S])).replaceAll(h.sep, "/"));
    (c ||= y.hasNegation),
      p.push(...y.augmentations),
      f.push(...y.rules),
      t(`[FileIndex] loaded ignore patterns from ${x[S]}`);
  }
  let F = g ? m : null;
  return (
    (e.ignorePatternsCache = F),
    (e.ignorePatternsCacheKey = n),
    (e.ignoreReincludeGlobs = c ? [...p, ...f] : []),
    F
  );
}
function H(e, r) {
  let o = [],
    n = [],
    a = !1,
    s = V(r);
  for (let u of e) {
    let m = u.endsWith("\\ ") ? u : u.trimEnd();
    if (m === "" || m.startsWith("#")) continue;
    let g = m.startsWith("!"),
      c = g ? m.slice(1) : m;
    if (c === "") continue;
    let p = X(c, s);
    if (g) {
      if (((a = !0), n.push(p), !p.endsWith("**"))) {
        let f = p.replace(/\/+$/, "");
        o.push(v(f) ? `**/${f}/**` : `${f}/**`);
      }
    } else n.push(`!${p}`);
  }
  return { hasNegation: a, augmentations: o, rules: n };
}
function v(e) {
  return !e.startsWith("/") && !e.replace(/\/+$/, "").includes("/");
}
function V(e) {
  return e.replace(/[[\]{}*?\\]/g, "\\$&").replace(/^[!#]/, "\\$&");
}
function X(e, r) {
  if (r === "") return e;
  if (e.startsWith("/")) return `${r}${e}`;
  return v(e) ? `${r}/**/${e}` : `${r}/${e}`;
}
async function E(e, r) {
  let o = [],
    n = performance.now();
  for (let a = 0; a < r.length; a++) {
    let s = r[a];
    if (!SZt(s) || !e.ignores(s)) o.push(s);
    if ((a & 255) === 255 && performance.now() - n > BKn) await ei(), (n = performance.now());
  }
  return o;
}
async function Y(e, r, o, n) {
  let a = Date.now(),
    s = e.cacheGeneration;
  t("[FileIndex] getFilesUsingGit called");
  let u = lo(n);
  if (!u) return (t("[FileIndex] not a git repo, returning null"), null);
  try {
    let m = Date.now(),
      g = await dt(Wt(), ["-c", "core.quotepath=false", "ls-files", "--recurse-submodules"], {
        timeout: 5000,
        abortSignal: r,
        cwd: u,
      });
    if ((t(`[FileIndex] git ls-files (tracked) took ${Date.now() - m}ms`), g.code !== 0))
      return (
        t(
          `[FileIndex] git ls-files failed (code=${g.code}, stderr=${g.stderr}), falling back to ripgrep`,
        ),
        null
      );
    let c = e.normalizedTrackedInputs,
      p = g.stdout.trim(),
      f,
      x = null;
    if (
      c !== null &&
      c.repoRoot === u &&
      c.cwd === n &&
      ce(p, c.listing) &&
      e.cachedTrackedFiles.length > 0
    )
      (f = e.cachedTrackedFiles),
        t("[FileIndex] skipped path normalization \u2014 raw git paths unchanged");
    else {
      let F = ge(p);
      if (F.length > 1) await ei();
      let S = (
        F.length > 1
          ? F.flatMap((w) =>
              w.split(`
`),
            )
          : p.split(`
`)
      ).filter(Boolean);
      f = await G(S, u, n);
      let k = await A(e, u, n);
      if (k) {
        let w = f.length;
        (f = await E(k, f)), t(`[FileIndex] applied ignore patterns: ${w} -> ${f.length} files`);
      }
      x = { repoRoot: u, cwd: n, listing: F };
    }
    if (s !== e.cacheGeneration)
      return (t("[FileIndex] discarding refresh results \u2014 cache was reset mid-refresh"), f);
    if (x !== null) e.normalizedTrackedInputs = x;
    e.cachedTrackedFiles = f;
    let I = Date.now() - a;
    return (
      t(`[FileIndex] git ls-files: ${f.length} tracked files in ${I}ms`),
      l("tengu_file_suggestions_git_ls_files", {
        file_count: f.length,
        tracked_count: f.length,
        untracked_count: 0,
        duration_ms: I,
      }),
      ue(e, u, n, o),
      f
    );
  } catch (m) {
    return (t(`[FileIndex] git ls-files error: ${d(m)}`), null);
  }
}
async function j(e) {
  let r = new Set(),
    o = performance.now(),
    n = h.sep,
    a;
  for (let s = 0; s < e.length; s++) {
    let u = e[s];
    if (
      a === void 0 ||
      u.length === a.length ||
      !u.startsWith(a) ||
      u.includes(P, a.length) ||
      (n !== P && u.includes(n, a.length))
    ) {
      J(e, s, s + 1, r);
      let m = Math.max(u.lastIndexOf(P), u.lastIndexOf(n)) + 1;
      a = m < u.length ? u.slice(0, m) : void 0;
    }
    if ((s & 255) === 255 && performance.now() - o > BKn) await ei(), (o = performance.now());
  }
  return [...r].map((s) => s + h.sep);
}
function J(e, r, o, n) {
  for (let a = r; a < o; a++) {
    let s = h.dirname(e[a]);
    while (s !== "." && !n.has(s)) {
      let u = h.dirname(s);
      if (u === s) break;
      n.add(s), (s = u);
    }
  }
}
async function Q(e, r) {
  return (await Promise.all(WAl.map((n) => nme(n, e, r)))).flatMap((n) => n.map((a) => a.filePath));
}
var P = "/",
  W = [".git", ".svn", ".hg", ".bzr", ".jj", ".sl"],
  Z = W.flatMap((e) => ["--glob", `!${e}/`]),
  ee = W.flatMap((e) => ["--glob", `!${e}`]);
async function te(e, r, o, n) {
  t(`[FileIndex] getProjectFiles called, respectGitignore=${o}`);
  let a = await Y(e, r, o, n);
  if (a !== null) return (t(`[FileIndex] using git ls-files result (${a.length} files)`), a);
  t("[FileIndex] git ls-files returned null, falling back to ripgrep"),
    (e.normalizedTrackedInputs = null);
  let s = Date.now(),
    u = ["--files", "--follow", "--hidden", ...Z];
  if (!o) u.push("--no-ignore-vcs");
  let g = (await ece(u, n, r, { searchOtherAppsData: !0 })).map((p) => h.relative(n, p)),
    c = Date.now() - s;
  return (
    t(`[FileIndex] ripgrep: ${g.length} files in ${c}ms`),
    l("tengu_file_suggestions_ripgrep", { file_count: g.length, duration_ms: c }),
    g
  );
}
async function ne(e, r) {
  let o = AbortSignal.timeout(1e4),
    n = (e.fileIndex ??= new Pkr()),
    a = Promise.withResolvers();
  e.trackedBuildPromise = a.promise;
  try {
    let s = xt(),
      u = _e(),
      m = s.respectGitignore ?? u.respectGitignore ?? !0,
      g = fe(),
      [c, p] = await Promise.all([te(e, o, m, g), Q(g, r)]);
    e.cachedConfigFiles = p;
    let f = [...c, ...p],
      x = null;
    if (c !== e.cachedTrackedFiles) {
      let w = 0,
        y = performance.now();
      for (let b = 0; b < f.length; b++)
        if (((w += Bun.hash.xxHash32(L(f, b))), (b & 255) === 255 && performance.now() - y > BKn))
          await ei(), (y = performance.now());
      if (
        ((x = `${g}\x00${f.length}:${w}`),
        e.loadedWalk?.signature === x && e.loadedWalk.loadCount === e.indexLoadCount)
      )
        return (t("[FileIndex] skipped index rebuild \u2014 walked paths unchanged"), n);
    }
    let I = e.directoriesListed,
      F = I?.projectFiles === c && Pp(I.configFiles, p) ? I.directories : await j(f);
    (e.directoriesListed =
      c === e.cachedTrackedFiles ? { projectFiles: c, configFiles: p, directories: F } : null),
      (e.cachedTrackedDirs = F);
    let S = [...F, ...f],
      k = M(g, S);
    if (k !== e.loadedTrackedSignature) {
      if (await _(e, n, S, g)) {
        if (
          ((e.loadedTrackedSignature = k),
          (e.loadedMergedSignature = null),
          x !== null && n === e.fileIndex)
        )
          e.loadedWalk = { signature: x, loadCount: e.indexLoadCount };
      }
    } else t("[FileIndex] skipped index rebuild \u2014 tracked paths unchanged");
  } catch (s) {
    t(`[FileIndex] getPathsForSuggestions failed: ${d(s)}`, { level: "error" });
  } finally {
    a.resolve();
  }
  return n;
}
function ie(e, r) {
  let o = Math.min(e.length, r.length),
    n = 0;
  while (n < o && e[n] === r[n]) n++;
  return e.substring(0, n);
}
function V$i(e) {
  if (e.length === 0) return "";
  let r = e.map((n) => n.displayText),
    o = r[0];
  for (let n = 1; n < r.length; n++) {
    let a = r[n];
    if (((o = ie(o, a)), o === "")) return "";
  }
  return o;
}
function R(e, r) {
  return { id: `file-${e}`, displayText: e, metadata: r !== void 0 ? { score: r } : void 0 };
}
function D(e) {
  let r = e.slice(0, k4t);
  return r.map((o, n) => R(o, n / Math.max(r.length, 1)));
}
var se = 5000,
  oe = 1000,
  T = 4096,
  le = 300000;
function kkr(e, r) {
  if (e.fileListRefreshPromise || K()) return;
  let o = q();
  if (e.fileIndex) {
    if (
      o === null &&
      e.lastRefreshMs > 0 &&
      e.lastScanDurationMs !== null &&
      e.lastScanDurationMs > oe
    )
      return;
    if (!(o !== null && o !== e.lastGitIndexMtime) && Date.now() - e.lastRefreshMs < se) return;
  }
  let n = e.cacheGeneration,
    a = Date.now();
  (e.fileIndex ??= new Pkr()),
    (e.fileListRefreshPromise = ne(e, r)
      .then((s) => {
        if (n !== e.cacheGeneration) return s;
        (e.fileListRefreshPromise = null), e.indexBuildComplete.emit(), (e.lastGitIndexMtime = o);
        let u = Date.now();
        return (
          (e.lastRefreshMs = u),
          (e.lastScanDurationMs = u - a),
          t(`[FileIndex] cache refresh completed in ${e.lastScanDurationMs}ms`),
          s
        );
      })
      .catch((s) => {
        if ((t(`[FileIndex] Cache refresh failed: ${d(s)}`), i(s), n === e.cacheGeneration))
          e.fileListRefreshPromise = null;
        return (e.fileIndex ??= new Pkr());
      }));
}
async function ae(e) {
  let r = re();
  try {
    return (await r.readdir(e)).slice(0, k4t).map((n) => {
      let a = h.join(e, n.name),
        s = h.relative(e, a);
      return n.isDirectory() ? s + h.sep : s;
    });
  } catch (o) {
    return (t(`[FileSuggestions] readdir failed for cwd: ${d(o)}`, { level: "error" }), []);
  }
}
async function pRo(e, r, o = !1, n) {
  let { items: a } = await HDd(e, r, o, n);
  return a;
}
async function HDd(e, r, o, n, a = !0) {
  if (K()) return { items: [], baseDir: void 0 };
  if (vt()) {
    if (!r && !o) return { items: [], baseDir: void 0 };
    return { items: await de(r), baseDir: void 0 };
  }
  let s = fe();
  if (!r && !o) return { items: [], baseDir: s };
  if ((a ? xPs(xt().fileSuggestion) : void 0)?.type === "command") {
    let g = { id: B(), project: { originalCwd: ke(), projectRoot: Pr() } },
      c = { ...ig(g, s), query: r },
      p = await Q8i(g, c);
    return { items: D(p), baseDir: s };
  }
  if (r === "" || r === "." || r === "./") {
    let g = await ae(s);
    return (kkr(e, n), { items: D(g), baseDir: s });
  }
  let m = Date.now();
  try {
    let g = e.fileListRefreshPromise !== null;
    kkr(e, n);
    let c = r,
      p = "." + h.sep;
    if (r.startsWith(p)) c = r.substring(2);
    if (c.startsWith("~")) c = Dt(c);
    let f = e.fileIndex ? e.fileIndex.search(c, k4t).map((F) => R(F.path, F.score)) : [],
      x = e.indexBaseDir ?? s,
      I = Date.now() - m;
    return (
      t(
        `[FileIndex] generateFileSuggestions: ${f.length} results in ${I}ms (${g ? "partial" : "full"} index)`,
      ),
      l("tengu_file_suggestions_query", {
        duration_ms: I,
        cache_hit: !g,
        result_count: f.length,
        query_length: r.length,
      }),
      { items: f, baseDir: x }
    );
  } catch (g) {
    return (i(g), { items: [], baseDir: s });
  }
}
async function de(e) {
  let r = Xo();
  if (!r || !Yd()) return [];
  try {
    return (await r.sendControlRequest({ subtype: "file_suggestions", query: e })).suggestions.map(
      (n) => R(n.path, n.score),
    );
  } catch (o) {
    return (t(`[FileIndex] remote file_suggestions RPC failed: ${d(o)}`), []);
  }
}
function vkr({
  suggestion: e,
  input: r,
  partialPath: o,
  startPos: n,
  onInputChange: a,
  setCursorOffset: s,
}) {
  let u = typeof e === "string" ? e : e.displayText,
    m = r.substring(0, n) + u + r.substring(n + o.length);
  a(m);
  let g = n + u.length;
  return (s(g), m);
}
function ue(e, r, o, n) {
  if (e.untrackedFetchPromise) return;
  let a = n
      ? ["-c", "core.quotepath=false", "ls-files", "--others", "--exclude-standard"]
      : ["-c", "core.quotepath=false", "ls-files", "--others"],
    s = e.cacheGeneration,
    u = n && e.ignoreReincludeGlobs.length > 0,
    m =
      u && Date.now() >= e.reincludeRetryAtMs
        ? ece(
            ["--files", "--hidden", ...e.ignoreReincludeGlobs.flatMap((g) => ["--glob", g]), ...ee],
            ".",
            AbortSignal.timeout(1e4),
            { cwd: EXt(r, Lte().rgPath), rejectOnPartial: !0 },
          )
            .then((g) => {
              if (s === e.cacheGeneration) e.lastReincludedFiles = g;
              return g;
            })
            .catch((g) => {
              if (
                (t(`[FileIndex] .ignore re-include listing failed: ${d(g)}`),
                s === e.cacheGeneration)
              )
                e.reincludeRetryAtMs = Date.now() + le;
              return e.lastReincludedFiles;
            })
        : Promise.resolve(u ? e.lastReincludedFiles : []);
  e.untrackedFetchPromise = Promise.all([dt(Wt(), a, { timeout: 1e4, cwd: r }), m])
    .then(async ([g, c]) => {
      if ((await e.trackedBuildPromise, s !== e.cacheGeneration)) return;
      if (g.code !== 0) return;
      let p = g.stdout
        .trim()
        .split(`
`)
        .filter(Boolean);
      for (let I of c.map((F) => h.normalize(F).replaceAll(h.sep, "/")).sort()) p.push(I);
      let f = await G(p, r, o),
        x = await A(e, r, o);
      if (x && f.length > 0) {
        let I = f.length;
        (f = await E(x, f)),
          t(`[FileIndex] applied ignore patterns to untracked: ${I} -> ${f.length} files`);
      }
      return (
        t(
          `[FileIndex] background untracked fetch: ${f.length} files (${c.length} re-included by .ignore)`,
        ),
        U(e, f, o)
      );
    })
    .catch((g) => {
      t(`[FileIndex] background untracked fetch failed: ${g}`);
    })
    .finally(() => {
      e.untrackedFetchPromise = null;
    });
}
function ge(e) {
  if (Buffer.byteLength(e) === e.length) return [e];
  let r = [],
    o = 0;
  for (let n = 0; n < e.length; ) {
    let a =
        e.indexOf(
          `
`,
          n + T,
        ) + 1 || e.length,
      s = e.slice(n, a);
    if (Buffer.byteLength(s) !== s.length) r.push(e.slice(o, n), s), (o = a);
    n = a;
  }
  return (
    r.push(e.slice(o)),
    r.length * T * 4 > e.length
      ? [e]
      : r.map((n, a) => (a % 2 === 0 ? Buffer.from(n, "latin1").toString("latin1") : OE(n)))
  );
}
function ce(e, r) {
  let o = 0;
  return (
    r.reduce((n, a) => n + a.length, 0) === e.length &&
    r.every((n) => e.slice(o, (o += n.length)) === n)
  );
}
export { Zmt, K$i, V$i, kkr, pRo, HDd, vkr };
