// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Xa } from "/$bunfs/root/chunk-09sg9z2y.js";
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { $r, _z, hY, Yie, Jie, KOe, Fon, iLn, aLn, $on, Wx } from "/$bunfs/root/chunk-146dcaqz.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { G9 } from "/$bunfs/root/chunk-r3xes2v1.js";
import { ane, p8e, AFt } from "/$bunfs/root/chunk-drgrj1n4.js";
import { sk, QNt, rit } from "/$bunfs/root/chunk-eb9c54h2.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
var iKr = "__artifactCommentTarget",
  g = 120,
  C = 4000,
  T = 32;
function _(e, t) {
  return `${e}/${t}`;
}
function Hzo(e) {
  return QNt(e)
    .replace(/[\n\t]/g, " ")
    .replace(Yie, " ")
    .replace(/\s+/g, " ")
    .replace(/"/g, "'")
    .replace(_z, "'")
    .replace(hY, "'")
    .trim();
}
function A(e, t) {
  let o = Hzo(e);
  return Array.from(o).length > t ? `${G9(Xa(o, t))}\u2026` : o;
}
function E(e, t, o) {
  let r = e.find((s) => s.id === t),
    n = r?.comments[0];
  if (r === void 0 || n === void 0 || r.commentsDegraded) return;
  let c = Jie(
    $on(KOe(A(n.text.replace(Wx, " "), g)))
      .replace(aLn, " ")
      .replace(Fon, iLn)
      .replace(/ {2,}/g, " ")
      .trim(),
  );
  if (c === "") return;
  let i = ane(n.account, o),
    d = sk(n),
    m =
      n.postedByArtifact || d === "unknown"
        ? "unknown"
        : n.role === "assistant"
          ? i
            ? "claude"
            : "unknown"
          : d === "agent"
            ? "unknown"
            : i
              ? "user"
              : "viewer";
  return {
    display: {
      thread_id: t,
      by: m,
      excerpt: c,
      replies: r.comments.length - 1,
      resolved: r.resolved && r.resolvedDegraded !== !0,
    },
    ...(m === "viewer" && n.access !== void 0 && { access: n.access }),
  };
}
function F6s(e) {
  let t = Y(e);
  return e.toolUseId !== void 0 && t.mode !== "dontAsk" && t.shouldAvoidPermissionPrompts !== !0;
}
async function $6s(e, t, o) {
  if (!$r.test(t)) return;
  let r = _(e.slug, t),
    n = le().commentTargets,
    c = le().accountEpoch,
    i = n.get(r);
  if (i !== void 0 && o.toolUseId !== void 0 && i.toolUseId === o.toolUseId) return i.target;
  let { signal: d, cleanup: m } = xr(o.abortController.signal, { timeoutMs: C, refTimer: !0 });
  try {
    let [s, p] = await Promise.all([
      rit(e, d, o.credentials, "artifact_comment_consent_read", { skipBootProbe: !0 }),
      p8e(o.credentials),
    ]);
    if (s.err !== null) {
      n.delete(r);
      return;
    }
    let u = E(s.threads, t, { account: p.account, tokens: AFt() });
    if (u === void 0) {
      a("artifact_comment_consent_read", "no_opening_comment"), n.delete(r);
      return;
    }
    if (le().accountEpoch !== c) return;
    n.delete(r), n.set(r, { target: u, toolUseId: o.toolUseId });
    while (n.size > T) {
      let l = n.keys().next().value;
      if (l === void 0) break;
      n.delete(l);
    }
    return u;
  } catch (s) {
    if (o.abortController.signal.aborted) throw s;
    a("artifact_comment_consent_read", $e(s) ? "deadline" : "read_threw");
    return;
  } finally {
    m();
  }
}
function f(e) {
  switch (e) {
    case "owner":
      return "the owner's";
    case "editor":
      return "an editor's";
    case "commenter":
      return "a commenter's";
    case void 0:
      return "a viewer's";
  }
}
function U6s({ display: e, access: t }) {
  switch (e.by) {
    case "user":
      return `your comment "${e.excerpt}"`;
    case "claude":
      return `Claude's comment "${e.excerpt}"`;
    case "viewer":
      return `${f(t)} comment "${e.excerpt}"`;
    case "unknown":
      return `the comment "${e.excerpt}"`;
  }
}
function Ved({ display: e, access: t }) {
  switch (e.by) {
    case "user":
      return "your comment thread";
    case "claude":
      return "Claude's comment thread";
    case "viewer":
      return `${f(t)} comment thread`;
    case "unknown":
      return "a comment thread";
  }
}
function Cha(e, t) {
  if (t === void 0 && !(iKr in e)) return;
  let { [iKr]: o, ...r } = e;
  return t === void 0 ? r : { ...r, [iKr]: t };
}
export { iKr, Hzo, F6s, $6s, U6s, Ved, Cha };
