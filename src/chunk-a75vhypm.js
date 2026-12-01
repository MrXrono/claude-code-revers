// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te, Tl } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { _i, krn, EHa, Ykd, ZOe } from "/$bunfs/root/chunk-26kyw2j4.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { isDeepStrictEqual as S } from "util";
function Uoi(e) {
  return EHa(e) ?? [e];
}
async function ldo(e, r, n) {
  let s = Uoi(e);
  return krn(async () => {
    let a = [];
    for (let [c, o] of [...s.entries()].reverse()) {
      let u = !1;
      try {
        let { success: i, transient: l } = await o.mutate(
          (m) => {
            let f = w(r, m);
            return ((u = f !== m), f);
          },
          v(e, c, n),
        );
        a[c] = {
          name: o.name,
          result: l === void 0 ? { success: i } : { success: i, transient: l },
          changed: u,
        };
      } catch (i) {
        a[c] = { name: o.name, error: i };
      }
    }
    return a;
  });
}
async function Y7e(e, r, n, s) {
  let a = [];
  for (let [c, o] of Uoi(e).entries()) {
    let u = v(e, c, n),
      i;
    try {
      o.invalidateCache?.(s),
        (i = await (o.readAsyncStrict?.(u, {
          inaccessibleAs: "failure",
          unreadableFileAs: "failure",
          unparsableEntryAs: "failure",
        }) ?? o.readAsync(u)));
    } catch (l) {
      t(`[secureStorage] strict read of ${o.name} rejected: ${d(l)}`, { level: "warn" }), (i = _i);
    }
    if (i !== _i && i != null && !Oe(i)) i = _i;
    a.push({
      name: o.name,
      value: i === _i ? _i : r(Tl((o.osGuarded === !0 ? i : Ykd(i ?? null)) ?? {})),
    });
  }
  return a;
}
async function Qwd(e, r, n) {
  if (
    ZOe() === "keychain" &&
    !n((await e.readAsync()) ?? {}) &&
    (await e.readAsyncStrict?.(void 0, { inaccessibleAs: "failure" })) === _i
  )
    return { confirmed: !1, reason: "keychain_unreadable" };
  let s;
  try {
    s = (await ldo(e, r)).every((c) => !("error" in c) && c.result.success);
  } catch (a) {
    t(`[secureStorage] removal refused: ${d(a)}`, { level: "warn" }),
      (s = (await Y7e(e, n)).every((o) => o.value === !1));
  }
  return s ? { confirmed: !0 } : { confirmed: !1, reason: "credential_store_failed" };
}
function w(e, r) {
  if (!Oe(r) || Object.keys(r).length === 0) return r;
  let n = e(Tl(r));
  if (!Oe(n))
    throw new A(
      "removeFromEveryLeg: the remove function did not return a plain object (an async function returns a Promise). Nothing was written to this store.",
      "secure storage: a remove function did not return a plain object (caller bug, nothing written)",
    );
  let s = g(r),
    a = g(n),
    c = Object.keys(a).find((o) => !Object.hasOwn(s, o));
  if (c !== void 0)
    throw new A(
      `removeFromEveryLeg: the remove function added the key "${c}". It may only delete keys. Nothing was written to this store.`,
      "secure storage: a remove function added a key (caller bug, nothing written)",
    );
  if (!h(s, a))
    throw new A(
      "removeFromEveryLeg: the remove function added or changed a value. It may only delete keys. Nothing was written to this store.",
      "secure storage: a remove function added or changed a value (caller bug, nothing written)",
    );
  return S(a, s) ? r : a;
}
function h(e, r) {
  if (!Oe(e) || !Oe(r)) return S(e, r);
  return Object.keys(r).every((n) => Object.hasOwn(e, n) && h(e[n], r[n]));
}
function g(e) {
  return te(y(e));
}
function v(e, r, n) {
  return EHa(e) === void 0 || r > 0 ? n : void 0;
}
export { Uoi, ldo, Y7e, Qwd };
