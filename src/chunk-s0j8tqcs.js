// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wR } from "/$bunfs/root/chunk-8e8ebty4.js";
import {
  $1o,
  jla,
  Wla,
  PAn,
  Xq,
  uKs,
  fKs,
  lYe,
  zla,
  VSt,
  Vla,
  nQn,
  pKs,
  Cbe,
  B1o,
  Rbe,
  xbe,
  qla,
  Yla,
  mXt,
  mK,
  Kjr,
  TN,
  IAn,
} from "/$bunfs/root/chunk-vxqrhcwk.js";
import { Wo, qe, Cp } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { ZZ } from "/$bunfs/root/chunk-mf6byc4a.js";
import { kXo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { CNe } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { GWo } from "/$bunfs/root/chunk-jmttc0gz.js";
import { Iyr, Myr } from "/$bunfs/root/chunk-y4d3pndw.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { isAbsolute as X } from "path";
var B = /(?:^|\/)\.?anthropic\/credentials\//i;
function _(t) {
  let r = t.search(B);
  return r !== -1 && /\.json/i.test(t.slice(r));
}
var D = new RegExp(
    `(?:^|/)(?:\\.claude(?:${ZZ.map(Wo).join("|")})\\.json|\\.claude/${Wo(CNe)})(?:\\.[^/ ]*)?$`,
    "i",
  ),
  W = /^[\x00-\x7f]*$/;
function Y(t) {
  let r = t.lastIndexOf("/") + 1,
    c = t.slice(r);
  return Cbe(c).some((n) => D.test(`${t.slice(0, r)}${n}`));
}
function R(t) {
  if (W.test(t) && !/\.claude/i.test(t)) return !1;
  let r = t.split(/[\\/]/);
  if (r.some((n) => n.length > Xq)) return !1;
  let c = r.map((n) => Aa(n)).join("/");
  return D.test(c) || Y(c);
}
var z = String.raw`(.*(token|auth|secrets?|passwords?|passwd|passphrases?|cookies?|creds|credential|jwt|bearer)|(.*[-_. ])?key|.*(api|private|secret|access|signing|encryption|master)[-_. ]?keys?)(\.(json|txt|ya?ml|toml|ini|cfg|conf|env|properties|xml|csv|jwt))?`,
  G = new RegExp(
    String.raw`^[#.]*(\.env(\..*)?|env(\.(local|dev|development|prod|production|staging|test))?|envrc|.*\.(pem|key|p12|pfx|p8|ppk|keystore|jks)|.*_(rsa|dsa|ecdsa|ed25519)(_sk(_rk(_.*)?)?)?|.*credentials.*|device-keys\.json.*|history\.jsonl(\..*)?|\.[0-9a-f]{16}\.tmp|terraform\.tfvars(\.json)?|netrc|npmrc|pypirc|deploykey|kubeconfig(\.(ya?ml|json))?|claude\.json|` +
      z +
      String.raw`)(` +
      $1o +
      String.raw`|#)*$`,
    "is",
  ),
  E = [...jla.map((t) => [t]), ...Wla],
  P = E.filter(([t, r]) => t !== ".claude" || r !== "settings.json"),
  V = Math.max(...E.map((t) => t.length)),
  q = /^[\x00-\x7f]*$/;
function A(t) {
  return t.slice(0, 1) + qe(t.slice(1), ".");
}
var J = new RegExp(
  C([...E.map(([t]) => A(t ?? "")), ...mXt.map(([, t]) => A(t))])
    .map(Wo)
    .join("|"),
);
function K(t) {
  if (t.length > Xq) return !0;
  let r = Rbe(t);
  if (r === null) return !0;
  let c = [...IAn(t).map((n) => n(B1o(t))), t.toLowerCase()].map((n) => Cbe(n));
  return (
    G.test(t) ||
    c.some((n) => n.length > PAn) ||
    C([...c.flat(), ...r.map((n) => n.toLowerCase())]).some(
      (n) => G.test(n) || (Yla(n) && t !== ".mcp.json") || Kjr(n),
    )
  );
}
function PMi(t) {
  let r = Io((e) => lYe(e)),
    c = t.split(Vla()).filter((e) => e !== ""),
    n = [...c, "x"].join("/"),
    T = Rbe(n),
    S = [n, ...(T ?? [])].map((e) => e.split("/").slice(0, -1)),
    u = S.map((e) => e.map((s) => r(s))),
    g = `${/^[a-z]:/i.test(t) ? "" : "/"}${c.map((e) => `${e}/`).join("")}`,
    L = T !== null && X(t) && !xbe(`${g}x`);
  if (u.some((e) => E.some((s) => nQn(e, s))) || (L && uKs(`${g}x`))) return () => !0;
  let b = wR(`/${c.join("/")}`)
      .split("/")
      .slice(1),
    I = L
      ? GWo().flatMap(({ literal: e, tail: s }) => {
          let i = e
              .split(/[\\/]/)
              .filter((l) => l !== "")
              .map((l) => l.toLowerCase()),
            p = s
              .toLowerCase()
              .split(/[*?[\]/]/)
              .find((l) => l !== "");
          return [...S, b]
            .filter((l) =>
              l
                .slice(0, i.length)
                .every((m, f) => m.toLowerCase() === i[f] || r(m).includes(i[f] ?? "")),
            )
            .map((l) => A(i[l.length] ?? p ?? ""));
        })
      : [],
    w = I.length === 0 ? null : new RegExp(C(I).map(Wo).join("|")),
    y = u.some((e) => fKs([...e, ["config"]])),
    O = u.flatMap((e) =>
      Array.from({ length: V - 1 }, (s, i) => e.slice(-(i + 1))).filter((s) =>
        E.some((i) => i.length > s.length && nQn(s, i.slice(0, s.length))),
      ),
    ),
    j = C(u.flatMap((e) => mXt.map(([s]) => s).filter((s) => e.at(-1)?.includes(s)))),
    M = O.length === 0 && j.length === 0,
    v = C([
      g,
      ...u.flatMap((e) =>
        (e.at(-1) ?? []).flatMap((s) => (e.at(-2) ?? [""]).map((i) => `/${i}/${s}/`)),
      ),
    ]),
    k = C(
      u.flatMap((e, s) =>
        e.flatMap((i, p) =>
          (e[p - 1] ?? []).flatMap((l) =>
            i
              .filter((m) => _(`/${l}/${m}/x.json`))
              .map(
                (m) =>
                  `/${l}/${m}/${(S[s] ?? [])
                    .slice(p + 1)
                    .map((f) => `${f}/`)
                    .join("")}`,
              ),
          ),
        ),
      ),
    );
  return (e) => {
    if (xbe(e)) return !0;
    if (Iyr(e) || Myr(e) || _(`${g}${e}`)) return !0;
    let s = e.toLowerCase(),
      i = q.test(e),
      p = [e, ...qla(e)],
      l = p.flatMap(VSt),
      m = [...p, ...l];
    if (
      m.some(
        (o) =>
          R(o) || v.some((a) => R(`${a}${o}`) || _(`${a}${o}`)) || k.some((a) => _(`${a}${o}`)),
      )
    )
      return !0;
    let f = l.map((o) => `/${Cp(o, "/")}`);
    if (
      C(
        m.map(
          (o) =>
            o
              .split("/")
              .filter((a) => a !== "")
              .at(-1) ?? "",
        ),
      ).some(
        (o) =>
          K(o) ||
          (o === ".mcp.json" && !e.endsWith(o)) ||
          zla(o).some((a) => Kjr(a) || (y && kXo.includes(a))),
      ) ||
      f.some((o) => o.endsWith("/.mcp.json")) ||
      (w !== null && (!i || w.test(s)) && p.some((o) => uKs(`${g}${o}`)))
    )
      return !0;
    let x = s.indexOf(".git"),
      F = x === -1 ? -1 : s.indexOf("/", x);
    if (M && i && !J.test(s) && (F === -1 || !s.includes("config", F))) return !1;
    let H =
        `/${g}${e}`.endsWith("/.claude/settings.json") &&
        !f.some((o) => o.endsWith("/.claude/settings.json"))
          ? P
          : E,
      h = Rbe(e);
    return (
      h === null ||
      ["", ...j.map((o) => `${o}/`)].some((o) => p.some((a) => mK(`${o}${a}`))) ||
      C([...m, ...h]).some((o) => {
        let a = o
          .split("/")
          .filter((d) => d !== "")
          .map((d, N, U) => (N === U.length - 1 ? zla(d) : r(d)));
        return (
          a.some((d) => d.length > PAn) ||
          TN(o) ||
          fKs(a) ||
          [[], ...O].some((d) => H.some((N) => nQn([...d, ...a], N)) || pKs([...d, ...a]))
        );
      })
    );
  };
}
export { PMi };
