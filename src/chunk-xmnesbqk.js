// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { SMe } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, b, Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { Ho, dA } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { randomUUID as F } from "crypto";
import { constants as g } from "fs";
import {
  lstat as H,
  mkdir as c,
  open as u,
  readlink as I,
  realpath as L,
  rename as P,
  rmdir as O,
  stat as D,
} from "fs/promises";
import { basename as _, dirname as h, join as p } from "path";
var w = dA | g.O_DIRECTORY | g.O_NOFOLLOW | Ho;
function d(n) {
  return `/proc/self/fd/${n.fd}`;
}
async function E(n) {
  return (await n.stat()).uid === process.getuid?.();
}
async function lB(n, r) {
  let t = [],
    e = n;
  for (let s = 0; s < r; s++) t.unshift(_(e)), (e = h(e));
  let o,
    i = e;
  try {
    if (((o = await u(e, w)), (i = void 0), (await L(d(o))) !== e)) return "behind_a_link";
    if (r === 0 && !(await E(o))) return "not_owned";
    for (let l of t) {
      (i = p(d(o), l)),
        await c(i, { mode: 448 }).catch((f) => {
          if (b(f) !== "EEXIST") throw f;
        });
      let y = await u(i, w);
      if (((i = void 0), await o.close(), (o = y), !(await E(o)))) return "not_owned";
    }
    let s = o;
    return ((o = void 0), { at: d(s), release: () => s.close() });
  } catch (s) {
    let l = b(s);
    if (l === "ENOENT" && i === e) return r === 0 ? "absent" : "no_parent";
    if (i !== void 0 && (l === "ENOTDIR" || l === "ELOOP"))
      return (await H(i).then(
        (f) => f.isSymbolicLink(),
        () => !1,
      ))
        ? "a_link"
        : "not_a_directory";
    return Zo(s) ?? "unknown";
  } finally {
    await o?.close();
  }
}
async function w4l(n, r) {
  let t = p(n, r);
  await c(t, { mode: 448 });
  let e = await u(t, w);
  if (
    !(await Promise.all([e.stat(), D(n)]).then(
      ([i, s]) => i.uid === s.uid,
      () => !1,
    ))
  )
    throw (await e.close(), Error("the new folder has another owner than the folder it is in"));
  return { at: d(e), release: () => e.close() };
}
async function f7t(n) {
  let r = p(n.at, `.probe-${F()}`),
    t = `${r}-moved`,
    e;
  try {
    await c(r, { mode: 448 }), (e = await u(r, w)), await P(r, t);
    let o = await I(d(e)).catch(() => ""),
      i = await D(d(e)).catch(() => {
        return;
      });
    return (_(o) === _(t) && i?.ino === (await e.stat()).ino) || "holds_do_not_follow";
  } catch (o) {
    return Zo(o) ?? "unknown";
  } finally {
    await e?.close(), await Promise.allSettled([O(r), O(t)]);
  }
}
async function z0e(n) {
  let r = SMe();
  if (r === null || h(n) !== r)
    return (await c(n, { recursive: !0, mode: 448 }), { at: n, release: async () => {} });
  let t = await lB(n, 2);
  if (t === "no_parent") {
    if (
      await c(h(r), { mode: 493 }).then(
        () => !0,
        () => !1,
      )
    )
      J("warn", "attachments_in_user_data", { state: "parent_made_again" }),
        a("bridge_attachment_user_data_root", "parent_made_again");
    t = await lB(n, 2);
  }
  if (typeof t === "string")
    throw (
      J("warn", "attachments_in_user_data", { state: "write_refused", reason: t }),
      m("bridge_attachment_user_data_root", t),
      new A(
        `nothing was saved: the attachments folder cannot be used (${t})`,
        "nothing was saved: the attachments folder cannot be used",
      )
    );
  return t;
}
export { lB, w4l, f7t, z0e };
