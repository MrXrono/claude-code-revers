// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ynr, Das, Hc, Oa, M_, wR, jTe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Gfe, ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { XY, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { zn, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { D$e, cXe, Ec, lo, _s, Ti, py, hoe, RXo, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { ZL, sct } from "/$bunfs/root/chunk-fpen4vnx.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { ge, xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Zs, Lv, WSd, Qne } from "/$bunfs/root/chunk-1qref4py.js";
import { qC, h$t } from "/$bunfs/root/chunk-s65x7fs6.js";
import { uro } from "/$bunfs/root/chunk-kbbmkpst.js";
import { RAn, Qh, gj, Tbe, c3, uXt, NYl, Abe, vHt, Wrt } from "/$bunfs/root/chunk-ya9crvy2.js";
import { k1o, x3l } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { zy } from "/$bunfs/root/chunk-9kq0m2q0.js";
import { ZE } from "/$bunfs/root/chunk-jjnvzb5x.js";
import { FHe } from "/$bunfs/root/chunk-89n07q2h.js";
import { $I } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { hat } from "/$bunfs/root/chunk-jwycx97d.js";
import { mro, cE, FOn } from "/$bunfs/root/chunk-wg26yxyc.js";
import { Np } from "/$bunfs/root/chunk-z48wzrc7.js";
import { aU } from "/$bunfs/root/chunk-ypspyge0.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { resolve as at } from "path";
function X(e, t) {
  return e !== null && t !== null && $I(e, t, !0);
}
function B(e, t, r) {
  return X(e, t)
    ? ` (this path differs from the registered spelling only by letter case \u2014 respell it to match ${r} exactly)`
    : "";
}
var te = (e) => new Set((ge("policySettings")?.hooks?.[e] ?? []).map((t) => Ps(t)));
function Jkn(e) {
  let t = { isHolding: mro(), isFaulted: !1, managedKeys: new Set() };
  if (!t.isHolding) return t;
  try {
    t.isHolding = cE() || ge("policySettings")?.allowManagedHooksOnly === !0;
  } catch (r) {
    i(r), (t.isFaulted = !0);
  }
  if (!t.isHolding) return t;
  try {
    t.managedKeys = te(e);
  } catch (r) {
    i(r), (t.isFaulted = !0);
  }
  return t;
}
var Z = (e) => e.reduce((t, r) => t + r.hooks.length, 0);
var s_t = (e) => aU(e) || h$t(e);
var _ = (e) =>
  e.pluginRoot === void 0 &&
  e.deviceOwner === void 0 &&
  e.hooks.every((t) => t.type === "callback" || t.type === "function");
