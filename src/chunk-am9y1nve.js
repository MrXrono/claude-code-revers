// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ce, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { H, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { xM } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { sqe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Yt, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Bja, Qw } from "/$bunfs/root/chunk-km97xqf9.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { qs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { E8 } from "/$bunfs/root/chunk-r6xjkd5m.js";
import { JJo, dli } from "/$bunfs/root/chunk-551rmmxf.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var Fpr = "Just want the answer? Run /focus now to hide the steps along the way",
  mal = "Focus view is on and the steps are hidden. Run /focus to show them",
  hal = 10;
var gal = "Want Claude to teach as it works?",
  yal = "config",
  _al = "outputStyle=explanatory",
  $pr = `${"Want Claude to teach as it works?"} \xB7 /${"config"} outputStyle=explanatory`;
import { constants as F } from "fs";
import { open as D, realpath as G } from "fs/promises";
import { isAbsolute as U } from "path";
var A = "org-tip:",
  R = "custom-tip-",
  X = 200,
  S = 262144,
  y = "Tip",
  z = 40,
  L = ["policySettings", "flagSettings", "userSettings"],
  k = [...kf],
  j = "org-tip:file:",
  B = new Set(["EAGAIN", "EBUSY", "EINTR", "EIO", "EMFILE", "ENFILE"]),
  K = /[\p{Cc}\p{Cf}\u2028\u2029\u180e\ufe00-\ufe0f\u{e0100}-\u{e01ef}]/gu;
