// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wR } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Xi } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Wo } from "/$bunfs/root/chunk-09sg9z2y.js";
import { iln, BS, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { RWt, uUe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Bi } from "/$bunfs/root/chunk-dbp7h2th.js";
import { PAt, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Bye } from "/$bunfs/root/chunk-pjr6yk99.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { Bd } from "/$bunfs/root/chunk-n8pccja5.js";
import { XXs } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { wge, Eze, lk, CNe, wZt, zFt, C8e, xj, vl } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Afa, azr, CYe, Vhe, BCn } from "/$bunfs/root/chunk-spf5v72s.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { VSd } from "/$bunfs/root/chunk-d939eqp9.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { RMe } from "/$bunfs/root/chunk-e00a632f.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { homedir as f, tmpdir as H } from "os";
import { basename as m, dirname as i, isAbsolute as N, join as n, sep as F } from "path";
var vfa = [C8e, uUe, RWt, XXs],
  b = "bot_protected_tengu_sharded_garden";
function _() {
  return [
    T() ? "" : "checkpoint copies not held",
    f(),
    La() ?? "",
    Bye() ?? "",
    ...(RMe() ? ["", ""] : [iln(), BS()]),
    s.CLAUDE_CODE_HOST_CREDS_FILE ?? "",
    s.TMPDIR ?? "",
    ...(RMe() ? [d("TMPDIR") ?? ""] : []),
    d("APPDATA") ?? "",
    d("LOCALAPPDATA") ?? "",
  ].join("\x00");
}
var Efa = Io(() => {
    let e = lk(),
      o = C([...(RMe() ? [] : [i(iln())]), f()]);
    return SK([
      ...zFt(),
      ...e.flatMap((t) => [n(t, wge), n(t, Eze)]),
      ...o.flatMap((t) => wZt.map((r) => n(t, r))),
      ...e.map((t) => n(t, CNe)),
      ...(s.CLAUDE_CODE_HOST_CREDS_FILE ? [L(s.CLAUDE_CODE_HOST_CREDS_FILE)] : []),
    ]);
  }, _),
  D = Io(() => {
    let e = SK(v()),
      o = [
        ...Efa(),
        ...SK([n(f(), ".claude", "state", "unattended-serving-consent.json")]),
        ...SK([n(f(), ".claude", "state", "settings-review.json")]),
        ...SK(
          lk().flatMap((t) => [
            n(t, "state", "device-mcp-consent.json"),
            n(t, "state", "device-mcp-snapshot.json"),
          ]),
        ),
        ...SK(lk().flatMap((t) => vfa.map((r) => n(t, r)))),
        ...SK(lk().flatMap((t) => [azr(t), Afa(t), Vhe(t)])),
      ];
    return Bi(
      [
        ...o.flatMap((t) => [
          ...Mqs(m(t)).flatMap((r) => [
            { literal: n(i(t), r), tail: "", place: r === m(t) },
            { literal: n(i(t), r), tail: ".*", place: !1 },
          ]),
          ...Dqs(m(t)).map((r) => ({ literal: i(t), tail: `/${r}`, place: !1 })),
        ]),
        ...SK([
          ...lk().flatMap((t) => [
            n(t, "backups"),
            BCn(t),
            CYe(t),
            ...(T() ? [n(t, "file-history")] : []),
            n(t, "state"),
            ...[],
          ]),
          n(f(), ".claude", "state", "served-calls"),
          ...(E() === "macos" ? [n(f(), "Library", "Keychains")] : []),
          ...(E() === "windows" ? w() : []),
        ]).map((t) => ({ literal: t, tail: "/**", place: !0 })),
        ...SK(lk().map((t) => VSd(t))).flatMap((t) => [
          ...Mqs("*.key").flatMap((r) => [
            { literal: t, tail: `/${r}`, place: r === "*.key" },
            { literal: t, tail: `/${r}.*`, place: !1 },
          ]),
          ...Dqs("*.key").map((r) => ({ literal: t, tail: `/${r}`, place: !1 })),
        ]),
        ...e.map((t) => ({ literal: t, tail: "/claude-resume-*", place: !0 })),
        ...(E() === "macos"
          ? SK(["/var/folders"]).map((t) => ({
              literal: t,
              tail: "/*/*/*/claude-resume-*",
              place: !0,
            }))
          : []),
        ...(RMe()
          ? e.flatMap((t) => [
              { literal: t, tail: `/${h}*/.claude/**`, place: !0 },
              { literal: t, tail: `/${h}*/*/claude-resume-*`, place: !0 },
            ])
          : []),
      ],
      ({ literal: t, tail: r, place: l }) => `${t}\x00${r}\x00${l}`,
    );
  }, _),
  SNt = Io(() => y(D()), _),
  GWo = Io(() => {
    let e = D().filter((t) => t.place),
      o = e.filter((t) => t.tail === "/**").map((t) => `${t.literal}${F}`);
    return y(e.filter((t) => !o.some((r) => t.literal.startsWith(r))));
  }, _);
