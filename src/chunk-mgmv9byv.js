// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  o,
  dX,
  OFn,
  T,
  Tf,
  M,
  ce,
  IFn,
  lC,
  x,
  j,
  yh,
  I,
  Ck,
  Te,
  u,
  Ne,
  Fn,
  pt,
  jo,
} from "/$bunfs/root/chunk-43ad939j.js";
import {
  kKi,
  vKi,
  zOs,
  G5i,
  J0l,
  NHs,
  FHs,
  GCe,
  O3t,
  Q0l,
  $wn,
  oHl,
  rHl,
  uMr,
  sHl,
  XDt,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { NE, ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { nxd, Ean } from "/$bunfs/root/chunk-804jst39.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Qer } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Rs } from "/$bunfs/root/chunk-km97xqf9.js";
import { sA } from "/$bunfs/root/chunk-dbp7h2th.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { eMa } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { qEt, ge, pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ddo } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { _Yr, u6o } from "/$bunfs/root/chunk-abj28dzx.js";
import { gD } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { HTt } from "/$bunfs/root/chunk-cwznfkfc.js";
import { pot } from "/$bunfs/root/chunk-yn1eyrdt.js";
import { kXe, p6 } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { mEn } from "/$bunfs/root/chunk-nmxv13n0.js";
import { $A } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { mhi, cUn, Ils, uUn, yRt, ift, mUn } from "/$bunfs/root/chunk-f60ejsr2.js";
import { Who } from "/$bunfs/root/chunk-ce4sghmt.js";
import { Boe, Ols } from "/$bunfs/root/chunk-8zhvdn5c.js";
import { BLt, q5 } from "/$bunfs/root/chunk-a8s94k5s.js";
import { wc } from "/$bunfs/root/chunk-txv8ydw0.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { join as de } from "path";
var _ls = "RunModFs",
  Sls = "RunModFsRange",
  wls = "RunModFsStore",
  bls = "RunModFsChange",
  kls = "RunModFsIfVersion",
  vls = "RunModOp",
  Els = "RunModSessionOp",
  G = "http.fetchAsAsked",
  Tls = "RunModRowSave",
  Als = "RunModStoreVersioned",
  Cls = "CheckModThemeFile",
  Rls = "StartModStream",
  xls = "FollowModStream",
  k = 16384,
  N = 50000,
  fe = 6,
  ze = Math.floor(uUn / fe),
  X = 4096,
  Se = 4 * Math.ceil(q5 / 3),
  L = f(() => {
    let e = o().max(k);
    return u({
      plugin: o().max(256),
      says: x(!0).optional(),
      orBytes: x(!0).optional(),
      isVersioned: x(!0).optional(),
      request: jo("event", [
        u({
          event: x("read"),
          path: e,
          as: j(["text", "bytes"]),
          offset: Tf().nonnegative().optional(),
          length: Tf().nonnegative().max(q5).optional(),
        }),
        u({ event: x("write"), path: e, text: o().max(BLt) }),
        u({ event: x("list"), path: e }),
        u({ event: x("exists"), path: e }),
        u({ event: x("stat"), path: e, resolve: M() }),
      ]),
    });
  }),
  zor = f(() =>
    L().extend({
      holds: I(Fn({})).max(8),
      request: jo("event", [
        L().shape.request.options[1].extend(C().bytes.shape),
        u({
          event: j(["remove", "rename", "copy"]),
          look: I(o().max(k)).max(2).optional(),
          looked: C().looked.max(2).default([]),
          nth: Tf().nonnegative().optional(),
          digests: I(o().max(44)).min(1).optional(),
        }),
      ]),
    }),
  ),
  lhi = f(() => {
    let [e, n] = zor().shape.request.options,
      r = Tf().min(0);
    return zor().extend({
      request: jo("event", [
        e.partial({ base64: !0 }).extend({ ifVersion: r }),
        n.extend({ event: x("remove"), ifVersion: r }),
      ]),
    });
  }),
  C = f(() => {
    let e = j(["file", "dir", "other"]),
      n = T().nonnegative(),
      r = T(),
      s = o().max(k);
    return {
      text: o().max(q5),
      bytes: Ne({ base64: o().max(Se) }),
      write: lC(),
      looked: I(Ck([s, I(s).min(1).max(64).nullish()])),
      exists: M(),
      stat: u({ kind: e, size: n, mtimeMs: r, isLink: M(), realPath: s.optional() }),
      list: I(u({ name: s, kind: e, size: n, mtimeMs: r, isLink: M() })).max(N),
    };
  });
function be({ base64: e }) {
  return Buffer.from(e, "base64").toString("utf8");
}
var Gt = f(() =>
    pt([
      Ne({
        failed: o().regex(/^[A-Z0-9_]{1,32}$/),
        said: o()
          .max(X)
          .optional()
          .catch(void 0),
      }),
      Ne({ value: ce().optional() }),
    ]),
  ),
  he = 262144,
  q = 131072,
  _e = 4096,
  ye = 64,
  E = 16384,
  Ee = 2000,
  Y = 1024,
  Z = O3t,
  D = 256,
  Oe = 4096,
  we = p6,
  H = f(() => j(["user", "project", "local"])),
  J = f(() => pt([M(), T(), o().max(p6)]));
function Q(e) {
  return ({ value: n, issues: r }) => {
    if (Object.keys(n).length > e)
      r.push({ code: "too_big", origin: "record", maximum: e, input: n });
  };
}
function V(...e) {
  return I(j(e)).refine((n) => n.join() === e.filter((r) => n.includes(r)).join());
}
var xe = f(() => {
    let e = M().nullish();
    return jo("source", [
      Ne({ source: x("localSettings"), settings: Ne({ outputStyle: Who() }) }),
      Ne({
        source: x("userSettings"),
        settings: Ne({
          alwaysThinkingEnabled: e,
          autoCompactEnabled: e,
          autoContinueAtUsageLimit: x(!1).optional(),
          awaySummaryEnabled: e,
          doneMeansMerged: e,
          fileCheckpointingEnabled: e,
          language: o().max(E).nullish(),
          permissions: Ne({ defaultMode: j(sA).exclude(["bypassPermissions"]) }).optional(),
          precomputeCompactionEnabled: e,
          promptSuggestionEnabled: e,
          switchModelsOnFlag: e,
          worktree: Ne({ baseRef: j(["fresh", "head"]) }).optional(),
        }),
      }),
    ]);
  }),
  ee = f(() =>
    u({
      name: o().max(E),
      value: o().max(eMa).optional(),
      writer: mhi().shape.writer,
      nth: T().int().positive(),
      isHeldToSettings: x(!0).optional(),
    }).refine((e) => NHs(e) === void 0),
  ),
  te = f(() => {
    let e = o().max(q);
    return {
      argv: I(e).min(1).max(he),
      cwd: e.optional(),
      env: Te(e, e).check(Q(_e)).optional(),
      input: o().max(Z).optional(),
      sandbox: x(!1)
        .transform(() => {
          return;
        })
        .optional(),
    };
  }),
  ve = f(() => {
    let e = o().max(q),
      n = u({ key: o().max(E) }),
      r = Tf().min(0).optional(),
      s = u({ sessionId: o().regex(XDt) }),
      { argv: l, cwd: g, env: z, input: i, sandbox: p } = te();
    return jo("op", [
      u({
        op: x("process.run"),
        args: u({
          argv: l,
          init: u({
            cwd: g,
            env: z,
            stdin: i,
            timeoutMs: T().positive().optional(),
            sandbox: p,
            terminal: p,
          }).optional(),
        }),
      }),
      u({
        op: j(["http.fetch", G]),
        args: u({
          url: o().max(E),
          init: u({
            method: o().max(64).optional(),
            headers: Te(e, e).check(Q(Y)).optional(),
            body: o().max(Z).optional(),
            socketPath: e.optional(),
            auth: e.optional(),
            timeoutMs: T().positive().optional(),
            redirect: j(["follow", "manual"]).optional(),
          }).optional(),
        }),
      }),
      u({ op: x("env.get"), args: u({ name: e }) }),
      u({ op: x("env.set"), args: ee() }),
      u({ op: x("process.hookEnv"), args: s }),
      u({
        op: x("session.info"),
        args: s.extend({ transcript: cUn(), scratchpad: x(!0).optional() }),
      }),
      u({ op: x("session.authorize"), args: ce() }),
      u({ op: x("session.machine"), args: ce() }),
      u({ op: x("store.get"), args: n.extend({ isVersioned: x(!0).optional() }) }),
      u({ op: x("store.set"), args: n.extend({ value: ce(), ifVersion: r }) }),
      u({ op: x("store.delete"), args: n.extend({ ifVersion: r }) }),
      u({ op: x("store.keys"), args: ce() }),
      u({ op: x("wasm.compile"), args: u({ root: e, path: e }) }),
      u({ op: x("settings.read"), args: u({ source: H().optional() }) }),
      u({ op: x("config.list"), args: ce() }),
      u({ op: x("config.set"), args: pt([n.extend({ value: J() }), xe()]) }),
      u({ op: x("rules.read"), args: Fn({}) }),
    ]);
  }),
  Xt = f(() => {
    let e = Tf().min(0);
    return {
      "store.get": u({ value: ce().optional(), version: e }),
      "store.set": u({ isSet: M(), version: e }),
      "store.delete": u({ isDeleted: M(), version: e }),
      "fs.stat": C().stat.extend({ version: e.min(1).optional() }),
    };
  }),
  $t = f(() => {
    let e = (n) => o().max(n);
    return {
      "process.run": u({
        exitCode: T().int(),
        stdout: e($wn),
        stderr: e($wn),
        isStdoutTruncated: M(),
        isStderrTruncated: M(),
      }),
      "http.fetch": u({
        status: T().int().min(100).max(999),
        ok: M(),
        headers: Te(e(E), e(E)).refine((n) => Object.keys(n).length <= Y),
        text: e(O3t),
      }),
      "env.get": o().max(p6).optional(),
      "env.set": u({ deny: IFn().optional() }),
      "process.hookEnv": Te(e(E), e(k)).refine((n) => Object.keys(n).length <= ye),
      "session.info": u({ transcriptPath: e(k), scratchpadDir: e(k).startsWith("/").optional() }),
      "session.authorize": u({
        handle: o().regex(/^auth_[0-9a-f]{32}$/),
        kind: j(["bearer", "api-key"]),
      }).nullable(),
      "session.machine": u({
        sysname: e(D),
        release: e(D),
        machine: e(D),
        packageManagers: V("npm", "yarn", "pnpm"),
        runtimes: V("bun", "deno", "node"),
      }),
      "store.get": ce().optional(),
      "store.set": lC(),
      "store.delete": lC(),
      "store.keys": I(e(E)).max(N),
      "wasm.compile": e(Boe).pipe(OFn()),
      "theme.set": x(!0),
      "settings.read": I(u({ source: H(), settings: Te(o(), ce()) }))
        .max(H().options.length)
        .refine((n) => y(n).length <= we),
      "config.list": I(
        u({
          pluginId: e(256).endsWith(`@${Rs}`),
          key: e(E).includes("."),
          label: e(E),
          description: e(E).optional(),
          kind: j(["boolean", "choice", "text", "number"]),
          value: J(),
          options: I(e(E)).max(N).optional(),
          isLocked: M(),
        }),
      ).max(Oe),
      "config.set": lC(),
    };
  }),
  ke = /( failed(?: to start)?(?:: \w{1,64}(?=: |$))?| is unreadable| is malformed)(?:[: ].*)?$/s;
function nQe(e, n, r = !1) {
  if (!(e instanceof je)) return (t(`a mod's op threw: ${d(e)}`), { failed: "UNKNOWN" });
  let { message: s } = e,
    l = r ? s : s.replace(ke, "$1");
  return {
    failed: (l === e.message && /: ([A-Z0-9_]{1,32})$/.exec(l)?.[1]) || "REFUSED",
    ...(n && l.length <= X && { said: l }),
  };
}
async function dhi(e, n, r) {
  let { plugin: s, request: l } = L().parse(e),
    g = de(wc(), "store", l.path);
  return Tho({ plugin: s, request: { ...l, path: g } }, n, r);
}
async function Tho(e, n, { callerGone: r }, s) {
  let { plugin: l, says: g, orBytes: z, isVersioned: i, request: p } = L().parse(e);
  if (n.aborted || r?.aborted) return { summary: "gave up", output: { failed: "ABORTED" } };
  let S = z && p.event === "read" && p.as === "text",
    O = (g || s) && /^(stat|exists|list)$/.test(p.event),
    b = await GCe(S ? { ...p, as: "bytes" } : p, l, void 0, s, ze).then(
      (h) => ({ value: p.event === "stat" && !i ? hn(Object(h), "version") : h }),
      (h) => nQe(h, g, O),
    ),
    R = S && "value" in b ? [{ value: be(C().bytes.parse(b.value)) }] : [];
  return {
    summary: p.event,
    output: [...R, b].find((h) => Buffer.byteLength(y(h)) <= Boe) ?? { failed: "TOO_LARGE" },
  };
}
function B(e) {
  return Boe - yRt({ value: e }).bytes;
}
var oe = se(new Map(), (e) => e.clear());
function F({ name: e, writer: n, nth: r }) {
  let s = oe.get(e);
  return s === void 0 || (s.writer === n ? r > s.nth : n > s.writer);
}
function K(e) {
  let n = ge("policySettings");
  return [...Object.keys(n?.env ?? {}), ...(n?.processWrapper === void 0 ? [] : [gD])].some(
    (r) => r.toUpperCase() === e.toUpperCase(),
  );
}
async function ne(e) {
  let { name: n, value: r, writer: s, nth: l, isHeldToSettings: g } = e;
  if (!F(e)) throw new je("$.env.set: OUT_OF_STEP");
  if (qEt(n, r)) throw new je("$.env.set: HOST_RULE");
  if (K(n)) throw new je("$.env.set: PINNED");
  let z = u6o(n, r ?? "", !0);
  if (g && (!z || Qer(n))) throw new je("$.env.set: HELD");
  if ((oe.set(n, { writer: s, nth: l }), nxd(n, r, () => !K(n)), z && !_Yr(n, r ?? "")))
    await FHs({ name: n, value: r }, !0, !1);
  return {};
}
async function QBd(e) {
  let n =
    typeof e === "string" && Buffer.byteLength(e) <= eMa
      ? I(ee()).safeParse(tt(e, !1)).data
      : void 0;
  if (n?.some(F))
    await ue(
      ift().then(() => Promise.allSettled(n.filter(F).map(ne))),
      Ee,
    );
}
async function Me(e, { key: n, value: r }) {
  let s = e.find((g) => g.handle.row.key === n)?.handle,
    l =
      s === void 0
        ? "NO_ROW"
        : s.lockReason !== void 0
          ? "LOCKED"
          : (zOs(s.row, r) ?? (await s.write(r))) === void 0
            ? void 0
            : "NOT_WRITTEN";
  if (l !== void 0) throw new je(`config.set: ${l}`);
}
async function chi(
  e,
  n,
  { callerGone: r, session: s, toolUseContext: l },
  { settingsDropped: g, optionRows: z },
) {
  let i = u({ plugin: o().max(256), pluginId: o().max(256) })
      .extend({ says: x(!0).optional() })
      .and(ve())
      .parse(e),
    { plugin: p, pluginId: S } = i,
    { says: O } = i,
    b = r ? AbortSignal.any([n, r]) : n;
  if (b.aborted) return { summary: "gave up", output: { failed: "ABORTED" } };
  let h = await (async () => {
      switch (i.op) {
        case "process.run": {
          let a = await rHl(i.args, p, { signal: b, pluginId: S }),
            m = B({ ...a, stdout: "", stderr: "" }),
            c = Ols(a.stdout, Math.max(m / 2, m - yRt(a.stderr).bytes)),
            _ = Ols(a.stderr, m - yRt(c).bytes);
          return {
            ...a,
            stdout: c,
            stderr: _,
            isStdoutTruncated: a.isStdoutTruncated || c !== a.stdout,
            isStderrTruncated: a.isStderrTruncated || _ !== a.stderr,
          };
        }
        case "http.fetch":
        case G: {
          let a = i.args.init?.auth;
          if (a !== void 0 && kKi.resolve(p, a) === void 0) throw new je(`${p}: UNKNOWN_HANDLE`);
          let m = await Q0l(i.args, { pluginName: p, pluginStorageId: S }, b, () => {
              O = void 0;
            }),
            c = B({ ...m, text: "" });
          return { ...m, text: Ols(m.text, c) };
        }
        case "env.get": {
          let a = NHs(i.args);
          if (a !== void 0) throw new je(`${p}: ${a}`);
          let { name: m } = i.args,
            c = Ean();
          return c.has(m) ? c.get(m) : ((K(m) ? ddo(m) : void 0) ?? J0l(i.args));
        }
        case "env.set":
          return (await gn(ift(), b, () => new je(`${p}: ABORTED`)), ne(i.args));
        case "process.hookEnv": {
          let { storageV5: a, credentials: m } = l(),
            c = await mUn(S, a, m);
          if (c.plugin === void 0) throw new je(`${p}: NOT_SYNCED`);
          return oHl(
            { pluginRoot: c.plugin.path, pluginStorageId: c.plugin.source },
            i.args.sessionId,
          );
        }
        case "session.info": {
          let { sessionId: a, scratchpad: m } = i.args,
            c = m && ct(a) !== null ? $A(NE(a)) : null,
            _ =
              c !== null &&
              (await re()
                .mkdir(c, { mode: 448 })
                .then(
                  () => !0,
                  () => !1,
                ));
          return {
            transcriptPath: Ils(s.host, a, i.args.transcript) ?? "",
            ...(_ && { scratchpadDir: c }),
          };
        }
        case "session.authorize":
          return vKi(p);
        case "session.machine":
          return G5i();
        case "store.get":
          return pot({ ...i.args, event: "get" }, S);
        case "store.set":
          return pot(
            { event: "set", key: i.args.key, value: i.args.value, ifVersion: i.args.ifVersion },
            S,
          );
        case "store.delete":
          return pot({ ...i.args, event: "delete" }, S);
        case "store.keys":
          return pot({ event: "keys" }, S);
        case "wasm.compile":
          return HTt(i.args.path, i.args.root, p).then((a) => a.toBase64());
        case "settings.read":
          return g().then(() => mEn(i.args).layers?.filter((a) => H().safeParse(a.source).success));
        case "config.list":
          return z().then((a) =>
            a.map((m) => ({ ...hn(m.handle.row, "provider"), pluginId: m.pluginId })),
          );
        case "config.set": {
          let a = i.args;
          if ("source" in a) {
            let { error: m } = await pr(
              a.source,
              qn(a.settings, (c) => c ?? void 0),
              void 0,
              l().storageV5,
            );
            if (m) throw new je("config.set: NOT_WRITTEN");
            return;
          }
          return z().then((m) =>
            b.aborted ? Promise.reject(new je("config.set: ABORTED")) : Me(m, a),
          );
        }
        case "rules.read":
          return (await import("/$bunfs/root/chunk-b4njjnae.js")).rulesReadHere(i.args, l(), b);
      }
    })().then(
      (a) => ({ value: a }),
      (a) => nQe(a, O),
    ),
    { bytes: A, values: w } = yRt(h),
    P = i.op === "store.keys" ? N + 2 : uUn;
  return {
    summary: i.op,
    output: A > Boe ? { failed: "TOO_LARGE" } : w > P ? { failed: "TOO_MANY_VALUES" } : h,
  };
}
async function uhi(e) {
  return { summary: "theme.set", output: {} };
}
var Kor = { holdMs: 25000, leaseMs: 90000 },
  Re = 8,
  Ae = 4096,
  Pe = 256,
  ie = f(() => ({
    "process.spawn": {
      args: u(te()),
      piece: u({ stream: j(["stdout", "stderr"]), text: o().min(1) }),
      result: u({ code: Tf().nullable(), signal: o().max(32).nullable() }),
      sizeOf: (e) => e.text.length,
      open: sHl,
    },
  }));
function Le(e) {
  let r = ie()[e];
  if (r === void 0) throw Error("no such stream is served here");
  return r;
}
var ae = new W(() => ({ held: new Map(), spent: new Set() }));
function le(e, n) {
  e.add(n);
  let [r] = e;
  if (e.size > Pe && r !== void 0) e.delete(r);
}
function Ce(e, n, r, s, l) {
  let g = Le(e),
    z = g.open(g.args.parse(n), r, s);
  return (
    s.signal.addEventListener("abort", () => void kXe(z)),
    () =>
      z
        .next()
        .then((i) =>
          i.done === !0 ? { end: { value: i.value } } : { piece: i.value, size: g.sizeOf(i.value) },
        )
        .catch((i) => ({ end: nQe(i, l) }))
  );
}
async function Pls(e, n, { callerGone: r, session: s }) {
  let {
      id: l,
      plugin: g,
      pluginId: z,
      leaseMs: i,
      says: p,
      ...S
    } = u({
      id: dX(),
      plugin: o().max(256),
      pluginId: o().max(256),
      op: yh((c) => typeof c === "string" && Object.hasOwn(ie(), c)),
      args: ce(),
      leaseMs: T().positive(),
      says: x(!0).optional(),
    }).parse(e),
    { held: O, spent: b } = ae.of(s.host);
  if (n.aborted || r?.aborted) return { summary: "gave up", output: { failed: "ABORTED" } };
  if (O.has(l) || b.has(l)) return { summary: "spent", output: { failed: "SPENT" } };
  if (O.size >= Re) return { summary: "too many", output: { failed: "TOO_MANY_STREAMS" } };
  let R = new AbortController(),
    h = Ce(S.op, S.args, g, { signal: R.signal, pluginId: z }, p),
    A = h(),
    w;
  function P() {
    clearTimeout(a), O.delete(l), R.abort();
  }
  let a = setTimeout(P, Math.min(i, Kor.leaseMs));
  a.unref();
  async function m(c) {
    let _ = [],
      U = 0,
      v = await ue(A, c),
      pe = new Promise((me) => setImmediate(me, void 0));
    while (v !== void 0) {
      if ("end" in v) return { pieces: _, end: v.end };
      if (((U += v.size), U > uMr && _.length > 0)) break;
      _.push(v.piece), (A = h()), (v = _.length < Ae ? await Promise.race([A, pe]) : void 0);
    }
    return { pieces: _ };
  }
  return (
    le(b, l),
    O.set(l, {
      renew: () => void a.refresh(),
      stop: P,
      pull(c, _) {
        if (c === (w?.seq ?? -1) + 1) w = { seq: c, pulled: m(_) };
        return c === w?.seq ? w.pulled : void 0;
      },
    }),
    { summary: S.op, output: {} }
  );
}
async function fhi(e, n, { session: r }) {
  let s = jo("step", [
      u({ step: x("pull"), seq: Tf().nonnegative(), holdMs: T().nonnegative() }),
      u({ step: x("keep") }),
      u({ step: x("stop") }),
    ])
      .and(u({ id: dX() }))
      .parse(e),
    { held: l, spent: g } = ae.of(r.host),
    z = l.get(s.id),
    i = s.step;
  if (s.step === "stop") return (le(g, s.id), z?.stop(), { summary: i, output: {} });
  if (z === void 0) return { summary: i, output: { failed: "GONE" } };
  if ((z.renew(), s.step === "keep")) return { summary: i, output: {} };
  let p = await z.pull(s.seq, Math.min(s.holdMs, Kor.holdMs));
  return { summary: i, output: p === void 0 ? { failed: "OUT_OF_ORDER" } : { value: p } };
}
export {
  _ls,
  Sls,
  wls,
  bls,
  kls,
  vls,
  Els,
  Tls,
  Als,
  Cls,
  Rls,
  xls,
  zor,
  lhi,
  nQe,
  dhi,
  Tho,
  QBd,
  chi,
  uhi,
  Kor,
  Pls,
  fhi,
};
