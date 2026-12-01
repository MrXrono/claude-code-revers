// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zw } from "/$bunfs/root/chunk-dbp7h2th.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { eP, yV, sfe, h_e } from "/$bunfs/root/chunk-km97xqf9.js";
import { vl, y4 } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { nKs } from "/$bunfs/root/chunk-0mx68xqb.js";
import { V1e } from "/$bunfs/root/chunk-dv2z4mbg.js";
import { u3 } from "/$bunfs/root/chunk-0g10ny0e.js";
import { constants as l } from "fs";
import { access as c, lstat as f, realpath as i } from "fs/promises";
var m = [h_e, { product: eP, attach: yV }];
function MGi(e) {
  return d(e)?.product;
}
function d(e) {
  return m.find((n) => e.startsWith(`${n.product}/`));
}
async function p() {
  return (
    await Promise.all(
      [h_e.attach, h_e.product].map((e) =>
        c(e, l.W_OK).then(
          () => !1,
          (n) => b(n) !== "ENOENT",
        ),
      ),
    )
  ).includes(!0);
}
async function T(e) {
  let [n, o, t, r] = await Promise.all([
    f(eP).catch((a) => (b(a) === "ENOENT" ? void 0 : "unknown")),
    i(eP).catch(() => {
      return;
    }),
    i(yV).catch(() => {
      return;
    }),
    nKs(e),
  ]);
  if (n === "unknown") return !0;
  return n?.isSymbolicLink() ? o === void 0 || o !== t : r.some((a) => a.path === eP);
}
async function O(e, n) {
  let [o, t] = await Promise.all(
    [e, n].map((r) =>
      i(r).catch(() => {
        return;
      }),
    ),
  );
  return o !== void 0 && t !== void 0 && o !== `${t}/${e.slice(n.length + 1)}`;
}
async function oAr(e, n) {
  let o = d(e);
  if (o === void 0 || Zw(n) || n.restricted === !0) return;
  let t = e.slice(o.product.length + 1),
    r = V1e(t),
    a = (s) => [e, `${o.attach}/${t}`].some((u) => vl(u, n, "read", s) !== null);
  if (
    r === "dot_name" ||
    r === "instruction_file" ||
    r === "unsafe_name" ||
    (await O(e, o.product)) ||
    (await u3(e, e, { readable: !0, secretStores: !0 })) !== void 0 ||
    a("deny") ||
    a("ask") ||
    y4(n)
  )
    return "no_copy";
  return n.mode === "bypassPermissions" ||
    r !== void 0 ||
    a("allow") ||
    (o.product === sfe ? await p() : await T(n))
    ? void 0
    : "sendable";
}
export { MGi, oAr };
