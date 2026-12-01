// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr, Em } from "/$bunfs/root/chunk-cvwep0y9.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Us, POe, oXr, Znn, eon, OBt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { GEe } from "/$bunfs/root/chunk-km97xqf9.js";
import { qlt, X2e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Mf } from "/$bunfs/root/chunk-dkyakv15.js";
import { oIs, aIo, vbn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Dn } from "/$bunfs/root/chunk-vtkgx540.js";
import { ew } from "/$bunfs/root/chunk-1vq6jg09.js";
import { yl, mge } from "/$bunfs/root/chunk-59ea3dz5.js";
import {
  YLt,
  hvn,
  d0e,
  P8t,
  J2,
  e9,
  Rde,
  gvn,
  dNr,
  TFo,
  AFo,
  n7n,
  M8t,
} from "/$bunfs/root/chunk-x1s1f3cm.js";
import {
  oNr,
  pvn,
  SFo,
  rNr,
  Z9n,
  sNr,
  e7n,
  mvn,
  iNr,
  qLt,
  UQi,
  d3e,
} from "/$bunfs/root/chunk-j2eckxh2.js";
import { nT } from "/$bunfs/root/chunk-h783r0rr.js";
import { Md } from "/$bunfs/root/chunk-9tghngef.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
async function WVt(e, n, o, i, r, l) {
  let d = [e, n, o, i, r, l],
    f = Date.now(),
    u = await me(...d);
  if (
    u.kind !== "not-found" ||
    !mge() ||
    typeof o !== "string" ||
    TFo(n, e9(n)?.name) ||
    u.cloudUnavailable ||
    u.bridgeUnavailable
  )
    return u;
  function g() {
    return UQi(e) || aIo(e)?.recent === !1;
  }
  function k() {
    return U([d3e(e), aIo(e)], (I) => I !== void 0);
  }
  let y = k(),
    v = iNr.of(e).rereadAfterMiss;
  if (g() && Math.abs(Date.now() - v.at) >= v.wait) {
    v.at = Date.now();
    let I = qLt(e, l, "recent");
    v.done = ue(
      Promise.all([
        I,
        aIo(e)?.recent === !1 &&
          SFo(e, l).then(async (_) => {
            let { sessions: S, unavailable: L } = await I;
            if (!_.failed && !mvn(L)) Z9n(e, _, e7n(_.rows, S));
          }),
      ]),
      ce,
    );
  } else if (v.at < f - ce) return u;
  if ((await v.done, (v.wait = g() ? _e : oNr), g() || k() < y)) return u;
  let P = await me(...d);
  return P.kind === "cloud-session" ||
    (P.kind === "ambiguous" && !P.cloudUnavailable && !P.bridgeUnavailable)
    ? P
    : u;
}
var ce = 2000,
  _e = 60000;
