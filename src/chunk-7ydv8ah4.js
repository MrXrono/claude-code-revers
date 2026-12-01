// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, ke, K, vMe, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { H, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { VSe } from "/$bunfs/root/chunk-err0gtvy.js";
import { Wo, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Uw, pRe } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { KWt, mI, ber, kan } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { Uh } from "/$bunfs/root/chunk-jcvt2azr.js";
import { nOe } from "/$bunfs/root/chunk-51v8sggp.js";
import {
  vOo,
  VPs,
  qPs,
  lN,
  GNs,
  zu,
  Im,
  h0o,
  ste,
  ZCe,
  Tnt,
  kl,
  iWe,
  ay,
  aWe,
  fyt,
  yw,
  M0o,
  kDr,
  zLe,
  vDr,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Wge } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { iLt } from "/$bunfs/root/chunk-nabj303b.js";
import { Jre, JS } from "/$bunfs/root/chunk-hgve582x.js";
import { Ay, Yp } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { Got } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { WYt } from "/$bunfs/root/chunk-fasvk0an.js";
import { iFi } from "/$bunfs/root/chunk-m6asp54w.js";
import { Jhn } from "/$bunfs/root/chunk-dy7t60bv.js";
import { CS } from "/$bunfs/root/chunk-k50fr7wn.js";
import { mYe } from "/$bunfs/root/chunk-prprcq6x.js";
import { nke, Ej } from "/$bunfs/root/chunk-bz3x9wvs.js";
import { jPn } from "/$bunfs/root/chunk-n9axns93.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as de } from "crypto";
import { once as ce } from "events";
import { createWriteStream as le } from "fs";
import { mkdir as fe, open as me, unlink as ye } from "fs/promises";
import { finished as oe } from "stream/promises";
var pe = 65536;
function se(e, u, s) {
  if (!s.isOn) return [];
  let o = [];
  if (s.lossCodes.length > 0)
    o.push({ type: "data-flow-incomplete", v: 1, sessionId: e, codes: s.lossCodes });
  return (
    o.push({
      type: "data-flow-records",
      v: 1,
      sessionId: e,
      records: [...s.records],
      snapshot: !0,
    }),
    o.push({
      type: "derived-from",
      v: 1,
      sessionId: e,
      sessions: nke([...s.derivedFrom, Ej(u, "branch")]),
    }),
    o
  );
}
function Z() {
  return C([...(aWe().hybridOrganizationUuids ?? []), ...Wge()]);
}
function ee() {
  return aWe().replCloudsOnly === !0 && vOo() !== void 0;
}
function W(e, u, s) {
  {
    let o = jPn(void 0, s);
    if (o !== void 0 && !e.has(o))
      return (e.add(o), { type: "hybrid-organization", sessionId: u, organizationUuid: o });
  }
  return;
}
var ge = 4194304,
  he = 1e5;
