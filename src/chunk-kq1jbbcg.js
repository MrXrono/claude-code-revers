// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { b, q, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { iJt, lJt, dJt, xN, Mxe, cJt, xYe, f$, m3, Dxe } from "/$bunfs/root/chunk-spf5v72s.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { q8, t0e, zyt, n8t } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { tdt, H7e, Yve } from "/$bunfs/root/chunk-1qref4py.js";
import { ab, ag } from "/$bunfs/root/chunk-jmaqhfds.js";
import { HJ } from "/$bunfs/root/chunk-f73k5mwa.js";
import { O_ } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
async function D2t(t, e) {
  return (await zyt(t, e).catch(() => null)) === "absent" ? "absent" : "unreadable";
}
function L2t(t, e) {
  l("tengu_bg_restart_without_saved_state", { trigger: p(t), reason: p(e) });
}
var v = new Set([1000, 1002, 1003, 1004, 1006, 2004, 2031]),
  B = /\x1b\[\?([\d;]+)([hl])/g,
  M = 16;
function L_o() {
  let t = new Set(),
    e = "";
  return {
    feed(o, r) {
      let n = e ? e + o : o,
        c = 0,
        u = !1;
      for (let g of n.matchAll(B)) {
        let k = g[2] === "h";
        for (let x of L(g, 1).split(";")) {
          let a = Number(x);
          if (v.has(a) && t.has(a) !== k) {
            if (k) t.add(a), r?.(a);
            else t.delete(a);
            u = !0;
          }
        }
        c = g.index + g[0].length;
      }
      let f = n.slice(Math.max(c, n.length - M)),
        w = f.lastIndexOf("\x1B");
      return ((e = w >= 0 && /^\x1b(\[(\?[\d;]*)?)?$/.test(f.slice(w)) ? f.slice(w) : ""), u);
    },
    seed(o) {
      for (let r of o) if (v.has(r)) t.add(r);
    },
    snapshot() {
      return [...t];
    },
  };
}
import { lstat as D, unlink as O } from "fs/promises";
function Tfs(t) {
  return ut.daemon(["host-managed", t]);
}
function H_o(t) {
  return (
    (Le(t?.CLAUDE_CODE_USE_GATEWAY)
      ? `gateway
`
      : "") +
    (Le(t?.CLAUDE_CODE_HOST_GATEWAY_LINEAGE)
      ? `lineage
`
      : "")
  );
}
function hQa(t) {
  let e = new Set(t.split(/\r?\n/));
  return { gateway: e.has("gateway"), lineage: e.has("lineage") };
}
var R = { namespace: "daemon", relPath: ["host-managed"] };
async function hlr(t) {
  let e = await t.ensureScope(R);
  if (!e.ok) throw h(Error("host tombstone folder not made", { cause: e.error }), e.error);
}
async function glr(t, e, o) {
  let r = await t.write(Tfs(e), o, { publishDiscipline: "inPlace" });
  if (!r.ok) throw h(Error("host tombstone write failed", { cause: r.error }), r.error);
}
async function N_o(t, e) {
  await t.delete(Tfs(e)).catch(() => {});
}
function h(t, e) {
  let o = O_(e);
  return Object.assign(t, o !== void 0 ? { code: o } : {});
}
function Afs(t) {
  return ut.daemon(["gateway-routed", t]);
}
var K = { namespace: "daemon", relPath: ["gateway-routed"] };
async function gQa(t, e) {
  let o = await t.ensureScope(K),
    r = o.ok ? await t.write(Afs(e), "", { precondition: { type: "ifAbsent" } }) : o;
  if (!r.ok && r.error.code !== "AlreadyExists")
    throw h(Error("gateway mark write failed", { cause: r.error }), r.error);
}
async function Gwi(t, e) {
  await t.delete(Afs(e)).catch(() => {});
}
async function F_o(t, e) {
  if (ae() && t !== void 0) await Gwi(t, e);
  else await O(lJt(e)).catch(() => {});
}
var I = new Set(["EMFILE", "ENFILE", "EBUSY", "EPERM", "EAGAIN"]);
async function P1n(t, e = !0) {
  try {
    return (await D(lJt(t)), "set");
  } catch (o) {
    if (dn(o)) return "absent";
    let r = b(o) ?? "error";
    if (e && I.has(r)) return (await G(50), P1n(t, !1));
    return r;
  }
}
import { lstat as N, unlink as y } from "fs/promises";
import { connect as _ } from "net";
import { basename as P, join as T } from "path";
async function Cfs(t, e) {
  if (e.launch.mode !== "exec" || !t) return null;
  try {
    let o = await kp(Dxe(t), 8192);
    if (o == null) return null;
    let r = JSON.parse(o),
      n = De(r) ? r : null;
    if (typeof n?.code !== "number") return null;
    let c =
        rd(typeof n.tail === "string" ? n.tail : "")
          .replace(
            /\r\n?/g,
            `
`,
          )
          .split(`
`)
          .findLast((g) => g.trim())
          ?.trim() ?? "",
      u = ag(Ys(c), ab);
    if (n.code === 0) return { state: "done", detail: u || "(no output)", code: 0 };
    let f = typeof n.signal === "string" ? n.signal : void 0;
    if (f === "SIGINT" || f === "SIGQUIT")
      return { state: "stopped", detail: "stopped", code: n.code };
    let w = f ? `${f} (${n.code})` : `exit ${n.code}`;
    return { state: "crashed", detail: u ? `${w} \u2014 ${u}` : w, signal: f, code: n.code };
  } catch {
    return null;
  }
}
async function zwi(t = {}, e) {
  return ps("daemon_bg_reap_all", async () => {
    let o = await q8({ silent: !0 }, e),
      r = new Map();
    for (let [a, s] of Object.entries(o.workers))
      r.set(a, {
        pid: s.pid,
        procStart: s.procStart,
        ptySock: s.ptySock,
        dispatch: s.dispatch,
        replPid: s.replPid,
        replProcStart: s.replProcStart,
      });
    let n = E() === "windows",
      [c, u] = n ? [cJt(), ".pid"] : [dJt(), ".sock"],
      f = n && e ? await Kwi(e) : await iJt(c),
      w = new Set(f.filter((a) => a.endsWith(u)));
    for (let a of f) {
      if (!a.endsWith(u)) {
        if (!n) {
          let d = [".err", ".late", ".exec-exit", ".err.read"].find((S) => a.endsWith(`.sock${S}`));
          if (d && !w.has(a.slice(0, -d.length))) {
            let S = a.slice(0, -`.sock${d}`.length);
            if (!(d === ".exec-exit" && r.has(S))) await y(T(c, a)).catch(() => {});
          }
        }
        continue;
      }
      let s = a.slice(0, -u.length);
      if (r.has(s)) continue;
      let m = n ? Number((e ? await Vwi(e, s) : await kp(xYe(s), $_o)) ?? "0") : 0;
      r.set(s, { pid: m, ptySock: xN(s) });
    }
    if (!n) {
      let a = new Set();
      for (let m of r.values()) if (m.ptySock) a.add(m.ptySock);
      let s = await iJt(Mxe());
      for (let m of s) {
        if (!m.endsWith(".pty.sock")) continue;
        let d = T(Mxe(), m);
        if (a.has(d)) continue;
        r.set(`spare:${m}`, { pid: 0, ptySock: d });
      }
    }
    let g = 0,
      k = new Set(),
      x = setInterval(() => {}, 60000);
    if (
      (await Promise.all(
        Array.from(r.entries()).map(async ([a, s]) => {
          let m = s.dispatch ? await Cfs(s.ptySock, s.dispatch) : null;
          if (s.ptySock && (await H2t(s.ptySock, e))) g++;
          else if (s.pid) {
            let d = await qwi(s.pid, s.procStart),
              S = d !== "unverified" && (await H7e(s.replPid, s.replProcStart));
            switch (d) {
              case "killed":
                g++;
                break;
              case "unverified":
                k.add(a);
                return;
              case "gone":
              case "foreign":
                if (S) g++;
                break;
              default:
            }
          }
          if (!a.startsWith("spare:")) {
            let d = { state: "stopped", detail: "stopped" },
              S = m?.state === "done" ? m : t.supervisorKilledAll ? d : (m ?? d);
            if ((await n8t(a, S.state, S.detail, void 0, e), n && e))
              await e.delete(ut.daemon(["pty-pids", P(Dxe(s.ptySock ?? xN(a)))])).catch(() => {});
            else await y(Dxe(s.ptySock ?? xN(a))).catch(() => {});
          }
          if (n)
            if (e) await F(e, a);
            else {
              await y(xYe(a)).catch(() => {});
              let d = f$(xN(a));
              await y(d).catch(() => {}),
                await y(`${d}.read`).catch(() => {}),
                await y(m3(xN(a))).catch(() => {});
            }
        }),
      ).finally(() => clearInterval(x)),
      r.size > 0)
    )
      await t0e((a) => {
        for (let s of r.keys()) if (!k.has(s)) delete a.workers[s];
      }, e).catch(i);
    return { reaped: g, kept: k.size };
  });
}
async function Kwi(t) {
  let e = [],
    o;
  do {
    let r = await t
      .listEntries(
        { namespace: "daemon", relPath: ["pty-pids"] },
        { cursor: o, skipKeyStats: !0, skipScopeStats: !0 },
      )
      .catch(() => {
        return;
      });
    if (r === void 0 || !r.ok) return [];
    for (let n of r.value.items)
      if (n.kind === "key" && n.key.namespace === "daemon") {
        let c = n.key.relPath.at(-1);
        if (c !== void 0 && n.key.relPath.length === 2 && Hr(c)) e.push(c);
      }
    o = r.value.cursor;
  } while (o !== void 0);
  return e;
}
var $_o = 4096;
async function C(t) {
  try {
    let e = await N(xYe(t));
    return !e.isFile() || e.size > $_o;
  } catch (e) {
    return !q(e);
  }
}
async function Vwi(t, e) {
  if (await C(e)) return null;
  let o = await t
    .readText([{ key: ut.daemon(["pty-pids", `${e}.pid`]), offset: 0, length: $_o + 1 }])
    .catch(() => {
      return;
    });
  if (o === void 0 || !o.ok) return null;
  let r = o.value.items[0];
  if (!r.found || r.totalBytes > $_o) return null;
  return r.value;
}
async function F(t, e) {
  await t.delete(ut.daemon(["pty-pids", `${e}.pid`])).catch(() => {}), await A(t, xN(e));
}
async function A(t, e) {
  let o = f$(e);
  for (let r of [P(o), `${P(o)}.read`, P(m3(e))])
    await t.delete(ut.daemon(["pty-pids", r])).catch(() => {});
}
function H2t(t, e) {
  return new Promise((o) => {
    let r = !1,
      n = (u) => {
        if (r) return;
        (r = !0), o(u);
      },
      c = _(t);
    c.unref(),
      c.setTimeout(2000, () => {
        c.destroy(), n(!1);
      }),
      c.on("error", () => {
        y(t).catch(() => {});
        let u = f$(t);
        if (e && E() === "windows") A(e, t).catch(() => {});
        else y(u).catch(() => {}), y(`${u}.read`).catch(() => {}), y(m3(t)).catch(() => {});
        n(!1);
      }),
      c.once("connect", () => {
        c.resume(), c.write(HJ({ t: "kill", sig: "SIGTERM" }));
      }),
      c.once("close", () => n(!0));
  });
}
function ylr(t) {
  return new Promise((e) => {
    let o = !1,
      r = (c) => {
        if (o) return;
        (o = !0), e(c);
      },
      n = _(t);
    n.unref(),
      n.setTimeout(250, () => {
        n.destroy(), r(!1);
      }),
      n.on("error", () => r(!1)),
      n.once("connect", () => {
        n.end(HJ({ t: "pong" })), r(!0);
      });
  });
}
async function qwi(t, e) {
  try {
    process.kill(t, 0);
  } catch (r) {
    if (b(r) !== "ESRCH") return "foreign";
    return tdt([-t, t], e) ? "killed" : "gone";
  }
  if (e === void 0) return "foreign";
  let o = await Yve(t);
  if (o === void 0) return "unverified";
  if (o !== e) return "foreign";
  return tdt([-t, t], e) ? "killed" : "gone";
}
export {
  D2t,
  L2t,
  L_o,
  Tfs,
  H_o,
  hQa,
  hlr,
  glr,
  N_o,
  Afs,
  gQa,
  Gwi,
  F_o,
  P1n,
  Cfs,
  zwi,
  Kwi,
  $_o,
  Vwi,
  H2t,
  ylr,
  qwi,
};
