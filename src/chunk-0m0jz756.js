// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { F, Pm } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { tZt } from "/$bunfs/root/chunk-fnbapgj3.js";
import { hw } from "/$bunfs/root/chunk-7j8074g4.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
async function wv(e, t, { concurrency: n = 1 / 0, stopOnError: r = !0, signal: s } = {}) {
  if (typeof t !== "function") throw TypeError("Mapper function is required");
  if (n !== 1 / 0 && !(Number.isSafeInteger(n) && n > 0))
    throw TypeError("Expected `concurrency` to be an integer from 1 and up or `Infinity`");
  let { promise: i, resolve: o, reject: l } = Promise.withResolvers(),
    a = {
      mapper: t,
      stopOnError: r,
      results: [],
      errors: [],
      pulled: 0,
      running: 0,
      isOpen: !0,
      isFilling: !0,
      source: e[Symbol.iterator](),
      end(u) {
        if (((a.isOpen = a.isFilling = !1), u === a)) o(a.results);
        else l(u);
        s?.removeEventListener("abort", d);
      },
    };
  function d() {
    a.end(s?.reason);
  }
  if (s?.aborted) d();
  return (s?.addEventListener("abort", d, { once: !0 }), q(a, n), i);
}
async function q(e, t) {
  try {
    for (let n = 0; n < t && e.isFilling; n++) G(e, await e.source.next()), await void 0;
  } catch (n) {
    await void 0, e.end(n);
  }
}
async function G(e, t) {
  for (let n = t; ; ) {
    let r = e.pulled++;
    if (n.done) {
      if (((e.isFilling = !1), e.running === 0 && e.isOpen))
        e.end(e.errors.length > 0 ? AggregateError(e.errors) : e);
      return;
    }
    e.running++;
    let s = !1;
    try {
      let i = await n.value;
      if (!e.isOpen) return;
      if (((e.results[r] = await e.mapper(i, r)), e.running--, !e.isOpen)) return;
      (s = !0), (n = await e.source.next());
    } catch (i) {
      if (s) await void 0;
      if (e.stopOnError) return e.end(i);
      if ((e.errors.push(i), e.running--, !e.isOpen)) return;
      try {
        n = await e.source.next();
      } catch (o) {
        return (await void 0, e.end(o));
      }
    }
  }
}
import { promisify as O } from "util";
import {
  constants as W,
  deflateRaw as H,
  deflateRawSync as j,
  inflateRaw as L,
  inflateRawSync as K,
} from "zlib";
var _ = 131072,
  Y = 32768,
  V = 64,
  Z = 4 * _,
  X = 32,
  Q = 2,
  J = tZt,
  x = 210000,
  ee = 256,
  R = {
    messages: '"messages":[',
    system: '],"system":',
    endOfSystemBlock: '"},{',
    metadata: ',"metadata":{"user_id":"',
  },
  te = 1024,
  ne = 4096;
