// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { HJe, Ktr } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { nCt, XZ, Vae } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { ZFe } from "/$bunfs/root/chunk-1qref4py.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Un, Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Re, so, QK, qt, Bb, ZB } from "/$bunfs/root/chunk-262h6c8g.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { open as S } from "fs/promises";
import { isAbsolute as O } from "path";
var _ = new Set(XZ),
  D = new Set([
    ...Vae,
    ...XZ.filter(
      (e) =>
        e !== "_CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL" &&
        !e.startsWith("CLAUDE_CODE_ARTIFACT") &&
        !nCt(e),
    ),
    "CLAUDE_CODE_SKIP_VERTEX_AUTH",
  ]),
  R = f(() => {
    let e = ZB([so(), Re()]).pipe(QK.number());
    return qt({
      env: Bb(Re()),
      expiresAt: e.nullable().default(null),
      pid: so().int(),
      procStart: e,
    });
  }),
  T = 2000,
  p = new Set(),
  l = null;
function ckn() {
  return s.CLAUDE_CODE_HOST_AUTH_ENV_VAR || "ANTHROPIC_AUTH_TOKEN";
}
function kWe() {
  return !!HJe() && (!(Un() && Sa()) || s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST);
}
async function m() {
  let e = s.CLAUDE_CODE_HOST_CREDS_FILE;
  if (!e || !O(e)) return null;
  let r;
  try {
    r = await S(e, "r");
    let o = await r.stat();
    if (o.size > 65536) return null;
    if (E() !== "windows") {
      if ((o.mode & 63) !== 0 || o.uid !== process.getuid?.())
        return (
          t("ignoring CLAUDE_CODE_HOST_CREDS_FILE with group/other-readable mode or wrong owner", {
            level: "warn",
          }),
          null
        );
    }
    let a = await r.readFile({ encoding: "utf8" }),
      n = R().safeParse(te(a));
    if (!n.success || !Number.isFinite(n.data.procStart)) return null;
    let i = n.data;
    if (!Oc(i.pid)) return null;
    let c = await ZFe(i.pid);
    if (c !== null && Math.abs(i.procStart - c) > T) return null;
    if (i.expiresAt !== null && i.expiresAt < Date.now()) return null;
    let u = {};
    for (let [h, g] of Object.entries(i.env)) if (D.has(h)) u[h] = g;
    return { ...i, env: u, readOnce: !o.isFile() };
  } catch (o) {
    if (!q(o)) t(`readHostCredsFile failed: ${d(o)}`, { level: "warn" });
    return null;
  } finally {
    await r?.close().catch(() => {});
  }
}
async function C0r() {
  if (HJe() || l) return;
  if (!s.CLAUDE_CODE_HOST_CREDS_FILE || !Le(s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST)) return;
  let e = await m();
  if (e) {
    let r = new Map(),
      o = {},
      a = !0;
    for (let [n, i] of Object.entries(e.env))
      if (_.has(n)) a = C(r, n, i) && a;
      else o[n] = i;
    if (((l = r), a)) A(o);
    else
      t(
        "host-creds seed: taking no credential from a file that names an endpoint which the launch env holds blank (the provider's own address)",
        { level: "warn" },
      );
    if (e.readOnce) return;
  } else
    t(
      `CLAUDE_CODE_HOST_CREDS_FILE is set (${s.CLAUDE_CODE_HOST_CREDS_FILE}) but no usable host credentials were read`,
      { level: "warn" },
    );
  Ktr(async () => {
    let r = await m();
    if (!r) throw Error("host-creds file re-read failed (missing/stale/expired)");
    let o = {};
    for (let [n, i] of Object.entries(r.env))
      if (!_.has(n)) o[n] = i;
      else if (l && l.get(n) !== i)
        throw (
          t(`host-creds refresh rejected: endpoint changed (${n})`, { level: "warn" }),
          Error("host-creds refresh rejected: endpoint changed")
        );
    let a = ckn();
    if (p.has(a) && !o[a]) throw Error("host-creds refresh dropped the bearer key");
    if (!l) {
      let n = new Map(),
        i = !0;
      for (let [c, u] of Object.entries(r.env)) if (_.has(c)) i = C(n, c, u) && i;
      if (((l = n), !i))
        throw Error(
          "host-creds refresh rejected: the file names an endpoint which the launch env holds blank",
        );
    }
    return (A(o), { authToken: o[a] ?? null });
  });
}
function C(e, r, o) {
  let a = process.env[r],
    n = s.CLAUDE_CODE_HOST_AUTH_ASK_AT_START ? (a ?? "") : a || void 0;
  if (n !== void 0 && n !== o)
    return (
      t(`host-creds seed: keeping the launch env's ${r}; the file names a different endpoint`, {
        level: "warn",
      }),
      e.set(r, n),
      n !== ""
    );
  return ((process.env[r] = o), e.set(r, o), !0);
}
function A(e) {
  for (let r of p) if (!(r in e)) delete process.env[r];
  Object.assign(process.env, e), (p = new Set(Object.keys(e)));
}
export { ckn, kWe, C0r };
