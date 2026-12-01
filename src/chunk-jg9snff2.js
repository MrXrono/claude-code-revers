// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, fln, mln, ES } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Qh, Tbe } from "/$bunfs/root/chunk-ya9crvy2.js";
import { py } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Wk } from "/$bunfs/root/chunk-2n7ver93.js";
import { vAo } from "/$bunfs/root/chunk-qyw1ffps.js";
import { Gme, Gwe, QDt, KLe, VLe, Cq } from "/$bunfs/root/chunk-80fdvzwc.js";
import { FHe } from "/$bunfs/root/chunk-89n07q2h.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { homedir as m } from "os";
import { isAbsolute as p } from "path";
function cVt(
  e,
  { liveLaunchAnchor: r, launchCheckout: i, bootLaunchTree: o, worktreePath: n },
  h = !0,
) {
  if (r === void 0) return !0;
  if (typeof e !== "string") return !1;
  let s = i ?? null,
    a = s ?? r;
  if (!l(a))
    return (
      t(
        "[worktree] exit: edits stay allowed without asking only in the worktree: the repository that Claude Code was started in (or the folder, if it was started outside any repository) has a link in its path now, or cannot be resolved",
      ),
      !1
    );
  if (s !== null) {
    let f = Qh(r);
    if (!Tbe(f, Qh(n))) {
      let u = f.canonical === f.lexical ? py(r) : null;
      if (u === null || Wk(u, s) !== "same")
        return (
          t(
            "[worktree] exit: edits stay allowed without asking only in the worktree: the git repository that Claude Code was started in has been moved, replaced or removed since the session was resumed, or the folder that it was started in has a link in its path now or cannot be resolved",
          ),
          !1
        );
    }
  }
  if (Wk(a, n) === "same") return !1;
  let d = FHe(n)?.checkout;
  return vAo(e, [a], {
    requireCovered: !0,
    coveredWitnesses: s !== null ? [s] : [],
    extraCoveredRoots: h && d !== void 0 && l(d) ? [d] : [],
    bootLaunchTree: o !== void 0 && l(o) && Wk(ke(), n) === "same" ? o : void 0,
  });
}
function o_s() {
  return X("bot_protected_tengu_foamy_seal", { safe: !0 });
}
function sq() {
  return o_s() ? w : void 0;
}
function w(e, r, i) {
  if (i !== void 0) {
    try {
      if (e !== m() && VLe(e)?.verified !== !0) return !1;
    } catch {
      return !1;
    }
    return i === "stays" || c(r);
  }
  try {
    if (KLe(e, null)) return !0;
    return (
      t("[worktree] exit: not entering the recorded folder: its path leads to another one"), !1
    );
  } catch (o) {
    let n = !(o instanceof Gme) && mln(o);
    return (
      t(
        `[worktree] exit: not in the recorded folder: it is gone or refuses entry (${b(o) ?? "no code"})`,
      ),
      !n && c(r)
    );
  }
}
function qBe(e, r) {
  let i = e.preEnterOriginalCwd;
  if (typeof i !== "string" || !p(i)) return;
  if (fln(i)) {
    t(
      '[worktree] exit: not entering the folder from before EnterWorktree: its spelling is refused (network, "..") or a part of it cannot be examined',
    );
    return;
  }
  let o = Gwe(i, (n) => (e.liveLaunchAnchor === void 0 ? n === i : cVt(n, e, !1)));
  if (o === void 0) {
    t(
      "[worktree] exit: not entering the folder from before EnterWorktree: it is gone, or it resolves to a path that is refused",
    );
    return;
  }
  try {
    if (!o_s()) ES(o.path);
    else if (!KLe(o.path, null)) {
      t(
        "[worktree] exit: not entering the folder from before EnterWorktree: its path leads to another one now",
      );
      return;
    }
  } catch (n) {
    t(`[worktree] exit: the folder from before EnterWorktree refuses entry (${b(n) ?? "no code"})`);
    return;
  }
  if (r !== null) Cq(o, r);
  return o.path;
}
function c(e) {
  return qBe(e, null) !== void 0 || QDt();
}
function l(e) {
  let r = Qh(e);
  return r.canonical === r.lexical;
}
export { cVt, o_s, sq, qBe };
