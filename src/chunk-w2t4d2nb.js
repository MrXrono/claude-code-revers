// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ci, F, B, Dfe, ke, fC, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { RE, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Hr } from "/$bunfs/root/chunk-damdrea3.js";
import { pCt, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ep, oP, cJe, wan } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { UA } from "/$bunfs/root/chunk-adw1e4aw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { randomUUID as R } from "crypto";
import { rmSync as T } from "fs";
import {
  basename as p,
  dirname as g,
  isAbsolute as w,
  join as f,
  relative as P,
  sep as c,
} from "path";
var b4 = "tool-results";
function k$(e) {
  return m(e.root.id, e.root.identity.projectDir(), () => ci(e.root).originalCwd);
}
function v$() {
  return m(B(), Dfe(), ke);
}
function WG(e) {
  return K() ? null : k$(e);
}
function Dke() {
  return K() ? null : v$();
}
var d = new W(() => new Map());
function Isd(e) {
  return [...d.of(F().host)].find(([, r]) => p(r) === e)?.[0];
}
function ika() {
  return !K() && (fC() || s.CLAUDE_CODE_SKIP_PROMPT_HISTORY);
}
function m(e, r, a) {
  if (!ika()) return V8s(e, r, a);
  let o = d.of(F().host),
    n = o.get(e);
  if (n === void 0) {
    if (o.size === 0)
      RE(async () => {
        for (let l of o.values()) await pCt(l).catch(i);
      }),
        process.on("exit", () => {
          for (let l of o.values())
            try {
              T(l, { recursive: !0, force: !0 });
            } catch {}
        });
    (n = f(cJe() ?? oP(a()), R())), o.set(e, n);
  }
  return f(n, b4);
}
function Msd(e) {
  return V8s(e.root.id, e.root.identity.projectDir(), () => ci(e.root).originalCwd);
}
function V8s(e, r, a) {
  let o = r !== null && wan(r, Hr) !== void 0 ? r : (cJe() ?? oP(a()));
  return f(o, e, b4);
}
function LNe(e, r) {
  if (p(e) !== b4 || !Hr(r)) return;
  return UA(f(e, r));
}
function h(e) {
  let r = LNe(e, "probe");
  if (r === void 0 || r.namespace !== "sidecar") return;
  return {
    namespace: "sidecar",
    projectKey: r.projectKey,
    sessionId: r.sessionId,
    relPath: r.relPath.slice(0, -1),
  };
}
var aqo = "tengu_cozy_balloon";
async function Pj(e, r, a) {
  let o = [...d.of(F().host).values()].find((u) => e.startsWith(u + c));
  if (o === void 0 && ae() && r !== void 0) {
    let u = h(e);
    if (u !== void 0)
      try {
        if ((await r.ensureScope(u)).ok) return;
      } catch {}
  }
  if (K()) {
    t("tool-results folder not made: diskless session");
    return;
  }
  let n = Xn(),
    l = !1;
  try {
    l = await D(n, e);
  } catch {}
  if (!l) return;
  try {
    if (o !== void 0) await n.mkdir(g(o)), await n.mkdir(o, 448);
    await n.mkdir(e, a);
  } catch (u) {
    return u;
  }
}
var v = 3;
async function D(e, r) {
  return (await y(e, r)) === void 0;
}
async function y(e, r) {
  let a = Ep(),
    o = P(a, r);
  if (o === "" || o === ".." || o.startsWith(".." + c) || w(o)) return;
  let n = a;
  for (let l of o.split(c)) {
    n = f(n, l);
    let u = await e.lstat(n);
    if (u === void 0) return;
    if (u.isSymbolicLink || !u.isDirectory) return n;
  }
  return;
}
async function BZt(e, r) {
  if (K()) throw new A("tool-results file refused: this session keeps no files on this machine");
  let a = await y(r, e);
  if (a !== void 0)
    throw new A(
      `tool-results path refused: ${a} is a link or not a directory`,
      "tool-results path refused: a directory on the way is a link or not a directory",
    );
}
async function Lke(e, r, a) {
  let o = Xn();
  await BZt(g(e), o);
  for (let n = 1; ; n++) {
    if (n > 1) await S(o, e);
    else await aka(e, o);
    try {
      await o.writeBytesExclusive(e, r, a);
      return;
    } catch (l) {
      if (b(l) !== "EEXIST" || n >= v) throw l;
    }
  }
}
async function aka(e, r) {
  if ((await r.lstat(e))?.isSymbolicLink) await S(r, e);
}
async function S(e, r) {
  try {
    await e.delete(r);
  } catch (a) {
    if (b(a) !== "ENOENT") throw a;
  }
}
export { b4, k$, v$, WG, Dke, Isd, ika, Msd, V8s, LNe, aqo, Pj, BZt, Lke, aka };
