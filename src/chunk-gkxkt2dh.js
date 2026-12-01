// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { d, b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import { mr } from "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import { PEo } from "/$bunfs/root/chunk-w8dpt9t8.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-4ja1j94k.js";
import "/$bunfs/root/chunk-bbcnyp22.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-38tv0nzg.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import { o, Te } from "/$bunfs/root/chunk-43ad939j.js";
import { je, sns, jHn, qsn, Ysn, uVe } from "/$bunfs/root/chunk-8em4d3fw.js";
import { Gsn, rQo, vli, Eli, uBa, Ksn, zjt } from "/$bunfs/root/chunk-cwznfkfc.js";
import "/$bunfs/root/chunk-2nagfqm8.js";
import "/$bunfs/root/chunk-k5vzsefg.js";
import "/$bunfs/root/chunk-jrsqz6tb.js";
import "/$bunfs/root/chunk-rp9hb2e8.js";
import "/$bunfs/root/chunk-gw60eh8h.js";
import "/$bunfs/root/chunk-damdrea3.js";
import "/$bunfs/root/chunk-0xh61m10.js";
import { n3e, L9n, xHr, evn, H9n, c_t, y1s, cQi, uQi } from "/$bunfs/root/chunk-05tvmg1c.js";
import "/$bunfs/root/chunk-kj41nzdr.js";
import { Age } from "/$bunfs/root/chunk-ct1gzj0k.js";
import { Cvo, Fpn, nzn, Rvo, xvo, Pvo, $pn } from "/$bunfs/root/chunk-j10mza7m.js";
import "/$bunfs/root/chunk-gxfgh1q1.js";
import "/$bunfs/root/chunk-32njg2xr.js";
import { nn } from "/$bunfs/root/chunk-etf87tq1.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { Et, yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
import "/$bunfs/root/chunk-xt4h617p.js";
var ue = {};
yo(ue, {
  MODULE_CHECK_USAGE: () => v,
  MODULE_FLAG: () => $pn,
  WATCHING_WORD: () => g,
  WATCH_EVERY_MS: () => fe,
  WATCH_GRACE_MS: () => ne,
  answerLine: () => Y,
  askedOf: () => V,
  askedWithin: () => J,
  bytesOf: () => j,
  checkModule: () => G,
  compileFromFirstCall: () => Z,
  default: () => ue,
  endModuleCheck: () => _,
  moduleCheckMain: () => Sr,
  processIo: () => Xe,
  processRuntime: () => se,
  refusalLine: () => Q,
  refusalOf: () => X,
  runtimeOf: () => ee,
  threadFrom: () => re,
  threadOptions: () => oe,
  thrownAnswer: () => q,
  watchMemory: () => ce,
  watchSource: () => me,
  watched: () => ie,
  watchedOf: () => pe,
  watchedReady: () => de,
  watching: () => ae,
  written: () => T,
});
import { basename as sr, resolve as z } from "path";
var c = (e) => `${Cvo}${y(e)}
`;
var xe = (e, r) => ({ findings: e, leftOut: r });
var ge = async () =>
  (await import("/$bunfs/root/chunk-6m8c33m1.js").then((m) => Et(m.default, 1))).default;
var h = "@lib";
var he = "/$bunfs/root/lib-es2023.json-6c2f4b81.txt.zst";
var ke = nn(he, import.meta.dirname);
var Oe = () => Te(o(), o()).parse(te(ke));
var F = (e, r) => ({ text: e, leftOut: r });
var k = ["ENOENT", "ENOTDIR", "ENAMETOOLONG"];
var O = (e) => k.includes(sns(e) ?? "");
import { readdir as po } from "fs/promises";
import { basename as fo, dirname as mo } from "path";
var Ee = (e) =>
  po(mo(e)).then(
    (r) => r.some((t) => t.toLowerCase() === fo(e).toLowerCase()),
    (r) => (k.includes(b(r) ?? "") ? !1 : void 0),
  );