function kHr(e, t) {
  let r = () => e.deviceOwner === void 0 && t.managedKeys.has(Ps(e));
  return e.pluginId !== void 0 ? s_t(e.pluginId) : _(e) || r();
}
function re(e, t) {
  try {
    return kHr(e, t);
  } catch {
    return _(e);
  }
}
function f1s(e) {
  try {
    let t = hat(e);
    return t !== void 0 && uro(t);
  } catch {
    return !1;
  }
}
function ne(e, t, r) {
  if (!(e.pluginId === void 0 && e.hooks.some((c) => hat(c) !== void 0)))
    return re(e, t) === r ? [] : [e];
  let o = e.hooks.filter((c) => f1s(c) !== r),
    l = o.length === e.hooks.length;
  if (l || o.length === 0) return l ? [e] : [];
  return [{ ...e, hooks: o }];
}
function g8t(e, t, r) {
  if (r === "included") return e;
  let n = r === "only",
    o = Jkn(t);
  if (!o.isHolding) return n ? [] : e;
  let l = e.flatMap((f) => ne(f, o, n));
  if (n ? l.length > 0 : Z(l) < Z(e)) FOn();
  return l;
}
function X2() {
  return oe("WorktreeCreate").length > 0;
}
function M9n() {
  return oe("WorktreeRemove").length > 0;
}
function oe(e) {
  return g8t([...qC(e)], e);
}
import {
  closeSync as Be,
  fstatSync as _e,
  lstatSync as A,
  openSync as Ue,
  readSync as Ke,
  readdirSync as he,
  realpathSync as Ve,
} from "fs";
import { lstat as G, open as ze, readdir as me } from "fs/promises";
import { basename as F, dirname as D, isAbsolute as pe, join as k, resolve as I } from "path";
async function i0e(e, t, r = [], n) {
  let [o, l] = await Promise.all([ie(e), Je(e)]),
    c = n?.isModsCopy === !0 && o.ids === "error" ? Se(e) : null,
    f = c !== null && (await Promise.all(c.map((v) => Y(v)))).every((v) => v.state === "absent"),
    h = ve(e, f ? { ...o, ids: "no-repo" } : o),
    a = new Set(t),
    g = new Set(r),
    p = C([...t, ...r]),
    d = n?.requireWitnessForSelfOwningPins === !0,
    y = n?.declineSelfOwningPinUnderLiveRoot === !0;
  if (typeof h.ids !== "object") return K(e, h, l, p, a, g, [], d, y);
  let m = await Promise.all(ye(p, h.ids).map(async (v) => ({ root: v, ...(await ie(v)) })));
  return K(e, h, l, p, a, g, m, d, y);
}
function qBl(e, t, r = [], n) {
  let o = se(e),
    l = n?.isModsCopy === !0 && o.ids === "error" ? Se(e) : null,
    c = l !== null && l.every((v) => Q(v).state === "absent"),
    f = ve(e, c ? { ...o, ids: "no-repo" } : o),
    h = Xe(e),
    a = new Set(t),
    g = new Set(r),
    p = C([...t, ...r]),
    d = n?.requireWitnessForSelfOwningPins === !0,
    y = n?.declineSelfOwningPinUnderLiveRoot === !0;
  if (typeof f.ids !== "object") return K(e, f, h, p, a, g, [], d, y);
  let m = ye(p, f.ids).map((v) => ({ root: v, ...se(v) }));
  return K(e, f, h, p, a, g, m, d, y);
}
function K(e, t, r, n, o, l, c, f = !1, h = !1) {
  if (r)
    return T(e, "it is a symbolic link, so the tree it would isolate into cannot be pinned down");
  if (t.entry === "unverifiable") return T(e, "its .git entry exists but could not be examined");
  let a = t.ids;
  if (a === "error") return T(e, "git could not be run to resolve it");
  if (typeof a === "object" && a.isBare === !0)
    return T(e, "it is a bare repository, not a working tree");
  if (a === "no-repo") {
    if (t.entry !== "absent") return T(e, "a .git entry exists there but git could not resolve it");
    let u = t.hostRegistration,
      R = u.kind === "none" ? null : u.host;
    if (R === null) {
      if (u.kind === "unknown" && !u.gone) return T(e, "its own path could not be resolved");
    } else {
      let w = S(R, "that checkout");
      return {
        ok: !1,
        reason: "unverifiable",
        message: Sw(
          u.kind === "unknown"
            ? u.leftLayout
              ? `Refusing to use ${e} as an isolation worktree: ${D(I(e))} or the directory above it is a symbolic link or junction (or the checkout's own path could not be resolved), so the tree is not really inside the checkout its path names, and it holds no git repository of its own. Claude Code never creates such a link: open the tree by its real path, or treat it as tampered with and recreate the worktree from ${w}.`
              : `Refusing to use ${e} as an isolation worktree: it holds no git repository and the checkout whose .claude/worktrees its path names gave no answer about it (that checkout's own repository could not be confirmed, or its worktree list could not be read). Fix that checkout first, or recreate the worktree from it.`
            : `Refusing to use ${e} as an isolation worktree: it holds no git repository of its own, yet it is inside the .claude/worktrees of ${R}, which holds one, and git could not find that repository from it (a .git file or directory between them, under .claude, stops the search). Remove that entry, or recreate the worktree from ${w}.`,
        ),
      };
    }
    for (let w of n) {
      if (!o.has(w)) continue;
      if (W(e, w))
        return {
          ok: !1,
          reason: "pin-is-protected-checkout",
          message: Sw(
            `Refusing to use ${e} as an isolation worktree: it contains the protected checkout ${w}, so adopting it would disarm every isolation check for that checkout.`,
          ),
        };
    }
    for (let w of l)
      if (W(e, w))
        return {
          ok: !1,
          reason: "pin-is-own-launch-tree",
          message: Sw(
            `This resume was started from inside ${e}, a non-git directory \u2014 nothing can confirm it as a separate isolation tree from there. Run the resume from the project checkout instead.`,
          ),
        };
    return { ok: !0, reason: "not-a-git-worktree" };
  }
  if (a.symlinkedRefStore.length > 0)
    return {
      ok: !1,
      reason: "invalid-linked-worktree",
      message: Sw(
        `Refusing to use ${e} as an isolation worktree: its git metadata has symbolic links in place of ${a.symlinkedRefStore.join(", ")}, which aliases another repository's refs into this tree. Recreate the worktree with git worktree add, then retry.`,
      ),
    };
  if (a.unexaminableRefStore.length > 0)
    return T(e, `its ref storage could not be fully examined (${a.unexaminableRefStore[0]})`);
  let g = Wk(a.topLevel, e);
  if (g === "indeterminate")
    return T(
      e,
      `its working tree resolves to a path that cannot be safely compared (${a.topLevel})`,
    );
  if (g === "distinct")
    return {
      ok: !1,
      reason: "work-tree-elsewhere",
      message: Sw(
        `Refusing to use ${e} as an isolation worktree: git resolves its working tree to ${a.topLevel} (a core.worktree redirect, or a checkout discovered above it), so commands run there would write outside the worktree. Remove the redirect, restore the worktree's own .git, or recreate the worktree, then retry.`,
      ),
    };
  let p = Wk(a.commonDir, a.gitDir) !== "distinct";
  for (let u of c) {
    let R = n.includes(u.root),
      w = N(u.root, e);
    if (w !== "same" && l.has(u.root) && !o.has(u.root) && W(e, u.root)) {
      if (!p && de(e, a.commonDir)) continue;
      if (!p)
        return {
          ok: !1,
          reason: "pin-is-own-launch-tree",
          message: Sw(
            `The worktree ${e} contains the directory this resume ran from, and nothing in this session vouches for its worktree registration \u2014 an isolation worktree never contains its own launch position. Run the resume from the project checkout instead.`,
          ),
        };
      return {
        ok: !1,
        reason: "pin-is-own-launch-tree",
        message: Sw(
          `This resume was started from inside ${e} (or a directory it contains), which is its own repository \u2014 it cannot be confirmed as a separate isolation worktree from there. Run the resume from the project checkout instead.`,
        ),
      };
    }
    if (w === "same") {
      if (R && o.has(u.root))
        return {
          ok: !1,
          reason: "pin-is-protected-checkout",
          message: Sw(
            `Refusing to use ${e} as an isolation worktree: it is the checkout this session launched from. An honest launch-from-inside and a forged record are indistinguishable here, so both are refused \u2014 launch from the parent checkout to enter or resume this worktree.`,
          ),
        };
      if (R && p)
        return {
          ok: !1,
          reason: "pin-is-own-launch-tree",
          message: Sw(
            `This resume was started from inside ${e}, which is its own repository \u2014 it cannot be confirmed as a separate isolation worktree from there. Run the resume from the project checkout instead.`,
          ),
        };
      continue;
    }
    if (u.entry === "unverifiable")
      return T(e, `the protected checkout ${u.root} has a .git entry that could not be examined`);
    if (typeof u.ids !== "object") {
      if (u.ids === "no-repo") continue;
      return T(e, `the protected checkout ${u.root} has git metadata that could not be resolved`);
    }
    let P = N(a.gitDir, u.ids.gitDir);
    if (P === "indeterminate")
      return T(
        e,
        `its git directory (${a.gitDir}) could not be safely compared with the protected checkout's`,
      );
    if (P === "same")
      return {
        ok: !1,
        reason: "shared-git-dir",
        message: Sw(
          `Refusing to use ${e} as an isolation worktree: its git directory is the shared checkout's own (${a.gitDir}), so git commands there move the protected checkout's branches and refs. This usually means the worktree's .git file is stale or was rewritten \u2014 recreate the worktree, then retry.`,
        ),
      };
  }
  if (p && o.size === 0) {
    if (f)
      return {
        ok: !1,
        reason: "pin-is-own-launch-tree",
        message: Sw(
          `The worktree ${e} is its own repository and nothing vouches for it from this session \u2014 it cannot be resumed or re-entered. Re-create it (a fresh isolated tree); the existing tree and its work remain on disk at ${e} for manual recovery.`,
        ),
      };
    if (h) {
      for (let u of l)
        if (N(u, e) !== "same" && W(u, e))
          return {
            ok: !1,
            reason: "pin-is-own-launch-tree",
            message: Sw(
              `The worktree ${e} sits under the directory this resume ran from, and nothing else vouches for it \u2014 it cannot be resumed or re-entered. Re-create it (a fresh isolated tree); the existing tree and its work remain on disk at ${e} for manual recovery. Where it has a parent checkout, resuming from there also works.`,
            ),
          };
    }
  }
  for (let u of n) {
    if (N(u, e) === "same") continue;
    if (!W(e, u)) continue;
    if (l.has(u) && !o.has(u)) {
      if (!p && de(e, a.commonDir)) continue;
      if (!p)
        return {
          ok: !1,
          reason: "pin-is-own-launch-tree",
          message: Sw(
            `The worktree ${e} contains the directory this resume ran from, and nothing in this session vouches for its worktree registration \u2014 an isolation worktree never contains its own launch position. Run the resume from the project checkout instead.`,
          ),
        };
      return {
        ok: !1,
        reason: "pin-is-own-launch-tree",
        message: Sw(
          `This resume was started from inside ${e} (or a directory it contains), which is its own repository \u2014 it cannot be confirmed as a separate isolation worktree from there. Run the resume from the project checkout instead.`,
        ),
      };
    }
    return {
      ok: !1,
      reason: "pin-is-protected-checkout",
      message: Sw(
        `Refusing to use ${e} as an isolation worktree: it contains the protected checkout ${u}, so adopting it would disarm every isolation check for that checkout.`,
      ),
    };
  }
  let d = t.hostRegistration,
    y = I(D(a.topLevel));
  if (d.kind === "unknown") {
    let { host: u, registry: R } = d;
    if (u === null) return T(e, "its own path could not be resolved");
    let w = S(u, "that checkout");
    if (d.leftLayout) {
      let P = D(I(e));
      return {
        ok: !1,
        reason: "unverifiable",
        message: Sw(
          `Refusing to use ${e} as an isolation worktree: ${P} or ${D(P)} is a symbolic link or junction (or ${u}'s own path could not be resolved), so the worktree is not really inside ${u} and cannot be checked against ${u}'s own records. Claude Code never creates such a link. If you made it yourself, open the worktree by its real path instead, or replace the link with a real directory and recreate the worktree from ${w}. If you did not, treat the worktree as tampered with: run no git in it, copy out what you need, delete it, and recreate it from ${w}.`,
        ),
      };
    }
    return {
      ok: !1,
      reason: "unverifiable",
      message: Sw(
        R === null
          ? `Refusing to use ${e} as an isolation worktree: it is under ${y}, so ${u} must list it as a worktree, but ${u}'s own repository could not be confirmed. Usual causes: its .git is a pointer file or symlink whose target does not name it back (a --separate-git-dir clone, for one) or is empty or left over, a stray file named commondir in its git directory (for an ordinary checkout, ${S(k(u, ".git", "commondir"), "the commondir file in its .git")} \u2014 deleting that one file is the fix), or ${u} itself sitting in another checkout's .claude/worktrees. Fix that (or remove a left-over .git file) and retry, or create the worktree somewhere that is not inside ${S(y, "that directory")}.`
          : `Refusing to use ${e} as an isolation worktree: the list of linked worktrees ${u} keeps in ${R} could not be read in full, or something other than a plain directory (a symbolic link, say) stands in its place, so whether it registers this worktree could not be checked. Look at it by hand before any git worktree command in ${w}: if a symbolic link stands there, remove it with unlink \u2014 not rm with a trailing slash, and not git worktree prune, which both follow the link into the directory it points to (code running in a worktree can plant one); if it is a directory that cannot be read or holds more entries than git made for your worktrees, make it readable and delete by hand every entry that is not named by the .git file of a worktree you have; then retry.`,
      ),
    };
  }
  let m = t.entryIsDirectory && F(a.gitDir) === ".git" && Wk(D(a.gitDir), e) === "same";
  if (d.kind === "registered") {
    let u = d.adminDirs.map((x) => Wk(a.gitDir, x)),
      R = Wk(a.commonDir, d.hostCommonDir),
      w = u.includes("same") && R === "same",
      P = d.adminDirs[0] ?? "";
    if (!w && R !== "distinct" && !u.every((x) => x === "distinct"))
      return T(
        e,
        `its git metadata could not be safely compared with ${d.host}'s registration of it (${M(P)})`,
      );
    if (!w) {
      let x = S(d.host, "that checkout"),
        J = we(
          x,
          S(
            k(d.hostCommonDir, "worktrees"),
            "that checkout's worktree registry (the worktrees directory in its git directory)",
          ),
        );
      return {
        ok: !1,
        reason: "invalid-linked-worktree",
        message: Sw(
          m
            ? `Refusing to use ${e} as an isolation worktree: ${d.host}'s worktree list has an entry for it (${M(P)}), but a .git directory of its own stands in place of the .git file that registration gave it. If you cloned a repository here yourself, move it outside ${S(k(d.host, ".claude", "worktrees"), "that checkout's .claude/worktrees")}; if you did not, run no git in it: copy out what you need and delete it. ${J}`
            : u.includes("same")
              ? `Refusing to use ${e} as an isolation worktree: ${d.host} registers it (${M(P)}) and its .git leads to that entry, but the entry's commondir file now names another repository, ${S(a.commonDir, "one whose path is not repeated here")}, not ${d.hostCommonDir}. Unless you edited that file yourself (git wrote ../.. there), treat the worktree as tampered with: run no git in it, copy out what you need and delete it. ${J}`
              : `Refusing to use ${e} as an isolation worktree: ${d.host} registers it (${M(P)}), but its .git now leads to ${S(a.gitDir, "another directory (its path is not repeated here)")} instead of that entry. Unless you re-pointed it yourself, treat the worktree as tampered with: run no git in it, and do not re-link it with git worktree repair, which points each of that checkout's worktrees, this one included, at whichever entry names it \u2014 code running in a worktree can add such an entry. Copy out what you need and delete it. ${J}`,
        ),
      };
    }
    if (!d.adminDirs.some((x) => U(a.gitDir, x)) || !U(a.commonDir, d.hostCommonDir))
      return {
        ok: !1,
        reason: "unverifiable",
        message: Sw(
          `Refusing to use ${e} as an isolation worktree: git located its repository at ${S(a.gitDir, "a path not repeated here")} (common dir ${S(a.commonDir, "not repeated here")}), which is ${d.host}'s registration of it (${M(P)}) reached by a different path, not the registered path itself, so its git identity could not be verified. If that path lies inside the worktree itself, treat the worktree as tampered with: run no git in it. Otherwise the usual causes are a symbolic link or junction inside ${S(d.hostCommonDir, "that checkout's git directory")} or on the way to it, or a git too old to print link-resolved paths: remove the link or update git, then retry; if neither applies, do not trust the worktree or run git in it.`,
        ),
      };
  } else if (d.kind === "unregistered") {
    let u = d.host,
      R = U(D(e), y) ? "" : ` (addressed as ${D(e)})`;
    return {
      ok: !1,
      reason: "unverifiable",
      message: Sw(
        m
          ? `Refusing to use ${e} as an isolation worktree: it is a repository of its own (a .git directory, not a worktree's .git file) inside ${y}${R}, where only worktrees that the checkout ${u} itself made are accepted. If you or a WorktreeCreate hook cloned it there, move the clone somewhere that is not inside any checkout's .claude/worktrees directory. If nobody meant a repository to be here, do not trust it or run git in it.`
          : qe(e, a, u, d.hostCommonDir, y, R),
      ),
    };
  }
  let v = Wk(a.commonDir, a.gitDir);
  if (v === "indeterminate")
    return T(e, `its git metadata (common dir ${a.commonDir}) could not be safely compared`);
  if (v === "distinct") {
    let u = Wk(D(a.gitDir), k(a.commonDir, "worktrees")),
      R = a.backPointer !== null && Wk(I(a.gitDir, a.backPointer), k(e, ".git")) === "same";
    if (u !== "same" || !R)
      return {
        ok: !1,
        reason: "invalid-linked-worktree",
        message: Sw(
          `Refusing to use ${e} as an isolation worktree: it uses another repository's refs (${a.commonDir}) without being a registered worktree of it (its admin directory or back-pointer does not check out). Recreate the worktree with git worktree add, then retry.`,
        ),
      };
  }
  return { ok: !0, reason: "verified" };
}
function ye(e, t) {
  let r = F(t.commonDir) === ".git" ? D(t.commonDir) : null;
  return C([...e, ...(r !== null ? [r] : [])]);
}
function U(e, t) {
  return V(I(e)) === V(I(t));
}
function V(e) {
  switch (E()) {
    case "macos":
      return Np(e.normalize("NFC"));
    case "windows":
      return Np(e);
    default:
      return e;
  }
}
function qe(e, t, r, n, o, l) {
  let c = S(r, "that checkout"),
    f = `it is inside ${o}${l}, where only worktrees that the checkout ${r} itself made (git worktree add, run in that checkout) are accepted`,
    h = Wk(t.commonDir, n);
  if (h === "distinct")
    return `Refusing to use ${e} as an isolation worktree: ${f}, and its .git leads to a different repository, ${S(t.commonDir, "whose path is not repeated here")}. If you or a WorktreeCreate hook made this worktree, recreate it somewhere that is not inside any checkout's .claude/worktrees directory; if ${c} was never meant to be a repository, its .git is stray \u2014 look at what it holds, then remove it; if nobody meant to put a worktree here, do not trust it or run git in it.`;
  if (!(h === "same" && U(D(t.gitDir), k(n, "worktrees"))))
    return `Refusing to use ${e} as an isolation worktree: ${f}, and its .git leads to ${S(t.gitDir, "a directory (its path is not repeated here)")}, which is not one of ${r}'s own worktree entries. If this worktree is yours, copy out what you need and recreate it; otherwise do not trust it or run git in it.`;
  let g = F(t.gitDir),
    p = F(I(e)),
    d =
      V(g) === V(p)
        ? ""
        : `${j(g) && j(p) ? ` That entry is named ${g}, not ${p}.` : " That entry's name is not this worktree's."} If that entry is another worktree of yours, it is its own, whatever it names now \u2014 do not re-link it.`,
    y = j(g)
      ? `${t.gitDir}, an entry in ${r}'s own worktree list`
      : `an entry in ${r}'s own worktree list (its name is not repeated here)`,
    m = t.backPointer !== null && F(t.backPointer) === ".git" ? I(t.gitDir, t.backPointer) : null,
    v = `If this worktree is yours, copy out what you need and delete it rather than re-link it: git worktree repair could also point other worktrees of that checkout, or this one, at an entry that code in a worktree added. ${we(c, S(k(n, "worktrees"), "that checkout's worktree registry (the worktrees directory in its git directory)"))} If it is not yours, do not trust it or run git in it.`;
  if (m === null)
    return `Refusing to use ${e} as an isolation worktree: its .git leads to ${y} that no longer names any worktree back (its gitdir file is missing, unreadable or does not name a .git file).${d} ${v}`;
  let u =
    S(m, "") !== ""
      ? D(m)
      : `another path (not repeated here; git worktree list, run in ${c}, shows it)`;
  return `Refusing to use ${e} as an isolation worktree: its .git leads to ${y} that names ${u}, not this worktree (git worktree repair run inside any worktree can re-point an entry like that).${d} ${v}`;
}
function we(e, t) {
  return `Before any git worktree command in ${e}, look through ${t} by hand: git keeps one plain directory there per linked worktree, the one that worktree's .git file names (gitdir: followed by its path). Remove any symbolic link with unlink (never rm with a trailing slash, which follows the link) and delete every entry that is not named by the .git file of a worktree you have, a second entry for the same worktree included \u2014 code running in a worktree can plant any of these, git worktree prune follows a planted link and empties the directory it points to, and of two entries naming one worktree it keeps whichever name sorts first. Then run git worktree prune in ${e}; if git worktree list there still shows this path, run git worktree unlock on it and prune again, until it is no longer listed. Then recreate the worktree (on a new branch if git says the old one is already used by a worktree elsewhere).`;
}
function be(e) {
  return /^[A-Za-z0-9._/\\:+@=,-]{1,1024}$/.test(e);
}
function j(e) {
  return be(e) && e.length <= 255 && (e.match(/[._/\\:+@=,-]/g) ?? []).length <= 8;
}
function S(e, t) {
  return be(e) && e.split(/[\\/]/).every((r) => r === "" || j(r)) ? e : t;
}
function M(e) {
  return j(F(e)) ? e : `an entry under ${D(e)} whose name is not repeated here`;
}
function T(e, t) {
  return {
    ok: !1,
    reason: "unverifiable",
    message: Sw(
      `Refusing to use ${e} as an isolation worktree: ${t}, so its git identity could not be verified. Isolation is refused rather than assumed \u2014 recreate the worktree (or remove the corrupt .git entry) and retry.`,
    ),
  };
}
async function ie(e) {
  let [t, r] = await Promise.all([Y(k(e, ".git")), Ze(e)]);
  return { entry: t.state, entryIsDirectory: t.isDirectory, ids: r };
}
function se(e) {
  let t = Q(k(e, ".git"));
  return { entry: t.state, entryIsDirectory: t.isDirectory, ids: Ye(e) };
}
function ve(e, t) {
  let r = k1o() ? x3l(e, typeof t.ids === "object" ? t.ids.gitDir : void 0) : { kind: "none" };
  return { ...t, hostRegistration: r };
}
async function Y(e) {
  try {
    return { state: "present", isDirectory: (await G(e)).isDirectory() };
  } catch (t) {
    return { state: O(t), isDirectory: !1 };
  }
}
function Q(e) {
  try {
    return { state: "present", isDirectory: A(e).isDirectory() };
  } catch (t) {
    return { state: O(t), isDirectory: !1 };
  }
}
async function Je(e) {
  try {
    return (await G(e)).isSymbolicLink();
  } catch {
    return !1;
  }
}
function Xe(e) {
  try {
    return A(e).isSymbolicLink();
  } catch {
    return !1;
  }
}
function O(e) {
  let t = b(e);
  return t === "ENOENT" || t === "ENOTDIR" ? "absent" : "unverifiable";
}
var z = 2000,
  $e = [...zn, "rev-parse", "--absolute-git-dir", "--show-toplevel", "--git-common-dir"];
