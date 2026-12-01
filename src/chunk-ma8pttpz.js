// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, d, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { od } from "/$bunfs/root/chunk-2f28sjd2.js";
import { ke, Pr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { cn, nc, WH } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { iA } from "/$bunfs/root/chunk-fec5znh0.js";
import { Lt, zIe, QNn } from "/$bunfs/root/chunk-km97xqf9.js";
import { SH, pXe, K0n, Yye, nsn, _s, Ti, py, RXo, bH } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { sF, wE } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ri, NK } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Zs, xMa, Cni, fJr, e$e, Qne, q8o, PMa, Mlo, X8o } from "/$bunfs/root/chunk-1qref4py.js";
import { Qh, gj } from "/$bunfs/root/chunk-ya9crvy2.js";
import { Sp } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { i0e, Wk, t$ } from "/$bunfs/root/chunk-2n7ver93.js";
import { Ma } from "/$bunfs/root/chunk-y5yhn7bn.js";
import {
  Sq,
  eOr,
  l3t,
  ZSn,
  tOr,
  Yee,
  A4i,
  xl,
  Jtt,
  n5e,
  o5e,
  JMo,
  tLs,
  nLs,
  C4i,
  r5e,
  F8,
  Uje,
  c3t,
  ILe,
  u3t,
  WMt,
  iLs,
  MLe,
  s5e,
  zMt,
  L4i,
  lLs,
  oDo,
  Pre,
  H4i,
  Cme,
  Vi,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Wyt, H0r, yNo, Gyt } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { KLt, gte, tbe } from "/$bunfs/root/chunk-7s42x0a7.js";
import { EG } from "/$bunfs/root/chunk-z9eszr5k.js";
import { tqt } from "/$bunfs/root/chunk-3p323a2d.js";
import { VSr } from "/$bunfs/root/chunk-q7h50ztv.js";
import { zy } from "/$bunfs/root/chunk-9kq0m2q0.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
import { nat, jid } from "/$bunfs/root/chunk-tebcn70n.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { lstat as we, readdir as ge, realpath as N } from "fs/promises";
import { isAbsolute as j } from "path";
var G = '("(?:[^"\\\\]|\\\\.)*"|.+?)',
  pe = new RegExp(`^${G} -> ${G}$`),
  me = /^(?:U.|.U|AA|DD)$/;