async function A(e, r) {
  return !O(r) ? Ee(e) : !1;
}
var E = (e, r, t) => d(t) === rQo(e, r, t).message;
function we(e) {
  return e instanceof je ? vli.find((t) => e.message.endsWith(t)) : void 0;
}
var Ce = "over the limit";
var Re = (e) => [...vli, Ksn(e, uBa(e, "").message).trimStart()];
function be(e, r, t) {
  let s = t instanceof Eli,
    n = Ksn(e.mod.name, d(t)),
    p = n.startsWith(r);
  return s
    ? Ce
    : (Re(e.mod.name).find((m) => n.endsWith(m)) ??
        (p ? n.slice(r.length).replace(/^:? /, "") : n));
}
var l = (e, r) => r.startsWith(`${e.root}/`) && !r.startsWith(`${e.typeRoot}/`);
class a extends je {}
var w = (e, r) => new a(`${e}: ${r} cannot be read`);
async function He(e, r, t) {
  if (O(t)) return;
  let s = l(e, r),
    n = E(e.mod.name, r, t),
    p = n ? await A(r, t) : !1,
    m = s ? p === !0 : p !== !1,
    i = n || (we(t) !== void 0 && s);
  return m ? w(e.mod.name, r) : i ? void 0 : t;
}
import { relative as Ro } from "path";
var Pe = (e, r) => ({ name: e, reason: r });
import { sep as wo } from "path";
var u = (e) => e.split(wo).join("/");
async function Le(e, r, t) {
  let s = await He(e, r, t);
  if (s === void 0) return;
  if (l(e, r)) throw s;
  return Pe(u(Ro(e.root, r)), be(e, r, s));
}
async function _e(e, r, t) {
  return E(e, r, t) && (await A(r, t)) === !0 ? w(e, r) : void 0;
}
var R = (e, r) =>
  zjt(r, e.mod.root, e.mod.name).then(
    (t) => F(t.source, void 0),
    async (t) => F(void 0, await Le(e, r, t)),
  );
async function Se(e) {
  let r = (s) => `${e.typeRoot}/${s}/${xHr}`,
    t = await R(e, r(evn));
  return {
    held: new Map([
      ...Object.entries(Oe()).map(([s, n]) => [`${e.typeRoot}/${h}/${s}`, n]),
      [r(L9n), PEo(e.mod.version)],
      [r(H9n), e.mod.tools],
      [r(evn), t.text ?? y1s([])],
    ]),
    bytes: Buffer.byteLength(t.text ?? ""),
    leftOut: [t.leftOut].flatMap((s) => s ?? []),
  };
}
import { posix as So } from "path";
var Fe = (e, r, t) => ({ file: e, line: r, column: t });
function Ne(e, r, t) {
  let { file: s, start: n } = t,
    p =
      `${e.DiagnosticCategory[t.category].toLowerCase()} TS${t.code}: ` +
      e.flattenDiagnosticMessageText(
        t.messageText,
        `
`,
      );
  if (!(s !== void 0 && n !== void 0)) return Rvo(void 0, p);
  let i = e.getLineAndCharacterOfPosition(s, n);
  return Rvo(Fe(So.relative(r, s.fileName), i.line + 1, i.character + 1), p);
}
function Me(e, r, t) {
  let { ts: s, root: n, parsed: p } = e,
    m = `${e.typeRoot}/${h}`;
  function i(f) {
    if (!r.has(f) && l(e, f) && qsn(f)) t.add(f);
    return r.get(f);
  }
  return {
    fileExists: (f) => i(f) !== void 0,
    readFile: i,
    getSourceFile: (f, le) => {
      let ye = i(f),
        S = ye === void 0 ? void 0 : (p.get(f) ?? s.createSourceFile(f, ye, le));
      if (S !== void 0) p.set(f, S);
      return S;
    },
    getDefaultLibFileName: () => `${m}/${s.getDefaultLibFileName(e.options)}`,
    getDefaultLibLocation: () => m,
    getCurrentDirectory: () => n,
    getCanonicalFileName: (f) => f,
    useCaseSensitiveFileNames: () => !0,
    getNewLine: () => `
`,
    writeFile: () => {
      return;
    },
  };
}
var Ie = (e, r) => ({ program: e, leftOut: r });
var De = (e, r, t) => ({ held: e, bytes: r, leftOut: t });
async function I(e, r, t) {
  let s = await Promise.all(r.slice(0, Ysn).map(async (i) => [i, await R(e, i)])),
    n = s.reduce((i, [, f]) => i + Buffer.byteLength(f.text ?? ""), t.bytes);
  if (n > uVe) throw new a(`${e.mod.name}: its TypeScript files come to more than ${uVe} bytes`);
  let p = De(new Map([...t.held, ...s.map(([i, f]) => [i, f.text])]), n, [
    ...t.leftOut,
    ...s.flatMap(([, i]) => i.leftOut ?? []),
  ]);
  return r.length <= Ysn ? p : I(e, r.slice(Ysn), p);
}
async function D(e, r) {
  let t = new Set(),
    s = e.ts.createProgram({ rootNames: e.rootNames, options: e.options, host: Me(e, r.held, t) });
  return t.size === 0 ? Ie(s, r.leftOut) : D(e, await I(e, [...t], r));
}
import { resolve as Wo } from "path";
function Ke(e) {
  let r = u(Wo(e.root));
  return { mod: e, root: r, typeRoot: `${r}/${u(c_t)}` };
}
var We = (e, r, t) =>
  e.convertCompilerOptionsFromJson({ ...cQi, typeRoots: [t], types: [L9n, H9n, evn] }, r);
