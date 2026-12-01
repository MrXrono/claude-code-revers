// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { t, y, Tl } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Yt, ST } from "/$bunfs/root/chunk-0pz3wppe.js";
import { $Xe, QR } from "/$bunfs/root/chunk-92yg74mg.js";
import { En, Gdt, ojt, ZEt, eTt, V7o } from "/$bunfs/root/chunk-xs6bnakv.js";
import { s3r } from "/$bunfs/root/chunk-zrbddt86.js";
import { tf, l7 } from "/$bunfs/root/chunk-kbbmkpst.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHmac as T, randomBytes as I } from "crypto";
var H = { deny: [], ask: [] };
function w8a(e) {
  let n = e ?? j(D);
  return tf() ? j((o) => ({ ...n[o], deny: [], ask: [] })) : n;
}
function j(e) {
  return {
    userSettings: e("userSettings"),
    projectSettings: e("projectSettings"),
    localSettings: e("localSettings"),
  };
}
function b(e) {
  return j((n) => (Yt(n) ? R(e(n), n) : H));
}
function D(e) {
  if (!Yt(e)) return H;
  let n = ojt(e);
  switch (n.kind) {
    case "in_effect":
      return R(n.settings, e);
    case "unreadable_for_now":
      return R(n.settingsAsLastRead, e);
    case "some_do_not_load":
    case "unreadable":
      return (
        t(`A settings file of ${e} did not load, so none of its permission rules apply`, {
          level: "warn",
        }),
        a("mcp_serve_tool_host_permission", "repo_rules_file_unread"),
        R(n.settingsOfTheOtherFile, e)
      );
  }
}
function R(e, n) {
  let o = l7(e, n);
  return {
    deny: O(o, "deny"),
    ask: O(o, "ask"),
    ...(e?.permissions?.blockReadsOutsideWorkingDirectories === !0 && { blocksOutsideReads: !0 }),
  };
}
function O(e, n) {
  return e.filter((o) => o.ruleBehavior === n).map((o) => An(o.ruleValue));
}
var w = ["userSettings", ...ST];
function b8a() {
  return w.map((e) => [s3r(e), e]);
}
var L = 3,
  g = new W(() => ({ held: void 0, takesSkipped: 0, judged: [], digestKey: I(32) }));
function k8a({ guarded: e, accept: n, judged: o }) {
  let s = g.of(F().host);
  if (e === !1) (s.judged = []), (s.takesSkipped = 0);
  if (e !== !0) {
    if (e === !1 && s.held !== void 0) {
      let { cache: u } = s.held;
      (s.held = void 0), u.release(), c("ccs_settings_hold_let_go");
    }
    return { differs: [], judged: s.judged };
  }
  (s.judged = o ?? s.judged), Bo();
  let r = s.held;
  if (r !== void 0 && n === void 0)
    return ((r.noted = void 0), { differs: h(r, k(r), P()), judged: s.judged });
  let l, d, f;
  try {
    if (((l = P()), (d = k(r)), r === void 0)) {
      if (C(d)) return { differs: [], judged: s.judged };
      let u = V7o({ files: d.files, also: ["userSettings"] });
      f = { ...d, cache: u, policy: l, taken: d.counts };
    } else {
      let u = n?.length ? r.noted : void 0;
      if (
        u === void 0 &&
        !d.counts.every((S) => n?.some((_) => Lt(_, S)) || r.taken.some((_) => Lt(_, S)))
      )
        return (
          a("ccs_settings_hold", "accept_out_of_date"), { differs: h(r, d, l), judged: s.judged }
        );
      let p = u ?? d;
      if (C(p)) return { differs: h(r, d, l), judged: s.judged };
      r.cache.replace(p.files),
        (f = {
          ...p,
          cache: r.cache,
          counts: r.counts.map((S) => E(n, S)),
          taken: p.counts,
          policy: E(n, r.policy),
        });
    }
  } catch (u) {
    throw (m("ccs_settings_hold", "take_failed"), u);
  }
  return ((s.held = f), c("ccs_settings_hold"), Bo(), { differs: h(f, d, l), judged: s.judged });
}
function v8a() {
  return g.of(F().host).held?.rules;
}
function _rr(e) {
  let { held: n } = g.of(F().host);
  if (n === void 0) return;
  let o = n.paths[e],
    s = o === null ? void 0 : n.files.get(o);
  return s === void 0 ? null : Tl(s);
}
function k(e) {
  let n = ZEt(),
    s = {
      userSettings: En("userSettings") ?? null,
      projectSettings:
        n.project ?? (e === void 0 ? (En("projectSettings") ?? null) : e.paths.projectSettings),
      localSettings: n.local,
      legacyLocal: n.legacy,
    },
    r = new Map(),
    l = new Map();
  for (let d of Object.values(s)) if (d) l.set(d, $Xe(d, r, QR(d)));
  return N(s, l, r);
}
function x({ files: e }) {
  return ![...e.values()].some((n) => n.failedForNow === !0);
}
function C(e) {
  let n = g.of(F().host);
  if (x(e)) return ((n.takesSkipped = 0), !1);
  if ((n.takesSkipped++, n.takesSkipped >= L))
    return ((n.takesSkipped = 0), a("ccs_settings_hold", "held_as_it_read"), !1);
  return (a("ccs_settings_hold", "read_failed_for_now"), !0);
}
function N(e, n, o) {
  let s = eTt(n, ["userSettings"]),
    { digestKey: r } = g.of(F().host);
  return {
    paths: e,
    files: n,
    rules: b((l) => s.get(l)?.settings ?? null),
    counts: w
      .filter((l) => l !== "projectSettings" || e.projectSettings !== e.userSettings)
      .map((l) => ({
        source: s3r(l),
        digest: T("sha256", r)
          .update(
            y(
              (l === "userSettings"
                ? [e.userSettings]
                : l === "projectSettings"
                  ? [e.projectSettings]
                  : [e.localSettings, e.legacyLocal]
              ).map((d) =>
                d === null
                  ? null
                  : [
                      o.get(d)?.changedAt,
                      o.get(d)?.content ?? { errors: n.get(d)?.errors.map(({ message: f }) => f) },
                    ],
              ),
            ),
          )
          .digest("hex"),
      })),
  };
}
function E8a() {
  let { held: e } = g.of(F().host);
  if (e === void 0) return;
  try {
    let n = k(e);
    e.noted = x(n) ? n : void 0;
  } catch (n) {
    (e.noted = void 0), i(n);
  }
}
function h(e, n, o) {
  return [
    ...n.counts.filter((s) => !e.counts.some((r) => Lt(r, s)) || !e.taken.some((r) => Lt(r, s))),
    ...(Lt(e.policy, o) ? [] : [o]),
  ];
}
function E(e, n) {
  let o = e?.find((s) => s.source === n.source);
  return o === void 0 ? n : { ...n, digest: o.digest };
}
function P() {
  let { digestKey: e } = g.of(F().host);
  return {
    source: s3r("policySettings"),
    digest: T("sha256", e).update(y(Gdt().settings)).digest("hex"),
  };
}
export { w8a, b8a, k8a, v8a, _rr, E8a };
