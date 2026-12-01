// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, x, I, Te, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, ts, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { kne } from "/$bunfs/root/chunk-xzkd689e.js";
import { fre } from "/$bunfs/root/chunk-gy3w66hq.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { hostname as D } from "os";
import { dirname as T, join as z } from "path";
var v = 1,
  g = "device-mcp-snapshot",
  Hgi = 8,
  M = 128;
function Ngi(e) {
  return e.added.length > 0 || e.changed.length > 0;
}
var O = f(() =>
  u({
    version: x(v),
    hostname: o(),
    servers: Te(o(), pt([Te(o(), o()), x("declined")])),
    withheld: Te(o(), u({ added: I(o()), changed: I(o()) })),
  }),
);
function _(e) {
  let r = typeof e._meta === "object" && e._meta !== null ? e._meta : {};
  return Qe(
    ts({
      name: e.name,
      description: e.description,
      inputSchema: e.inputSchema,
      searchHint: r[kne.searchHint],
    }),
  );
}
function b(e) {
  return Object.fromEntries(e.map((r) => [r.name, _(r)]));
}
function j(e, r) {
  if (r === "declined") return { added: [], changed: [] };
  let i = Object.keys(e).filter((s) => !Object.hasOwn(r, s)),
    n = Object.keys(e).filter((s) => Object.hasOwn(r, s) && r[s] !== e[s]);
  if (i.length === 0 && n.length === 0) return;
  return { added: m(i), changed: m(n) };
}
function m(e) {
  return e.slice(0, Hgi).map((r) => r.slice(0, M));
}
function Fgi(e, r) {
  if (r === void 0) return e;
  return { servers: { ...r.servers, ...e.servers }, withheld: e.withheld };
}
function O8a(e, r) {
  let i = new Map(),
    n = { ...r.servers },
    s = !1;
  for (let [a, w] of e) {
    let h = b(w),
      l = Object.hasOwn(r.servers, a) ? r.servers[a] : void 0;
    if (l === void 0) {
      (n[a] = h), (s = !0);
      continue;
    }
    let S = j(h, l);
    if (S !== void 0) i.set(a, S);
  }
  let c = Object.fromEntries([...i].filter(([, a]) => Ngi(a)));
  return { withheld: i, next: { servers: n, withheld: c }, changed: s || ts(c) !== ts(r.withheld) };
}
function Err(e, r, i) {
  let n = { ...e.servers };
  for (let s of r)
    if (i === "accepted") delete n[s];
    else n[s] = "declined";
  return { servers: n, withheld: {} };
}
async function aQe(e) {
  let r = { servers: {}, withheld: {} },
    i;
  try {
    i = await e.readText();
  } catch (n) {
    return (t(`device-mcp snapshot: store unreadable (${d(n)})`, { level: "warn" }), "unreadable");
  }
  if (i === void 0) return r;
  try {
    let n = O().safeParse(te(i));
    return n.success && fre(n.data.hostname) === fre(e.hostname())
      ? { servers: n.data.servers, withheld: n.data.withheld }
      : r;
  } catch {
    return r;
  }
}
async function Edn(e, r) {
  try {
    return (
      await r.writeText(
        y(
          { version: v, hostname: fre(r.hostname()), servers: e.servers, withheld: e.withheld },
          null,
          2,
        ) +
          `
`,
      ),
      !0
    );
  } catch (i) {
    return (t(`device-mcp snapshot: not saved (${d(i)})`, { level: "warn" }), !1);
  }
}
function p() {
  return z(ot(), "state", `${g}.json`);
}
function I8a() {
  return `delete ${Ms(p())} to reset every server's baseline`;
}
function lQe(e) {
  let r = ae() && e !== void 0 ? e : void 0,
    i = ut.state(g);
  return {
    readText: async () => {
      if (r) {
        let n = await r.readText([i]);
        if (!n.ok) throw Error("device-mcp snapshot read failed");
        let s = n.value.items[0];
        return s.found ? s.value : void 0;
      }
      try {
        return await Xn().read(p());
      } catch (n) {
        if (q(n)) return;
        throw n;
      }
    },
    writeText: async (n) => {
      if (r) {
        if (!(await r.write(i, n, { mode: 384 })).ok)
          throw Error("device-mcp snapshot write failed");
        return;
      }
      let s = p();
      await Xn().mkdir(T(s), 448), await Xn().atomicWrite(s, n, 384);
    },
    hostname: D,
  };
}
export { Hgi, Ngi, Fgi, O8a, Err, aQe, Edn, I8a, lQe };