import { readdir as qo } from "fs/promises";
var H = (e) =>
  qo(e, { withFileTypes: !0 }).catch((r) => {
    if (dn(r)) return [];
    throw r;
  });
var P = (e) => ["ts", "tsx"].includes(jHn(e));
var K = 1000;
import { join as vo, resolve as U } from "path";
var L = (e, r, t) => ({ folders: e, found: r, listed: t });
import { join as Xo } from "path";
var Be = ["node_modules", "bower_components", "jspm_packages"];
var W = 1e4;
async function B(e, r) {
  if (r.folders.length === 0) return r.found;
  let s = (
      await Promise.all(
        r.folders
          .slice(0, Ysn)
          .map(async (i) => (await H(i)).map((f) => ({ entry: f, path: Xo(i, f.name) }))),
      )
    ).flat(),
    n = r.listed + s.length;
  if (n > W)
    throw new a(`${e}: more than ${W} files and folders under its hooks, types and tests folders`);
  let p = s.filter((i) => !i.entry.name.startsWith(".")),
    m = [...r.found, ...p.filter(({ entry: i }) => i.isFile() && P(i.name)).map((i) => i.path)];
  if (m.length > K)
    throw new a(`${e}: more than ${K} TypeScript files under its hooks, types and tests folders`);
  return B(
    e,
    L(
      [
        ...r.folders.slice(Ysn),
        ...p.filter(({ entry: i }) => i.isDirectory() && !Be.includes(i.name)).map((i) => i.path),
      ],
      m,
      n,
    ),
  );
}
async function Ue(e) {
  let r = U(e.root),
    t = new Set(uQi({ path: r, modulePath: e.entry }).map((s) => U(r, c_t, s)));
  return C([
    ...[U(e.entry)].filter(P),
    ...(await B(
      e.name,
      L(
        (
          await H(r)
        )
          .filter((s) => s.isDirectory())
          .map((s) => vo(r, s.name))
          .filter((s) => t.has(s)),
        [],
        0,
      ),
    )),
  ]).toSorted();
}
async function $e(e) {
  let r = await ge(),
    t = Ke(e),
    { options: s, errors: n } = We(r, t.root, t.typeRoot),
    { program: p, leftOut: m } = await D(
      { ...t, ts: r, options: s, rootNames: (await Ue(e)).map(u), parsed: new Map() },
      await Se(t),
    );
  return xe(
    [...n, ...r.getPreEmitDiagnostics(p)].map((i) => Ne(r, t.root, i)),
    m,
  );
}
var qe = (e) => ({ kind: "refused", message: e });
var ze = (e) => ({ kind: "threw", message: e });
function q(e) {
  return e instanceof a || e instanceof Gsn ? qe(d(e)) : ze(d(e));
}
var Y = async (e, r) =>
  c(
    await r()
      .then((t) =>
        $e({
          root: z(e.root),
          name: sr(z(e.root)),
          entry: z(e.entry),
          version: {
            ISSUES_EXPLAINER:
              "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.1.333",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2026-11-30T17:08:29Z",
            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
            HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
            DD_SOURCEMAP_GROUP: "default",
          }.VERSION,
          tools: t,
        }),
      )
      .then((t) => nzn(t.findings, t.leftOut), q),
  );
var J = (e, r, t) => ({ entry: e, root: r, bytes: t });
var j = (e) => (/^[1-9][0-9]*$/.test(e) ? Number(e) : Number.NaN);
function V(e) {
  let [r, t, s, n, ...p] = e,
    m = n === void 0 ? void 0 : j(n);
  return r === $pn &&
    t !== void 0 &&
    s !== void 0 &&
    p.length === 0 &&
    (m === void 0 || (Number.isSafeInteger(m) && m > 0))
    ? J(t, s, m)
    : void 0;
}
var Ye = Object.freeze({ kind: "no-runtime" });
var Q = (e) => `claude plugin validate: ${mr(e)}
`;
import { basename as Je, resolve as Ve } from "path";
async function X(e) {
  let r = Ve(e.root),
    t = Ve(e.entry);
  return t !== r && n3e(r, t)
    ? zjt(t, r, Je(r)).then(
        () => {
          return;
        },
        async (n) => d((await _e(Je(r), t, n)) ?? n),
      )
    : `${t} is not in ${r}`;
}
async function G(e, r, t) {
  let s = t !== void 0 && e.entry === e.root,
    n = s ? void 0 : await X(e);
  if (n !== void 0) return (await r.refuse(Q(n)), 1);
  let p = await r.ready(s);
  if (p && s)
    return (
      await r.write(c(Fpn("memory"))), await r.write(await t()), await r.write(c(nzn([], []))), 0
    );
  return (await r.write(p ? await Y(e, r.tools) : c(Ye)), 0);
}
async function _(e) {
  await Promise.all(
    [process.stdout, process.stderr].map((r) => new Promise((t) => r.write("", t))),
  ),
    process.exit(e);
}
var v = `claude plugin validate: ${$pn} takes a hooks module, the mod's folder and at most a memory limit in bytes
`;
async function Qe() {
  return (await import("/$bunfs/root/chunk-gdzqc7g6.js")).default;
}
var T = (e, r) =>
  new Promise((t) => {
    e.write(r, () => t());
  });