function W(e) {
  return e.startsWith('"') ? tbe(e.slice(1, -1)) : e;
}
function he(e) {
  return e
    .split(`
`)
    .flatMap((o) => {
      let n = o.slice(0, 2),
        r = o.slice(3);
      if (r === "") return [];
      let [, i, l] = (/[RC]/.test(n) && pe.exec(r)) || [];
      if (i !== void 0 && l !== void 0) {
        let h = { path: W(l), state: "added" };
        return n.includes("R") ? [{ path: W(i), state: "deleted" }, h] : [h];
      }
      let f = W(r);
      if (n === "??") return [{ path: f, state: "untracked" }];
      if (me.test(n)) return [{ path: f, state: "conflict" }];
      if (n.includes("D")) return [{ path: f, state: "deleted" }];
      return [{ path: f, state: n.includes("A") ? "added" : "modified" }];
    });
}
function ye(e) {
  let o = String(e.path);
  switch (e.status) {
    case "added":
    case "deleted":
    case "untracked":
      return { path: o, state: e.status };
    case "missing":
      return { path: o, state: "deleted" };
    default:
      return { path: o, state: "modified" };
  }
}
async function T(e) {
  let { worktreePath: o, headCommit: n, baseChangeset: r, hookBased: i, realPath: l } = e;
  if (!(e.copy.madeBy === "core" && (i ? r !== void 0 && l !== void 0 : n !== void 0)))
    return {
      answer: { unknown: "Claude Code has no way to read this working copy" },
      holdsWork: !0,
    };
  return B(o, n, {
    ...(i && { hookBased: i, baseChangeset: r, sessionDir: e.sessionDir, vettedRealPath: l }),
  });
}
async function M(e, o) {
  if (o !== void 0 && !SH(o)) return { unknown: "`since` is not a full Git commit id" };
  let { answer: n } = await B(e, o, {});
  if (n.unknown !== void 0) return n;
  let i =
      o === void 0
        ? await zMt(e, ["--ignore-missing", "HEAD", "--not", "--remotes"], [])
        : n.unpublished,
    l = n.revision ?? (await pXe(e));
  return i === null
    ? { unknown: "the commits could not be counted" }
    : { ...n, unpublished: i, ...(l !== null && { revision: l }) };
}
async function B(e, o, n) {
  let r = [],
    i = await s5e(e, o, { ...n, onRead: (u) => r.push(u) }),
    l = i.dirty || i.commitsAhead > 0 || i.checkoutMoved === !0,
    [f] = r;
  if (f === void 0 || i.gitError === !0 || i.submoduleWork?.kind === "unverifiable")
    return { answer: { unknown: "the working copy could not be read" }, holdsWork: l };
  let h = "rows" in f ? f.changeset : await K0n(e);
  return {
    answer: {
      changes:
        "rows" in f
          ? f.rows.map(ye)
          : [
              ...he(f.porcelain),
              ...(i.submoduleWork?.paths ?? []).map((u) => ({ path: u, state: "modified" })),
            ],
      unpublished: i.commitsAhead,
      ...(h !== null && { revision: h }),
    },
    holdsWork: l,
  };
}
class A {
  #n;
  #e;
  #t = !1;
  constructor(e) {
    this.#n = e;
  }
  link = { name: "core", isCore: !0, budgetMs: 0, run: () => this.#o() };
  #o() {
    if (this.#e === void 0 && this.#t)
      return Promise.reject(Error("the call was already answered"));
    return ((this.#e ??= this.#n()), this.#e);
  }
  async settle({ name: e }, o, n) {
    if (Gyt(e)) return { answer: await this.#o(), isCores: !0 };
    let r = await o().catch((i) => {
      if (n?.aborted === !0 && this.#e === void 0) throw ((this.#t = !0), new Ie());
      return (t(`vcs hooks gave no answer: ${d(i)}`, { level: "warn" }), this.#o());
    });
    return ((this.#t = !0), { answer: r, isCores: Lt(r, await this.#e) });
  }
}
function Ako(e, o, n) {
  return Mi(e, o) && !EG(e, n);
}
function U(e, { origin: o, signal: n, core: r }) {
  let i = new A(r);
  return i.settle(
    e,
    () => Vi("vcs.isolate", { origin: o, signal: n, core: { "vcs.isolate": i.link } })(e),
    n,
  );
}
function E(e, { origin: o, signal: n, core: r, among: i }) {
  let l = new A(r);
  return l.settle(
    {},
    () => Vi("vcs.list", { origin: o, signal: n, among: i, core: { "vcs.list": l.link } })(e),
    n,
  );
}
function Cko(e, { origin: o, signal: n, core: r, among: i }) {
  let l = new A(r);
  return l.settle(
    e,
    () => Vi("vcs.status", { origin: o, signal: n, among: i, core: { "vcs.status": l.link } })(e),
    n,
  );
}
function _(e, { origin: o, signal: n, core: r }) {
  let i = new A(r);
  return i.settle(
    e,
    () => Vi("vcs.release", { origin: o, signal: n, core: { "vcs.release": i.link } })(e),
    n,
  );
}
function H(e, o) {
  return {
    in_place: e.isInPlace === !0,
    vcs: o && e.copy.madeBy === "core" ? p(eOr(e)) : w("mod"),
  };
}
function Xpr(e) {
  return (
    !VSr.test(e) && !/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}<>]/u.test(e)
  );
}
async function D(e, o, n, r = !1) {
  if (!Xpr(e))
    throw new xl(
      `Cannot use the ${n} hook's folder: its path holds an angle bracket or a character that does not print.`,
    );
  let i = `Cannot use the ${n} hook's folder: ${e}`;
  if (!j(e)) throw new xl(`${i} is not an absolute path.`);
  await iLs(e, o, n);
  let l = Qh(e),
    f = Zs()?.originalCwd,
    u = [...(r && Wk(Pr(), e) === "same" ? [] : [o, ke()]), f].find(
      (g) => g !== void 0 && gj(Qh(g), l),
    );
  if (u !== void 0)
    throw new xl(`${i} is, or holds, ${u}, which the copy was to stand apart from.`);
}
async function Ce(
  e,
  o,
  { name: n, from: r, for: i, agentId: l },
  { make: f, mayStartThere: h, may: u },
) {
  if (u !== void 0 && !(await u("fs.list", { path: e })))
    throw new xl("this folder may not be read");
  let [g = e, k = r] = [e, r].map((y) => Qh(y)).map(({ canonical: y, lexical: R }) => y ?? R),
    P = j(e) && !nc(e) && iA(g, k);
  if (i === "agent" && P && f !== void 0)
    return {
      isInPlace: !0,
      lineage: new Set(l === void 0 ? [] : [l]),
      worktreePath: r,
      hookBased: !0,
      copy: { madeBy: "mod", name: n, ...o },
      from: r,
      realPath: await N(r).catch(() => {
        return;
      }),
      agentId: l,
    };
  await D(e, r, "vcs.isolate", h);
  try {
    let y = await N(e);
    return (
      await C4i(y),
      {
        worktreePath: e,
        hookBased: !0,
        copy: { madeBy: "mod", name: n, ...o },
        from: r,
        realPath: y,
        agentId: l,
      }
    );
  } catch (y) {
    throw new xl(
      `Cannot use the vcs.isolate hook's folder: ${e} could not be pinned down (${d(y)}).`,
    );
  }
}
function SRi(e, o) {
  let { worktreePath: n, realPath: r, copy: i } = e;
  PMa(r), xMa(n, i, o && { input: o, realPath: r });
}
async function s_s(
  e,
  { origin: o, signal: n, make: r, onFolderRefused: i, mayStartThere: l, may: f },
) {
  n5e(e.name), Jtt("agent worktree");
  let h = {},
    { answer: u, isCores: g } = await U(e, {
      origin: o,
      signal: n,
      async core() {
        if (r === void 0) return { deny: "Claude Code makes no working copy on a resume" };
        try {
          let R = await r(zy(e.for) ? { isModAsked: !0 } : {});
          return ((h.made = R), { path: R.worktreePath, ...ZSn(R) });
        } catch (R) {
          return ((h.failure = { error: R }), { deny: d(R) });
        }
      },
    }),
    { made: k, failure: P } = h,
    y;
  if (k !== void 0) {
    let R = u.deny === void 0 && u.path === k.worktreePath;
    y = await tOr(k, R ? l3t(u) : ZSn(k), e);
  } else if (u.deny === void 0)
    y = await Ce(u.path, l3t(u), e, { make: r, mayStartThere: l, may: f }).catch((R) => {
      throw (m("plugin_function_hooks_vcs_isolate", "vet_refused"), i?.(), R);
    });
  else {
    if (r !== void 0 || !g) m("plugin_function_hooks_vcs_isolate", g ? "core_refused" : "denied");
    throw g && P !== void 0
      ? P.error
      : new xl(
          `A vcs.isolate hook refused to make a copy: ${od(u.deny, { head: 300, tail: 100 })}`,
        );
  }
  if (y.isInPlace) Qne().add(y);
  else if (r !== void 0) SRi(y, k ? void 0 : e);
  return (c("plugin_function_hooks_vcs_isolate", H(y, !0)), y);
}
async function q(e) {
  if (e.realPath === void 0) return e.isInPlace === !0;
  if (e.isInPlace && u3t(e.realPath, fe())) return !0;
  let o = e.isInPlace ? e.realPath : e.worktreePath,
    { outcome: n } = await oDo(o, { vettedReal: e.realPath, anchors: [e.gitRoot, ...nLs(e.from)] });
  return n === "clear" || n === "gone";
}
function Pe(e, o) {
  return (
    !e.isInPlace &&
    eOr(e) === "hook" &&
    [...Qne()].some(({ from: n, realPath: r }) => gj(Qh(r ?? n), Qh(o)))
  );
}
function z(e, o) {
  if (Pe(e, o)) return H0r;
  return !e.isInPlace && q8o().has(o) ? yNo : void 0;
}
async function Wal(e, o, n) {
  if (!(await q(e))) return { ...(await T(e)), isCores: !0 };
  let r = { holdsWork: !0 },
    { answer: i, isCores: l } = await Cko(o, {
      origin: n,
      async core() {
        let u = await T(e);
        return ((r.holdsWork = u.holdsWork), u.answer);
      },
    }),
    f = H(e, l);
  if (i.unknown === void 0) c("plugin_function_hooks_vcs_status", f);
  else a("plugin_function_hooks_vcs_status", "unknown", f);
  if (!l && e.copy.madeBy === "core" && eOr(e) !== "hook") {
    let u = await T(e);
    if (u.holdsWork) return { ...u, isCores: !0 };
  }
  let h = z(e, o.path);
  if (h !== void 0) return { isCores: !0, answer: { unknown: h }, holdsWork: !0 };
  return {
    isCores: l,
    answer: i,
    holdsWork: l
      ? r.holdsWork
      : i.unknown !== void 0 ||
        i.changes.length > 0 ||
        i.unpublished > 0 ||
        (i.revision !== void 0 && i.revision !== o.since) ||
        (!e.isInPlace && (await zIe(o.path)) !== 0),
  };
}
async function wRi(e) {
  return (
    !Cme(e) &&
    we(e)
      .then(async (o) => o.isDirectory() && (await ge(e)).length === 0)
      .catch(dn)
  );
}
async function x(e, { answer: o, isCores: n }, r) {
  if (n || r || o.kept !== void 0) return o;
  return (await wRi(e))
    ? o
    : { kept: "a vcs.release hook said released, but the folder is not seen to be gone or empty" };
}
async function Gal(e, o, { origin: n, storageV5: r, isSyncAsked: i, core: l }) {
  if (!(await q(e))) return l();
  let f =
    i || e.isInPlace
      ? null
      : await H4i(e.worktreePath, o.isDiscard ? "forced" : "plain", e.gitRoot, r);
  if (f !== null) return { kept: f.said };
  let h = o.isDiscard ? void 0 : z(e, o.path);
  if (h !== void 0) return { kept: h };
  let u = await _(o, { origin: n, core: () => l().catch((P) => ({ kept: d(P) })) }),
    g = H(e, u.isCores),
    { kept: k } = await x(o.path, u, g.in_place);
  if (k === void 0)
    return (c("plugin_function_hooks_vcs_release", g), { isReleased: !0, note: u.answer.note });
  return (
    t(`Working copy ${o.path} kept: ${k}`),
    a("plugin_function_hooks_vcs_release", "kept", g),
    { kept: k }
  );
}
import { realpath as Re } from "fs/promises";
import { basename as ve, dirname as Q, resolve as Te, sep as be } from "path";
async function Z(e) {
  let o = gte();
  if (tqt() || !(await bH()) || !KLt() || !NK(o)) return null;
  let n = Ti(o),
    r = await WH(e),
    i = r && py(r),
    [l, f] = await Promise.all([n, i].map((h) => h && WH(h)));
  return l && l === f ? n : null;
}
async function X(e) {
  let o = Zs();
  if (
    e === null ||
    e$e(e)?.madeBy === "mod" ||
    (o?.vcsCopy?.madeBy === "mod" && e === (o.realPath ?? o.worktreePath))
  )
    return [];
  try {
    return (await ILe(e))
      .filter(({ prunable: n, bare: r }) => !n && !r)
      .map(({ worktreePath: n, worktreeBranch: r }) => ({
        path: n.replaceAll("/", be),
        ...l3t({ vcs: "git", branch: r }),
      }));
  } catch (n) {
    t(`vcs.list: ${d(n)}`, { level: "warn" });
    return;
  }
}
function Y(e) {
  return e
    .filter(({ path: o }) => Xpr(o))
    .map(({ path: o, vcs: n, branch: r }) => ({
      path: o,
      vcs: n,
      ...(r !== void 0 && Wyt(r) && { branch: r }),
    }));
}
async function S(e) {
  return Cme(e)
    ? void 0
    : Re(e).catch(() => {
        return;
      });
}
async function J(e, o) {
  for (let n of e === void 0 ? [] : o) if (n.path === e || (await S(n.path)) === e) return n;
  return;
}
async function zal(e, o, n) {
  if (K() || s.CLAUDE_CODE_EVAL_CONFINED) return;
  let r = Ti(o.path),
    i = { copies: [] },
    { answer: l, isCores: f } = await E(o, {
      origin: n?.origin,
      signal: n?.signal,
      async core() {
        return ((i.copies = n?.origin?.length ? void 0 : await X(r)), i.copies ?? []);
      },
    });
  if (f) return;
  let h = {
      refuse() {
        throw (
          m("plugin_function_hooks_vcs_list", "unlisted"),
          new xl(
            `Cannot enter worktree: ${e} is not listed as a working copy of the repository at ${o.path}.`,
          )
        );
      },
    },
    u = await S(e),
    g = await J(u, Y(l));
  if (g === void 0 || u === void 0) return i.copies === void 0 ? void 0 : h;
  let k = g.path;
  if (
    (await WMt(e)) ||
    (await WMt(u)) ||
    RXo(u) ||
    (r !== null && (await S(r)) === u) ||
    (await J(u, i.copies ?? [])) !== void 0
  )
    return;
  if (![Te(k), u].map(cn).includes(cn(e))) return h;
  try {
    for (let O of C([k, u])) await D(O, o.path, "vcs.list", n?.mayStartThere);
    let y = Zs(),
      R = await i0e(u, t$(y?.preEnterOriginalCwd ?? y?.originalCwd ?? ke()), [], {
        isModsCopy: !0,
      });
    if (!R.ok) throw new xl(R.message);
  } catch (y) {
    throw (m("plugin_function_hooks_vcs_list", "vet_refused"), y);
  }
  let P = { madeBy: "mod", name: ve(u), ...l3t(g) };
  return (c("plugin_function_hooks_vcs_list"), { copy: P, realPath: u });
}
async function ee(e, o, n) {
  return Q(e) === e || o.some((r) => Bs(e, r, !0))
    ? n("fs.list", { path: e })
    : (await ee(Q(e), o, n)) && n("fs.list", { path: e }, "dir");
}
async function Jpr(e, o, { mayList: n, mayRunGit: r }) {
  let { answer: i } = await E(e, {
    ...o,
    async core() {
      if (!(await n(e.path))) return [];
      let l = await Z(e.path);
      if (l === null || !(await r())) return [];
      let f = (await X(l)) ?? [],
        h = [l, (await S(l)) ?? l],
        u = [e.path, ...h.map(Yye)],
        g = await Promise.all(
          f.map(async ({ path: k }) => k.length <= 4096 && (await ee(k, u, o.may)) && n(k)),
        );
      return f.filter((k, P) => g[P]);
    },
  });
  return Y(i);
}
import { lstat as L, realpath as ne } from "fs/promises";
import { join as Ae } from "path";
var F = "this mod may not run Git here";
class v extends xl {}
function V(e, o, ...n) {
  return e("process.run", { argv: ["git", ...n], init: { cwd: o } });
}
async function se(e, o, { path: n, name: r }) {
  return (await V(e, o, ...A4i(n))) && V(e, o, ...lLs(o5e(r)));
}
function re(e = ri()) {
  return e && !wE();
}
async function ie(e, o) {
  let n = await ne(e).catch(() => null),
    r = n && _s(n);
  if (!n || !r || sF(n, { uncached: !0 })) return null;
  let i = re(o) && _s(ke()),
    l = i ? Sp(i)?.commonDir : void 0,
    f = l !== void 0 && l === Sp(r)?.commonDir;
  return { real: n, top: r, isSessions: f };
}
async function ae(e) {
  let { outcome: o } = await oDo(e.tree.worktreePath, {
    vettedReal: e.realPath,
    anchors: [e.gitRoot],
  });
  if (o !== "clear") return o === "gone" ? "gone" : "other";
  let n = await L(e.realPath, { bigint: !0 });
  return jid(n, e.id, e.born) ? "stands" : "other";
}
function te(e) {
  let o = [e.tree.worktreePath, e.realPath],
    n = Zs()?.worktreePath ?? fe();
  return [fe(), ke(), n].some((r) => o.some((i) => Ma(r, i))) || Sq.get()?.hasTaskIn(o) === !0;
}
async function ce(e, o) {
  let { tree: n, gitRoot: r } = e,
    { worktreePath: i, worktreeBranch: l, headCommit: f } = n,
    h = await ae(e);
  if (h === "other") return { kept: "the folder is not seen to be the one that was made" };
  let u = h === "stands",
    g = u && te(e),
    k = await Uje(i, r);
  if (!(await r5e(k))) return { kept: "someone else holds its Git lock" };
  if (u && !o && (await T(n)).holdsWork) return { kept: "it holds work, or could not be read" };
  if (g || (u && te(e))) return { kept: "the session or one of its tasks is working in it" };
  let P = u && o,
    { outcome: y } = await Pre(
      i,
      P ? l : void 0,
      r,
      !1,
      P ? "mod_call_discard" : "mod_call",
      e.realPath,
    );
  if (y !== "removed")
    return (await c3t(i, r, n.copy.name, "agent"), { kept: "the removal failed" });
  if (
    (X8o().byPath.delete(i), Cni(i), e.unlockAtExit[Symbol.dispose](), l !== void 0 && f !== void 0)
  )
    await L4i(r, l, f);
  return { isReleased: !0 };
}
async function Ve(e, { owner: o, gitRoot: n }, r) {
  let { byPath: i } = X8o(),
    { name: l, from: f, base: h } = e,
    u = [...i.values()].find((b) => b.owner === o && b.gitRoot === n && b.tree.copy.name === l),
    g = u && (await ae(u));
  if (u && g === "stands") return u.tree;
  if (u && g === "gone" && r) await ce(u, !1);
  let { number: k } = await tLs(n, l, {
    isGiven: !1,
    hasSessionHad: (b) => QNn(b.toLowerCase()) || b === Zs()?.worktreeName,
  });
  if (k !== 1)
    throw new v(`The name ${l} is another worktree's or branch's, or has the form of an agent's`);
  let P = await MLe(l, { newIn: n, skipsSetup: !0, fromCwd: f, fromHead: h === "head" }),
    y = await ne(P.worktreePath),
    R = await L(y, { bigint: !0 }),
    O = await tOr(P, ZSn(P), e);
  return (
    i.set(P.worktreePath, {
      owner: o,
      tree: O,
      gitRoot: n,
      realPath: y,
      id: `${R.dev}:${R.ino}`,
      born: nat(R),
      unlockAtExit: Ut(() => F8(P.worktreePath, n)),
    }),
    O
  );
}
async function Oe(e, { owner: o, may: n }) {
  let r = await ie(e.from),
    i = r && py(r.real);
  if (o === void 0 || r === null || i === null)
    throw new v("The folder is not in a Git repository");
  if (!r.isSessions && !(re() && NK(r.real))) throw new v("Workspace trust is not accepted there");
  if (!(await V(n, r.real, "worktree", "add", e.name)) || !(await V(n, r.real, "fetch", "origin")))
    throw new v(F);
  let l = JMo(nsn(i), e.name);
  if (!(await n("fs.list", { path: l }))) throw new v("this folder may not be read");
  let f = await se(n, i, { ...e, path: l });
  return X8o().turns.run(i, () => Ve({ ...e, from: r.real }, { owner: o, gitRoot: i }, f));
}
function le(e, o) {
  return Oe(e, o).catch((n) => {
    throw (
      t(`$.vcs.isolate made no worktree: ${d(n)}`),
      n instanceof v ? n : new v("The worktree could not be made")
    );
  });
}
function I(e) {
  return [...X8o().byPath.values()].find((o) => o.tree.worktreePath === e || o.realPath === e);
}
async function oe(e, o, n) {
  let r = (e.changes ?? []).flatMap(({ path: i }) =>
    [...i.matchAll(/\/|$/g)].map((l) => i.slice(0, l.index + 1)),
  );
  for (let i of new Set(["", ...r])) {
    let l = i.endsWith("/") ? "dir" : "file",
      f = Ae(o, i);
    if (!(await n("fs.list", { path: f }, i ? l : void 0)))
      return { unknown: "it holds a change that may not be read" };
  }
  return e;
}
async function ue({ path: e, name: o, vcs: n, since: r }, { owner: i, may: l, isTrustImplied: f }) {
  if (Cme(e)) return { unknown: "this folder may lead to a network location" };
  if (!(await V(l, e, "status"))) return { unknown: F };
  let h = await ie(e, f),
    u = Mlo(e) ?? Mlo(h?.top ?? e),
    g = u && I(u.worktreePath)?.owner;
  if (u && (h?.isSessions || [void 0, i].includes(g)))
    return (o ?? u.copy.name) === u.copy.name
      ? oe((await T(u)).answer, u.worktreePath, l)
      : { unknown: "the working copy was made under another name" };
  return h?.isSessions && (n ?? e$e(h.top)?.vcs ?? "git") === "git"
    ? oe(await M(h.top, r), h.top, l)
    : { unknown: "not a Git folder of this session's trusted repository" };
}
async function de({ path: e, name: o, isDiscard: n }, { owner: r, may: i }) {
  let l = I(e)?.gitRoot ?? fe();
  if (!(await se(i, l, { path: e, name: o }))) return { kept: F };
  return X8o().turns.run(I(e)?.gitRoot ?? e, async () => {
    let f = I(e);
    if (f && f.owner === r && f.tree.copy.name === o) return ce(f, n);
    return !Cme(e) && (await L(e).then(() => !1, dn))
      ? { isReleased: !0 }
      : { kept: "it was not made on this mod's own call under that name" };
  });
}
async function Kal(e, o) {
  if (Cme(e.from)) return { deny: `${e.from} may lead to a network location` };
  if (/(^|\/)-/.test(e.name)) return { deny: 'no part of the name may begin with "-"' };
  try {
    let { worktreePath: n, copy: r } = await Yee(e, { ...o, make: () => le(e, o) });
    return { path: n, ...l3t(r) };
  } catch (n) {
    return (o.signal?.throwIfAborted(), { deny: d(n) });
  }
}
async function Qpr(e, o) {
  let { answer: n } = await Cko(e, {
    ...o,
    core: () => ue(e, o).catch(() => ({ unknown: "the working copy could not be read" })),
  });
  return n;
}
async function Val(e, o) {
  let n = await _(e, { ...o, core: () => de(e, o).catch(() => ({ kept: "the removal failed" })) }),
    r = [...Qne()].filter(
      (l) => l.copy.name === e.name && [l.from, l.realPath ?? l.from].some((f) => iA(f, e.path)),
    ),
    i = await x(e.path, n, r.length > 0);
  if (i.isReleased && r.length === 0) fJr(e.path, Qh(e.path).canonical);
  else if (i.isReleased) r.forEach((l) => Qne().delete(l));
  return i;
}
export { Ako, Cko, Xpr, SRi, s_s, Wal, wRi, Gal, zal, Jpr, Kal, Qpr, Val };