async function Ze(e) {
  let t = await dt(Wt(), [...$e], {
    cwd: e,
    env: es(),
    timeout: z,
    useToolMemoryCgroup: !1,
    preserveOutputOnError: !0,
  });
  if (t.code !== 0) {
    if (await tt(e)) return "no-repo";
    if (Pe(t.stderr)) {
      let l = await dt(Wt(), [...zn, "rev-parse", "--absolute-git-dir", "--git-common-dir"], {
        cwd: e,
        env: es(),
        timeout: z,
        useToolMemoryCgroup: !1,
        preserveOutputOnError: !0,
      });
      if (l.code === 0) {
        let c = Ee(e, l.stdout);
        if (c !== null) {
          let [f, h] = await Promise.all([ae(c.gitDir), ce(c.gitDir)]);
          return {
            ...c,
            backPointer: f,
            symlinkedRefStore: h.symlinks,
            unexaminableRefStore: h.unexaminable,
          };
        }
      }
      return "error";
    }
    if (Re(t.stderr)) return "no-repo";
    if (typeof t.exitCode === "number" && (await Qe(e))) return "no-repo";
    return "error";
  }
  let r = Ie(e, t.stdout);
  if (r === null) return "error";
  let [n, o] = await Promise.all([ae(r.gitDir), ce(r.gitDir)]);
  return {
    ...r,
    backPointer: n,
    symlinkedRefStore: o.symlinks,
    unexaminableRefStore: o.unexaminable,
  };
}
function Ye(e) {
  let t;
  try {
    t = sct(Wt(), [...$e], {
      cwd: e,
      env: es(void 0, { base: ZL() }),
      extendEnv: !1,
      reject: !1,
      timeout: z,
      useToolMemoryCgroup: !1,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch {
    return "error";
  }
  if (t.exitCode !== 0) {
    if (rt(e)) return "no-repo";
    if (Pe(t.stderr)) {
      let o;
      try {
        o = sct(Wt(), [...zn, "rev-parse", "--absolute-git-dir", "--git-common-dir"], {
          cwd: e,
          env: es(void 0, { base: ZL() }),
          extendEnv: !1,
          reject: !1,
          timeout: z,
          useToolMemoryCgroup: !1,
          stdio: ["ignore", "pipe", "pipe"],
        });
      } catch {
        return "error";
      }
      if (o.exitCode === 0) {
        let l = Ee(e, o.stdout);
        if (l !== null) {
          let c = ue(l.gitDir);
          return {
            ...l,
            backPointer: le(l.gitDir),
            symlinkedRefStore: c.symlinks,
            unexaminableRefStore: c.unexaminable,
          };
        }
      }
      return "error";
    }
    if (Re(t.stderr)) return "no-repo";
    if (typeof t.exitCode === "number" && t.timedOut !== !0 && et(e)) return "no-repo";
    return "error";
  }
  let r = Ie(e, t.stdout);
  if (r === null) return "error";
  let n = ue(r.gitDir);
  return {
    ...r,
    backPointer: le(r.gitDir),
    symlinkedRefStore: n.symlinks,
    unexaminableRefStore: n.unexaminable,
  };
}
function Sw(e) {
  return e.replace(/[\u0000-\u001f\u007f-\u009f]/g, " ");
}
function Re(e) {
  return /not a git repository/i.test(e) || /gitfile does not point to a valid repository/i.test(e);
}
async function Qe(e) {
  let t = Te(e);
  if (t === null) return !1;
  return (await Promise.all(t.map((n) => Y(n)))).every((n) => n.state === "absent");
}
function et(e) {
  let t = Te(e);
  return t !== null && t.every((r) => Q(r).state === "absent");
}
function Se(e) {
  let t = Gfe("PATH");
  if (t === void 0 || [Wt(), "git"].some((n) => XY(n, t) !== null)) return null;
  let r = Ce(e);
  return r === null ? null : [r, I(e)].flatMap(De);
}
function Te(e) {
  let t = E() === "windows" ? null : Ce(e);
  return t === null ? null : De(t);
}
function Ce(e) {
  if (Qh(e).canonical === null) return null;
  try {
    let t = Ve.native(e, { encoding: "buffer" }),
      r = t.toString("utf8");
    return Buffer.from(r, "utf8").equals(t) ? r : null;
  } catch {
    return null;
  }
}
function De(e) {
  let t = [];
  for (let r = e; ; ) {
    t.push(k(r, ".git"), k(r, "HEAD"));
    let n = D(r);
    if (n === r) return t;
    r = n;
  }
}
async function tt(e) {
  try {
    return (await G(e), !1);
  } catch (t) {
    let r = b(t);
    return r === "ENOENT" || r === "ENOTDIR";
  }
}
function rt(e) {
  try {
    return (A(e), !1);
  } catch (t) {
    let r = b(t);
    return r === "ENOENT" || r === "ENOTDIR";
  }
}
function Pe(e) {
  return e.includes("this operation must be run in a work tree");
}
function Ee(e, t) {
  let r = t
    .split(`
`)
    .filter((o) => o.length > 0);
  if (r.length !== 2 || r[0] === void 0 || r[1] === void 0) return null;
  if (r.some((o) => /[\u0000-\u001f\u007f-\u009f]/.test(o))) return null;
  let n = r[1];
  return { gitDir: r[0], topLevel: e, commonDir: pe(n) ? n : k(e, n), isBare: !0 };
}
function Ie(e, t) {
  let r = t
    .split(`
`)
    .filter((o) => o.length > 0);
  if (r.length !== 3) return null;
  if (r.some((o) => /[\u0000-\u001f\u007f-\u009f]/.test(o))) return null;
  let n = L(r, 2);
  return { gitDir: L(r, 0), topLevel: L(r, 1), commonDir: pe(n) ? n : I(e, n) };
}
var H = 65536;
async function ae(e) {
  try {
    if (!(await G(k(e, "gitdir"))).isFile()) return null;
    let r = await ze(k(e, "gitdir"), "r");
    try {
      if ((await r.stat()).size > H) return null;
      let n = Buffer.alloc(H),
        { bytesRead: o } = await r.read(n, 0, H, 0);
      return n.toString("utf-8", 0, o).trim();
    } finally {
      await r.close();
    }
  } catch {
    return null;
  }
}
function le(e) {
  try {
    if (!A(k(e, "gitdir")).isFile()) return null;
    let t = Ue(k(e, "gitdir"), "r");
    try {
      if (_e(t).size > H) return null;
      let r = Buffer.alloc(H),
        n = Ke(t, r, 0, H, 0);
      return r.toString("utf-8", 0, n).trim();
    } finally {
      Be(t);
    }
  } catch {
    return null;
  }
}
var Oe = 12,
  q = 4096;
async function ce(e) {
  let t = [],
    r = [],
    n;
  try {
    n = await me(e);
  } catch (o) {
    if (O(o) !== "absent") r.push("(git dir unreadable)");
    n = [];
  }
  if (n.length > q) r.push("(over-cap top-level entries)"), (n = []);
  return (
    await Promise.all(
      n.map(async (o) => {
        try {
          if ((await G(k(e, o))).isSymbolicLink()) t.push(o);
        } catch (l) {
          if (O(l) !== "absent") r.push(o);
        }
      }),
    ),
    await xe(k(e, "refs"), "refs", 0, t, r, { entries: q }),
    { symlinks: t, unexaminable: r }
  );
}
async function xe(e, t, r, n, o, l) {
  if (r > Oe) {
    o.push(`${t} (too deep to examine)`);
    return;
  }
  if (l.entries <= 0) {
    o.push(`${t} (too many entries to examine)`);
    return;
  }
  let c;
  try {
    c = await me(e);
  } catch (f) {
    if (O(f) !== "absent") o.push(`${t} (unreadable)`);
    return;
  }
  for (let f of c) {
    if (--l.entries < 0) {
      o.push(`${t} (too many entries to examine)`);
      return;
    }
    let h = k(e, f),
      a = `${t}/${f}`;
    try {
      let g = await G(h);
      if (g.isSymbolicLink()) n.push(a);
      else if (g.isDirectory()) await xe(h, a, r + 1, n, o, l);
    } catch (g) {
      if (O(g) !== "absent") o.push(`${a} (unreadable)`);
    }
  }
}
function ue(e) {
  let t = [],
    r = [],
    n;
  try {
    n = he(e);
  } catch (o) {
    if (O(o) !== "absent") r.push("(git dir unreadable)");
    n = [];
  }
  if (n.length > q) r.push("(over-cap top-level entries)"), (n = []);
  for (let o of n)
    try {
      if (A(k(e, o)).isSymbolicLink()) t.push(o);
    } catch (l) {
      if (O(l) !== "absent") r.push(o);
    }
  return (Fe(k(e, "refs"), "refs", 0, t, r, { entries: q }), { symlinks: t, unexaminable: r });
}
function Fe(e, t, r, n, o, l) {
  if (r > Oe) {
    o.push(`${t} (too deep to examine)`);
    return;
  }
  if (l.entries <= 0) {
    o.push(`${t} (too many entries to examine)`);
    return;
  }
  let c;
  try {
    c = he(e);
  } catch (f) {
    if (O(f) !== "absent") o.push(`${t} (unreadable)`);
    return;
  }
  for (let f of c) {
    if (--l.entries < 0) {
      o.push(`${t} (too many entries to examine)`);
      return;
    }
    let h = k(e, f),
      a = `${t}/${f}`;
    try {
      let g = A(h);
      if (g.isSymbolicLink()) n.push(a);
      else if (g.isDirectory()) Fe(h, a, r + 1, n, o, l);
    } catch (g) {
      if (O(g) !== "absent") o.push(`${a} (unreadable)`);
    }
  }
}
function He(e, t, r) {
  let n = Qh(e),
    o = Qh(t);
  if (c3(n) || c3(o)) return "indeterminate";
  if (n.skipped !== o.skipped) return "indeterminate";
  return r(n, o) && r(o, n) ? "same" : "distinct";
}
function W(e, t) {
  let r = Qh(e),
    n = Qh(t);
  if (c3(r) || c3(n)) return !0;
  if (r.skipped !== n.skipped) return !0;
  return gj(n, r);
}
function N(e, t) {
  return He(e, t, gj);
}
function Wk(e, t) {
  return He(e, t, Tbe);
}
function de(e, t) {
  let r = FHe(e);
  return r !== null && N(r.checkout, D(t)) === "same";
}
function bHr(e, t) {
  let r = jTe(e);
  if (r === null) return !1;
  let n = _s(e);
  if (n === null || Wk(n, e) !== "same") return !1;
  let o = py(e);
  if (o === null || Wk(r, o) !== "same") return !1;
  return t.some((l) => {
    let c = Ti(l);
    return c !== null && Wk(r, c) === "same";
  });
}
function t$(e, ...t) {
  if (Oa(e) || Hc(e)) return [];
  return C([lo(e), Ti(e), ...t].filter((r) => r !== null && r !== void 0 && !Oa(r) && !Hc(r)));
}
function iQi(e, t) {
  {
    let r = XNo(e, t);
    if (r.escaped) {
      if (c3(r.dir))
        return `This command was blocked because its working directory is spelled in a form that cannot be safely resolved (for example through a symlink storing a raw dot segment, a network-share or device-namespace shape, or an unreadable ancestor directory). If the directory is inside the worktree ${t}, re-run the command from its direct symlink-free path.`;
      if (r.dir.skipped && !r.roots.some((c) => c.skipped || c3(c)))
        return `This command was blocked because its working directory is network-shaped (a UNC share or /net automount spelling) while the protected checkout is local. If the directory is genuinely inside the worktree ${t}, re-run the command from its local, plainly-spelled path.`;
      let { noun: n, possessive: o } = h8t(t),
        l = Wrt() ? null : ee(r);
      if (l !== null) {
        let c = Sw(t);
        return `${n} is isolated in the worktree ${c}, but this command's working directory (${Sw(e)}) is in a different worktree (${Sw(l)}). Refusing to run it there \u2014 ${o} commands must run inside its own worktree. Re-run the command from ${c}.`;
      }
      return `${n} is isolated in the worktree ${t}, but this command's working directory resolved to the shared checkout (${e}). Refusing to run it there \u2014 ${o} commands must run inside its worktree. Re-run the command from ${t}.${B(r.dir.canonical, r.worktree.canonical, t)}`;
    }
  }
  return null;
}
function ee(e) {
  let t = e.dir.canonical,
    r = e.worktree.canonical;
  if (t === null || r === null || X(t, r)) return null;
  return hoe(t) ? lo(t) : null;
}
function h8t(e) {
  return Zs()?.worktreePath === e
    ? { noun: "This session", possessive: "a worktree-isolated session's" }
    : { noun: "This agent", possessive: "a worktree-isolated agent's" };
}
function YNo(e, t) {
  return XNo(e, t).escaped;
}
function XNo(e, t) {
  let r = Qh(e),
    n = Zs(),
    o = null,
    l = C(
      (n !== null && n.worktreePath === t ? [n.originalCwd] : [ke(), n?.originalCwd]).filter(
        (m) => m !== void 0 && m !== "",
      ),
    ),
    c = n?.liveLaunchAnchor !== void 0 && n.liveLaunchAnchor !== "" ? n.liveLaunchAnchor : void 0,
    f = c !== void 0 && (Oa(c) || Hc(c)),
    h = () => it(t),
    a = c !== void 0 && !f ? [lo(c), Ti(c)].filter((m) => m !== null && m !== void 0) : [],
    g = h(),
    p = a.length > 0,
    d = [
      ...l.flatMap((m) => (Oa(m) || Hc(m) ? [m] : [lo(m) ?? m, Ti(m)])),
      ...a,
      ...(c !== void 0 && !p ? [c] : []),
      g,
    ],
    y = C(d.filter((m) => m !== null)).map((m) => Qh(m));
  if (!y.some((m) => gj(r, m))) return { dir: r, worktree: o, roots: y, escaped: !1 };
  if (((o ??= Qh(t)), Tbe(r, o))) return { dir: r, worktree: o, roots: y, escaped: !1 };
  return { dir: r, worktree: o, roots: y, escaped: !0 };
}
function nt(e) {
  if (!hoe(e)) return D$e;
  let t = Qh(e);
  if (!st(lo(e), t.lexical)) return D$e;
  return Ti(e) ?? D$e;
}
function it(e) {
  let t = cXe(Ec().linkedFromRootByPin, e, nt);
  return t === D$e ? null : t;
}
function st(e, t, r = "linux") {
  if (e === null) return !1;
  let n = r === "darwin" ? wR(e) : e;
  if (r !== "win32") n = Ynr(n, r);
  else n = RAn(Das(n));
  return n === t;
}
function Qkn(e = Lv()) {
  let t = s.CLAUDE_BG_ISOLATION;
  if (t === "worktree" || t === "none") return t;
  if (e) return e.bgIsolation;
  return xt().worktree?.bgIsolation;
}
function J8(e, t) {
  {
    let r = Abe(t);
    if (r) {
      let a = XNo(e, r);
      if (!a.escaped) return Ae(e, r);
      let g = Le(a.dir, a.roots);
      if (g === "unresolvable") return Ge(r);
      if (g === "network") return Me(r);
      let { noun: p } = h8t(r),
        d = Wrt() ? null : ee(a);
      if (d !== null) {
        let y = Sw(r);
        return `${p} is isolated in the worktree ${y}, so its writes are limited to that folder. This path is in a different worktree (${Sw(d)}). Edit the copy of this file under ${y} instead.`;
      }
      return We(p, r, a.dir.canonical, a.worktree.canonical);
    }
    let n = Ae(e);
    if (n !== null) return n;
    if (!vHt()) return null;
    if (Qkn() === "none") return null;
    let o = t.agentId ? ke() : fe(),
      l = Qh(e),
      c = Qh(o);
    if (!gj(l, c)) return null;
    if (!lo(o) && (!(X2() || zy("session")) || WSd(o))) return null;
    if (hoe(o)) return null;
    if (l.canonical !== null && RXo(l.canonical)) return null;
    let f = Le(l, c);
    if (f === "unresolvable") return Ge();
    if (f === "network") return Me();
    let h = c.canonical !== null;
    if ([...Qne()].some((a) => a.lineage?.has(t.agentId)))
      return `This subagent's parent bg session hasn't isolated yet, so writes to the shared checkout are blocked. Have the parent call ${ZE} before spawning${h ? ", or make the edit inside a linked git worktree made for this task \u2014 paths inside a worktree are accepted" : ""}. (To disable this guard for this repo, set \`"worktree": {"bgIsolation": "none"}\` in .claude/settings.json.)`;
    if (t.agentId)
      return `This subagent's parent bg session hasn't isolated yet, so writes to the shared checkout are blocked. Re-spawn this agent with \`isolation: "worktree"\`${h ? `, have the parent call ${ZE} before spawning, or make the edit inside a linked git worktree made for this task \u2014 paths inside a worktree are accepted` : `, or have the parent call ${ZE} before spawning`}. (To disable this guard for this repo, set \`"worktree": {"bgIsolation": "none"}\` in .claude/settings.json.)`;
    return `This background session hasn't isolated its changes yet. Call ${ZE} first so edits land in a worktree instead of the shared checkout, then retry this edit using the worktree path${h ? ` (a path inside a linked git worktree is accepted; enter one that you made yourself with ${ZE} and its \`path\`)` : ""}. (To disable this guard for this repo, set \`"worktree": {"bgIsolation": "none"}\` in .claude/settings.json.)`;
  }
  return null;
}
function Ae(e, t) {
  let r = NYl();
  if (r === void 0) return null;
  let n = Qh(e).canonical,
    o = t === void 0 ? r.tree : Qh(t).canonical;
  if (n === null || o === null) return null;
  let l = r.fence.filter((h) => uXt(h, n));
  if (l.length === 0 || uXt(r.tree, n) || uXt(o, n)) return null;
  let c = at(ot()),
    f = Qh(M_(c) ?? c).canonical;
  if (f !== null && uXt(f, n) && l.every((h) => uXt(h, f))) return null;
  return We(t === void 0 ? "This session" : h8t(t).noun, Sw(t ?? r.tree), n, o);
}
function We(e, t, r, n) {
  return `${e} is isolated in the worktree ${t}. Edit the worktree copy of this file instead of the shared-checkout path.${B(r, n, t)}`;
}
function Le(e, t) {
  if (c3(e)) return "unresolvable";
  let r = Array.isArray(t) ? t : [t];
  if (e.skipped && !r.some((n) => n.skipped || c3(n))) return "network";
  return "contained";
}
function Ge(e) {
  return `This write was blocked because the path is spelled in a form that cannot be safely resolved (for example through a symlink storing a raw dot segment, a network-share or device-namespace shape, or an unreadable ancestor directory). ${e === void 0 ? "Retry the edit addressing the file by a direct, plainly-spelled path." : `If the file is inside the worktree ${e}, address it by its direct symlink-free path instead.`}`;
}
function Me(e) {
  return `This write was blocked because the path is network-shaped (a UNC share or /net automount spelling) while this session's checkout is local. Isolating cannot unblock it. ${e === void 0 ? "If the file is genuinely local, retry the edit addressing it by its local, plainly-spelled path." : `If the file is genuinely inside the worktree ${e}, address it by its local, plainly-spelled path instead.`}`;
}
export { i0e, qBl, Sw, Wk, bHr, t$, iQi, h8t, YNo, XNo, Jkn, s_t, kHr, f1s, g8t, X2, M9n, Qkn, J8 };
