// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { GL, $r, Yn } from "/$bunfs/root/chunk-146dcaqz.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Eqr, Tqr, Ait } from "/$bunfs/root/chunk-drgrj1n4.js";
import { m8e, OS } from "/$bunfs/root/chunk-mdyb8egw.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var _B = "publish_files",
  Sqr = "publish_version",
  Z3s = "edit_version",
  eYs = "copy_file",
  kod = "upload_asset",
  age = "create_from_type",
  Vxn = new Set(["publish_version", "edit_version", _B, eYs, age]),
  $Sa = new Set(["publish_version", _B, "authorize_upload"]);
function Tit(t, e) {
  return (
    t === age || ($Sa.has(t) && !(k(e) && e.slug !== void 0 && e.slug !== null && e.slug !== ""))
  );
}
var RKo = "delete_artifact",
  a = "[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}",
  p = new RegExp(`^${a.replaceAll("A-F", "")}$`),
  m = new RegExp(
    `^https://(?:preview\\.)?(?:claude\\.ai|claude\\.com|claude-ai\\.staging\\.ant\\.dev)/(?:code/(?:artifact|frame)|artifact)/(?:[A-Za-z0-9_-]*-)?(${a}|[1-9A-HJ-NP-Za-km-z]{22})(?:[/?#]|$)`,
  ),
  h = new RegExp(`^https://(${a})\\.frame\\.(?:staging\\.)?claudeusercontent\\.com(?:[/?#]|$)`);
function lge(t) {
  let e = t.toLowerCase();
  if (p.test(e)) return e;
  let n = GL(t);
  if (n !== null) return n;
  let r = t.trim(),
    o = r.match(/^[^:/?#]+:\/\/[^/?#]*/)?.[0] ?? "",
    s = o.toLowerCase() + r.slice(o.length),
    i = s.match(m)?.[1];
  if (i !== void 0) return i.length === 22 ? GL(i) : i.toLowerCase();
  return s.match(h)?.[1]?.toLowerCase() ?? null;
}
function zto(t) {
  let e = t;
  if (k(t))
    for (let [n, r] of Object.entries(t)) {
      let o = typeof r === "string" ? r.trimEnd() : "";
      if (!o.toLowerCase().endsWith("</invoke>")) continue;
      let s = o.slice(0, -9).trimEnd();
      if (s.toLowerCase().endsWith(`</${n.toLowerCase()}>`))
        s = s.slice(0, -`</${n}>`.length).trimEnd();
      e = { ...(k(e) ? e : t), [n]: s };
    }
  return e;
}
function l(t) {
  let e = Array.isArray(t) ? t.find((o) => k(o) && o.type === "text") : void 0,
    n = typeof t === "string" ? t : k(e) ? e.text : void 0;
  if (typeof n !== "string") return null;
  let r = tt(n, !1);
  return k(r) ? r : null;
}
function iQ(t) {
  let e = l(t);
  if (e === null || typeof e.url !== "string") return null;
  let n = Yn(e.url);
  if (n === null || (e.slug !== void 0 && e.slug !== n.slug)) return null;
  let r = typeof e.title === "string" ? OS(e.title) : null,
    o = typeof e.version === "string" && m8e.test(e.version) ? e.version : void 0;
  return {
    slug: n.slug,
    env: n.env,
    ...(r !== null && r !== "" && { title: r }),
    ...(o !== void 0 && { version: o }),
  };
}
function _(t, e, n) {
  let r =
      t.author_role === void 0 || t.author_role === null
        ? void 0
        : typeof t.author_role === "string" && Eqr.test(t.author_role)
          ? t.author_role
          : "degraded",
    o = Tqr(t.source, r),
    s = Ait(
      [
        {
          account: typeof t.author_id === "string" ? t.author_id : "unknown",
          ...(r !== void 0 && { role: r }),
          ...(o && { postedByArtifact: !0 }),
        },
      ],
      e,
    );
  return s === "unknown" && n && t.by_user === !0 && !o && r !== "degraded" ? "own" : s;
}
function wqr(t, e, n) {
  let r = l(t);
  if (r === null) return null;
  let o = k(r.thread)
    ? [r.thread]
    : r.threads === null
      ? []
      : Array.isArray(r.threads)
        ? r.threads
        : null;
  if (o === null) return null;
  let s = [];
  for (let i of o) {
    if (!k(i) || typeof i.id !== "string") return null;
    let c = Array.isArray(i.comments) ? i.comments : k(i.first_comment) ? [i.first_comment] : null;
    if (c === null) return null;
    for (let u of c) {
      if (!k(u) || typeof u.id !== "string" || typeof u.text !== "string") return null;
      s.push({
        threadId: i.id,
        id: u.id,
        ...(typeof u.to_claude_at === "string" && { toClaudeAt: u.to_claude_at }),
        text: u.text,
        authorship: _(u, e, n),
        ...(u.author_guest === !0 && !u.author_role && { outsideAuthor: !0 }),
      });
    }
  }
  return s;
}
function bqr(t) {
  let e = l(t);
  return {
    read: typeof e?.read === "string" ? e.read : void 0,
    shared: typeof e?.shared === "string" ? e.shared : void 0,
  };
}
function kqr(t) {
  let e = l(t)?.content;
  return k(e) && e.kept_in === "files";
}
function vod(t) {
  return l(t)?.type;
}
function vqr(t) {
  let e = l(t);
  return e !== null &&
    (e.deleted === !0 || e.accepted === !0) &&
    typeof e.slug === "string" &&
    $r.test(e.slug)
    ? e.slug
    : null;
}
class d {
  writers = null;
  loadWriters = null;
  register(t) {
    this.writers = t;
  }
  loaded() {
    if (this.writers === null) this.loadWriters?.();
    return this.writers;
  }
}
var oPe = new d();
function Eod(t) {
  oPe.register(t);
}
class f {
  arm = null;
  register(t) {
    this.arm = t;
  }
}
var USa = new f();
function Tod(t) {
  USa.register(t);
}
export {
  _B,
  Sqr,
  Z3s,
  eYs,
  kod,
  age,
  Vxn,
  $Sa,
  Tit,
  RKo,
  lge,
  zto,
  iQ,
  wqr,
  bqr,
  kqr,
  vod,
  vqr,
  oPe,
  Eod,
  USa,
  Tod,
};
