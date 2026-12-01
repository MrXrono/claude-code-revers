// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, B } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { S, Us, F2e, Oyd, v7, jL, IBt, fue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { tF, Ul, gb, X2e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { oT, Spa, ice, Hxe } from "/$bunfs/root/chunk-bky4p69x.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var M = 16,
  Y = 64;
function P(e, n) {
  if (e.startedAt !== n.startedAt) return e.startedAt < n.startedAt;
  let s = e.procStart ?? "",
    i = n.procStart ?? "";
  if (s !== i) return s < i;
  return e.pid < n.pid;
}
function L(e, n, s) {
  return n.filter(
    (i) => i.pid !== s && i.name !== void 0 && i.procStart !== void 0 && Us(i.name) === e,
  );
}
function E(e) {
  return new Set(e.flatMap((n) => (n.name === void 0 ? [] : [Us(n.name)])));
}
function D(e, n, s = F2e) {
  let i = (r) => `${ne(e, tF - r.length - 1)}-${r}`;
  for (let r = 0; r < M; r++) {
    let u = i(s());
    if (!n.has(Us(u))) return u;
  }
  for (let r = 2; ; r++) {
    let u = i(`${s()}-${r}`);
    if (!n.has(Us(u))) return u;
  }
}
function O(e) {
  let { desiredName: n, self: s, live: i, moment: r, slug: u } = e,
    l = e.suffixBase ?? n,
    g = Us(n);
  if (!g) return { kind: "keep" };
  let p = L(g, i, s.pid),
    o =
      r === "rename"
        ? p
        : r === "startup"
          ? p.filter((a) => P(a, s))
          : p.filter((a) =>
              P(
                { ...a, startedAt: a.nameSince ?? a.startedAt },
                { ...s, startedAt: s.nameSince ?? s.startedAt },
              ),
            );
  if (o.length === 0) return { kind: "keep" };
  return { kind: "yield", newName: D(l, E(i), u), holders: o };
}
class A {
  correspondents = new Map();
  senderMode = null;
  userTypedName = void 0;
  hasAdopter = !1;
  lastYield = void 0;
  yielded = ze();
  pendingYield = void 0;
  noteCorrespondent(e, n, s) {
    if (!e || gb(e).scheme !== "uds") return;
    if (
      (this.correspondents.delete(e),
      this.correspondents.set(e, { pid: n, procStart: s }),
      this.correspondents.size > Y)
    ) {
      let i = this.correspondents.keys().next().value;
      if (i !== void 0) this.correspondents.delete(i);
    }
  }
  announceYield(e, n) {
    (this.pendingYield = [e, n]), this.yielded.emit(e, n);
  }
  reset() {
    this.correspondents.clear(),
      (this.lastYield = void 0),
      this.yielded.clear(),
      (this.pendingYield = void 0),
      (this.senderMode = null),
      (this.userTypedName = void 0),
      (this.hasAdopter = !1);
  }
}
var I = new W(() => new A());
function hN() {
  return I.of(F().host);
}
function zQi() {
  let e = jL();
  return e !== void 0 &&
    (e.source === "user" || e.source === "collision") &&
    hN().userTypedName === e.name
    ? e.name
    : void 0;
}
function KQi(e, n, s) {
  hN().noteCorrespondent(e, n, s);
}
function z1s() {
  let e = hN(),
    n = e.pendingYield;
  return ((e.pendingYield = void 0), n);
}
var k = { whenRegistered: IBt, listLive: ice };
function C() {
  return S("tengu_session_name_uniqueness", !0);
}
async function CFo(e, n, s = k, i = e) {
  if (!C()) return { name: e, yielded: !1 };
  if (((i = RFo(i) ?? i), !(await s.whenRegistered()))) return { name: e, yielded: !1 };
  try {
    let r = B(),
      u = (await s.listLive()).filter((a) => a.pid === process.pid || a.sessionId !== r),
      l = u.find((a) => a.pid === process.pid);
    if (!l) return { name: e, yielded: !1 };
    let g = O({ desiredName: e, self: l, live: u, moment: n, slug: s.slug, suffixBase: i });
    if (g.kind === "keep") return { name: e, yielded: !1 };
    let p = U(e, l),
      o = Ul(p !== void 0 && Us(p) !== Us(e) ? p : g.newName) || g.newName;
    return (
      t(
        `[session-name] "${e}" is held by live pid ${g.holders[0]?.pid}; this session takes "${o}"`,
        { level: "info" },
      ),
      c("session_name_collision"),
      (hN().lastYield = { base: Us(i), name: o }),
      { name: o, yielded: !0 }
    );
  } catch (r) {
    return (
      t(`[session-name] uniqueness check failed, keeping "${e}": ${d(r)}`, { level: "warn" }),
      m("session_name_collision", "check_failed"),
      { name: e, yielded: !1 }
    );
  }
}
function U(e, n) {
  let s = D8t(e, n.name);
  if (s !== void 0) return s;
  let i = n.name,
    r = i === void 0 ? void 0 : T(i);
  if (i === void 0 || r === void 0) return;
  let u = RFo(e) ?? e,
    l = ne(u, tF - r.suffix.length - 1);
  return r.base.toLowerCase() === l.toLowerCase() ? i : void 0;
}
function T(e) {
  let n = /-([a-z]+-[a-z]+)(-\d{1,4})?$/i.exec(e);
  if (n?.[1] === void 0 || !Oyd(n[1].toLowerCase())) return;
  let s = e.slice(0, e.length - n[0].length);
  return s.length > 0 ? { base: s, suffix: n[0].slice(1) } : void 0;
}
function D8t(e, n) {
  if (!C()) return;
  let s = hN().lastYield,
    i = RFo(e) ?? e;
  return s !== void 0 && n !== void 0 && Us(s.name) === Us(n) && s.base === Us(i) ? n : void 0;
}
function x(e) {
  let n = jL();
  return n !== void 0 && Us(n.name) === Us(e);
}
function RFo(e) {
  return T(e)?.base;
}
var z = 3000;
function R(e) {
  setTimeout(e, z).unref();
}
async function VQi(e) {
  let { sessionNameArg: n, interactive: s, writeName: i, onRenamed: r, deps: u } = e,
    l = e.scheduleRecheck ?? R;
  if (n && s) hN().userTypedName = n;
  if (n) await i(n, e.sessionNameArgSource ?? "user");
  let g = jL();
  if (!s || !g || g.source === "derived") return;
  let p = async (o, a, h = o) => {
    if (a && !x(o)) return;
    let f = await CFo(o, a ? "recheck" : "startup", u, h);
    if (!x(o)) return;
    if (!f.yielded) {
      if (!a) l(() => void p(o, !0));
      return;
    }
    if (hN().userTypedName === o) hN().userTypedName = f.name;
    if ((await i(f.name, "collision"), r?.(f.name, o), hN().announceYield(f.name, o), !a))
      l(() => void p(f.name, !0, o));
  };
  await p(g.name, !1);
}
function cNr(e) {
  let { name: n, onYield: s, deps: i } = e,
    r = e.suffixBase ?? n;
  (e.scheduleRecheck ?? R)(() => {
    (async () => {
      if (!x(n)) return;
      let l = await CFo(n, "recheck", i, r);
      if (!l.yielded || !x(n)) return;
      if (hN().userTypedName === n) hN().userTypedName = l.name;
      await s(l.name, n);
    })();
  });
}
function K1s(e, n, s) {
  let i = jL();
  if (i === void 0 || i.source === "derived" || i.source === "auto") return;
  if (i.source === "collision" && D8t(e?.name ?? n, i.name) !== void 0) return;
  let r = Us(i.name);
  if ((e !== void 0 && r === Us(e.name)) || r === Us(n) || r === Us(s)) return;
  return i;
}
async function c0e(e, n, s = {}) {
  let i = s.deps ?? k,
    r = e ? Ul(e) : "";
  if (!r) return;
  let u = v7(),
    l = u.adoptions,
    g = ++u.restores,
    p = () => u.adoptions === l && (!s.yieldToLaterRestore || u.restores === g);
  if (!(await i.whenRegistered()) || !p()) return;
  if (s.keepLaunchName && jL()?.givenAtLaunch) return;
  if (s.autoOnly) {
    await fue(r, n, "auto");
    return;
  }
  let o = jL();
  if (o !== void 0 && o.source !== "auto" && o.source !== "derived" && Us(o.name) === Us(r)) return;
  let a = await CFo(r, "rename", i);
  if (!p() || K1s(o, r, a.name)) return;
  let h = jL();
  if (
    s.source === "auto" &&
    h !== void 0 &&
    h.source !== "derived" &&
    (h.name !== o?.name || h.source !== o.source)
  )
    return;
  let f = s.source === "auto" ? "auto" : "collision",
    y = async (v, N) => {
      if (f === "auto" && jL()?.source !== "auto") return;
      await fue(v, n, f), hN().announceYield(v, N);
    };
  if (!a.yielded) {
    await fue(r, n, s.source), cNr({ name: r, deps: i, onYield: y });
    return;
  }
  if ((await fue(a.name, n, f), hN().userTypedName === r)) hN().userTypedName = a.name;
  if ((cNr({ name: a.name, suffixBase: r, deps: i, onYield: y }), a.name === o?.name)) return;
  hN().announceYield(a.name, r);
}
async function qQi(e, n, s, i, r = Spa, u = k.listLive) {
  if (!C() || !yl() || hN().correspondents.size === 0) return;
  let l = Hxe(),
    [g, p, o] = [e, n, s].map(Ul),
    a = `This session was renamed from "${g}" to "${p}" ("${o}" is held by another live session on this machine). Address this one as "${p}" from now on.`,
    h;
  try {
    h = new Map((await u(i)).map((f) => [f.pid, f.sock]));
  } catch (f) {
    t(`[session-name] rename notice skipped: registry unreadable (${b(f) ?? d(f)})`);
    return;
  }
  await Promise.all(
    [...hN().correspondents].map(async ([f, { pid: y, procStart: v }]) => {
      let { scheme: N, target: w } = gb(f);
      if (N !== "uds" || !w || (l !== void 0 && X2e(w, l)) || h.get(y) !== w) return;
      try {
        await r(w, a, i, p, void 0, void 0, hN().senderMode?.(), {
          trackReceipts: !1,
          expectPeerPid: y,
          ...(v !== void 0 && { expectPeerProcStart: v }),
        });
      } catch (_) {
        t(`[session-name] rename notice to ${oT(f)} failed: ${b(_) ?? "send error"}`);
      }
    }),
  );
}
export { hN, zQi, KQi, z1s, CFo, D8t, RFo, VQi, cNr, K1s, c0e, qQi };