async function me(e, n, o, i, r, l) {
  await pvn({ refresh: !0, credentials: l });
  let d = Us(n),
    f = Mf(i.teamContext),
    u = null;
  if (TFo(n, e9(n)?.name)) return { kind: "not-found", closest: [] };
  if (typeof o === "string") {
    if (n === ew) return { kind: "main" };
    let b = i.teamContext?.teammates ?? {},
      w = Object.entries(b).find(([, R]) => R.name === n),
      B = Em(n) ?? Em(d),
      h = w || B ? void 0 : i.agentNameRegistry.get(n),
      x = B ?? h;
    if (x) return ee(i, x, n);
    if (w)
      return {
        kind: "mailbox",
        recipientName: n,
        memberAgentId: w[0],
        memberIdentitySource: "team-context",
      };
    let te = e9(n);
    if (f) {
      if (n === Md) return { kind: "mailbox", recipientName: n };
      if (((u = await nT(f, r)), te === null && u !== null)) {
        let R = P8t(u, d0e(i)).find((p) => p.name === n);
        if (R !== void 0)
          return {
            kind: "mailbox",
            recipientName: n,
            memberAgentId: R.agentId,
            memberIdentitySource: "roster",
          };
      }
    }
    let Me = d0e(i),
      Z = Object.entries(b).find(
        ([R, p]) => (hvn({ name: p.name, agentId: R }, Me) || !YLt(p.name)) && Us(p.name) === d,
      );
    if (Z !== void 0)
      return {
        kind: "mailbox",
        recipientName: Z[1].name,
        memberAgentId: Z[0],
        memberIdentitySource: "team-context",
      };
    for (let [R, p] of i.agentNameRegistry) if (!YLt(R) && Us(R) === d) return ee(i, p, R);
    let j = te;
    if (j) {
      let [R, p] = await Promise.all([oIs(), qLt(e, l)]),
        F = R.sessions,
        G = await fe(e, i.sendMessagePins, Us(j.name), p, d, aIo(e), l),
        { rows: V, unavailable: we } = G,
        T = Rde(i, { teamFile: u, sessions: F, cloud: p.sessions, bridge: V }),
        E = Us(j.name),
        re = (A, J, Ae, Ne) => {
          let W = z(A, i);
          return W.kind === "local-session" || W.kind === "cloud-session"
            ? {
                ...W,
                ...ie(
                  W,
                  E,
                  J,
                  {
                    socksMirroredRemotely: he(F, p, Ae),
                    searchTruncated: p.truncated === !0 || Ne,
                  },
                  i.sendMessagePins,
                ),
              }
            : W;
        },
        oe = be(T, E, j.ref);
      if (oe) return re(oe, T, V, G.truncated);
      let ae = we,
        le = G.truncated;
      if (V === void 0) {
        let A = await Q(e, p, d, l);
        if (((ae = A.unavailable), (le = A.truncated), A.rows.length > 0)) {
          T = Rde(i, { teamFile: u, sessions: F, cloud: p.sessions, bridge: A.rows });
          let J = be(T, E, j.ref);
          if (J) return re(J, T, A.rows, A.truncated);
        }
      }
      return {
        ...H(E, T),
        ...ve(E, F, T, i.sendMessagePins),
        ...ye(p, ae, R.unavailable, { remoteTruncated: le }),
        ...N(i.sendMessagePins, [E], n7n(F)),
      };
    }
  }
  if (typeof o !== "string") {
    if (o.type === "shutdown_response") return { kind: "mailbox", recipientName: n };
    if (n !== Md && J2(n))
      return H(Us(n), Rde(i, { teamFile: null, sessions: [] }), (h) => h.kind === "teammate");
    if (!f) return { kind: "mailbox", recipientName: n };
    if (n === Md) return { kind: "mailbox", recipientName: n };
    let b = Object.entries(i.teamContext?.teammates ?? {}).filter(
        ([h, x]) => hvn({ name: x.name, agentId: h }, d0e(i)) || !YLt(x.name),
      ),
      w = b.find(([, h]) => h.name === n);
    if (w)
      return {
        kind: "mailbox",
        recipientName: n,
        memberAgentId: w[0],
        memberIdentitySource: "team-context",
      };
    if (((u = await nT(f, r)), e9(n) === null && u !== null)) {
      let h = P8t(u, d0e(i)).find((x) => x.name === n);
      if (h !== void 0)
        return {
          kind: "mailbox",
          recipientName: n,
          memberAgentId: h.agentId,
          memberIdentitySource: "roster",
        };
    }
    let B = b.find(([, h]) => Us(h.name) === d);
    if (B !== void 0)
      return {
        kind: "mailbox",
        recipientName: B[1].name,
        memberAgentId: B[0],
        memberIdentitySource: "team-context",
      };
    if (e9(n) === null && u !== null) {
      let h = dNr(P8t(u, d0e(i)), n);
      if (h !== void 0)
        return {
          kind: "mailbox",
          recipientName: h.name,
          displayName: n,
          memberAgentId: h.agentId,
          memberIdentitySource: "roster",
        };
    }
    if (u === null) return { kind: "mailbox", recipientName: n };
    return H(d, Rde(i, { teamFile: u, sessions: [] }), (h) => h.kind === "teammate");
  }
  if (f && u === null) {
    if (J2(n)) return H(d, Rde(i, { teamFile: u, sessions: [] }));
    return { kind: "mailbox", recipientName: n };
  }
  let g = await oIs(),
    k = g.sessions,
    y = O(i.sendMessagePins, d),
    v =
      y !== "cloud" &&
      y !== "remote-control" &&
      Rde(i, { teamFile: null, sessions: k })
        .byName.get(d)
        ?.filter((b) => b.kind === "session"),
    P = await qLt(
      e,
      l,
      !v || v.length === 0
        ? void 0
        : y === "local" && v.some((b) => ne(i.sendMessagePins[d], b))
          ? "repeat-send"
          : "first-send",
    ),
    I =
      v && v.length > 0 && s.CLAUDE_CODE_REMOTE !== !0
        ? {
            ...P,
            sessions: P.sessions.filter(
              (b) => !b.offline || Us(b.title || "untitled") !== d || M8t(k, b.id),
            ),
          }
        : P,
    _ = await fe(e, i.sendMessagePins, d, I, d, aIo(e), l),
    { rows: S, unavailable: L, truncated: X } = _,
    se = n7n(k),
    Y = () => ({
      cloudUnavailable: Ie(I.unavailable),
      cloudOff: I.unavailable === "gate_off",
      withheldPinId:
        y === "cloud" ? I.withheldIds?.find((b) => b === i.sendMessagePins[d].id) : void 0,
      bridgeUnavailable: L,
      localClaimedRemoteBodies: se,
      bridgeSettled: S !== void 0,
      localUnavailable: g.unavailable,
      socksMirroredRemotely: he(k, I, S),
      searchTruncated: I.truncated === !0 || X,
    }),
    M = Rde(i, { teamFile: u, sessions: k, cloud: I.sessions, bridge: S }),
    D = M.byName.get(d)?.length === 1 ? na(M.byName, d)[0] : void 0,
    Se =
      D !== void 0 &&
      y !== void 0 &&
      Object.hasOwn(i.sendMessagePins, d) &&
      ne(i.sendMessagePins[d], D),
    Ce =
      D !== void 0 && (D.kind === "session" || D.kind === "cloud-session") && y !== "agent" && !Se;
  if (S === void 0 && Ce) {
    let b = await Q(e, I, d, l);
    (S = b.rows),
      (L = b.unavailable),
      (X = b.truncated),
      (M = Rde(i, { teamFile: u, sessions: k, cloud: I.sessions, bridge: b.rows }));
  }
  let de = ge(M, d, n, i, Y());
  if (de) return de;
  if (S === void 0) {
    let b = await Q(e, I, d, l);
    if (((S = b.rows), (L = b.unavailable), (X = b.truncated), b.rows.length > 0)) {
      M = Rde(i, { teamFile: u, sessions: k, cloud: I.sessions, bridge: b.rows });
      let w = ge(M, d, n, i, Y());
      if (w) return w;
    }
  }
  return (
    Le(M, d, i, Y()) ?? {
      ...H(d, M),
      ...ve(d, k, M, i.sendMessagePins),
      ...ye(I, L, g.unavailable, { remoteTruncated: X }),
      ...N(i.sendMessagePins, [d], se),
    }
  );
}
function xe(e, n, o) {
  let i = O(e, n);
  if (i !== "cloud" && i !== "remote-control") return;
  let r = e[n];
  return o.has(Bn(r.id)) ? r.name : void 0;
}
function Ue(e, n) {
  let o = n[0];
  if (o === void 0 || o.length < 3) return n;
  let i = Object.keys(e).filter((r) => r !== o && r.startsWith(o) && !n.includes(r));
  return i.length === 0 ? n : [...n, ...i];
}
function N(e, n, o) {
  for (let i of Ue(e, n)) {
    let r = xe(e, i, o);
    if (r !== void 0) return { pinnedIdentityClaimedLocally: r };
  }
  return {};
}
function O(e, n) {
  let o = Object.hasOwn(e, n) ? e[n] : void 0;
  if (o === void 0) return;
  if (Em(o.id) !== null) return "agent";
  if (o.id.startsWith("cse_")) return "cloud";
  return Bn(o.id) !== o.id ? "remote-control" : "local";
}
async function fe(e, n, o, i, r, l, d) {
  let f = l?.rows;
  if (!Te(n, o, i.sessions, f))
    return { rows: f, unavailable: void 0, truncated: l !== void 0 && l.truncated };
  let u = await Q(e, i, r, d);
  return {
    rows: u.unavailable === void 0 || f === void 0 ? u.rows : f,
    unavailable: u.unavailable,
    truncated: u.unavailable === void 0 || l === void 0 ? u.truncated : l.truncated,
  };
}
function Te(e, n, o, i) {
  let r = O(e, n);
  if (r !== "remote-control" && r !== "cloud") return !1;
  let l = Bn(e[n].id);
  if (o.some((d) => Bn(d.id) === l)) return !1;
  return i === void 0 || !i.some((d) => Bn(d.id) === l);
}
function q(e) {
  return {
    ...(e.cloudUnavailable && { cloudUnavailable: e.cloudUnavailable }),
    ...(e.bridgeUnavailable && { bridgeUnavailable: e.bridgeUnavailable }),
    ...(e.localUnavailable && { localUnavailable: !0 }),
    ...(e.searchTruncated && { searchTruncated: !0 }),
  };
}
function ge(e, n, o, i, r) {
  let l = gvn(e.byName, n, o);
  if (l) {
    if (l.kind === "ambiguous") {
      let d = na(e.byName, n),
        f = Re(i.sendMessagePins, n, d, o, r);
      if (f) return Pe(f, d, i, n, e, r);
      let u = N(i.sendMessagePins, [n], r.localClaimedRemoteBodies),
        g = d[0],
        k = oXr() && mge() ? e.byTokenOnly.filter((v) => Us(v.name) === n) : [],
        y = O(i.sendMessagePins, n);
      if (
        d.length === 1 &&
        (g.kind === "session" || g.kind === "cloud-session" || g.kind === "bridge-session") &&
        !r.cloudUnavailable &&
        r.bridgeSettled &&
        !r.bridgeUnavailable &&
        !r.localUnavailable &&
        u.pinnedIdentityClaimedLocally === void 0 &&
        y !== "agent" &&
        !(y === "cloud" && r.cloudOff && g.kind === "session") &&
        (r.withheldPinId === void 0 ||
          (g.kind !== "session" && Bn(r.withheldPinId) === Bn(g.id))) &&
        !g.derivedName &&
        k.length === 0
      ) {
        let v = z(g, i);
        if (v.kind === "local-session" || v.kind === "cloud-session")
          return {
            ...v,
            exactUnique: !0,
            ...(y !== void 0 &&
              (g.kind === "session" || Bn(i.sendMessagePins[n].id) !== Bn(g.id)) && {
                previouslyPinned: !0,
              }),
            ...ie(v, n, e, r, i.sendMessagePins),
          };
      }
      return { ...K([...d, ...k], "exact"), ...q(r), ...u };
    }
    return z(l.candidate, i);
  }
  return;
}
function Le(e, n, o, i) {
  if (n.length >= 3) {
    let r = [...e.byName.keys()].filter((l) => l.startsWith(n));
    if (r.length === 1 && r[0] !== void 0) {
      let l = gvn(e.byName, r[0]),
        d = O(o.sendMessagePins, n),
        f =
          N(o.sendMessagePins, [n], i.localClaimedRemoteBodies).pinnedIdentityClaimedLocally !==
          void 0;
      if ((d !== void 0 && d !== "agent") || f) {
        let u = na(e.byName, r[0]);
        return (
          a(
            "send_message_prefix_match",
            d !== void 0 && d !== "agent" ? "typed_name_pinned" : "prefix_of_claimed_pin",
          ),
          {
            ...K(l.kind === "one" ? [l.candidate] : u, "prefix"),
            ...q(i),
            ...N(o.sendMessagePins, [n, r[0]], i.localClaimedRemoteBodies),
          }
        );
      }
      if (l.kind === "ambiguous") {
        let u = na(e.byName, r[0]),
          g = Re(o.sendMessagePins, r[0], u, void 0, i, !0);
        if (g)
          return (
            c("send_message_prefix_match", {
              input_len: n.length,
              index_size: e.candidates.length,
              pinned: 1,
            }),
            Pe(g, u, o, r[0], e, i)
          );
        if (u.length === 1) a("send_message_prefix_match", "confirm_required");
        else m("send_message_prefix_match", "ambiguous_name");
        return {
          ...K(u, "prefix"),
          ...q(i),
          ...N(o.sendMessagePins, [n, r[0]], i.localClaimedRemoteBodies),
        };
      }
      if (i.cloudUnavailable || i.bridgeUnavailable || i.localUnavailable)
        return (
          a(
            "send_message_prefix_match",
            i.cloudUnavailable || i.bridgeUnavailable ? "remote_unsearched" : "local_unsearched",
          ),
          {
            ...K([l.candidate], "prefix"),
            ...q(i),
            ...N(o.sendMessagePins, [n, r[0]], i.localClaimedRemoteBodies),
          }
        );
      return (
        c("send_message_prefix_match", {
          input_len: n.length,
          index_size: e.candidates.length,
          ...(i.searchTruncated && { search_truncated: !0 }),
        }),
        z(l.candidate, o)
      );
    }
    if (r.length > 1)
      return (
        m("send_message_prefix_match", "ambiguous_prefix"),
        {
          ...q(i),
          ...N(o.sendMessagePins, [n, ...r], i.localClaimedRemoteBodies),
          ...K(
            r.flatMap((l) => {
              let d = na(e.byName, l),
                f = gvn(e.byName, l);
              return f?.kind === "one" ? [f.candidate] : d;
            }),
            "prefix",
          ),
        }
      );
  }
  return;
}
function be(e, n, o) {
  let i = e.byName.get(n) ?? [],
    r = gvn(e.byName, n);
  return (
    (r?.kind === "one" ? [r.candidate] : i).find((d) => d.ref === o) ??
    (r?.kind === "one" || !mge()
      ? void 0
      : e.byTokenOnly.find((d) => d.ref === o && Us(d.name) === n))
  );
}
async function Q(e, n, o, i) {
  if (yl()) {
    let r = !mvn(n.unavailable),
      l = SFo(e, i),
      d = await ue(l, ke);
    if (d === void 0) {
      if (
        (t(
          `[bridge:resolve] "${o}": Remote Control population not ready within ${ke}ms (cold) \u2014 not searched, disclosing a hedge`,
          { level: "warn" },
        ),
        r)
      )
        l.then((u) => Z9n(e, u, e7n(u.rows, n.sessions)));
      return { rows: [], unavailable: "timeout", truncated: !1 };
    }
    if (d.failed || (d.identityKey !== null && !rNr(d)))
      return (
        t(
          `[bridge:resolve] "${o}": Remote Control walk ${d.failed ? "failed" : "ran under a previous handle"} (cold) \u2014 not searched, disclosing a hedge`,
          { level: "warn" },
        ),
        { rows: [], unavailable: "fetch_failed", truncated: !1 }
      );
    let f = e7n(d.rows, n.sessions);
    if (r) Z9n(e, d, f);
    else sNr(e, d);
    return (
      t(
        `[bridge:resolve] "${o}": ${d.rows.length} Remote Control rows, ${f.length} listed (cold${r ? ", recorded" : ", not recorded \u2014 cloud list failed"})`,
      ),
      { rows: f, unavailable: void 0, truncated: d.truncated === !0 }
    );
  }
  return { rows: [], unavailable: void 0, truncated: !1 };
}
function Ie(e) {
  return mvn(e) ? e : void 0;
}
function ye(e, n, o, { remoteTruncated: i }) {
  return {
    cloudUnavailable: Ie(e.unavailable),
    ...(n !== void 0 && { bridgeUnavailable: n }),
    ...(o && { localUnavailable: !0 }),
    ...((e.truncated === !0 || i) && { searchTruncated: !0 }),
  };
}
function ee(e, n, o) {
  let i = e.tasks[n];
  if (Dn(i) && !vbn(i)) {
    if (i.status === "running") return { kind: "agent-live", agentId: n, agentName: o };
    if (i.stoppedByUser && !i.sweptByStop)
      return { kind: "agent-stopped-by-user", agentId: n, agentName: o };
    return { kind: "agent-stopped", agentId: n, status: i.status, agentName: o };
  }
  return { kind: "agent-evicted", agentId: n, agentName: o };
}
function z(e, n) {
  switch (e.kind) {
    case "main":
      return { kind: "main" };
    case "teammate":
      return {
        kind: "mailbox",
        recipientName: e.name,
        memberAgentId: e.id,
        memberIdentitySource: e.where === "in-process" ? "team-context" : "roster",
      };
    case "subagent":
      return ee(n, Sr(e.id), e.name);
    case "session":
      return {
        kind: "local-session",
        sock: e.sock,
        pinId: AFo(e),
        ...(e.claimedSessionIds !== void 0 && { claimedSessionIds: e.claimedSessionIds }),
        displayName: e.name,
        ...(e.hostSessionId !== void 0 && { hostSessionId: e.hostSessionId }),
        ...(e.readByName !== void 0 && { readByName: e.readByName }),
      };
    case "cloud-session":
    case "bridge-session":
      return {
        kind: "cloud-session",
        via: e.where === "cloud" ? "cloud" : "remote-control",
        refKind: e.kind,
        sessionId: e.id,
        displayName: e.name,
        ...(e.offline && { offline: !0 }),
        ...(e.reportsInbound && { reportsInbound: !0 }),
        ...(e.inboundReportUnavailable && { inboundReportUnavailable: !0 }),
      };
  }
}
var pe = 3,
  ke = 5000;
