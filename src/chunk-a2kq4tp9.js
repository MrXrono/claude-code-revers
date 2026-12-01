// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, x, I, Te, u, Ne, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { h_e } from "/$bunfs/root/chunk-km97xqf9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Hv, e1 } from "/$bunfs/root/chunk-we8hdwty.js";
import { fPo } from "/$bunfs/root/chunk-msk8y6m3.js";
import { ast } from "/$bunfs/root/chunk-p1rnvzex.js";
import { K1e } from "/$bunfs/root/chunk-8kvfnpmf.js";
import { eAe } from "/$bunfs/root/chunk-8nn2j44x.js";
import { gRt } from "/$bunfs/root/chunk-tvqwr1wf.js";
import { Pht, Sqn, iPo, KTl } from "/$bunfs/root/chunk-df938920.js";
import { QWi } from "/$bunfs/root/chunk-az2d84zr.js";
import { E2 } from "/$bunfs/root/chunk-d0qm1gnw.js";
import { dIt } from "/$bunfs/root/chunk-dsq13ze4.js";
import { gh } from "/$bunfs/root/chunk-n69ztfvn.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var s = f(() => o().min(1).max(K1e)),
  z = f(() => Ne({ paths: I(s()).min(1).max(Pht) })),
  y = f(() =>
    Ne({
      files: I(
        Ne({ path: s(), sha256: o().regex(gh), url: o().min(1).max(2048), headers: Te(o(), o()) }),
      )
        .min(1)
        .max(Pht),
    }),
  ),
  g = f(() => u({ [QWi]: T().int().min(1).max(KTl) })),
  p = f(() => u({ path: s(), code: o().max(64) })),
  H = f(() =>
    u({
      files: I(
        pt([
          u({
            path: s(),
            name: o().refine(dIt),
            size: T().int().min(0).max(Sqn),
            sha256: o().regex(gh),
          }),
          p(),
        ]),
      )
        .max(Pht)
        .refine((r) => r.reduce((e, t) => e + ("size" in t ? t.size : 0), 0) <= iPo),
    }),
  ),
  X = f(() => u({ files: I(pt([u({ path: s(), ok: x(!0) }), p()])).max(Pht) }));
async function KBd(r, e, t) {
  let { paths: n } = z().parse(r),
    i = Wor(n[0], t) ?? (await c(t, "").hash(n, e));
  return { summary: l("hashed", i), output: { files: i } };
}
async function VBd(r, e, t, n) {
  let { files: i } = y().parse(r),
    a =
      Wor(L(i, 0).path, t) ?? (await c(t, S(L(i, 0).url), g().safeParse(n).data?.[QWi]).put(i, e));
  return { summary: l("sent", a), output: { files: a } };
}
function Wor(r, { launchRules: e }) {
  let t = e1()
    ? "policy_pending"
    : e === eAe
      ? e
      : ast.every((n) => Hv(n.policy))
        ? E2()
        : "policy_denied";
  return t === void 0 ? void 0 : [{ path: r, code: t }];
}
function S(r) {
  return (
    ast
      .map((e) => e.uploadPathPrefix)
      .find((e) => URL.canParse(r) && new URL(r).pathname.startsWith(e)) ?? ""
  );
}
function c({ session: r, paths: e, launchRules: t, heldAtLaunch: n }, i, a) {
  let d = n ? [h_e] : [];
  return fPo({
    screen: async (h) => {
      let m = t === eAe ? void 0 : await gRt(h, r, e, t, d);
      return m === void 0 ? void 0 : { realPath: m };
    },
    maxFileBytes: Sqn,
    maxTotalBytes: iPo,
    uploadPathPrefix: i,
    putsAtOnce: a,
  });
}
function l(r, e) {
  let t = e.find((n) => n.code !== void 0);
  return t === void 0 ? `${e.length} ${r}` : `not ${r}: ${t.code}`;
}
export { KBd, VBd, Wor };
