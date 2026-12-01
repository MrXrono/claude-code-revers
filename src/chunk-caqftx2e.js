// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Gb } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { FFe, tW } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { join as g } from "path";
var p = "growth-test-",
  S = 4096,
  D = 32,
  E = 32,
  v = /^\d{4}-\d{2}-\d{2}$/;
function M(e) {
  return [
    e.getFullYear(),
    String(e.getMonth() + 1).padStart(2, "0"),
    String(e.getDate()).padStart(2, "0"),
  ].join("-");
}
function T(e, t, n) {
  let r = new Date(0);
  return (r.setUTCFullYear(e, t, n), Math.round(r.getTime() / 86400000));
}
function h(e, t) {
  let n = T(t.getFullYear(), t.getMonth(), t.getDate());
  return e.filter((r) => {
    let [s = 0, d = 1, o = 1] = r.split("-").map(Number),
      i = n - T(s, d - 1, o);
    return i < E && i >= -1;
  });
}
function m() {
  return Gb() || tW();
}
function k(e) {
  let t = te(e);
  if (
    typeof t !== "object" ||
    t === null ||
    !("days" in t) ||
    !Array.isArray(t.days) ||
    Object.keys(t).length !== 1
  )
    return;
  let n = [];
  for (let r of t.days) {
    if (typeof r !== "string" || !v.test(r)) return;
    n.push(r);
  }
  return n;
}
async function Xid(e, t) {
  return A(e, t, new Date());
}
async function A(e, t, n) {
  try {
    let r = La(),
      s = p + e;
    if (r === null || !Hr(s)) return;
    if (t) {
      let u = await t.readText([ut.state(s)]);
      if (!u.ok) return;
      let c = u.value.items[0];
      if (c === void 0) return;
      if (!c.found) return [];
      let f = k(c.value);
      return f === void 0 ? void 0 : h(f, n);
    }
    let d = g(r, "state", `${s}.json`),
      o = await Xn().lstat(d);
    if (o === void 0) return [];
    if (!o.isFile || o.isSymbolicLink) return;
    let i = await Xn().readTail(d, S, { noFollow: !0 });
    if (i.length >= S) return;
    let a = k(i.toString("utf8"));
    return a === void 0 ? void 0 : h(a, n);
  } catch (r) {
    return q(r) ? [] : void 0;
  }
}
async function Jid(e, t, n) {
  try {
    let r = La();
    if (r === null || !Hr(p + e) || t !== "payload" || !FFe(e) || m()) return;
    let s = new Date(),
      d = M(s);
    if (!v.test(d)) return;
    let o = p + e,
      i = g(r, "state");
    if (n) {
      if (!(await n.ensureScope({ namespace: "state" })).ok || m()) return;
    } else if ((await Xn().mkdir(i, 448), m())) return;
    let a;
    if (n) {
      let u = await n.updateText(
        ut.state(o),
        (c) => {
          try {
            let f = c === void 0 ? [] : k(c.value);
            if (f === void 0) return { skip: !0 };
            let l = [...h(f, s), d].slice(-D);
            return {
              write:
                y({ days: l }) +
                `
`,
              result: l,
            };
          } catch {
            return { skip: !0 };
          }
        },
        { mode: 384, publishDiscipline: "inPlace", acquireTimeoutMs: 300 },
      );
      if (!u.ok || !u.value.written || u.value.result === void 0) return;
      a = u.value.result;
    } else {
      let u = await A(e, void 0, s);
      if (u === void 0) return;
      a = [...u, d].slice(-D);
      let c = g(i, `${o}.json`),
        f = Xn();
      try {
        await f.delete(c);
      } catch (l) {
        if (!q(l)) throw l;
      }
      try {
        await f.writeExclusive(
          c,
          y({ days: a }) +
            `
`,
          384,
        );
      } catch (l) {
        if (b(l) !== "EEXIST") throw l;
      }
    }
    if (m()) {
      await w(n, r, void 0);
      return;
    }
    return a;
  } catch {
    return;
  }
}
async function oen(e) {
  try {
    let t = La();
    if (t === null || !m()) return;
    await w(e, t, void 0);
  } catch {}
}
async function Qid(e, t) {
  try {
    let n = La();
    if (n === null || e === null) return;
    await w(t, n, e.getTime());
  } catch {}
}
async function w(e, t, n) {
  if (e) {
    let o = [];
    await Tc(
      (i) => e.listEntries({ namespace: "state" }, { cursor: i, skipKeyStats: n === void 0 }),
      (i) => {
        for (let a of i)
          if (
            a.kind === "key" &&
            a.key.namespace === "state" &&
            a.key.id.startsWith(p) &&
            (n === void 0 || (a.mtimeMs !== void 0 && a.mtimeMs < n))
          )
            o.push(a.key.id);
      },
    );
    for (let i of o) await e.delete(ut.state(i));
    return;
  }
  let r = Xn(),
    s = g(t, "state"),
    d;
  try {
    d = await r.list(s);
  } catch {
    return;
  }
  for (let o of d) {
    if (!o.startsWith(p)) continue;
    let i = g(s, o);
    try {
      let a = await r.lstat(i);
      if (n !== void 0 && a !== void 0 && a.mtimeMs >= n) continue;
      await r.delete(i);
    } catch {}
  }
}
export { Xid, Jid, oen, Qid };