function K(e, n) {
  return { kind: "ambiguous", candidates: e.slice(0, pe), total: e.length, matchedBy: n };
}
function ve(e, n, o, i) {
  if (!POe()) return {};
  let r = n.filter(
    (g) =>
      OBt(g) &&
      g.sessionId !== void 0 &&
      g.formerNames?.some((k) => k.sessionId === g.sessionId && Us(k.name) === e),
  );
  if (r.length !== 1 || r[0] === void 0) return {};
  let l = r[0];
  if (n.filter((g) => OBt(g) && X2e(g.sock, l.sock)).length !== 1) return {};
  let f = o.candidates.find(
    (g) => g.kind === "session" && g.sock !== void 0 && qlt(g.sock, l.sock),
  );
  if (
    f === void 0 ||
    e9(f.name) !== null ||
    J2(f.name) ||
    (o.byName.get(Us(f.name))?.length ?? 0) !== 1
  )
    return {};
  let u = Object.hasOwn(i, e) ? i[e] : void 0;
  if (u !== void 0 && u.id !== AFo(f)) return {};
  return { renamedTo: f };
}
function H(e, n, o) {
  let i = o ? n.candidates.filter(o) : n.candidates,
    r = C(i.map((d) => Us(d.name)));
  return { kind: "not-found", closest: GEe(e, r, pe).map((d) => i.find((f) => Us(f.name) === d)) };
}
function Re(e, n, o, i, r, l = !1) {
  let d = Object.hasOwn(e, n) ? e[n] : void 0;
  if (d === void 0) return;
  let f = O(e, n);
  if (f === "agent") return;
  let u = f !== "local";
  if (u && r.localClaimedRemoteBodies.has(Bn(d.id))) return;
  if (
    (f === "cloud" && r.cloudUnavailable) ||
    (f === "remote-control" && r.bridgeUnavailable) ||
    (f === "local" && r.localUnavailable) ||
    (l && (r.cloudUnavailable || r.bridgeUnavailable || r.localUnavailable))
  )
    return;
  let g = o.filter(
      (y) =>
        (u ? y.kind === "cloud-session" || y.kind === "bridge-session" : y.kind === "session") &&
        y.where !== "in-process",
    ),
    k = g.find((y) => AFo(y) === d.id) ?? g.find((y) => ne(d, y));
  if (k === void 0) {
    if (!(u && r.searchTruncated)) a("send_message_pin", "stale");
    return;
  }
  if (i !== void 0 && k.name !== i && o.some((y) => y.name === i)) return;
  return (c("send_message_pin"), k);
}
function Pe(e, n, o, i, r, l) {
  let d = z(e, o);
  if (d.kind !== "local-session" && d.kind !== "cloud-session") return d;
  let f = Object.hasOwn(o.sendMessagePins, i) ? o.sendMessagePins[i] : void 0,
    g =
      d.kind === "local-session" &&
      f !== void 0 &&
      f.id !== d.pinId &&
      f.sock !== void 0 &&
      qlt(f.sock, d.sock) &&
      eon(f.id) &&
      !eon(d.pinId)
        ? { ...d, pinId: f.id, identityContested: !0 }
        : d;
  return {
    ...g,
    ...(n.length > 1 && { sameNamedSiblings: n.length - 1 }),
    ...ie(g, i, r, l, o.sendMessagePins),
  };
}
function he(e, n, o) {
  let i = new Set([...n.sessions.map((r) => Bn(r.id)), ...(o ?? []).map((r) => Bn(r.id))]);
  return new Set(
    e.flatMap((r) =>
      r.bridgeSessionId !== void 0 && i.has(Bn(r.bridgeSessionId)) ? [r.sock] : [],
    ),
  );
}
function ne(e, n) {
  if (AFo(n) === e.id) return !0;
  if (e.sock === void 0 || n.kind !== "session" || n.sock === void 0 || !qlt(n.sock, e.sock))
    return !1;
  return (
    !eon(e.id) ||
    (n.stableId === void 0 && (n.claimedSessionIds ?? []).some((o) => Znn(o) === e.id))
  );
}
function ie(e, n, o, i, r) {
  let l = Object.hasOwn(r, n) ? r[n] : void 0;
  return {
    ...(e.kind === "local-session" &&
      l?.sock !== void 0 &&
      l.id === e.pinId &&
      !qlt(l.sock, e.sock) && { restartedSincePin: !0 }),
    ...(e.kind === "local-session" &&
      i.socksMirroredRemotely.has(e.sock) && { alsoListedRemotely: !0 }),
    ...([...(o.remoteNamesClaimedLocally.get(n) ?? [])].some(
      (d) => e.kind !== "local-session" || d !== e.sock,
    ) && { remoteNamesakeClaimedLocally: !0 }),
    ...(i.searchTruncated && { searchTruncated: !0 }),
  };
}
export { WVt };