function v(e = J) {
  return {
    blocks: new Map(),
    storedBytes: 0,
    maxStoredBytes: e,
    evictedForSpaceCount: 0,
    generation: 0,
    keptBody: void 0,
    keptSubagentBodies: new Map(),
    cancelIdleDrop: void 0,
    pooledCompression: Promise.resolve(),
  };
}
function Zxn(e) {
  e.cancelIdleDrop?.(),
    (e.cancelIdleDrop = void 0),
    e.blocks.clear(),
    (e.storedBytes = 0),
    (e.keptBody = void 0),
    e.keptSubagentBodies.clear(),
    e.generation++;
}
function ePn(e, t) {
  if (e.keptBody?.memory.buffer === t.buffer) return e.keptBody;
  for (let { keptBody: n } of e.keptSubagentBodies.values())
    if (n?.memory.buffer === t.buffer) return n;
  return;
}
function KSa({ body: e, level: t, store: n, clock: r, cutNearToolsEnd: s = !1 }) {
  let i = re(e, s),
    { keys: o, carriedDigestCount: l } = oe(e, i, t, e.byteOffset === 0 ? ePn(n, e) : void 0),
    a = r.monotonicNow(),
    d = 0,
    u = 0,
    f = i.map((c, S) => {
      let p = P(n, o[S], a);
      if (p !== void 0) d++, (u += c.end - c.start);
      return p;
    });
  if (n.blocks.size > 0) uYs(n, r);
  return {
    body: e,
    level: t,
    blocks: i,
    keys: o,
    reused: f,
    reusedBlockCount: d,
    reusedBytes: u,
    carriedDigestCount: l,
    generation: n.generation,
  };
}
function Dod({ keys: e, reused: t }) {
  return e.some((n, r) => n !== void 0 && t[r] === void 0);
}
async function Lod(e, t, n, r) {
  let s = await I(e, t, n, r),
    i = Buffer.from([31, 139, 8, 0, 0, 0, 0, 0, 0, 255]),
    o = Buffer.alloc(10);
  return (
    (o[0] = 3),
    o.writeUInt32LE(Bun.hash.crc32(e.body), 2),
    o.writeUInt32LE(e.body.length % 4294967296, 6),
    Buffer.concat([i, ...s, o])
  );
}
async function Hod(e, t, n, r) {
  await I(e, t, n, { inBackground: !0, stopIf: r });
}
class tPn extends Error {
  fault;
  constructor(e, t) {
    super("Request body gzip: a newly compressed block failed its check", t);
    this.fault = e;
  }
}
function VSa(e) {
  let t = b(e);
  return t === "Z_DATA_ERROR" || t === "Z_BUF_ERROR" ? t : void 0;
}
async function I(e, t, n, { signal: r, stopIf: s, inBackground: i = !1 } = {}) {
  let { body: o, level: l, blocks: a, keys: d, reused: u, generation: f } = e,
    c;
  if (!i && o.length - e.reusedBytes <= Z)
    c = a.map((p, g) => {
      let y = u[g];
      if (y !== void 0) return y;
      let m = o.subarray(p.start, p.end),
        h = A(o, p, l),
        k = j(m, h);
      try {
        M(m, k, K(k, h));
      } catch (B) {
        throw T(B);
      }
      return k;
    });
  else {
    let g = (i ? Promise.resolve() : t.pooledCompression).then(() => {
      r?.throwIfAborted();
      let y = n.monotonicNow();
      return wv(
        a,
        async (m, h) => {
          if (s?.()) throw Error("Request body gzip: compression stopped");
          if (u[h] !== void 0) return u[h];
          if (i && d[h] === void 0) return Buffer.alloc(0);
          let k = t.generation === f ? P(t, d[h], y) : void 0;
          if (k !== void 0) return (e.reusedBlockCount++, (e.reusedBytes += m.end - m.start), k);
          let B = o.subarray(m.start, m.end),
            E = A(o, m, l),
            C = await se(B, E);
          try {
            M(B, C, await ie(C, E));
          } catch (U) {
            throw T(U);
          }
          return C;
        },
        { concurrency: i ? Q : X, signal: r },
      );
    });
    if (!i)
      t.pooledCompression = g.then(
        () => {},
        () => {},
      );
    c = await g;
  }
  if (t.generation !== f) return c;
  let S = n.monotonicNow();
  return (
    c.forEach((p, g) => {
      let y = d[g];
      if (y !== void 0 && !t.blocks.has(y)) {
        let m = p.buffer.byteLength === p.length;
        de(t, y, m ? p : Buffer.copyBytesFrom(p), S);
      }
    }),
    le(t, S),
    uYs(t, n),
    c
  );
}
function re(e, t) {
  let n = e.indexOf(R.messages),
    r = e.lastIndexOf(R.system),
    s = r === -1 ? -1 : e.indexOf(R.endOfSystemBlock, r),
    i = s !== -1 && s - r <= te ? s + 2 : -1,
    o = t && n !== -1 && n < r && i !== -1 ? e.lastIndexOf(R.metadata) - ne : -1,
    l = o > i ? o : -1,
    a = [n, r, i, l, e.length],
    d = [],
    u = 0;
  for (let f of a) {
    if (f <= u) continue;
    for (let c = u; c < f; c += _)
      d.push({
        start: c,
        end: Math.min(c + _, f),
        dictionaryStart: Math.max(c - Y, u),
        endsAtToolsCut: f === l && c + _ >= f,
      });
    u = f;
  }
  return d;
}
function oe(e, t, n, r) {
  let s = 0,
    i = t.map((o) => {
      if (o.end - o.start !== _ && !o.endsAtToolsCut) return;
      let l = r?.blockDigests.get(o.start);
      if (r !== void 0 && l?.end === o.end && o.end <= r.digestedBytes) return (s++, l.digest);
      return Bun.SHA256.hash(e.subarray(o.start, o.end), "base64");
    });
  if (r !== void 0)
    (r.blockDigests = new Map(
      t.flatMap((o, l) => {
        let a = i[l];
        return a === void 0 || o.end - o.start !== _ ? [] : [[o.start, { end: o.end, digest: a }]];
      }),
    )),
      (r.digestedBytes = r.length);
  return {
    carriedDigestCount: s,
    keys: t.map((o, l) => {
      let a = i[l],
        d = o.dictionaryStart < o.start ? i[l - 1] : "none";
      return a === void 0 || d === void 0 ? void 0 : `${n}:${d}:${a}`;
    }),
  };
}
function se(e, t) {
  return O(H)(e, t);
}
function ie(e, t) {
  return O(L)(e, t);
}
function A(e, t, n) {
  return {
    level: n,
    finishFlush: W.Z_SYNC_FLUSH,
    chunkSize: t.end - t.start + V,
    ...(t.dictionaryStart < t.start && { dictionary: e.subarray(t.dictionaryStart, t.start) }),
  };
}
function T(e) {
  let t = VSa(e);
  return t === void 0 ? e : new tPn(t, { cause: e });
}
var ae = 65535;
function M(e, t, n) {
  if (!n.equals(e)) throw new tPn("inflates_to_other_bytes");
  if (t.length < 4 || t.readUInt32BE(t.length - 4) !== ae) throw new tPn("no_flush_marker");
}
function P(e, t, n) {
  let r = t === void 0 ? void 0 : e.blocks.get(t);
  if (t === void 0 || r === void 0) return;
  return (
    e.blocks.delete(t), e.blocks.set(t, { compressed: r.compressed, lastUsedAt: n }), r.compressed
  );
}
function de(e, t, n, r) {
  let s = { compressed: n, lastUsedAt: r };
  e.blocks.set(t, s), (e.storedBytes += z(s));
}
function le(e, t) {
  for (let [n, r] of e.blocks) {
    let s = e.storedBytes > e.maxStoredBytes;
    if (!s && t - r.lastUsedAt < x) return;
    if ((e.blocks.delete(n), (e.storedBytes -= z(r)), s)) e.evictedForSpaceCount++;
  }
}
function uYs(e, t) {
  let n = new WeakRef(e);
  e.cancelIdleDrop?.(),
    (e.cancelIdleDrop = t.setTimeout(
      () => {
        let r = n.deref();
        if (r !== void 0) Zxn(r);
      },
      x,
      { unref: !0 },
    ));
}
function z(e) {
  return ee + e.compressed.length;
}
function N() {
  return new WeakMap();
}
function Nod(e, t, n) {
  let r = e.get(t);
  if (r?.fired) return { kind: "already_fired" };
  let s = n?.input_tokens ?? 0,
    i = n?.cache_read_input_tokens ?? 0,
    o = n?.cache_creation_input_tokens ?? 0,
    l =
      (n?.cache_creation?.ephemeral_5m_input_tokens ?? 0) +
      (n?.cache_creation?.ephemeral_1h_input_tokens ?? 0),
    a = o > 0 ? o : l;
  if (s + i + a <= 0) return { kind: "no_usage" };
  if (s < 20000 || a >= 0.1 * s) {
    let u = r ?? { consecutive: 0, fired: !1, okEmitted: !1 };
    if (!r) e.set(t, u);
    if (((u.consecutive = 0), !u.okEmitted && i + a > 0))
      return ((u.okEmitted = !0), { kind: "confirm" });
    return { kind: "healthy" };
  }
  let d = r ?? { consecutive: 0, fired: !1, okEmitted: !1 };
  if (!r) e.set(t, d);
  if ((d.consecutive++, d.consecutive >= 3))
    return (
      (d.fired = !0),
      {
        kind: "fire",
        consecutive: d.consecutive,
        inputTokens: s,
        cacheReadTokens: i,
        cacheCreationTokens: a,
      }
    );
  return { kind: "counted", consecutive: d.consecutive };
}
var ZQt = "root";
function q9(e) {
  return e ?? "root";
}
var w = 256;
class D {
  promptCacheBreak = {
    previousStateBySource: new Map(),
    hydrationAttempted: !1,
    resets: 0,
    pendingPersist: Promise.resolve(),
    latestQueuedPersist: null,
    hashSalt: null,
    summaryForks: new Map(),
    parkedAgentBaselines: new Map(),
    parkedBy: null,
    classifierLines: new Map(),
    classifierCompactions: new Map(),
  };
  threadDecisionTracker = void 0;
  threadInheritedFields = { storedToolsHashByThread: new Map(), breakerTripped: !1 };
  threadDropRecreate = new Map();
  threadRequestEnds = new Map();
  threadCarry = void 0;
  lastResponseIdByReplyId = new Nd({ max: 256 });
  threadRoutingHints = { byReplyId: new Nd({ max: 1024 }), restsUntil: 0, countedRefusal: void 0 };
  dumpPrompts = {
    recentRequests: [],
    stateByAgent: new Map(),
    retiredInitHashes: new Nd({ max: 1000 }),
    appendQueue: hw(),
  };
  requestReplay = {
    chains: new Map(),
    chainClears: 0,
    hashMemos: new WeakMap(),
    unrecordableShapes: new Set(),
  };
  messageHashMemos = new WeakMap();
  messageHashMemo(e) {
    let t = this.messageHashMemos.get(e);
    if (t === void 0) (t = { messages: [] }), this.messageHashMemos.set(e, t);
    return t;
  }
  lastIngressUuidBySession = new Map();
  requestPrepareByClientRequestId = new Nd({ max: w });
  cacheCoverage = N();
  afterSendByClientRequestId = new Map();
  onMainRequestSent = void 0;
  ccrTicketSource = void 0;
  ccsSenderAddr = {
    asking: new Map(),
    tooSoon: new Map(),
    held: new Map(),
    carriedOn: void 0,
    askedAtMessage: new Map(),
    cameWith: new Map(),
    mainLoopSender: void 0,
    waits: {
      firstMs: void 0,
      unsignedCalls: 0,
      asks: 0,
      aheadAsks: 0,
      asksBeforeTurn: 0,
      repeatAsks: 0,
      repeatNones: 0,
      repeatTimeouts: 0,
      repeatWaitMs: 0,
    },
    turnStartedAt: 0,
  };
  cacheWarm = {
    entry: void 0,
    inFlight: void 0,
    report: void 0,
    met: void 0,
    typingRestStartedAt: void 0,
    typingChecksRunning: !1,
    uploadAheadHeldBackAt: void 0,
  };
  typingCacheWarmRow = void 0;
  typingCacheWarmRowToFinish = void 0;
  requestToUploadAheadOf = void 0;
  triedResumedUpload = !1;
  timesUploadAheadForgotten = 0;
  threadMayHoldRewrittenText = !1;
  requestCapture = { latest: 0, notAsBuilt: 0 };
  typingSpell = void 0;
  typingAbandoned = !1;
  uploadAheadAtSend = void 0;
  heldUpload = {
    held: void 0,
    watched: void 0,
    hasEndedEarly: !1,
    restsUntil: 0,
    missesInARow: 0,
    switchedOff: !1,
    typingReportedAt: 0,
    notOpened: void 0,
  };
  gzipRequestBody = {
    latchedOff: !1,
    rejectedThisProcess: !1,
    persistedLatchChecked: !1,
    persistedLatchInEffect: !1,
    telemetryByClientRequestId: new Nd({ max: w }),
    dispatchAtByClientRequestId: new Nd({ max: w }),
    ccrWorkerSkipReasonsLogged: new Set(),
    blockStore: v(),
    selfChecks: { started: 0, passed: 0, failed: 0 },
    blocksSwitchedOff: !1,
    unansweredBlockBody: void 0,
    quickStrikes: 0,
    stalls: 0,
    answeredBlockBodies: 0,
    bodyBytesSwitchedOff: !1,
    reusingBodiesChecked: 0,
    firstReusingBodiesDraw: void 0,
    serialisedBodies: new WeakMap(),
    blocksBuildGeneration: void 0,
    blockGzippedResponses: new WeakMap(),
  };
  sentPrefix = {
    ledger: void 0,
    mode: void 0,
    persist: Promise.resolve(),
    persisted: void 0,
    pendingSeed: void 0,
    lastReport: new WeakMap(),
    lastVerdict: new WeakMap(),
    renderEpochs: new WeakMap(),
    memoryEpochs: new WeakMap(),
    toolResultCutEpochs: new WeakMap(),
    timeZoneEpochs: new WeakMap(),
    announced: new WeakMap(),
    excuse: new WeakMap(),
    staged: new WeakMap(),
    boundVerdict: new WeakMap(),
  };
  bindingDrops = { seenBlocks: void 0, threadsRead: new Nd({ max: 512 }) };
  foreignThinkingKeep = void 0;
  streamFirstByteArmedRequestIds = new Nd({ max: 64 });
  silentReplyCheck = {
    isAsking: !1,
    restsUntil: 0,
    hourEndsAt: 0,
    asksThisHour: 0,
    switchedOff: !1,
    heldAt: void 0,
    lastCutAt: void 0,
  };
  skillHealthMap = void 0;
  headerMemberDropsNoted = new Set();
  firedOnceKeys = new Set();
  hasFired(e) {
    return this.firedOnceKeys.has(e);
  }
  markFired(e) {
    this.firedOnceKeys.add(e);
  }
  once(e) {
    if (this.firedOnceKeys.has(e)) return !1;
    return (this.firedOnceKeys.add(e), !0);
  }
  resetStreamNoEventsWarningLatch() {
    this.firedOnceKeys.delete("stream_no_events_fallback_warning");
  }
}
var ue = new Ue(() => new D());
function oo() {
  return ue.of(F());
}
var nPn = new Set(["clear", "resume", "spare_claim", "remote_attach"]);
function Fod() {
  return Pm((e, t) => {
    if (t === "cd" || t === "hydrate") return;
    let n = oo();
    if ((n.resetStreamNoEventsWarningLatch(), nPn.has(t))) {
      if (
        (n.threadDropRecreate.delete(ZQt),
        n.threadRequestEnds.delete(ZQt),
        n.threadCarry !== void 0)
      )
        (n.threadCarry.recorded = void 0), (n.threadCarry.held = void 0);
      let r = n.gzipRequestBody;
      if (
        (Zxn(r.blockStore),
        (r.reusingBodiesChecked = 0),
        (r.firstReusingBodiesDraw = void 0),
        r.blocksSwitchedOff === "until_next_conversation")
      )
        r.blocksSwitchedOff = !1;
    }
  });
}
export { wv, Zxn, ePn, KSa, Dod, Lod, Hod, tPn, VSa, uYs, Nod, ZQt, q9, oo, nPn, Fod };