function Upr(e) {
  return e.startsWith(A) || e.startsWith(R);
}
function Fys(e) {
  return sqe(e)
    .replace(/[\t\n\r\u2028\u2029]+/g, " ")
    .replace(K, "")
    .replace(/ {2,}/g, " ")
    .trim();
}
function eRi(e) {
  if (e === void 0) return y;
  let r = ne(Fys(e), z);
  return r === "" ? y : r;
}
var V = f(() => pt([I(ce()), u({ tips: I(ce()) }).transform((e) => e.tips)]));
async function J(e) {
  try {
    let r = E() === "windows" ? 0 : F.O_NOFOLLOW | F.O_NONBLOCK,
      i = await D(await G(e), F.O_RDONLY | r),
      n;
    try {
      let d = await i.stat();
      if (!d.isFile())
        return (
          m("tips_org_tips_file_load", "not_regular_file"),
          t(`spinnerTipsOverride.tipsFile ${e} is not a regular file; ignoring it`, {
            level: "warn",
          }),
          { entries: [], transient: !1 }
        );
      if (d.size > S)
        return (
          m("tips_org_tips_file_load", "too_large"),
          t(`spinnerTipsOverride.tipsFile ${e} is larger than ${S} bytes; ignoring it`, {
            level: "warn",
          }),
          { entries: [], transient: !1 }
        );
      let g = Buffer.alloc(S + 1),
        { bytesRead: _ } = await i.read(g, 0, g.length, 0);
      if (_ > S) return (m("tips_org_tips_file_load", "too_large"), { entries: [], transient: !1 });
      n = qs(g.toString("utf8", 0, _));
    } finally {
      await i.close();
    }
    let a = V().safeParse(te(n)),
      l = a.success ? Bja().parse(a.data) : void 0;
    if (l === void 0)
      return (
        m("tips_org_tips_file_load", "wrong_shape"),
        t(
          `spinnerTipsOverride.tipsFile ${e} must be a JSON array of tips (or {"tips": [...]}); ignoring it`,
          { level: "warn" },
        ),
        { entries: [], transient: !1 }
      );
    return (c("tips_org_tips_file_load"), { entries: l, transient: !1 });
  } catch (r) {
    let i = b(r),
      n = q(r)
        ? "not_found"
        : i === "ELOOP" || i === "EISDIR"
          ? "not_regular_file"
          : r instanceof SyntaxError
            ? "parse_failed"
            : "read_failed";
    return (
      m("tips_org_tips_file_load", n),
      t(
        q(r)
          ? `spinnerTipsOverride.tipsFile ${e} does not exist; no file tips loaded`
          : `spinnerTipsOverride.tipsFile ${e} could not be read: ${H(r).message}`,
        { level: "warn" },
      ),
      { entries: [], transient: i !== void 0 && B.has(i) }
    );
  }
}
class N {
  #e = new Map();
  get size() {
    return this.#e.size;
  }
  read(e) {
    let r = this.#e.get(e);
    if (r) return r;
    let i = J(e).then((n) => {
      if (n.transient) this.#e.delete(e);
      return n;
    });
    return (this.#e.set(e, i), i);
  }
}
var Q = new W(() => new N());
function Z() {
  if (Qw()?.spinnerTipsOverride?.tipsFile)
    return (
      t(
        "spinnerTipsOverride.tipsFile from remote managed settings is ignored; ship inline tips or install the file path via managed-settings.json",
        { level: "warn" },
      ),
      !0
    );
  return !1;
}
function ee(e) {
  if (!e) return;
  if (!U(e) && e !== "~" && !e.startsWith("~/")) {
    t(`spinnerTipsOverride.tipsFile must be an absolute or ~/ path (got "${e}"); ignoring it`, {
      level: "warn",
    });
    return;
  }
  if (xM(e)) {
    t("spinnerTipsOverride.tipsFile must be a local path, not a network (UNC) path; ignoring it", {
      level: "warn",
    });
    return;
  }
  try {
    let r = Dt(e);
    return xM(r) ? void 0 : r;
  } catch (r) {
    t(`spinnerTipsOverride.tipsFile "${e}" is not a usable path: ${H(r).message}`, {
      level: "warn",
    });
    return;
  }
}
function P(e) {
  let r = [];
  for (let i of e) {
    if (!Yt(i)) continue;
    let n = ge(i)?.spinnerTipsOverride;
    if (n) r.push({ source: i, override: n });
  }
  return r;
}
function C(e, r) {
  return e.find((i) => i.override[r] !== void 0)?.override[r];
}
function lVt() {
  let e = P(L);
  if (C(e, "excludeDefault") !== !0) return !1;
  return e.some((r) => !!r.override.tipsFile) || e.some((r) => (r.override.tips?.length ?? 0) > 0);
}
async function re(e) {
  let r = P(L),
    i = P(k);
  if (r.length === 0 && i.length === 0) return { tips: [], trustedCount: 0 };
  let n = eRi(C(r, "label")),
    a = r.find((s) => !!s.override.tipsFile),
    l = a?.source,
    d = ee(l === "policySettings" && Z() ? void 0 : a?.override.tipsFile);
  for (let { source: s, override: o } of i)
    if (o.tipsFile || o.label !== void 0)
      t(
        `spinnerTipsOverride.tipsFile/label in ${s} are ignored; set them in user or managed settings`,
        { level: "warn" },
      );
  let g = d ? (await Q.of(e).read(d)).entries : [],
    _ = new Set(),
    O = [],
    h = (s, o, p, T, Y) => {
      if (O.length >= X) return;
      let v = Fys(o);
      if (v === "") {
        t(`spinnerTipsOverride: tip "${s}" is empty after sanitizing; dropped`, { level: "warn" });
        return;
      }
      if (v.length > JJo) {
        t(`spinnerTipsOverride: tip "${s}" is longer than ${JJo} characters; dropped`, {
          level: "warn",
        });
        return;
      }
      if (_.has(s)) {
        t(`spinnerTipsOverride: duplicate tip id "${s}"; keeping the first`, { level: "warn" });
        return;
      }
      _.add(s),
        O.push({
          id: s,
          label: Y,
          content: async () => v,
          cooldownSessions: p,
          priority: T,
          isRelevant: async () => !0,
          providerAgnostic: !0,
        });
    },
    x = 0;
  for (let { source: s, override: o } of r) {
    for (let p of o.tips ?? []) w(p, `${R}${x++}`, n, h);
    if (s === l) g.forEach((p, T) => w(p, `${j}${T}`, n, h));
  }
  let M = O.length;
  for (let { source: s, override: o } of i)
    for (let p of o.tips ?? []) {
      let T = `${R}${x++}`;
      if (typeof p === "string") w(p, T, y, h);
      else
        t(
          `spinnerTipsOverride: object tip entries in ${s} are ignored; only plain strings are read from project settings`,
          { level: "warn" },
        );
    }
  return { tips: O, trustedCount: M };
}
async function Bpr(e) {
  let { tips: r, trustedCount: i } = await re(e);
  return { tips: r.filter((n) => E8(n.id) >= n.cooldownSessions), trustedCount: i };
}
function w(e, r, i, n) {
  if (typeof e === "string") {
    n(r, e, 0, 0, i);
    return;
  }
  if (typeof e.text !== "string") {
    t('spinnerTipsOverride: tip object without a "text" string; dropped', { level: "warn" });
    return;
  }
  if (!dli(e.id)) {
    t(
      'spinnerTipsOverride: tip object needs an "id" of 1-64 letters, digits, ".", "_" or "-"; dropped',
      { level: "warn" },
    );
    return;
  }
  let a =
      typeof e.cooldownSessions === "number" &&
      Number.isInteger(e.cooldownSessions) &&
      e.cooldownSessions >= 0
        ? Math.min(e.cooldownSessions, 1000)
        : 0,
    l =
      typeof e.priority === "number" && Number.isFinite(e.priority)
        ? Math.max(-10, Math.min(10, Math.trunc(e.priority)))
        : 0;
  n(`${A}${e.id}`, e.text, a, l, i);
}
export { Fpr, mal, hal, gal, yal, _al, $pr, Upr, Fys, eRi, lVt, Bpr };