function y(e) {
  return Bi(
    e.map(({ literal: o, tail: t }) => ({ literal: o, tail: t })),
    ({ literal: o, tail: t }) => `${o}\x00${t}`,
  );
}
function w() {
  let { local: e, roaming: o } = G();
  return C([
    ...e.flatMap((t) => [n(t, "Microsoft", "Credentials"), n(t, "Microsoft", "Vault")]),
    ...o.flatMap((t) => [
      n(t, "Microsoft", "Credentials"),
      n(t, "Microsoft", "Vault"),
      n(t, "Microsoft", "Protect"),
    ]),
  ]);
}
function G() {
  return {
    local: C(
      [d("LOCALAPPDATA"), n(f(), "AppData", "Local")].filter((e) => e !== void 0 && e !== ""),
    ),
    roaming: C(
      [d("APPDATA"), n(f(), "AppData", "Roaming")].filter((e) => e !== void 0 && e !== ""),
    ),
  };
}
function d(e) {
  let o = Wc();
  return o !== void 0 ? o[e] : s[e];
}
function v() {
  let e = C(
    [H(), s.TMPDIR, ...(RMe() ? [d("TMPDIR")] : []), "/tmp", "/var/tmp"]
      .filter((o) => o !== void 0 && N(o))
      .map(L),
  );
  return RMe() ? C(e.map((o) => (m(i(o)).startsWith(h) ? i(i(o)) : o))) : e;
}
var h = "cc-tenant-";
function Mqs(e) {
  return [e, `.${e}`, `#${e}#`, `.#${e}`].flatMap((o) => [o, `${o}~`]);
}
function Dqs(e) {
  let o = e.lastIndexOf("."),
    t = o === -1 ? e : e.slice(0, o),
    r = o === -1 ? "" : e.slice(o);
  return [
    ...["", ".", "#", ".#"].flatMap((l) => [
      `${l}${e}~*`,
      ...["BACKUP", "BASE", "LOCAL", "REMOTE"].map(
        (g) => `${l}${t}_${g}_*${r === "" ? "" : `${r}*`}`,
      ),
    ]),
    `#${e}#~*`,
  ];
}
function SK(e) {
  return C(e.flatMap((o) => [o, ...Xi(o)]));
}
function Tfa(e) {
  let o = E(),
    t = o === "linux" || o === "wsl",
    r = new Map();
  function l(a) {
    if (!r.has(a)) r.set(a, e.realpathIfExists(a));
    return r.get(a);
  }
  let g = new Map();
  function O(a, u) {
    let c = g.get(a);
    if (c === void 0) (c = e.namesIn(a) ?? []), g.set(a, c);
    let S = new RegExp(`^${Wo(u).replaceAll("\\*", "[^/]*")}$`);
    return c.filter((p) => S.test(p)).map((p) => n(a, p));
  }
  let M = new Set(SK(lk()).map(L)),
    x = new Set([...M, ...SK([f()]).map(L)]),
    R = new Set(
      SNt()
        .filter(({ tail: a }) => a === "/**")
        .flatMap(({ literal: a }) => [a, i(a)])
        .filter((a) => M.has(i(a))),
    );
  return C(
    SNt().flatMap(({ literal: a, tail: u }) => {
      let c = i(a),
        S = l(c) ?? (R.has(c) ? (((I) => I && n(I, m(c)))(l(i(c))) ?? void 0) : void 0);
      if (!S) return [];
      let p = n(S, m(a));
      if (u === "") return [l(p) ?? p];
      if (u === "/**") return [`${p}/`];
      let A = `${u.startsWith("/") && x.has(a) ? (l(a) ?? p) : p}${u}`;
      if (!t) return [A];
      let P = i(A);
      return O(l(P) ?? P, m(A));
    }),
  );
}
function UCn(e = SNt()) {
  return C(
    e.map(
      ({ literal: o, tail: t }) =>
        `${B(PAt(xj(o), { escapeGlobs: !0 }))}${t.endsWith("claude-resume-*") ? `${t}/**` : t}`,
    ),
  );
}
function AYe(e) {
  if (RMe()) return !1;
  return C([e, wR(Dt(e))]).some(k);
}
function k(e) {
  let o = Dt(e),
    t = o.includes("\\") ? o.replaceAll("\\", "/") : o;
  if (!j(SNt()).test(t)) return !1;
  return vl(e, W(UCn()), "read", "deny", { asSpelledOnly: !0 }) !== null;
}
var j = Io(
    (e) =>
      new RegExp(
        `^(?:${C(
          e.map(({ literal: o, tail: t }) =>
            (t === "" || t === ".*" ? i(o) : o).replaceAll("\\", "/"),
          ),
        )
          .map(Wo)
          .join("|")})`,
        "i",
      ),
  ),
  W = Io(
    (e) => ({
      ...Bd(),
      alwaysDenyRules: { hostCredential: e.map((o) => An({ toolName: xe, ruleContent: o })) },
    }),
    (e) => e.join("\x00"),
  );
function T() {
  return X(b, { safe: !0 });
}
function B(e) {
  return e === "" || e.startsWith("/") ? `/${e}` : e;
}
function L(e) {
  return e.replace(/[\\/]+$/, "") || e;
}
export { vfa, Efa, SNt, GWo, Mqs, Dqs, SK, Tfa, UCn, AYe };