function wDd(e) {
  let u = { commandFallback: "" },
    s;
  for (let o of e) if (((s = KWt(o, u, "shown")), s !== void 0)) break;
  return (
    (s ??= u.commandFallback),
    s.replace(/\s+/g, " ").trim().slice(0, 100).trimEnd() || "Branched session"
  );
}
async function UEs(e, u, s, o, h) {
  let c = de(),
    S = B(),
    M = ZCe() || Tnt(kl(S)),
    O = vMe(),
    E = Ct().names(),
    z = {
      isOn: Uh(),
      records: Ct().records(void 0),
      lossCodes: Ct().lossCodes(void 0),
      derivedFrom: Ct().derivedFrom(),
    },
    _ = aWe().replMode,
    X = ee(),
    V = Z(),
    Q = void 0,
    m = Ay(ke()),
    R = Im(c),
    D = zu() ?? Yp(),
    P = CS(D, o);
  if (P !== void 0)
    return Ee({
      sourceV5: P,
      forkKey: ut.transcript(mI(ke()), c),
      forkSessionId: c,
      originalSessionId: S,
      sourceTaintAtEntry: M,
      atisLatchAtEntry: O,
      toolsUsedAtEntry: E,
      dataFlowAtEntry: z,
      currentMessages: e,
      customTitle: u,
      extraMessages: s,
      forkSessionPath: R,
      owner: h,
    });
  if (K()) throw Error("nothing to branch yet");
  await fe(m, { recursive: !0, mode: 448 });
  let L = await me(D, "r").catch((n) => {
    if (q(n)) throw Error("nothing to branch yet. Send a message first");
    throw (i(n), n);
  });
  await using x = Got(L);
  let I = le(R, { encoding: "utf8", mode: 384 }),
    w = null;
  I.on("error", (n) => {
    w = H(n);
  });
  let U = new Set(e.map((n) => n.uuid)),
    v = new Map(),
    p = [],
    N = [],
    j,
    r = async () => {
      I.destroy(), await oe(I).catch(() => {}), await ye(R).catch(() => {});
    },
    t = async (n) => {
      if (w) throw (await r(), w);
      if (!I.write(n)) await ce(I, "drain").catch(() => {});
    },
    g = M,
    A = () =>
      t(
        y(kan(c, "fork_inherit")) +
          `
`,
      ),
    Y = new Set();
  try {
    if (g) await A();
    for (let n of V) {
      let f = W(Y, c, n);
      if (f !== void 0)
        await t(
          y(f) +
            `
`,
        );
    }
    for await (let n of Se(L)) {
      if (n.length === 0) continue;
      let f;
      try {
        f = te(n);
      } catch {
        continue;
      }
      if (!k(f)) continue;
      let a = f;
      if (a.type === "content-replacement" && a.sessionId === S && Array.isArray(a.replacements)) {
        p.push(...a.replacements.filter(k));
        continue;
      }
      if (
        a.type === "relocated" &&
        a.sessionId === S &&
        typeof a.relocatedCwd === "string" &&
        a.relocatedCwd !== ""
      ) {
        j = a.relocatedCwd;
        continue;
      }
      if (a.type === "memory-mode" && a.sessionId === S) {
        N.push(a);
        continue;
      }
      if (a.type === "history-suppression") {
        if (!g) (g = !0), await A();
        continue;
      }
      if (a.type === "hybrid-organization") {
        let J = W(Y, c, a.organizationUuid);
        if (J !== void 0)
          await t(
            y(J) +
              `
`,
          );
        continue;
      }
      if (!lN(a) || a.isSidechain || !U.has(a.uuid)) continue;
      v.set(a.uuid, a);
    }
  } catch (n) {
    throw (await r(), n);
  } finally {
    await L.close().catch(() => {});
  }
  h0o(v.size);
  let F = null,
    d = null,
    G = [];
  try {
    if (h)
      await t(
        y(re(c, h)) +
          `
`,
      );
    let n = "";
    for (let f of e) {
      let a = v.get(f.uuid);
      if (!a) continue;
      let J =
          a.type === "system" && a.subtype === "model_refusal_fallback"
            ? { neutralizedByFork: !0 }
            : void 0,
        ie = {
          ...a,
          ...J,
          sessionId: c,
          parentUuid: F,
          isSidechain: !1,
          sessionKind: void 0,
          entrypointInherited: void 0,
          requestSessionId: WYt(a),
          forkedFrom: { sessionId: S, messageUuid: a.uuid },
        },
        ae = { ...GNs(a), ...J, sessionId: c };
      G.push(ae), (d = a);
      let ne =
        y(ie) +
        `
`;
      if (n !== "" && n.length + ne.length > pe) await t(n), (n = "");
      if (((n += ne), a.type !== "progress")) F = a.uuid;
    }
    if (n !== "") await t(n);
  } catch (n) {
    throw (await r(), n);
  }
  if (d === null) throw (await r(), Error("No messages to branch"));
  if (s?.length)
    for (let n of s) {
      let f = {
          ...n,
          cwd: d.cwd,
          userType: d.userType,
          entrypoint: d.entrypoint,
          version: d.version,
          gitBranch: d.gitBranch,
          sessionId: c,
          timestamp: new Date().toISOString(),
        },
        a = { ...f, parentUuid: F, isSidechain: !1 };
      if (
        (G.push(f),
        await t(
          y(ber(a)) +
            `
`,
        ),
        n.type !== "progress")
      )
        F = n.uuid;
    }
  if (p.length > 0)
    await t(
      y({ type: "content-replacement", sessionId: c, replacements: p }) +
        `
`,
    );
  for (let n of N) {
    let f = { ...n, sessionId: c };
    await t(
      y(f) +
        `
`,
    );
  }
  if (j)
    await t(
      y({ type: "relocated", sessionId: c, relocatedCwd: j }) +
        `
`,
    );
  if (O !== void 0)
    await t(
      y({ type: "atis-latch", sessionId: c, atis: O }) +
        `
`,
    );
  if (E.length > 0)
    await t(
      y({ type: "tools-used", sessionId: c, tools: E }) +
        `
`,
    );
  for (let n of se(c, S, z))
    await t(
      y(n) +
        `
`,
    );
  if (_ !== void 0) {
    let n = { type: "repl-mode", ...(X && { cloudsOnly: !0 }), sessionId: c, replMode: _ };
    await t(
      y(n) +
        `
`,
    );
  }
  if ((I.end(), await oe(I).catch(() => {}), w)) throw (await r(), w);
  return {
    sessionId: c,
    title: u,
    forkPath: R,
    serializedMessages: G,
    contentReplacementRecords: p,
    sessionHistorySuppressed: g,
    wroteDataFlow: z.isOn,
  };
}
function re(e, u) {
  return { type: "session-owner", ...u, sessionId: e };
}
function T(e) {
  return {
    data:
      y(e) +
      `
`,
  };
}
async function Ee(e) {
  let {
      sourceV5: u,
      forkKey: s,
      forkSessionId: o,
      originalSessionId: h,
      currentMessages: c,
      customTitle: S,
      extraMessages: M,
      forkSessionPath: O,
    } = e,
    E = aWe().replMode,
    z = ee(),
    _ = Z(),
    X = void 0,
    { backend: V, key: Q } = u,
    m = [],
    R = new Set(c.map((r) => r.uuid)),
    D = new Map(),
    P = [],
    L = [],
    x,
    I = e.sourceTaintAtEntry;
  if (I) m.push(T(kan(o, "fork_inherit")));
  let w = new Set();
  for (let r of _) {
    let t = W(w, o, r);
    if (t !== void 0) m.push(T(t));
  }
  let U;
  for (let r = 0; ; r++) {
    if (r >= he) throw Error("Conversation too long to branch through storage");
    let t = await V.readRecords(Q, {
      order: "forward",
      maxBytes: ge,
      ...(U !== void 0 && { fromSeq: U }),
    });
    if (!t.ok) {
      if (t.error.code === "NotFound") throw Error("nothing to branch yet. Send a message first");
      let g = Error("Conversation unreadable through storage", { cause: t.error });
      throw (i(g), g);
    }
    for (let g of t.value.items) {
      let A = Buffer.from(g.data.buffer, g.data.byteOffset, g.data.byteLength);
      if (iFi(A)) continue;
      let Y = A.toString("utf8").trimEnd();
      if (Y.length === 0) continue;
      let F;
      try {
        F = te(Y);
      } catch {
        continue;
      }
      if (!k(F)) continue;
      let d = F;
      if (d.type === "content-replacement" && d.sessionId === h && Array.isArray(d.replacements)) {
        P.push(...d.replacements.filter(k));
        continue;
      }
      if (
        d.type === "relocated" &&
        d.sessionId === h &&
        typeof d.relocatedCwd === "string" &&
        d.relocatedCwd !== ""
      ) {
        x = d.relocatedCwd;
        continue;
      }
      if (d.type === "memory-mode" && d.sessionId === h) {
        L.push(d);
        continue;
      }
      if (d.type === "history-suppression") {
        if (!I) (I = !0), m.push(T(kan(o, "fork_inherit")));
        continue;
      }
      if (d.type === "hybrid-organization") {
        let G = W(w, o, d.organizationUuid);
        if (G !== void 0) m.push(T(G));
        continue;
      }
      if (!lN(d) || d.isSidechain || !R.has(d.uuid)) continue;
      D.set(d.uuid, d);
    }
    if (((U = t.value.nextSeq), U === void 0)) break;
  }
  let v = null,
    p = null,
    N = [];
  if (e.owner) m.push(T(re(o, e.owner)));
  for (let r of c) {
    let t = D.get(r.uuid);
    if (!t) continue;
    let g =
        t.type === "system" && t.subtype === "model_refusal_fallback"
          ? { neutralizedByFork: !0 }
          : void 0,
      A = {
        ...t,
        ...g,
        sessionId: o,
        parentUuid: v,
        isSidechain: !1,
        sessionKind: void 0,
        entrypointInherited: void 0,
        requestSessionId: WYt(t),
        forkedFrom: { sessionId: h, messageUuid: t.uuid },
      };
    if ((N.push({ ...GNs(t), ...g, sessionId: o }), (p = t), m.push(T(A)), t.type !== "progress"))
      v = t.uuid;
  }
  if (p === null) throw Error("No messages to branch");
  if (M?.length)
    for (let r of M) {
      let t = {
        ...r,
        cwd: p.cwd,
        userType: p.userType,
        entrypoint: p.entrypoint,
        version: p.version,
        gitBranch: p.gitBranch,
        sessionId: o,
        timestamp: new Date().toISOString(),
      };
      if (
        (N.push(t), m.push(T(ber({ ...t, parentUuid: v, isSidechain: !1 }))), r.type !== "progress")
      )
        v = r.uuid;
    }
  if (P.length > 0) {
    let r = { type: "content-replacement", sessionId: o, replacements: P };
    m.push(T(r));
  }
  for (let r of L) {
    let t = { ...r, sessionId: o };
    m.push(T(t));
  }
  if (x) {
    let r = { type: "relocated", sessionId: o, relocatedCwd: x };
    m.push(T(r));
  }
  if (e.atisLatchAtEntry !== void 0) {
    let r = { type: "atis-latch", sessionId: o, atis: e.atisLatchAtEntry };
    m.push(T(r));
  }
  if (e.toolsUsedAtEntry.length > 0) {
    let r = { type: "tools-used", sessionId: o, tools: [...e.toolsUsedAtEntry] };
    m.push(T(r));
  }
  for (let r of se(o, h, e.dataFlowAtEntry)) m.push(T(r));
  if (E !== void 0) {
    let r = { type: "repl-mode", ...(z && { cloudsOnly: !0 }), sessionId: o, replMode: E };
    m.push(T(r));
  }
  let j = await V.append(s, m);
  if (!j.ok)
    throw (
      await V.delete(s).catch(() => {
        return;
      }),
      Error("Branch could not be written through storage", { cause: j.error })
    );
  return {
    sessionId: o,
    title: S,
    forkPath: O,
    serializedMessages: N,
    contentReplacementRecords: P,
    sessionHistorySuppressed: I,
    wroteDataFlow: e.dataFlowAtEntry.isOn,
  };
}
async function we(e, u) {
  let s = `${e} (Branch)`,
    o = await zLe(`${e} (Branch`, void 0, u),
    h = s.toLowerCase().trim();
  if (!o.some((O) => kDr(O.customTitle ?? O.aiTitle, h, !0))) return s;
  let c = new Set([1]),
    S = new RegExp(`^${Wo(e)} \\(Branch(?: (\\d+))?\\)$`);
  for (let O of o) {
    let E = O.customTitle?.match(S);
    if (E?.[1]) c.add(parseInt(E[1], 10));
  }
  let M = 2;
  while (c.has(M)) M++;
  return `${e} (Branch ${M})`;
}
async function dCo(e, u, s = {}) {
  iLt();
  let o = B(),
    h = ay(o),
    c = ZCe() || Tnt(kl(o)),
    S = vMe(),
    M = Ct().names(),
    O = Ct().records(void 0),
    E = Ct().lossCodes(void 0),
    z = Ct().derivedFrom(),
    _ = aWe().replMode,
    X = ee(),
    V = Z(),
    Q = void 0,
    m = M0o().map(({ inFlight: R, ...D }) => D);
  try {
    let R = s.owner === null ? void 0 : (s.owner ?? yw() ?? mYe()),
      D = JS.get()?.flush(),
      P = (D && (await ue(D, 2000))) ?? [],
      L = e.messages.at(-1)?.uuid,
      x = P.slice(P.findLastIndex((f) => f.uuid === L) + 1 || P.length),
      I = x.findIndex((f) => f.type === "user" || f.type === "assistant"),
      {
        sessionId: w,
        title: U,
        forkPath: v,
        serializedMessages: p,
        contentReplacementRecords: N,
        sessionHistorySuppressed: j,
        wroteDataFlow: r,
      } = await UEs(
        e.messages,
        s.customTitle,
        [...x.slice(0, I < 0 ? void 0 : I).filter(Jre), ...(s.extraMessages ?? [])],
        e.storageV5,
        R,
      );
    vDr(
      w,
      p.map((f) => f.uuid),
    );
    let t = new Date(),
      g = wDd(p),
      A = U?.replace(/\s+/g, " ").trim() ?? (await we(g, e.storageV5)),
      Y = U ? "user" : "auto";
    await ste(w, A, v, Y, e.storageV5, s.titleBy ?? (U ? Jhn(e) : "auto")),
      await fyt(w, A, v, Y, e.storageV5),
      l("tengu_conversation_forked", { message_count: p.length, has_custom_title: !!U });
    let F = {
      date: qe(t.toISOString(), "T"),
      messages: p,
      fullPath: v,
      value: t.getTime(),
      created: t,
      modified: t,
      firstPrompt: g,
      messageCount: p.length,
      isSidechain: !1,
      sessionId: w,
      customTitle: A,
      agentName: A,
      contentReplacements: N,
      sessionHistorySuppressed: j || c ? !0 : void 0,
      atisLatch: S,
      toolsUsed: M,
      ...(r && {
        dataFlowRecords: O,
        ...(E.length > 0 && { dataFlowIncomplete: E }),
        dataFlowDerivedFrom: z,
      }),
      memoryModeStamps: m,
      precautionarySuppressionHeld: iWe(kl(o)) ? !0 : void 0,
      forkedFromSessionId: o,
    };
    (F.replMode = _), (F.replCloudsOnly = X), (F.hybridOrganizationUuids = V), (F.sessionOwner = R);
    let d = U ? ` "${A}"` : "",
      G = h ? ` ("${h}")` : "",
      n = `Branched session${d}. You're now in the new one (${w}). Back to the original: /resume ${o}${G}, or \`claude -r ${o}\` in a new terminal.`;
    if (e.resume)
      await e.resume(w, F, "fork"), pRe(Uw(), A, "user", e.storageV5), u(n, { display: "system" });
    else u(`Branched session${d}. Resume with: /resume ${w}`);
    return !0;
  } catch (R) {
    let D = R instanceof Error ? R.message : "Unknown error occurred";
    return (u(`Couldn't branch the session: ${D}`), !1);
  }
}
async function bDd(e, u, { extraMessages: s = [], stepAside: o, ...h }) {
  let c,
    S = new Set(e.getMessages?.().map((E) => E.uuid)),
    { skip: M } = await VSe({
      kept: [...e.messages, ...s],
      stepAside: o,
      load: async () => {
        let E = (e.getMessages?.() ?? []).filter((_) => !S.has(_.uuid) && nOe(_));
        return (await dCo(e, (..._) => (c = _), { ...h, extraMessages: [...E, ...s] }))
          ? void 0
          : (c?.[0] ?? "not branched");
      },
    }),
    O = e.abortController?.signal.aborted ? "skip" : "system";
  return (u(...(c ?? [`Not branched \xB7 ${M}`, { display: O }])), M === void 0);
}
async function lzd(e, u, s) {
  return (await bDd(u, e, { customTitle: s?.trim() || void 0 }), null);
}
async function* Se(e) {
  for await (let u of VPs(e, { start: 0, end: 1 / 0 })) for (let s of u) if (!iFi(s)) yield qPs(s);
}
export { wDd, UEs, dCo, bDd, lzd };
