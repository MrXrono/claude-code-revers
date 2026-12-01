// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, at, Pln, Af, kqa, enr, Eqa } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ut, bCt, t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { gSd } from "/$bunfs/root/chunk-d8nsajt0.js";
import { Lv } from "/$bunfs/root/chunk-1qref4py.js";
import { ZDn, KK } from "/$bunfs/root/chunk-bshgsv3r.js";
import { cM, c1 } from "/$bunfs/root/chunk-ztabswsf.js";
import { _c } from "/$bunfs/root/chunk-qg8922hf.js";
import { jy, pIt } from "/$bunfs/root/chunk-4jy48ppr.js";
import { yp, Rf, c_, mi, r0e, q5e, OC, Ekn, OLt, eB } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { FCr, XIl, L0, hx } from "/$bunfs/root/chunk-80fdvzwc.js";
import { RCi, ako } from "/$bunfs/root/chunk-reqqz82z.js";
import { Ja } from "/$bunfs/root/chunk-8qtefhks.js";
import { ctd } from "/$bunfs/root/chunk-vh0gycq3.js";
import { ftn, ptn } from "/$bunfs/root/chunk-91sf71kv.js";
import { ACi, lPt, CCi } from "/$bunfs/root/chunk-06cfg9zv.js";
import { wpr } from "/$bunfs/root/chunk-6tq5wrwc.js";
import { dPt } from "/$bunfs/root/chunk-jnhnqqfn.js";
import { WE, NU } from "/$bunfs/root/chunk-85ahdjc2.js";
import { nRo } from "/$bunfs/root/chunk-cdapyfq4.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { unlink as S } from "fs/promises";
import { createServer as L } from "net";
import { join as N } from "path";
import { StringDecoder as H } from "string_decoder";
class E {
  resolver = null;
  registerResolver(e) {
    this.resolver = e;
  }
}
var R = new W(() => new E());
function sko(e, r) {
  R.of(e).registerResolver(r);
}
function D(e, r) {
  return R.of(e).resolver?.(r) ?? !1;
}
class _ {
  runner = null;
  registerRunner(e) {
    this.runner = e;
  }
}
var P = new W(() => new _());
function bCi(e, r) {
  P.of(e).registerRunner(r);
}
function b(e, r) {
  try {
    return P.of(e).runner?.(r) ?? !1;
  } catch (n) {
    return (t(`[bg-rv] command runner threw, queueing the reply: ${d(n)}`, { level: "warn" }), !1);
  }
}
import { rm as M } from "fs/promises";
import { join as U } from "path";
class l {
  static NAME = ".prompt-draft";
  static MAX_BYTES = 262144;
  #t;
  #r;
  #e = Promise.resolve();
  #n;
  constructor(e) {
    this.#t = e;
  }
  follow() {
    return ((this.#n ??= this.#t.subscribe(this.#s)), this.#o());
  }
  settled() {
    return this.#i(this.#e);
  }
  dispose() {
    this.#n?.(), (this.#n = void 0);
  }
  #s = () => {
    let { value: e, cameBack: r } = this.#t.getState();
    if (e !== this.#r?.value || r !== this.#r.cameBack) this.#o();
  };
  #o(e = s.CLAUDE_JOB_DIR) {
    if (((this.#r = this.#t.getState()), e)) this.#e = this.#e.then(() => this.#a(e)).catch(Rf);
    return this.#e;
  }
  #a(e) {
    let { value: r, cameBack: n } = this.#t.getState(),
      o = U(e, l.NAME);
    return r !== "" && !n
      ? lPt(o, ne(r, l.MAX_BYTES))
      : M(o, { force: !0 }).catch((u) => (Rf(u), lPt(o, "")));
  }
  async #i(e) {
    return (await e, e === this.#e ? void 0 : this.#i(this.#e));
  }
}
var j = 3,
  J = 5000;
class A {
  server;
  current = void 0;
  heartbeat;
  wedgeTimer = void 0;
  wedgeDisarmed = !1;
  authToken;
  currentAuthed = !1;
  unadmitted = new Set();
  admitOnAccept;
  silentPeerTimeoutMs = s.CLAUDE_BG_SILENT_PEER_TIMEOUT_MS || J;
  unauthedDrops = 0;
  gateReported = !1;
  nativeBrowserEnv;
  pendingInteractiveMarks;
  storageV5;
  promptInput = jy(B());
  promptDraftFile = new l(this.promptInput);
  promptStash = new CCi(this.promptInput);
  constructor(e, r, n, o, a, u) {
    (this.authToken = r),
      (this.admitOnAccept = n),
      (this.storageV5 = u),
      (this.nativeBrowserEnv = o),
      (this.pendingInteractiveMarks = a),
      (this.server = L((p) => this.onConnection(p))),
      this.server.on("error", (p) => t(`[bg-rv] server error: ${String(p)}`, { level: "warn" })),
      this.server.listen(e),
      this.server.unref(),
      (this.heartbeat = setInterval(() => this.send({ type: "heartbeat" }), 30000)),
      this.heartbeat.unref();
  }
  admit(e) {
    e.setTimeout(0),
      this.current?.destroy(),
      (this.current = e),
      (this.currentAuthed = !1),
      enr(!1),
      wpr(!1);
    while (this.pendingInteractiveMarks.length > 0) {
      let r = this.pendingInteractiveMarks[0];
      if (r === void 0 || !this.send(r)) break;
      this.pendingInteractiveMarks.shift();
    }
    (this.unauthedDrops = 0),
      (this.gateReported = !1),
      this.clearPreBootState().catch((r) => {
        if (!q(r)) Rf(r);
      }),
      this.restorePromptDraft().catch(() => {}),
      this.promptStash.restore().catch(i),
      e.once("close", () => {
        if (this.current === e) (this.current = void 0), enr(!1), wpr(!1);
      });
  }
  onConnection(e) {
    if ((e.on("error", () => e.destroy()), this.admitOnAccept)) this.admit(e);
    else
      this.unadmitted.add(e),
        e.once("close", () => this.unadmitted.delete(e)),
        e.setTimeout(this.silentPeerTimeoutMs, () => {
          t(`[bg-rv] closed a connection that wrote nothing in ${this.silentPeerTimeoutMs}ms`),
            e.destroy();
        });
    let r = "",
      n = new H("utf8");
    e.on("data", (o) => {
      if (this.current !== e && !this.unadmitted.has(e)) {
        e.destroy();
        return;
      }
      r += n.write(o);
      let a;
      while (
        (a = r.indexOf(`
`)) >= 0
      ) {
        let u = r.slice(0, a);
        if (((r = r.slice(a + 1)), u)) {
          if (this.unadmitted.delete(e)) this.admit(e);
          this.handleLine(u);
        }
      }
      if (r.length > 1048576) (r = ""), e.destroy();
    });
  }
  stop() {
    clearInterval(this.heartbeat),
      clearTimeout(this.wedgeTimer),
      (this.wedgeTimer = void 0),
      this.current?.destroy(),
      (this.current = void 0);
    for (let e of this.unadmitted) e.destroy();
    this.unadmitted.clear(),
      enr(!1),
      wpr(!1),
      this.restoreNativeBrowserEnv(),
      this.promptDraftFile.dispose(),
      this.promptStash.dispose(),
      this.server.close();
  }
  send(e) {
    if (!this.current || this.current.destroyed) return !1;
    try {
      return (
        this.current.write(
          y(e) +
            `
`,
        ),
        !0
      );
    } catch {
      return !1;
    }
  }
  noteUnauthedRejection() {
    if ((this.unauthedDrops++, !this.gateReported && this.unauthedDrops >= j))
      (this.gateReported = !0), m("bg_rv_gate", "unauthed_drops");
  }
  restoreNativeBrowserEnv() {
    if (this.nativeBrowserEnv === void 0) s.unset("BROWSER");
    else s.set("BROWSER", this.nativeBrowserEnv);
  }
  handleLine(e) {
    let r;
    try {
      r = te(e);
    } catch {
      return;
    }
    if (!r || typeof r !== "object") return;
    if ("role" in r) {
      if (this.authToken)
        if ("auth" in r && KK(r.auth, this.authToken)) {
          if (((this.currentAuthed = !0), !this.gateReported))
            (this.gateReported = !0), c("bg_rv_gate");
        } else {
          if (!this.currentAuthed) this.noteUnauthedRejection();
          this.send({ type: "auth-rejected" });
        }
      return;
    }
    let n = r;
    if (this.authToken && !this.currentAuthed && n.type !== "repaint") {
      if (
        (t(
          `[bg-rv] dropped ${typeof n.type === "string" ? n.type : "unknown"} from un-authed connection`,
          { level: "warn" },
        ),
        n.type !== "attacher-caps" &&
          n.type !== "program-status-viewers" &&
          n.type !== "clients-started-by")
      )
        this.noteUnauthedRejection();
      this.send({ type: "reply-rejected" });
      return;
    }
    if (n.type === "shutdown") {
      K(this.promptDraftFile, this.storageV5);
      return;
    }
    if (n.type === "repaint") {
      z();
      return;
    }
    if (n.type === "attacher-caps") {
      this.handleAttachedClientCapabilities(n);
      return;
    }
    if (n.type === "program-status-viewers") {
      Eqa({ keep: n.keep === "all" || n.keep === "some" ? n.keep : "none" });
      return;
    }
    if (n.type === "clients-started-by") {
      ctd(typeof n.startedBy === "string" ? n.startedBy : "unknown");
      return;
    }
    if (n.type === "reply" && typeof n.text === "string") X(n);
  }
  handleAttachedClientCapabilities(e) {
    if ((kqa(e.caps), enr(!0), wpr(!e.caps && e.attachers === 0), e.caps)) RCi(Date.now());
    else ako();
    if ((gSd(e.caps?.colorLevel), !e.caps)) this.restoreNativeBrowserEnv();
    else if (typeof e.caps.browser === "string") s.set("BROWSER", e.caps.browser);
    else s.unset("BROWSER");
    if (e.caps?.systemTheme) nRo(e.caps.systemTheme);
  }
  async waitForInkMount(e) {
    for (let r = 0; !Ja().has(process.stdout); r++) {
      if (r >= 60 || this.current !== e) return !1;
      await G(500);
    }
    return !0;
  }
  async clearPreBootState() {
    let e = s.CLAUDE_JOB_DIR;
    if (!e) return;
    if (!(await this.waitForInkMount(this.current))) return;
    await r0e(async () => {
      let r = await mi(e, this.storageV5);
      if (!r) return;
      if (!r.forkSourceAlive) {
        let o = FCr(s.CLAUDE_CODE_RESUME_SOURCE_ALIVE);
        if (o) await yp(e, { ...r, ...o }, this.storageV5), Object.assign(r, o);
      }
      if (r.state === "working" && r.detail === q5e) this.armStartupWedgeWatchdog(e);
      let n = (o) => {
        let a = L0.current();
        return o.tempo === "blocked" && Ekn(o) && !(a?.overlay === !0 && a.text === o.needs);
      };
      if (n(r)) {
        let o = (await mi(e, this.storageV5)) ?? r;
        if (!n(o)) return;
        await yp(
          e,
          {
            ...o,
            ...(OLt.includes(o.state) && { state: "running" }),
            tempo: "idle",
            needs: void 0,
            needsOverlay: void 0,
            block: void 0,
            updatedAt: new Date().toISOString(),
          },
          this.storageV5,
        ),
          this.send({
            type: "state",
            patch: { ...(OLt.includes(o.state) && { state: "running" }), tempo: "idle", needs: "" },
          });
        return;
      }
      if (!OLt.includes(r.state)) return;
      if (r.tempo === "blocked") return;
      await yp(
        e,
        { ...r, state: "running", tempo: "idle", updatedAt: new Date().toISOString() },
        this.storageV5,
      ),
        this.send({ type: "state", patch: { state: "running", tempo: "idle" } });
    });
  }
  armStartupWedgeWatchdog(e) {
    if (this.wedgeDisarmed) return;
    clearTimeout(this.wedgeTimer);
    let r = s.CLAUDE_BG_STARTUP_WEDGE_MS || 45000;
    (this.wedgeTimer = setTimeout((n) => this.onStartupWedgeTimeout(n), r, e)),
      this.wedgeTimer.unref();
  }
  disarmStartupWedgeWatchdog() {
    (this.wedgeDisarmed = !0), clearTimeout(this.wedgeTimer), (this.wedgeTimer = void 0);
  }
  onStartupWedgeTimeout(e) {
    mi(e, this.storageV5)
      .then(async (r) => {
        if (
          this.wedgeDisarmed ||
          r?.state !== "working" ||
          r.detail !== q5e ||
          r.tempo === "blocked"
        )
          return;
        await yp(
          e,
          { ...r, tempo: "blocked", detail: f, needs: g, updatedAt: new Date().toISOString() },
          this.storageV5,
        ),
          this.send({ type: "state", patch: { tempo: "blocked", detail: f, needs: g } });
      })
      .catch((r) => {
        if (!q(r)) Rf(r);
      });
  }
  async restorePromptDraft() {
    let e = s.CLAUDE_JOB_DIR;
    if (!e) return;
    let r = N(e, l.NAME),
      n = await kp(r, 4 * l.MAX_BYTES);
    if (n === null) return;
    await S(r).catch(() => {});
    let o = ACi(n);
    if (!o) return;
    if (!ftn()) ptn(o);
    if (!(await this.waitForInkMount(this.current))) return;
    if (this.promptInput.getState().value === "") pIt(this.promptInput, o);
  }
}
class T {
  server = void 0;
}
var V = new W(() => new T());
function B() {
  return F();
}
function w() {
  return B().host;
}
function v() {
  return V.of(w());
}
async function nWd(e) {
  let r = s.CLAUDE_BG_RENDEZVOUS_SOCK,
    n = v();
  if (!r || n.server) return;
  let o = s.BROWSER,
    a = [];
  XIl((h) => {
    let k = { type: "interactive-mark", ...h };
    if (r4e(k)) return !0;
    return (a.push(k), !0);
  }),
    s.unset("CLAUDE_BG_RENDEZVOUS_SOCK");
  let u = s.CLAUDE_BG_RV_AUTH;
  s.unset("CLAUDE_BG_RV_AUTH");
  let p = s.CLAUDE_BG_SOCKET_TOKENS_PATH;
  if ((s.unset("CLAUDE_BG_SOCKET_TOKENS_PATH"), p)) {
    let h = await ZDn(p);
    if (h?.rvAuth) u = h.rvAuth;
    await S(p).catch(() => {});
  }
  let I = s.CLAUDE_BG_SOCK_ADMIT_SILENT_PEERS === "1" || (!u && !p);
  await S(r).catch(() => {}), (n.server = new A(r, u, I, o, a, e));
  let x = n.server;
  Ut(() => x.promptStash.flush());
}
function r4e(e) {
  return v().server?.send(e) ?? !1;
}
function K(e, r) {
  r4e({ type: "shutting-down" });
  let n = _c(),
    o = [e.follow()];
  if (n) {
    let a = n.getLastSequenceNum();
    n.teardown({ skipArchive: !0 }).catch(() => {});
    let u = s.CLAUDE_JOB_DIR;
    if (u && a > 0) o.push(Y(u, a, r).catch(() => {}));
  }
  o.push(bCt()),
    Promise.race([
      Promise.all(o)
        .catch(() => {})
        .then(() => Promise.all([e.settled(), r0e(async () => {})])),
      G(5000),
    ]).finally(() => {
      process.exit(0);
    });
}
function z() {
  if (Af() !== null) RCi(Date.now());
  if (!Ja().get(process.stdout)?.forceRedraw({ flushReact: !0 }))
    process.stdout.write(
      c1 +
        cM +
        `
  \x1B[2mSession can't redraw right now \u2014 Ctrl+Z to detach\x1B[0m
`,
    );
  r4e({ type: "repaint-done" });
}
function X(e) {
  if (e.nextTurn === !0) {
    hx({
      agentId: at(),
      mode: "prompt",
      value: e.text,
      priority: "next",
      origin: { kind: "human" },
      skipSlashCommands: !0,
    }),
      Pln(),
      t(`[bg-rv] enqueued next-turn prompt (${e.text.length} chars)`);
    return;
  }
  if (D(w(), e.text)) {
    t(`[bg-rv] peer reply answered question (${e.text.length} chars)`);
    return;
  }
  let r = dPt(e.text);
  if (!r && b(w(), e.text)) {
    t(`[bg-rv] peer reply ran at once (${e.text.length} chars)`);
    return;
  }
  let n = WE(e.text);
  if (
    (hx({
      agentId: at(),
      mode: n,
      value: NU(e.text),
      priority: "next",
      origin: { kind: "human" },
      ...(r && { skipSlashCommands: !0, skipAttachments: !0 }),
    }),
    n === "prompt" && !e.text.trim().startsWith("/"))
  )
    Pln();
  t(`[bg-rv] enqueued reply (${e.text.length} chars)`);
}
var f = "stuck on a startup dialog",
  g = "open this session to continue setup";
function kCi() {
  v().server?.disarmStartupWedgeWatchdog();
}
async function C(e, r, n, o) {
  let a = await mi(e, o);
  if (!a) return { kind: "refused" };
  if (a.tempo === "blocked" && a.needs === r) return { kind: "already" };
  if (a.tempo === "blocked" && a.needs !== OC) return { kind: "refused" };
  return (
    await yp(
      e,
      { ...a, tempo: "blocked", detail: n, needs: r, updatedAt: new Date().toISOString() },
      o,
    ),
    r4e({ type: "state", patch: { tempo: "blocked", detail: n, needs: r } }),
    { kind: "wrote", prior: { tempo: a.tempo, needs: a.needs, detail: a.detail } }
  );
}
async function O(e, r, n, o) {
  let a = await mi(e, o);
  if (!a || a.tempo !== "blocked" || a.needs !== r) return;
  await yp(e, { ...a, ...n, updatedAt: new Date().toISOString() }, o),
    r4e({ type: "state", patch: { tempo: n.tempo, needs: n.needs, detail: n.detail } });
}
async function oWd(e, r) {
  let n = s.CLAUDE_JOB_DIR;
  if (!n || v().server?.wedgeDisarmed) return;
  let o = e ? `${f} (${e})` : f,
    a = await C(n, g, o, r);
  return a.kind === "wrote" ? a.prior : void 0;
}
async function rWd(e, r) {
  let n = s.CLAUDE_JOB_DIR;
  if (!n) return;
  await O(n, g, e, r);
}
async function vCi(e, r, n) {
  let o = s.CLAUDE_JOB_DIR;
  if (!o) return { kind: "refused" };
  return r0e(() => C(o, e, r, n));
}
async function ECi(e, r, n) {
  let o = s.CLAUDE_JOB_DIR;
  if (!o) return;
  await r0e(() => O(o, e, r, n));
}
async function TCi(e) {
  let r = s.CLAUDE_CODE_SESSION_KIND === "bg" ? s.CLAUDE_JOB_DIR : void 0,
    n = r ?? Lv()?.jobDir;
  if (!n) return;
  let o = await mi(n, e);
  if (
    o?.replayOwed === !0 &&
    (await r0e(async () => {
      c_(n);
      let u = await mi(n, e);
      if (u?.replayOwed !== !0 || u.tempo !== "active" || !eB(u.state)) return !1;
      return yp(
        n,
        { ...u, tempo: "idle", replayOwed: void 0, updatedAt: new Date().toISOString() },
        e,
      ).then(
        () => !0,
        (p) => (Rf(p), !1),
      );
    }))
  ) {
    r4e({ type: "state", patch: { tempo: "idle" } });
    return;
  }
  if (!r || !o || o.state !== "working" || o.tempo !== "active") return;
  await yp(n, { ...o, tempo: "blocked", needs: OC, updatedAt: new Date().toISOString() }, e),
    r4e({ type: "state", patch: { tempo: "blocked", needs: OC } });
}
async function Y(e, r, n) {
  let o = await mi(e, n);
  if (!o || o.bridgeSessionSeq === r) return;
  await yp(e, { ...o, bridgeSessionSeq: r, updatedAt: new Date().toISOString() }, n);
}
export { sko, bCi, nWd, r4e, kCi, oWd, rWd, vCi, ECi, TCi };
