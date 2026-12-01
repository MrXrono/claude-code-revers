// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bOe, S, Ve, _e, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { so, la, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { wOt, jSe, E8 } from "/$bunfs/root/chunk-r6xjkd5m.js";
import { Q5 } from "/$bunfs/root/chunk-nmxv13n0.js";
import { sT } from "/$bunfs/root/chunk-emxvxqz4.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function s() {
  return S("tengu_ancient_pudding", !1);
}
async function HEs(e, r) {
  if (s()) {
    let n = await Qt.get(`/v1/code/ultrareview/${e}`, {
      ...r,
      auth: "teleport-org",
      validateStatus: (o) => o === 200 || o === 404,
    });
    if (!n.ok || n.status === 200) return n;
  }
  return Qt.get(`/v1/ultrareview/${e}`, { ...r, auth: "teleport-org" });
}
var g = f(() =>
  qt({ reviews_used: so(), reviews_limit: so(), reviews_remaining: so(), is_overage: la() }),
);
async function _(e) {
  if (s() && bOe()) return null;
  try {
    let n = await HEs("quota", { timeout: 3000, credentials: e });
    if (!n.ok) return (a("api_ultrareview_quota", "request_failed"), null);
    let o = g().safeParse(n.data);
    if (!o.success)
      return (
        t(`fetchUltrareviewQuota schema mismatch: ${o.error.message}`),
        a("api_ultrareview_quota", "schema_mismatch"),
        null
      );
    return (c("api_ultrareview_quota"), o.data);
  } catch (n) {
    return (
      t(`fetchUltrareviewQuota failed: ${n}`), a("api_ultrareview_quota", "request_failed"), null
    );
  }
}
class u {
  quota = void 0;
  fetch = void 0;
}
var h = new W(() => new u());
function m() {
  return h.of(F().host);
}
async function qNi(e) {
  let r = m();
  (r.fetch ??= _(e)), (r.quota = await r.fetch);
}
function qwr(e) {
  let r = m();
  if (r.quota === void 0) return (qNi(e), null);
  return r.quota;
}
var R = "tengu_ultrareview_awareness";
function E() {
  return S(R, null) ?? {};
}
function NEs(e) {
  if (!Q5()) return !1;
  if (!Pn("allow_remote_sessions")) return !1;
  return E()[e] === !0;
}
function YNi() {
  return _e().hasRunUltrareview === !0;
}
function O_l(e) {
  Ve((r) => (r.hasRunUltrareview ? r : { ...r, hasRunUltrareview: !0 }), e);
}
function U(e) {
  l("tengu_ultrareview_awareness_shown", { surface: p(e) });
}
function XNi(e) {
  return `${e} free ${e === 1 ? "review" : "reviews"} left`;
}
function I_l(e) {
  if (e !== "ultrareview" && e !== sT) return "";
  if (!NEs("slash_menu")) return "";
  let r = qwr();
  if (r === null || r.reviews_remaining <= 0) return "";
  let n = r.reviews_remaining;
  return e === "ultrareview" ? `${n} free left \xB7 ` : `${n} free /ultrareview \xB7 `;
}
var C = "ultrareview-prose-pointer",
  y = "ultrareview-post-commit",
  A = 5;
function d(e, r, n, o, w) {
  if (!NEs(e)) return null;
  if (YNi()) return null;
  if (jSe(r) >= A) return null;
  if (E8(r) === 0) return null;
  wOt(r, o), U(e);
  let i = qwr(w),
    v = i !== null && i.reviews_remaining > 0 ? ` \u2014 ${XNi(i.reviews_remaining)}` : "";
  return n(v);
}
function M_l(e, r) {
  return d(
    "prose_pointer",
    C,
    (n) => `Tip: For a deeper cloud-based review, try /ultrareview next time${n}.`,
    e,
    r,
  );
}
function D_l(e) {
  return d(
    "post_commit",
    y,
    (r) =>
      `Tip: Run /ultrareview before you push to catch bugs with a cloud-based multi-agent review${r}.`,
    e,
    void 0,
  );
}
export { HEs, qNi, qwr, NEs, YNi, O_l, XNi, I_l, M_l, D_l };
