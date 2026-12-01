// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { QGi } from "/$bunfs/root/chunk-2721cnsf.js";
import { cIt } from "/$bunfs/root/chunk-4np4qzbm.js";
import { mq } from "/$bunfs/root/chunk-hmbsxxpm.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { createHash as w } from "crypto";
var k = "anthropic.ccr.client_event.v1",
  exs = "claude-code-jcs@1";
function txs(r) {
  let n = [],
    o = [],
    i = (e) => {
      if (e === null || typeof e === "boolean" || typeof e === "string") n.push(ts(e));
      else if (typeof e === "number") {
        if (!Number.isFinite(e)) throw Error("canonicalJson: non-finite number");
        n.push(String(e));
      } else if (Array.isArray(e))
        n.push("["), o.push({ values: Array.from(e, (s) => (s === void 0 ? null : s)), next: 0 });
      else if (typeof e === "object") {
        let s = e,
          f = Object.keys(s)
            .filter((l) => s[l] !== void 0)
            .sort();
        n.push("{"), o.push({ names: f, values: f.map((l) => s[l]), next: 0 });
      } else throw Error("canonicalJson: a value with no JSON form");
    };
  i(r);
  while (o.length > 0) {
    let e = sl(o);
    if (e.next === e.values.length) {
      n.push(e.names ? "}" : "]"), o.pop();
      continue;
    }
    if (e.next > 0) n.push(",");
    if (e.names) n.push(`${ts(e.names[e.next])}:`);
    let s = e.values[e.next];
    (e.next += 1), i(s);
  }
  return n.join("");
}
function E(r, n) {
  let { uuid: o, type: i, ...e } = n,
    s = w("sha256").update(txs(e), "utf8").digest();
  return Buffer.concat([
    Buffer.from(k, "utf8"),
    g,
    Buffer.from(r, "utf8"),
    g,
    Buffer.from(o, "utf8"),
    g,
    Buffer.from(i, "utf8"),
    g,
    s,
  ]);
}
var g = Buffer.from([0]);
function _Ar(r, n) {
  let o = cIt + r,
    i = !1;
  return {
    noteSignFailure: () => {
      if (i) return !1;
      return ((i = !0), !0);
    },
    sign: async (e, s) => ({
      kid: o,
      signature: (await n.sign(E(e, s))).toString("base64"),
      jcs_lib: exs,
    }),
  };
}
async function P({ accountUuid: r, boundDeviceUuid: n, credentials: o, held: i }) {
  return y(await h6t(r, o, v(i?.rowPk, n) ? i : void 0), n);
}
async function nKd(r, n) {
  let o = await mq(n).catch(() => {
    return;
  });
  if (o?.status !== "resolved") return;
  let i = await h6t(o.accountUuid, n),
    e,
    s = 0,
    f = 0,
    l = (a, u) => {
      let p = ++s;
      a.then(
        (S) => {
          if (p > f) (f = p), (e = u(S));
        },
        () => {},
      );
    };
  return (
    l(r, (a) => (a === void 0 ? void 0 : y(i, a))),
    i.status === "loaded"
      ? {
          sign: async (a, u) => e?.sign(a, u),
          noteSignFailure: () => e?.noteSignFailure() ?? !1,
          rebind: (a) => l(a, (u) => (u !== void 0 && v(i.rowPk, u) ? (e ?? y(i, u)) : void 0)),
        }
      : void 0
  );
}
async function nxs(r, n, o) {
  let i = await mq(n).catch(() => {
    return;
  });
  return i?.status === "resolved"
    ? P({ accountUuid: i.accountUuid, boundDeviceUuid: r, credentials: n, held: o })
    : void 0;
}
async function qGi(r, n) {
  let o = await mq(n).catch(() => {
    return;
  });
  if (o?.status !== "resolved") return;
  let i = await h6t(o.accountUuid, n);
  if (i.status !== "loaded" || !v(i.rowPk, r)) return;
  return (c("client_event_signer"), _Ar(i.rowPk, i.key));
}
async function h6t(r, n, o) {
  if (o?.accountUuid === r) return { status: "loaded", rowPk: o.rowPk, key: o.key };
  try {
    let i = await QGi(r, n);
    return i === void 0
      ? { status: "no_device_key" }
      : { status: "loaded", rowPk: i.rowPk, key: i.key };
  } catch (i) {
    return (
      t(`[clientEventSigner] could not load the device key: ${d(i)}`), { status: "load_failed" }
    );
  }
}
function v(r, n) {
  return r === n.toLowerCase();
}
function y(r, n) {
  switch (r.status) {
    case "no_device_key":
    case "load_failed":
      m("client_event_signer", r.status);
      return;
    case "loaded":
      if (!v(r.rowPk, n)) {
        m("client_event_signer", "bound_elsewhere");
        return;
      }
      return (c("client_event_signer"), _Ar(r.rowPk, r.key));
  }
}
export { exs, txs, _Ar, nKd, nxs, qGi, h6t };