var Xe = (e) => ({
  write: (r) => T(process.stdout, r),
  refuse: (r) => T(process.stderr, r),
  ready: e,
  tools: Qe,
});
function Z() {
  Age();
}
var ee = (e, r) => ({ compileFromFirstCall: e, startThread: r });
var oe = (e) => ({ name: "watch", workerData: e });
var re = (e, r) => new Worker(`data:text/javascript,${encodeURIComponent(e)}`, oe(r));
function se() {
  return ee(typeof Bun < "u" ? Z : void 0, typeof Worker < "u" ? re : void 0);
}
var ne = 2000;
var ie = (e, r, t) => ({
  bytes: e,
  parent: r,
  ms: t,
  more: new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT)),
});
var pe = (e, r) => ie(e.bytes ?? xvo, r, Pvo + (e.entry === e.root ? 0 : ne));
var fe = 50;
var g = "watching";
var me = () =>
  [
    "const { writeSync } = require('fs')",
    "const held = require('worker_threads').workerData",
    "const end = () => process.kill(process.pid, 'SIGKILL')",
    "const endSaying = line => {",
    "  try {",
    "    writeSync(1, line)",
    "  } finally {",
    "    end()",
    "  }",
    "}",
    "const since = performance.now()",
    "const look = () => {",
    "  if (![held.bytes, held.parent, held.ms].every(Number.isFinite)) {",
    "    return end()",
    "  }",
    "  if (process.memoryUsage.rss() > held.bytes) {",
    `    endSaying(${y(c(Fpn("memory")))})`,
    "  }",
    "  if (process.ppid !== held.parent) {",
    "    end()",
    "  }",
    "  if (performance.now() - since > held.ms + Atomics.load(held.more, 0)) {",
    `    endSaying(${y(c(Fpn("time")))})`,
    "  }",
    "}",
    "const watch = () => {",
    "  try {",
    "    look()",
    "  } catch {",
    "    end()",
    "  }",
    "}",
    "watch()",
    `setInterval(watch, ${fe})`,
    `postMessage(${y(g)})`,
    "",
  ].join(`
`);
function ae(e) {
  function r(t) {
    e.addEventListener("message", (s) => t(s.data === g), { once: !0 }),
      e.addEventListener("error", () => t(!1), { once: !0 }),
      e.addEventListener("close", () => t(!1), { once: !0 });
  }
  return new Promise(r).finally(() => e.unref?.());
}
function ce(e, r) {
  let { startThread: t } = r;
  return r.compileFromFirstCall !== void 0 && t !== void 0
    ? Promise.resolve(me())
        .then((n) => t(n, e))
        .then(ae)
        .catch(() => !1)
    : Promise.resolve(!1);
}
function de(e, r) {
  async function t(s) {
    let n = await ce(e, r);
    if (n && !s) r.compileFromFirstCall?.();
    return n;
  }
  return t;
}
async function Sr(e, r, t, s = se()) {
  let n = V(e);
  if (n === void 0) return (await T(process.stderr, v), _(1));
  let p = pe(n, r);
  return _(await G(n, Xe(de(p, s)), () => t(n.root, p.more)));
}
export {
  v as MODULE_CHECK_USAGE,
  $pn as MODULE_FLAG,
  g as WATCHING_WORD,
  fe as WATCH_EVERY_MS,
  ne as WATCH_GRACE_MS,
  Y as answerLine,
  V as askedOf,
  J as askedWithin,
  j as bytesOf,
  G as checkModule,
  Z as compileFromFirstCall,
  ue as default,
  _ as endModuleCheck,
  Sr as moduleCheckMain,
  Xe as processIo,
  se as processRuntime,
  Q as refusalLine,
  X as refusalOf,
  ee as runtimeOf,
  re as threadFrom,
  oe as threadOptions,
  q as thrownAnswer,
  ce as watchMemory,
  me as watchSource,
  ie as watched,
  pe as watchedOf,
  de as watchedReady,
  ae as watching,
  T as written,
};
