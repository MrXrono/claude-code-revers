// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Qo, Ua, Hc, wu } from "/$bunfs/root/chunk-8e8ebty4.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { lI, zKe, Jg } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { cr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { Lka } from "/$bunfs/root/chunk-fxfwt07w.js";
import { H6 } from "/$bunfs/root/chunk-x83fnzv5.js";
import * as D from "fs/promises";
import { homedir as F } from "os";
import {
  dirname as A,
  isAbsolute as V,
  join as R,
  relative as k,
  resolve as P,
  sep as X,
} from "path";
function $Ro(t) {
  if (t.length > 2048) return "(unparseable remote URL redacted)";
  if (x(t)) return "(unparseable remote URL redacted)";
  if (t.startsWith("//") && t.includes("@")) {
    let e = $Ro(`redacted:${t}`);
    return e.startsWith("redacted:") ? e.slice(9) : e;
  }
  if (!t.includes("://")) {
    let e = t.indexOf("@");
    if (e !== -1) {
      let r = t.slice(e + 1);
      if (r.includes("@")) return "(unparseable remote URL redacted)";
      t = r;
    }
    return /^[\w.~/][\w.:/~-]*$/.test(t) && !/[:/@]-/.test(t)
      ? t
      : "(unparseable remote URL redacted)";
  }
  try {
    let e = new URL(t),
      r = e.pathname
        .split("/")
        .filter((i) => i.length > 0 && /^[\w.][\w.-]*$/.test(i))
        .slice(-2)
        .join("/");
    if (!/^[\w.[][\w.:[\]-]*$/.test(e.host)) return "(unparseable remote URL redacted)";
    return `${e.protocol}//${e.host}${r ? `/${r}` : ""}`;
  } catch {
    return "(unparseable remote URL redacted)";
  }
}
function x(t) {
  for (let e of t) if (e <= " " || e > "~" || e === "\\" || e === "%") return !0;
  return !1;
}
import { sep as O } from "path";
function L4t(t, e, r, i, n = E()) {
  if (i(t)) return !0;
  if (e === r) return !1;
  for (let [u, o] of [
    [e, r],
    [r, e],
  ]) {
    let l = M(t, u, o, n);
    if (l !== null && i(l)) return !0;
  }
  return !1;
}
function M(t, e, r, i) {
  let n = (a) => (i === "windows" ? a.toLowerCase() : a),
    u = n(t),
    o = n(e);
  if (u === o) return r;
  let l = o.endsWith(O) ? o : o + O;
  if (!u.startsWith(l)) return null;
  return r + t.slice(e.length);
}
var z = 2,
  K = 4000,
  j = 20,
  Y = 5,
  B = 8000,
  N = 4096,
  J = 128000,
  W = new Set([cr, "gitlab.com", "bitbucket.org"]),
  Q = new Set([
    ".git",
    "node_modules",
    ".oh-my-zsh",
    ".vim",
    ".tmux",
    ".nvm",
    ".rustup",
    ".cargo",
    ".local",
    ".cache",
    ".npm",
    ".gem",
    ".claude",
  ]),
  Z = ["onedrive", "dropbox", "google drive"],
  tt = new Set(["appdata", "application data"]),
  et = new Set(["library"]);
async function Dbl(t) {
  let e = t?.platform ?? E(),
    r = t?.home ?? URo();
  if (r === null) return { repos: [], limit: "home-unreadable" };
  let i = t?.isReadDenied ?? (() => !1),
    n = t?.thisRepoHost ?? null,
    u = t?.maxDirsVisited ?? K,
    o = t?.maxRepos ?? j,
    l = t?.maxRepoDepth ?? z,
    a = t?.timeoutMs ?? B;
  if (P1e(r)) return { repos: [], limit: "network-home" };
  let c = [],
    s = "none",
    m = !1,
    d = new AbortController(),
    w = async () => {
      let f = await D.realpath(r).catch((p) => (zKe(p) ? r : null));
      if (f === null) {
        s = "home-unreadable";
        return;
      }
      if (P1e(f)) {
        s = "network-home";
        return;
      }
      let h = (p) => L4t(p, f, r, i, e),
        _ = new Set([FAs(f, e)]),
        b = [{ dir: f, depth: 0 }],
        L = 0;
      while (b.length > 0) {
        if (m) return;
        if (L >= u) {
          s = "visit-budget";
          return;
        }
        let { dir: p, depth: v } = H6(b);
        L++;
        let U;
        try {
          U = await D.readdir(p, { withFileTypes: !0 });
        } catch {
          if (p === f) {
            s = "home-unreadable";
            return;
          }
          continue;
        }
        for (let g of U) {
          if (g.isSymbolicLink()) continue;
          if (g.name === ".git") {
            if ((g.isDirectory() || g.isFile()) && !h(p)) {
              let I = await rt(R(p, ".git"), g.isFile(), f, e, h, n);
              if (m) return;
              if (I !== null) {
                if ((c.push({ path: it(p, f, e), ...I }), c.length >= o)) {
                  s = "repo-cap";
                  return;
                }
              }
            }
            continue;
          }
          if (!g.isDirectory() || oBi(g.name, e)) continue;
          if (v + 1 > l) continue;
          let y = R(p, g.name);
          if (h(y)) continue;
          let C = FAs(y, e);
          if (_.has(C)) continue;
          _.add(C), b.push({ dir: y, depth: v + 1 });
        }
      }
    };
  try {
    await Promise.race([
      w(),
      G(a, d.signal).then(() => {
        if (!d.signal.aborted) (m = !0), (s = "timeout");
      }),
    ]);
  } finally {
    d.abort();
  }
  return { repos: c, limit: s };
}
async function rt(t, e, r, i, n, u = null) {
  let o = t;
  if (e) {
    if (n(t)) return { remotes: [] };
    let s = await lI(t, N, { noFollow: !0, requireNlink1: !0 }),
      m = s === null ? null : ot(s);
    if (m === null || T(m, A(t))) return null;
    if (((o = P(A(t), m)), !S(o, r, i))) return { remotes: [], note: "gitdir-outside-home" };
    if (n(o)) return { remotes: [] };
    let d = await H(o, r, i, n);
    if (d === "missing") return null;
    if (d === "refused") return { remotes: [] };
    let w = await lI(R(o, "commondir"), N, { noFollow: !0, requireNlink1: !0 });
    if (w === "") return null;
    let f = w === null ? "" : w.replace(/[\r\n]+$/, "");
    if (f !== "") {
      if (T(f, o)) return null;
      if (((o = P(o, f)), !S(o, r, i))) return { remotes: [], note: "gitdir-outside-home" };
      if (n(o)) return { remotes: [] };
      let h = await H(o, r, i, n);
      if (h === "missing") return null;
      if (h === "refused") return { remotes: [] };
    }
  }
  let l = R(o, "config");
  if (n(o) || n(l)) return { remotes: [] };
  let a = await lI(l, J, { noFollow: !0, requireNlink1: !0 });
  if (a === null) return e ? null : { remotes: [] };
  let c = nt(a, u);
  if (c.length === 0 && Lka(a).length === 0) return { remotes: c, note: "no-remote" };
  return { remotes: c };
}
function nt(t, e = null) {
  let r = [];
  for (let i of Lka(t)) {
    let n = ivr(i, e);
    if (n !== null && !r.includes(n)) {
      if ((r.push(n), r.length >= Y)) break;
    }
  }
  return r;
}
function it(t, e, r) {
  let i = r === "windows",
    n = (c) => (i ? c.toLowerCase() : c);
  if (n(t) === n(e)) return "~";
  let u = i ? "\\" : "/",
    o = e.endsWith(u) ? e : e + u,
    l = n(t).startsWith(n(o)) ? t.slice(o.length) : t,
    a = i ? l.replaceAll("\\", "/") : l;
  return l === t ? a : `~/${a}`;
}
function URo() {
  try {
    let t = F();
    return t === "" ? null : t;
  } catch {
    return null;
  }
}
function P1e(t) {
  return (Qo(t) && !wu(t)) || Hc(t);
}
function T(t, e) {
  return Hc(t) || Hc(P(e, t)) || Ua(t, e) || Jg(t, e);
}
function S(t, e, r) {
  let i = k(e, t),
    n = r === "windows" ? i.toLowerCase() : i;
  return n !== "" && n !== ".." && !n.startsWith(".." + X) && !V(n);
}
async function H(t, e, r, i) {
  try {
    let n = await D.realpath(t);
    if (!S(n, e, r) || i(n) || i(R(n, "config"))) return "refused";
    return "allowed";
  } catch (n) {
    return q(n) ? "missing" : "refused";
  }
}
function oBi(t, e) {
  if (Q.has(t)) return !0;
  let r = t.toLowerCase();
  if (Z.some((i) => r === i || r.startsWith(i + " "))) return !0;
  if (e === "windows" && tt.has(r)) return !0;
  return e === "macos" && et.has(r);
}
function FAs(t, e) {
  return e === "windows" ? t.toLowerCase() : t;
}
function ot(t) {
  if (!t.startsWith("gitdir: ")) return null;
  let e = t.slice(8).replace(/[\r\n]+$/, "");
  return e === "" ? null : e;
}
function $As(t) {
  return t.length > 0 && t.length <= 100 && /^[\w.][\w.-]*$/.test(t) && /\w/.test(t);
}
function ivr(t, e) {
  if (x(t)) return null;
  let r = e !== null && $As(e) ? new Set([...W, e.toLowerCase()]) : W,
    i,
    n;
  if (t.includes("://")) {
    let s;
    try {
      s = new URL(t);
    } catch {
      return null;
    }
    if (s.password !== "") return null;
    if (s.protocol === "https:") {
      if (s.username !== "") return null;
    } else if (s.protocol === "ssh:" || s.protocol === "git:") {
      if (s.username !== "" && s.username !== "git") return null;
    } else return null;
    if (s.port !== "") return null;
    (i = s.hostname), (n = s.pathname);
  } else {
    let s = t.indexOf(":");
    if (s <= 0) return null;
    let m = t.slice(0, s);
    if (!m.startsWith("git@")) return null;
    i = m.slice(4);
    let d = t.slice(s + 1);
    n = d.startsWith("/") ? d : `/${d}`;
  }
  if (!r.has(i.toLowerCase())) return null;
  let u = n.replace(/\.git\/?$/i, ""),
    o = (u.endsWith("/") ? u.slice(0, -1) : u).split("/");
  if (o.length !== 3 || o[0] !== "") return null;
  let l = o.slice(1);
  if (!l.every($As)) return null;
  let [a, c] = l;
  return `${i.toLowerCase()}/${a}/${c}`;
}
function UAs(t) {
  return t.replace(/\n$/, "");
}
export { $Ro, L4t, Dbl, URo, P1e, oBi, FAs, $As, ivr, UAs };
