// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { mkdir as v, readFile as P } from "fs/promises";
import { dirname as S } from "path";
function S_t(e, f, c) {
  let { defaultValue: s, mode: T, ensureDir: a = !1, indent: p, trailingNewline: w = !1 } = c;
  function u() {
    return b(s) ? s() : s;
  }
  async function m() {
    let n;
    try {
      n = await P(e, "utf8");
    } catch (i) {
      if (q(i)) return u();
      throw i;
    }
    let r;
    try {
      r = te(n);
    } catch (i) {
      return (t(`jsonStore: ${e} is not valid JSON: ${i}`, { level: "warn" }), u());
    }
    let o = f().safeParse(r);
    if (!o.success)
      return (
        t(`jsonStore: ${e} failed schema validation: ${o.error.message}`, { level: "warn" }), u()
      );
    return o.data;
  }
  async function d(n) {
    if (a !== !1) await v(S(e), { recursive: !0, mode: a === !0 ? void 0 : a.mode });
    let r =
      y(n, null, p) +
      (w
        ? `
`
        : "");
    await Po(e, r, T);
  }
  let l = Promise.resolve();
  function g(n) {
    let r = l.then(async () => {
      let o = n(await m());
      return (await d(o), o);
    });
    return (
      (l = r.then(
        () => {
          return;
        },
        () => {
          return;
        },
      )),
      r
    );
  }
  return {
    path() {
      return e;
    },
    read: m,
    write: d,
    update: g,
  };
}
function b(e) {
  return typeof e === "function";
}
export { S_t };
