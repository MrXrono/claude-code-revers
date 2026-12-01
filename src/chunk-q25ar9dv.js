// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { sxd, Qct, UZ } from "/$bunfs/root/chunk-804jst39.js";
import { aXe, Xg } from "/$bunfs/root/chunk-td9w3nc8.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
var bsi = ["AWS_PROFILE", "AWS_REGION"],
  m = null;
function tEd(e) {
  m = e;
}
function jrn() {
  return m?.() ?? {};
}
function S(e) {
  return bsi.some((n) => n === e);
}
function FZr(e) {
  return S(e) ? jrn()[e] : void 0;
}
function hae(e) {
  return jrn()[e] ?? s[e];
}
async function dco(e) {
  let n = eU();
  if (Object.keys(n).length === 0) return {};
  let r = e.split(" "),
    [i, o] = await Promise.all([
      import("/$bunfs/root/chunk-4axqeqf7.js").then((m) => Et(m.default, 1)),
      import("/$bunfs/root/chunk-37hwe06s.js").then((m) => Et(m.default, 1)),
    ]),
    u = i.loadConfig ?? i.default?.loadConfig,
    f = o.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS ? o : o.default,
    [g, c, O] = await Promise.all([
      u(
        {
          environmentVariableSelector: (a) =>
            a[["AWS_ENDPOINT_URL", ...r.map((p) => p.toUpperCase())].join("_")] ||
            a.AWS_ENDPOINT_URL ||
            void 0,
          configFileSelector: (a, p) =>
            (a.services !== void 0 &&
              p?.[`services.${a.services}`]?.[
                `${r.map((h) => h.toLowerCase()).join("_")}.endpoint_url`
              ]) ||
            a.endpoint_url ||
            void 0,
          default: void 0,
        },
        n,
      )().catch(() => {
        return;
      }),
      u(f.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, n)().catch(() => {
        return;
      }),
      u(f.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, n)().catch(() => {
        return;
      }),
    ]);
  return {
    ...(g && { endpoint: g }),
    ...(c !== void 0 && { useFipsEndpoint: c }),
    ...(O !== void 0 && { useDualstackEndpoint: O }),
  };
}
function nXo(e, n) {
  if (n.endpoint === void 0 && Object.keys(eU()).length > 0)
    e.serviceConfiguredEndpoint = () => Promise.resolve(void 0);
}
async function Wrn() {
  let { useFipsEndpoint: e, useDualstackEndpoint: n } = await dco("STS");
  return {
    ...(e !== void 0 && { useFipsEndpoint: e }),
    ...(n !== void 0 && { useDualstackEndpoint: n }),
  };
}
function eU() {
  let e = jrn().AWS_PROFILE;
  return e === void 0 ? {} : { profile: e };
}
function $0n(e) {
  {
    let n = [];
    for (let [r, i] of Object.entries(jrn())) if (i !== void 0) n.push([r, i]);
    if (n.length > 0) {
      let r = n.map(([i]) => [i, process.env[i]]);
      for (let [i, o] of n) process.env[i] = o;
      try {
        return e();
      } finally {
        for (let [i, o] of r)
          if (o === void 0) delete process.env[i];
          else process.env[i] = o;
      }
    }
  }
  return e();
}
var l = se({ isOpen: !1 }, (e) => {
  e.isOpen = !1;
});
function ksi(e) {
  let n = l.isOpen;
  l.isOpen = !0;
  try {
    return e();
  } finally {
    l.isOpen = n;
  }
}
function nEd() {
  return l.isOpen;
}
var v = null;
function oEd(e) {
  v = e;
}
function E() {
  return v?.() ?? {};
}
function NS(e, n) {
  if (Qct().length === 0) return e();
  try {
    sxd(E());
  } catch (r) {
    t(
      `managed settings' env could not be read, so no variable a person's plugin wrote is read as the organization's: ${d(r)}`,
      { level: "error" },
    );
  }
  return UZ(e, n);
}
function aO(e, n = {}) {
  return NS(
    () =>
      Xg(n.withoutConnectionValues !== !0 ? () => ksi(() => $0n(e)) : e, n.keepsRepositoryValue),
    n.keepsWrite,
  );
}
function cco(e, n) {
  let r = new Set([...aXe(), ...Qct()]),
    i = n ? e.filter((u) => r.has(u)) : [],
    o = `Missing environment variables: ${e.join(", ")}`;
  return i.length === 0
    ? o
    : `${o}. Withheld because your organization manages this start: ${i.join(", ")}. Project settings env and other plugins don't reach it. Set them in managed settings env, ~/.claude/settings.json or the shell you start Claude Code from.`;
}
export { bsi, tEd, jrn, FZr, hae, dco, nXo, Wrn, eU, $0n, ksi, nEd, oEd, NS, aO, cco };
