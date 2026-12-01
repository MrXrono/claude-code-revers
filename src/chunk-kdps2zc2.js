// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ik } from "/$bunfs/root/chunk-8q86f8bc.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Yi, HH, ls } from "/$bunfs/root/chunk-16659z4r.js";
import { sI, Jn, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Cv, Zh, q9e, Qfd, VN, ivt, FQs } from "/$bunfs/root/chunk-jcvt2azr.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var w = new WeakMap(),
  T = {},
  E = new Set(["tengu_brook_heron", "tengu_heron_brook"]),
  O = new Set([
    "cli",
    "sdk-cli",
    "sdk-py",
    "sdk-ts",
    "claude-vscode",
    "claude-desktop",
    "claude-desktop-3p",
  ]);
function hAl(e) {
  for (let t of Cv(e)) Jn().publishedTextTrusted.add(t);
}
function gAl(e) {
  let t = q9e();
  return t !== null && C(t)?.keys.has(e) === !0;
}
function yAl(e, t, r, o) {
  let n = Jn(),
    i = n.readingRowClientSettings ? null : q9e();
  if (i === null || (e !== null && !k(e))) return e;
  let f = C(i);
  if (f === null) return e;
  n.readingRowClientSettings = !0;
  let d, l;
  try {
    let u = Qfd() || o();
    d = t();
    let _ = r(d),
      g = `${ve()}\x00${d}\x00${_}\x00${u}`;
    if (((l = f.perModel.get(g)), l === void 0)) {
      let a = b(d) ? void 0 : VN(d, _),
        S = (a === void 0 ? [] : R(i, a)).filter(
          ([, p]) => !u || typeof p === "number" || typeof p === "boolean",
        );
      (l = S.length === 0 ? null : Object.fromEntries(S)), f.perModel.set(g, l);
    }
  } finally {
    n.readingRowClientSettings = !1;
  }
  if (l === null) return e;
  let m = w.get(l);
  if (m === void 0) (m = new WeakMap()), w.set(l, m);
  let h = e ?? T,
    y = m.get(h);
  if (y === void 0) {
    let u = e ?? {},
      _ = Object.keys(l).sort(),
      g = _.filter((p) => Object.hasOwn(u, p)),
      a = _.filter((p) => !Object.hasOwn(u, p));
    (y = e !== null && a.length === 0 ? e : { ...l, ...u }), m.set(h, y);
    let S = [d, a.length, ...g].join("\x00");
    if (!n.rowSettingsReported.has(S))
      n.rowSettingsReported.add(S),
        queueMicrotask(() => {
          if (a.length > 0)
            c("model_settings_from_row", { count: a.length, key_hashes: Ik(a.map(po)) });
          if (g.length > 0)
            c("model_settings_from_client_data", { count: g.length, key_hashes: Ik(g.map(po)) });
        });
  }
  return y;
}
function C(e) {
  let { rowSettingsPerCatalog: t } = Jn(),
    r = t.get(e);
  if (r === void 0) {
    let o = We() ? void 0 : ls(),
      n = HH() || (o !== void 0 && O.has(o) && !Yi() && !s.CCR_SESSION_PROFILE),
      i = new Set(n ? Cv(e).flatMap((f) => R(e, f).map(([d]) => d)) : []);
    (r = i.size === 0 ? null : { keys: i, perModel: new Map() }), t.set(e, r);
  }
  return r;
}
function b(e) {
  let t = sI().modelKnowledge?.identitySpelling(Zh(e));
  return t !== void 0 && FQs(t);
}
var M = /^[a-z][a-z0-9_]{1,63}$/,
  v = new Set([
    "alder_ford",
    "atis",
    "breezy_horizon",
    "convolute_arcades",
    "remove_prompt_strings",
  ]),
  N = new Set([
    "assume_first_party_base_url",
    "meadow_lantern",
    "rowan_thicket",
    "tengu_gentle_parasol",
    "tengu_lively_noodle",
    "tengu_streamed_bumblebee_text",
    "tengu_toasty_thimble",
    "tengu_zesty_horizon",
  ]),
  I =
    /^(?:[\t\n]|[^\p{Cc}\p{Cf}\p{Cs}\p{Co}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\u2800]){1,8192}$/u;
function R(e, t) {
  let r = Object.entries(t.runtime?.client_settings ?? {}).filter(
    ([o, n]) =>
      !v.has(o) &&
      !(
        o === "heather_vale" &&
        Object.values(k(n) ? n : [n]).some((i) => typeof i === "number" && i < ivt.min)
      ),
  );
  if (r.length === 0 || b(t.id)) return [];
  if (e.origin !== "published") return r;
  return r.filter(([o, n]) =>
    E.has(o)
      ? Jn().publishedTextTrusted.has(t) && typeof n === "string" && I.test(n)
      : M.test(o) && !N.has(o),
  );
}
export { hAl, gAl, yAl };
