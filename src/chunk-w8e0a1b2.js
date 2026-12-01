// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, H, d, b, bI } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ut, nm, t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Gb, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { S, tW } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Z2e } from "/$bunfs/root/chunk-1qref4py.js";
import { Tes } from "/$bunfs/root/chunk-64d7572k.js";
import { Ph } from "/$bunfs/root/chunk-16659z4r.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { XXo, JXo } from "/$bunfs/root/chunk-04fj4bxn.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { tad } from "/$bunfs/root/chunk-qfz87zr9.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { sHn, Aes, usn, Mco } from "/$bunfs/root/chunk-rff323c7.js";
import { wes } from "/$bunfs/root/chunk-fpen4vnx.js";
import { oU, Qsi, my } from "/$bunfs/root/chunk-y3ygk339.js";
import { bNn } from "/$bunfs/root/chunk-km97xqf9.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { rU, gTt, Oz, sU } from "/$bunfs/root/chunk-3z8bwdme.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { posix as Ft } from "path";
import { AsyncLocalStorage as Pt } from "async_hooks";
var Ne = ["setup", "prompt_producers", "ambient_start", "ambient_wait", "render"],
  Ue = ["size_under_25_kb", "size_25_to_50_kb", "size_50_to_256_kb", "size_over_256_kb"],
  _e = 1024;
class be {
  begun = 0;
  ms = 0;
  #e = 0;
  #t = 0;
  begin() {
    if ((this.begun++, this.#e++ === 0)) this.#t = performance.now();
    let e = !1;
    return () => {
      if (e) return;
      if (((e = !0), this.#e > 0 && --this.#e === 0)) this.ms += performance.now() - this.#t;
    };
  }
  stop() {
    if (this.#e > 0) (this.#e = 0), (this.ms += performance.now() - this.#t);
  }
}
class kna {
  beganAt = performance.now();
  #e = this.beganAt;
  #t = 0;
  #n = {};
  #r = { token_count: new be(), changed_file_read: new be() };
  #s = {};
  #i = !1;
  get markedAt() {
    return this.#e;
  }
  mark(e) {
    if (this.#i) return;
    let n = performance.now();
    (this.#n[e] = (this.#n[e] ?? 0) + n - this.#e), (this.#e = n);
  }
  producerBegan() {
    if (!this.#i) this.#t++;
  }
  begin(e) {
    return this.#i ? () => {} : this.#r[e].begin();
  }
  noteDiffersFile(e, n) {
    if (this.#i) return;
    let r =
      e < 25 * _e
        ? "size_under_25_kb"
        : e < 50 * _e
          ? "size_25_to_50_kb"
          : e <= 256 * _e
            ? "size_50_to_256_kb"
            : "size_over_256_kb";
    if (((this.#s[r] = (this.#s[r] ?? 0) + 1), n)) this.#s.hash_only = (this.#s.hash_only ?? 0) + 1;
  }
  finish() {
    if (this.#n.setup !== void 0) this.mark("render");
    return (
      this.#r.token_count.stop(),
      this.#r.changed_file_read.stop(),
      (this.#i = !0),
      {
        beganAt: this.beganAt,
        partMs: this.#n,
        producers: this.#t,
        tokenCounts: this.#r.token_count.begun,
        tokenCountMs: this.#r.token_count.ms,
        changedFileReadMs:
          this.#r.changed_file_read.begun > 0 ? this.#r.changed_file_read.ms : void 0,
        differsFiles: this.#s,
      }
    );
  }
}
var ge = new Pt();
function i2l(e, n) {
  return ge.run(e, n);
}
function GWs() {
  return ge.getStore();
}
function zWs(e, n) {
  let r = ge.getStore();
  if (r === void 0) return n();
  let o = r.begin(e);
  try {
    let u = n();
    return (u.then(o, o), u);
  } catch (u) {
    throw (o(), u);
  }
}
import { mkdirSync as Rt } from "fs";
import { posix as wt } from "path";
import { posix as Tt } from "path";
var qe = "cc-shell",
  ae = se({ dir: void 0, joinCommand: void 0 }, (e) => {
    (e.dir = void 0), (e.joinCommand = void 0);
  });
function U$o(e) {
  (ae.dir = e), (ae.joinCommand = e === void 0 ? void 0 : vna(e));
}
function vna(e) {
  return `{ { \\builtin echo 0 >| ${Cr([Tt.join(e, "tasks")])}; } 2>/dev/null || :; }`;
}
function a2l() {
  return ae.joinCommand;
}
function Ie() {
  return ae.dir;
}
var B$o = "/sys/fs/cgroup/cpuacct";
function I$r(e) {
  for (let n of e.split(`
`)) {
    let [, r, ...o] = n.split(":");
    if (r === "cpuacct" && o.length > 0) return o.join(":");
  }
  return;
}
function M$r(e, n = Rt) {
  let r = e.split("/").filter(Boolean);
  if (r.length < 2 || r.at(-1)?.startsWith("cc-") || r.includes("..")) return;
  let o = wt.join(B$o, e, qe);
  try {
    n(o);
  } catch (u) {
    if (b(u) !== "EEXIST") {
      t(
        `Bash-tool CPU will not be measured separately, and nothing else changes: could not make the cpuacct group ${o} (${b(u) ?? d(u)})`,
      );
      return;
    }
  }
  return o;
}
function KWe(e) {
  try {
    let n = Z2e(e).trim(),
      r = n === "" ? Number.NaN : Number(n);
    return Number.isFinite(r) ? r / 1e6 : void 0;
  } catch {
    return;
  }
}
var Ct = [
    "boot_process",
    "boot_session",
    "boot_load",
    "boot_init",
    "boot_mcp",
    "boot_hydrate",
    "boot_connect",
    "open",
    "attachments",
    "prepare",
    "schemas",
    "normalize",
    "build",
  ],
  vt = ["stream", "permission", "tool", "send"],
  kt = ["uploads", "telemetry"];
var Kn = ["rest", "after_stream", ...Ct, ...vt, ...kt];
function xt() {}
var I = se({ clock: void 0 }, (e) => {
  e.clock = void 0;
});
function ze(e) {
  I.clock?.setPhase(e);
}
function $e(e, n) {
  I.clock?.setPhaseWithin(e, n);
}
function je(e, n) {
  I.clock?.endPhaseWithin(e, n);
}
function j$o(e) {
  return I.clock?.openWindow(e) ?? xt;
}
function Ena(e) {
  return I.clock?.enterSpan(e) ?? "not_clocked";
}
function Tna(e) {
  I.clock?.leaveSpan(e);
}
import { readFileSync as At } from "fs";
function k9t() {
  try {
    let e = At("/proc/self/status", "utf8"),
      n = Se(e, "VmRSS");
    return n === void 0
      ? void 0
      : { rssMib: n, anonMib: Se(e, "RssAnon"), peakRssMib: Se(e, "VmHWM") };
  } catch {
    return;
  }
}
function Se(e, n) {
  let r = new RegExp(`^${n}:\\s+(\\d+) kB$`, "m").exec(e),
    o = Math.round(Number(r?.[1]) / 1024);
  return Number.isSafeInteger(o) ? o : void 0;
}
import { posix as Ge } from "path";
var w = se(
  { open: 0, opened: 0, noWindowSince: void 0, noWindow: { cpuMs: 0, wallMs: 0 } },
  (e) => {
    (e.open = 0),
      (e.opened = 0),
      (e.noWindowSince = void 0),
      (e.noWindow = { cpuMs: 0, wallMs: 0 });
  },
);
function He(e, n) {
  if (e !== void 0 && w.noWindowSince !== void 0)
    (w.noWindow.cpuMs += Math.max(0, e.cpuMs - w.noWindowSince.cpuMs)),
      (w.noWindow.wallMs += Math.max(0, e.atMs - w.noWindowSince.atMs));
  w.noWindowSince = n ? e : void 0;
}
function Ana(e, n) {
  if (w.open === 0) He(e === void 0 ? void 0 : { cpuMs: e, atMs: n }, !0);
  let r = w.noWindow;
  return ((w.noWindow = { cpuMs: 0, wallMs: 0 }), r);
}
function ye() {
  return We() ? void 0 : Ie();
}
function l2l(e) {
  let n = ye();
  if (n === void 0) return;
  let r = Ge.join(n, "cpuacct.usage"),
    o = KWe(r),
    u;
  try {
    u = Z2e(Ge.join(n, "tasks")) === "";
  } catch {}
  if (w.open === 0) He(o === void 0 ? void 0 : { cpuMs: o, atMs: performance.now() }, !1);
  return (
    w.open++,
    w.opened++,
    {
      usageFile: r,
      join: o === void 0 ? "uncertain" : e,
      openedAtMs: o ?? 0,
      sharedAtOpen: w.open > 1 || u !== !0,
      onlyLeftRunningAtOpen: w.open === 1 && u === !1,
      sequence: w.opened,
      closed: !1,
      held: !1,
      released: !1,
    }
  );
}
function d2l(e) {
  e.held = !0;
}
function Cna(e, n) {
  if (((e.held = !1), !e.closed || e.released)) return;
  if (((e.released = !0), w.open--, w.open === 0)) {
    let r = n ?? KWe(e.usageFile);
    w.noWindowSince = r === void 0 ? void 0 : { cpuMs: r, atMs: performance.now() };
  }
}
function D$r(e) {
  if (e.closed) return;
  e.closed = !0;
  let n = e.join === "certain" ? KWe(e.usageFile) : void 0,
    r = w.opened !== e.sequence;
  if (!e.held) Cna(e, n);
  return n === void 0
    ? void 0
    : {
        cpuMs: Math.max(0, n - e.openedAtMs),
        shared: e.sharedAtOpen || r,
        sharedWithLeftRunningOnly: e.onlyLeftRunningAtOpen && !r,
      };
}
var Ke = ["main_stream", "side_stream", "tool", "agent_tool", "first_event_wait"],
  Et = [...Ke, "before_first_request", "between_requests", "after_last_request"],
  Me = () => ({ cpuMs: 0, wallMs: 0, entries: 0, threads: void 0 });
class Pe {
  last;
  read;
  open = new Map();
  sums = new Map();
  unnamed = { ...Me(), entries: 1 };
  hasSentMainRequest = !1;
  inForce = void 0;
  isUnmeasured = !1;
  lacksThreads = !1;
  hasEnded = !1;
  constructor(e, n) {
    this.last = e;
    this.read = n;
  }
  sumOf(e) {
    let n = this.sums.get(e);
    if (n === void 0) (n = Me()), this.sums.set(e, n);
    return n;
  }
  book(e) {
    if (e === void 0) {
      this.isUnmeasured = !0;
      return;
    }
    let n = this.inForce === void 0 ? this.unnamed : this.sumOf(this.inForce);
    if (
      ((n.cpuMs += e.cpuMs - this.last.cpuMs),
      (n.wallMs += e.atMs - this.last.atMs),
      this.last.threads === void 0 || e.threads === void 0)
    )
      this.lacksThreads = !0;
    else n.threads = Aes(n.threads, sHn(this.last.threads, e.threads));
    this.last = e;
  }
  nameUnnamed(e) {
    if (this.unnamed.entries > 0) {
      let n = this.sumOf(e);
      if (
        ((n.cpuMs += this.unnamed.cpuMs),
        (n.wallMs += this.unnamed.wallMs),
        (n.entries += this.unnamed.entries),
        this.unnamed.threads !== void 0)
      )
        n.threads = Aes(n.threads, this.unnamed.threads);
    }
    this.unnamed = Me();
  }
  settle(e) {
    let n = Ke.find((o) => (this.open.get(o) ?? 0) > 0);
    if (n === this.inForce) return;
    this.book(e === void 0 ? this.read() : e.reading), (this.inForce = n);
    let r = n === void 0 ? this.unnamed : this.sumOf(n);
    r.entries++;
  }
  openWindow(e, n) {
    if (this.hasEnded) return () => {};
    this.open.set(e, (this.open.get(e) ?? 0) + 1), this.settle(n);
    let r = !1;
    return (o) => {
      if (r || this.hasEnded) return;
      (r = !0), this.open.set(e, (this.open.get(e) ?? 1) - 1), this.settle(o);
    };
  }
  openFirstEventWait(e) {
    let n = this.openWindow("first_event_wait");
    if (e && !this.hasEnded)
      this.nameUnnamed(this.hasSentMainRequest ? "between_requests" : "before_first_request"),
        (this.hasSentMainRequest = !0);
    return n;
  }
  end(e) {
    if (this.hasEnded) return;
    if (
      (this.book(e),
      (this.hasEnded = !0),
      this.nameUnnamed(this.hasSentMainRequest ? "after_last_request" : "before_first_request"),
      this.isUnmeasured)
    )
      return;
    let n = {},
      r = { cpuMs: 0, wallMs: 0 },
      o = { cpuMs: 0, wallMs: 0 };
    for (let u of Et) {
      let f = this.sums.get(u);
      if (f === void 0) continue;
      (r.cpuMs += f.cpuMs), (r.wallMs += f.wallMs);
      let p = Math.round(r.cpuMs) - o.cpuMs,
        h = Math.round(r.wallMs) - o.wallMs;
      if (
        ((o.cpuMs += p), (o.wallMs += h), ![p, h].every((g) => Number.isSafeInteger(g) && g >= 0))
      )
        return;
      n[u] = { cpu_ms: p, wall_ms: h, entries: f.entries };
    }
    return n;
  }
  threads() {
    if (!this.hasEnded || this.isUnmeasured || this.lacksThreads) return;
    let e = void 0,
      n = 0,
      r = {};
    for (let [o, u] of this.sums) {
      let f = u.threads && usn(u.threads, 1 / 0);
      if (u.threads === void 0 || f === void 0) return;
      (r[o] = f), (e = Aes(e, u.threads)), (n += u.wallMs);
    }
    return e && usn(e, n) ? r : void 0;
  }
}
class V {
  #e;
  #t = 0;
  #n = 0;
  constructor(e) {
    this.#e = e;
  }
  next(e) {
    this.#t += e ?? 0;
    let n = Math.min(Math.round(this.#t), this.#e),
      r = n - this.#n;
    return ((this.#n = n), r);
  }
  rest() {
    return this.#e - this.#n;
  }
}
class Te {
  #e = {};
  #t = {};
  #n = {};
  #r = {};
  #s = void 0;
  #i = void 0;
  #a = void 0;
  #u = {};
  markToolSchemaBuild(e, n) {
    this.#o("tool_schema_build", this.#e, e, n);
  }
  markMessageNormalization(e, n) {
    this.#o("message_normalization", this.#t, e, n);
  }
  markRequestBuild(e, n) {
    this.#o("request_build", this.#n, e, n);
  }
  #o(e, n, r, o) {
    let u = performance.now(),
      f = Math.max(o, this.#u[e] ?? 0);
    (this.#u[e] = u), (n[r] = (n[r] ?? 0) + u - f);
  }
  noteSentBuildSpan(e, n) {
    this.#r[e] = (this.#r[e] ?? 0) + performance.now() - n;
  }
  noteToolSchemaBuildStart(e) {
    this.#s = e;
  }
  noteToolSchemaBuildEnd(e, n) {
    if (this.#s !== void 0) this.#i = { tools: e, newSchemas: Math.max(0, n - this.#s) };
  }
  noteMessageNormalizationCounts(e, n) {
    this.#a = { messages: e, wireMessages: n };
  }
  wireDetails(e) {
    let n;
    if (e.tool_schema_build !== void 0 && Object.keys(this.#e).length > 0) {
      let u = this.#e,
        f = this.#i,
        p = new V(e.tool_schema_build);
      n = {
        betas_ms: p.next(u.betas),
        waits_ms: p.next(u.waits),
        placement_ms: p.next(u.placement),
        render_ms: p.next(u.render),
        after_ms: p.next(u.after),
        other_ms: p.rest(),
        ...(f && { tools: f.tools, new_schemas: f.newSchemas }),
      };
    }
    let r;
    if (e.message_normalization !== void 0 && Object.keys(this.#t).length > 0) {
      let u = this.#t,
        f = this.#a,
        p = new V(e.message_normalization);
      r = {
        before_ms: p.next(u.before),
        normalize_ms: p.next(u.normalize),
        images_ms: p.next(u.images),
        post_process_ms: p.next(u.post_process),
        after_ms: p.next(u.after),
        other_ms: p.rest(),
        ...(f && { messages: f.messages, wire_messages: f.wireMessages }),
      };
    }
    let o;
    if (e.request_build !== void 0 && Object.keys(this.#n).length > 0) {
      let u = this.#n,
        f = this.#r,
        p = new V(e.request_build),
        h = {
          records_ms: p.next(u.records),
          system_ms: p.next(u.system),
          headers_ms: p.next(u.headers),
          cache_break_record_ms: p.next(u.cache_break_record),
          plans_ms: p.next(u.plans),
          retry_setup_ms: p.next(u.retry_setup),
          sent_build_ms: p.next(u.sent_build),
          record_attempt_ms: p.next(u.record_attempt),
          other_ms: p.rest(),
        },
        g = new V(h.sent_build_ms);
      o = {
        ...h,
        ...(f.safety_context !== void 0 && {
          sent_build_safety_context_ms: g.next(f.safety_context),
        }),
        ...(f.cache_breakpoints !== void 0 && {
          sent_build_cache_breakpoints_ms: g.next(f.cache_breakpoints),
        }),
        ...(f.surrogate_scan !== void 0 && {
          sent_build_surrogate_scan_ms: g.next(f.surrogate_scan),
        }),
      };
    }
    return { toolSchemaBuild: n, messageNormalization: r, requestBuild: o };
  }
}
var Ot = [
    "same",
    "differs",
    "partial_view",
    "already_compared",
    "link_on_path",
    "leaf_link",
    "nlink",
    "not_regular",
    "oversize",
    "enoent",
    "other",
  ],
  Dt = [...Ue, "hash_only"],
  Ye = 50,
  Wt = 120000;
function we() {
  try {
    if (K()) return;
    let e = process.resourceUsage();
    return { cpuMs: (e.userCPUTime + e.systemCPUTime) / 1000, majorFaults: e.majorPageFault };
  } catch {
    return;
  }
}
function Ve() {
  try {
    return !O() || K() || E() !== "linux" ? void 0 : k9t();
  } catch {
    return;
  }
}
function Z() {
  let e = we();
  return e && { resources: e, atMs: performance.now(), threads: Mco(), shellMs: void 0 };
}
function X(e) {
  return e && { cpuMs: e.resources.cpuMs, atMs: e.atMs, threads: e.threads };
}
function Xe() {
  let e = Z();
  if (e === void 0) return;
  let n = ye(),
    r = n === void 0 ? void 0 : KWe(Ft.join(n, "cpuacct.usage"));
  return { ...e, shellMs: r === void 0 ? void 0 : Math.floor(r) };
}
function N(e) {
  return Math.max(0, Math.floor(e));
}
function Re(e) {
  return e !== void 0 && e >= 0 && Number.isSafeInteger(e);
}
function Ze(e, n) {
  if (e === void 0 || n === void 0) return;
  let r = Math.max(0, Math.round(n.resources.cpuMs - e.resources.cpuMs)),
    o = Math.max(0, Math.round(n.atMs - e.atMs));
  return Number.isSafeInteger(r) && Number.isSafeInteger(o) ? { cpuMs: r, wallMs: o } : void 0;
}
function Bt(e, n) {
  return e?.threads && n?.threads ? usn(sHn(e.threads, n.threads), n.atMs - e.atMs) : void 0;
}
function Lt(e, n) {
  let r = Object.values(n ?? {});
  return r.reduce((o, u) => o + u.cpu_ms, 0) === e.cpuMs &&
    r.reduce((o, u) => o + u.wall_ms, 0) === e.wallMs
    ? n
    : void 0;
}
function Nt(e) {
  let n = {
    ...e,
    cpuMs: Math.max(0, Math.round(e.cpuMs)),
    wallMs: Math.max(0, Math.round(e.wallMs)),
  };
  return [n.cpuMs, n.wallMs, n.streams, n.events, n.chunks ?? 0].every(Number.isSafeInteger)
    ? n
    : void 0;
}
function Je(e) {
  let n = e && we();
  if (e === void 0 || n === void 0) return;
  let r = Math.max(0, Math.round(n.cpuMs - e.cpuMs)),
    o = Math.max(0, Math.round(n.majorFaults - e.majorFaults));
  return Number.isFinite(r) && Number.isFinite(o) ? { cpuMs: r, majorFaults: o } : void 0;
}
function qt() {
  return Boolean(s.CLAUDE_CODE_REMOTE || s.CLAUDE_CODE_EMIT_STARTUP_TIMING);
}
function O() {
  try {
    return Tn() && s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE !== "self_hosted" && !Gb() && !tW();
  } catch {
    return !1;
  }
}
function J7n() {
  try {
    let e = XXo();
    if (e === void 0 || !O() || K()) return;
    let n = JXo();
    return { process_start_tuning: e, ...(n !== void 0 && { process_start_purge_delay_ms: n }) };
  } catch (e) {
    i(H(e));
    return;
  }
}
function c2l() {
  try {
    let e = Tes();
    return e !== void 0 && O() && !K() ? { process_garbage_collections: e } : void 0;
  } catch (e) {
    i(H(e));
    return;
  }
}
class tt {
  begun = !1;
  open = !1;
  phases = {};
  starts = {};
  closedTurns = 0;
  beganAt = void 0;
  lastTurnEndedAt = void 0;
  shellCountedTo = void 0;
  betweenTurns = void 0;
  betweenTurnsThreads = void 0;
  memoryAtBegin = void 0;
  window = void 0;
  lagTimer = void 0;
  lagStartedAt = 0;
  lagExpectedAt = 0;
  maxLagMs = 0;
  firstDispatchAtMs = void 0;
  redriveCause = void 0;
  endedUnconsumed = void 0;
  unconsumedTaken = !1;
  attachments = void 0;
  storeConfirm = void 0;
  parts = void 0;
  streamsOpen = 0;
  streamsOpenSince = void 0;
  streaming = void 0;
  isStreamingUnmeasured = !1;
  states = void 0;
  endStoreConfirmWatch = void 0;
  reset() {
    (this.begun = !1),
      (this.open = !1),
      (this.phases = {}),
      (this.starts = {}),
      (this.beganAt = void 0),
      (this.betweenTurns = void 0),
      (this.betweenTurnsThreads = void 0),
      (this.memoryAtBegin = void 0),
      (this.window = void 0),
      this.stopLagProbe(),
      (this.maxLagMs = 0),
      (this.firstDispatchAtMs = void 0),
      (this.redriveCause = void 0),
      (this.attachments = void 0),
      (this.storeConfirm = void 0),
      (this.parts = void 0),
      (this.streamsOpen = 0),
      (this.streamsOpenSince = void 0),
      (this.streaming = void 0),
      (this.isStreamingUnmeasured = !1),
      (this.states = void 0);
    let e = this.endStoreConfirmWatch;
    (this.endStoreConfirmWatch = void 0), e?.();
  }
  begin() {
    this.reset(),
      (this.endedUnconsumed = void 0),
      (this.unconsumedTaken = !1),
      (this.begun = qt()),
      (this.open = this.begun);
    let { lastTurnEndedAt: e } = this;
    if (((this.lastTurnEndedAt = void 0), this.open)) {
      if ((tad(O), !O())) this.shellCountedTo = void 0;
      this.beganAt = Xe();
      let n = O() ? X(this.beganAt) : void 0;
      (this.states = n && new Pe(n, () => X(Z()))),
        (this.betweenTurns = Ze(e, this.beganAt)),
        (this.betweenTurnsThreads = Bt(e, this.beganAt)),
        (this.memoryAtBegin = Ve()),
        this.startLagProbe();
    }
  }
  startLagProbe() {
    if (K()) return;
    let e = performance.now(),
      n = () => {
        if (!this.open || this.lagStartedAt !== e) return;
        try {
          let r = performance.now();
          if ((this.noteLag(r), r - e > Wt)) {
            this.lagTimer = void 0;
            return;
          }
          this.armLagTick(n, r);
        } catch (r) {
          (this.lagTimer = void 0), i(r);
        }
      };
    (this.lagStartedAt = e), this.armLagTick(n, e);
  }
  noteLag(e) {
    let n = e - this.lagExpectedAt;
    if (n > this.maxLagMs) this.maxLagMs = n;
  }
  armLagTick(e, n) {
    (this.lagExpectedAt = n + Ye), (this.lagTimer = setTimeout(e, Ye)), this.lagTimer?.unref?.();
  }
  stopLagProbe() {
    if (this.lagTimer === void 0) return;
    clearTimeout(this.lagTimer), (this.lagTimer = void 0), this.noteLag(performance.now());
  }
  add(e, n) {
    if (!this.open) return;
    this.phases[e] = (this.phases[e] ?? 0) + n;
  }
  startPhase(e) {
    if (!this.open) return;
    this.starts[e] = performance.now();
  }
  endPhase(e) {
    if (!this.open) return;
    let n = this.starts[e];
    if (n === void 0) return;
    delete this.starts[e], this.add(e, performance.now() - n);
  }
  startPhaseWithin(e, n) {
    if (!this.open) return;
    let r = this.starts[e];
    if (r === void 0) return;
    let o = performance.now();
    if (
      (delete this.starts[e], this.add(e, o - r), (this.starts[n] = o), n === "input_attachments")
    ) {
      if (
        ((this.attachments ??= {
          slowest: void 0,
          slowestMs: 0,
          used: { cpuMs: 0, majorFaults: 0 },
          stretchFrom: void 0,
          changedFilesReread: void 0,
          touchCompare: void 0,
          passes: void 0,
        }),
        (this.attachments.stretchFrom = we()),
        this.attachments.stretchFrom === void 0)
      )
        this.attachments.used = void 0;
    }
  }
  noteAttachmentProducer(e, n, r) {
    let o = this.attachments,
      u = this.starts.input_attachments;
    if (!this.open || o === void 0 || u === void 0 || n < u) return;
    let f = performance.now() - Math.max(n, r ?? n);
    if (o.slowest === void 0 || f > o.slowestMs) (o.slowest = e), (o.slowestMs = f);
  }
  noteChangedFilesReread(e) {
    let n = this.attachments;
    if (this.open && n !== void 0 && this.starts.input_attachments !== void 0)
      n.changedFilesReread = (n.changedFilesReread ?? 0) + e;
  }
  noteChangedFilesCompared(e) {
    let n = this.attachments;
    if (!this.open || n === void 0 || this.starts.input_attachments === void 0) return;
    for (let r of Ot) {
      let o = e[r];
      if (o !== void 0 && o > 0)
        (n.touchCompare ??= {}), (n.touchCompare[r] = (n.touchCompare[r] ?? 0) + o);
    }
  }
  noteAttachmentPass(e) {
    let n = this.attachments,
      r = this.starts.input_attachments;
    if (!this.open || n === void 0 || r === void 0 || e.beganAt < r || e.partMs.setup === void 0)
      return;
    let o = (n.passes ??= {
      partMs: {},
      producers: 0,
      tokenCounts: 0,
      tokenCountMs: 0,
      changedFileReadMs: void 0,
      differsFiles: {},
    });
    for (let u of Ne) {
      let f = e.partMs[u];
      if (f !== void 0) o.partMs[u] = (o.partMs[u] ?? 0) + f;
    }
    if (
      ((o.producers += e.producers),
      (o.tokenCounts += e.tokenCounts),
      (o.tokenCountMs += e.tokenCountMs),
      e.changedFileReadMs !== void 0)
    )
      o.changedFileReadMs = (o.changedFileReadMs ?? 0) + e.changedFileReadMs;
    for (let u of Dt) {
      let f = e.differsFiles[u];
      if (f !== void 0 && f > 0) o.differsFiles[u] = (o.differsFiles[u] ?? 0) + f;
    }
  }
  noteStoreConfirmWrite(e) {
    if (this.open && this.starts.resume_store_confirm !== void 0)
      this.storeConfirm = { writeMs: e, posts: this.storeConfirm?.posts };
  }
  holdStoreConfirmWatch(e) {
    this.endStoreConfirmWatch = e;
  }
  noteStoreConfirmPosts(e) {
    if (this.open && this.starts.resume_store_confirm !== void 0)
      this.storeConfirm = { writeMs: this.storeConfirm?.writeMs ?? 0, posts: e };
  }
  runningSince(e) {
    return this.open ? this.starts[e] : void 0;
  }
  markToolSchemaBuildPart(e) {
    let n = this.runningSince("tool_schema_build");
    if (n !== void 0) this.keptParts().markToolSchemaBuild(e, n);
  }
  markMessageNormalizationPart(e) {
    let n = this.runningSince("message_normalization");
    if (n !== void 0) this.keptParts().markMessageNormalization(e, n);
  }
  markRequestBuildPart(e) {
    let n = this.runningSince("request_build");
    if (n !== void 0) this.keptParts().markRequestBuild(e, n);
  }
  noteSentBuildSpan(e, n) {
    if (this.runningSince("request_build") !== void 0) this.keptParts().noteSentBuildSpan(e, n);
  }
  noteToolSchemaBuildStart(e) {
    if (this.runningSince("tool_schema_build") !== void 0)
      this.keptParts().noteToolSchemaBuildStart(e);
  }
  noteToolSchemaBuildEnd(e, n) {
    if (this.runningSince("tool_schema_build") !== void 0)
      this.keptParts().noteToolSchemaBuildEnd(e, n);
  }
  noteMessageNormalizationCounts(e, n) {
    if (this.runningSince("message_normalization") !== void 0)
      this.keptParts().noteMessageNormalizationCounts(e, n);
  }
  keptParts() {
    return (this.parts ??= new Te());
  }
  endPhaseWithin(e, n) {
    if (!this.open) return;
    let r = this.starts[n];
    if (r === void 0) return;
    let o = performance.now();
    delete this.starts[n], this.add(n, o - r), (this.starts[e] = o);
    let u = this.attachments;
    if (n === "input_attachments" && u !== void 0) {
      let f = Je(u.stretchFrom);
      (u.stretchFrom = void 0),
        (u.used =
          f === void 0 || u.used === void 0
            ? void 0
            : { cpuMs: u.used.cpuMs + f.cpuMs, majorFaults: u.used.majorFaults + f.majorFaults });
    }
  }
  noteRedrive(e) {
    if (!this.begun || this.open) return;
    this.redriveCause ??= e;
  }
  end() {
    if (
      ((this.endedUnconsumed ??= this.unconsumed()), this.begun || this.lastTurnEndedAt !== void 0)
    )
      this.lastTurnEndedAt = Z();
    this.reset();
  }
  unconsumed() {
    if (!this.begun) return;
    if (!this.open)
      return { dispatched: !0, dispatchedAtMs: this.firstDispatchAtMs, runningPhase: void 0 };
    return { dispatched: !1, runningPhase: this.running()?.phase };
  }
  running() {
    if (!this.open) return;
    let e;
    for (let n of Qe) {
      let r = this.starts[n];
      if (r !== void 0 && r >= (e?.sinceMs ?? -1 / 0)) e = { phase: n, sinceMs: r };
    }
    return e;
  }
  takeUnconsumed() {
    if (this.unconsumedTaken) return;
    this.unconsumedTaken = !0;
    let e = this.endedUnconsumed ?? this.unconsumed();
    return ((this.endedUnconsumed = void 0), e);
  }
  close(e) {
    if (!this.open) return !1;
    (this.open = !1), (this.firstDispatchAtMs = e);
    let n = Je(this.beganAt?.resources);
    return (
      this.stopLagProbe(),
      (this.window = {
        processTurnIndex: this.closedTurns++,
        loopLagMs: K() ? void 0 : Math.round(this.maxLagMs),
        resources: n,
      }),
      !0
    );
  }
  turnIndex() {
    return this.begun && O() ? (this.window?.processTurnIndex ?? this.closedTurns) : void 0;
  }
  openStream() {
    if (!this.begun || !O()) return () => {};
    let e = (this.streaming ??= { cpuMs: 0, wallMs: 0, streams: 0, events: 0, chunks: 0 });
    e.streams++;
    let n = this.streamsOpen++ === 0;
    if (n) this.streamsOpenSince = Z();
    let r = this.states?.openWindow(
        "main_stream",
        n ? { reading: X(this.streamsOpenSince) } : void 0,
      ),
      o = !1;
    return (u, f) => {
      if (o || this.streaming !== e) return;
      (o = !0),
        (e.events += u),
        (e.chunks = e.chunks === void 0 || f === void 0 ? void 0 : e.chunks + f);
      let p = --this.streamsOpen === 0,
        h = p ? this.endStreamWindow() : void 0;
      r?.(p ? { reading: X(h) } : void 0);
    };
  }
  openWindow(e) {
    return this.states?.openWindow(e) ?? (() => {});
  }
  openFirstEventWait(e) {
    return this.states?.openFirstEventWait(e) ?? (() => {});
  }
  endStreamWindow() {
    let e = this.streamsOpenSince,
      n = e && Z();
    if (((this.streamsOpenSince = void 0), this.streaming === void 0)) return n;
    if (e === void 0 || n === void 0) return ((this.isStreamingUnmeasured = !0), n);
    return (
      (this.streaming.cpuMs += n.resources.cpuMs - e.resources.cpuMs),
      (this.streaming.wallMs += n.atMs - e.atMs),
      n
    );
  }
  consume(e, n) {
    if (this.streamsOpen > 0) {
      if ((this.endStreamWindow(), this.streaming !== void 0)) this.streaming.chunks = void 0;
    }
    let { phases: r, begun: o, window: u, firstDispatchAtMs: f, redriveCause: p } = this,
      { beganAt: h, betweenTurns: g, streaming: T, isStreamingUnmeasured: x } = this,
      { betweenTurnsThreads: R } = this,
      M = this.states,
      C = u && this.memoryAtBegin,
      y = this.attachments,
      v = this.storeConfirm,
      { parts: St } = this;
    if ((this.reset(), !o)) return;
    let B = Xe();
    if (((this.lastTurnEndedAt = B), f !== void 0 && n > f)) r[`redrive_${p ?? "other"}`] = n - f;
    let U = { other: 0 },
      Ae = 0,
      ce = 0;
    for (let L of Qe) {
      let G = r[L];
      if (G === void 0) continue;
      Ae += G;
      let Y = Math.round(Ae) - ce;
      (ce += Y), (U[L] = Y);
    }
    U.other = Math.round(e) - ce;
    let me = y?.stretchFrom === void 0 ? y?.used : void 0,
      P = y?.passes,
      le = y && {
        ...(y.slowest !== void 0 && {
          slowest_producer: y.slowest,
          slowest_producer_ms: Math.round(y.slowestMs),
        }),
        ...(me && { cpu_ms: me.cpuMs, major_faults: me.majorFaults }),
        ...(y.changedFilesReread !== void 0 && { changed_files_reread: y.changedFilesReread }),
        ...(y.touchCompare !== void 0 && { touch_compare: y.touchCompare }),
        ...(P?.partMs.setup !== void 0 && { setup_ms: N(P.partMs.setup) }),
        ...(P?.partMs.prompt_producers !== void 0 && {
          prompt_producers_ms: N(P.partMs.prompt_producers),
        }),
        ...(P?.partMs.ambient_start !== void 0 && { ambient_start_ms: N(P.partMs.ambient_start) }),
        ...(P?.partMs.ambient_wait !== void 0 && { ambient_wait_ms: N(P.partMs.ambient_wait) }),
        ...(P?.partMs.render !== void 0 && { render_ms: N(P.partMs.render) }),
        ...(P && { producers: P.producers, token_counts: P.tokenCounts }),
        ...(P !== void 0 && P.tokenCounts > 0 && { token_count_ms: N(P.tokenCountMs) }),
        ...(P?.changedFileReadMs !== void 0 && { changed_files_read_ms: N(P.changedFileReadMs) }),
        ...(P !== void 0 &&
          Object.keys(P.differsFiles).length > 0 && { differs_files: P.differsFiles }),
      },
      yt = le && Object.keys(le).length > 0 ? le : void 0,
      ie = U.resume_store_confirm ?? 0,
      oe = Math.min(Math.floor(v?.writeMs ?? 0), ie),
      fe = Math.min(Math.floor(v?.posts?.aheadMs ?? 0), ie - oe),
      Ee = Math.min(Math.floor(v?.posts?.postMs ?? 0), ie - oe - fe),
      Mt =
        v?.posts === void 0 || U.resume_store_confirm === void 0
          ? void 0
          : {
              write_ms: oe,
              ahead_ms: fe,
              post_ms: Ee,
              other_ms: ie - oe - fe - Ee,
              posts: v.posts.posts,
              failed_posts: v.posts.failedPosts,
              rows_ahead: v.posts.rowsAhead,
              rows: v.posts.rows,
            },
      pe = St?.wireDetails(U),
      Fe = C && Ve(),
      q = u && O() ? Ze(h, B) : void 0,
      Oe = q && Lt(q, M?.end(X(B))),
      Be = Oe && M?.threads(),
      he;
    if (q === void 0) this.shellCountedTo = void 0;
    else if (h?.shellMs !== void 0 && B?.shellMs !== void 0) {
      let L = this.shellCountedTo,
        G = B.shellMs - h.shellMs,
        Y = L && h.shellMs - L.shellMs,
        Le = L && Math.round(h.atMs - L.atMs);
      (he = Re(G)
        ? { turnMs: G, sinceLastResult: Re(Y) && Re(Le) ? { cpuMs: Y, wallMs: Le } : void 0 }
        : void 0),
        (this.shellCountedTo = he && { shellMs: B.shellMs, atMs: B.atMs });
    }
    return {
      phases: U,
      window: u,
      inputAttachments: yt,
      storeConfirm: Mt,
      toolSchemaBuild: pe?.toolSchemaBuild,
      messageNormalization: pe?.messageNormalization,
      requestBuild: pe?.requestBuild,
      memory: C && Fe && { atBegin: C, atConsume: Fe },
      betweenTurns: q && g,
      turn: q,
      streaming: q && T && !x ? Nt(T) : void 0,
      states: Oe,
      threads: Be && { ...Be, ...(g && R && { between_turns: R }) },
      shellCpu: he,
    };
  }
}
var Qe = [
    "memory_send_wait",
    "system_prompt",
    "resume_other",
    "resume_store_confirm",
    "resume_staged_files_wait",
    "resume_connector_wait",
    "turn_start_tool_run",
    "process_user_input",
    "input_images",
    "input_attachments",
    "input_command",
    "input_hooks",
    "conversation_append",
    "transcript_persist",
    "tool_pool_refresh",
    "system_prompt_rebuild",
    "init_message",
    "init_frame_send",
    "engine_pickup",
    "loop_entry",
    "memory_recall_wait",
    "memory_context_wait",
    "message_prep",
    "model_config_wait",
    "autocompact",
    "request_announcements",
    "query_setup",
    "auto_mode_context_wait",
    "model_gates",
    "tool_schema_build",
    "message_normalization",
    "client_creation",
    "request_build",
    "redrive_reactive_compact",
    "redrive_fallback_model",
    "redrive_non_streaming",
    "redrive_other",
  ],
  Q = {
    memory_send_wait: "open",
    system_prompt: "open",
    resume_other: "open",
    resume_store_confirm: "open",
    resume_staged_files_wait: "open",
    resume_connector_wait: "open",
    turn_start_tool_run: "open",
    process_user_input: "open",
    input_images: "open",
    input_attachments: "attachments",
    input_command: "open",
    input_hooks: "open",
    conversation_append: "open",
    transcript_persist: "open",
    tool_pool_refresh: "open",
    system_prompt_rebuild: "open",
    init_message: "open",
    init_frame_send: "open",
    engine_pickup: "prepare",
    loop_entry: "prepare",
    memory_recall_wait: "prepare",
    memory_context_wait: "prepare",
    message_prep: "prepare",
    model_config_wait: "prepare",
    autocompact: "prepare",
    request_announcements: "prepare",
    query_setup: "prepare",
    auto_mode_context_wait: "prepare",
    model_gates: "prepare",
    tool_schema_build: "schemas",
    message_normalization: "normalize",
    client_creation: "build",
    request_build: "build",
    redrive_reactive_compact: "prepare",
    redrive_fallback_model: "prepare",
    redrive_non_streaming: "prepare",
    redrive_other: "prepare",
  },
  It = { side_stream: void 0, tool: "tool", agent_tool: "tool", first_event_wait: "send" },
  zt = new W(() => new tt());
function _(e) {
  try {
    return e(zt.of(F().host));
  } catch (n) {
    i(n);
    return;
  }
}
function u2l() {
  _((e) => e.begin());
}
function QE(e) {
  ze(Q[e]), _((n) => n.startPhase(e));
}
function tE(e) {
  _((n) => n.endPhase(e));
}
function Q7n(e, n) {
  $e(Q[e], Q[n]), _((r) => r.startPhaseWithin(e, n));
}
function Rna(e, n, r) {
  _((o) => o.noteAttachmentProducer(e, n, r));
}
function f2l(e) {
  _((n) => n.noteAttachmentPass(e));
}
function p2l(e) {
  _((n) => n.noteChangedFilesReread(e));
}
function m2l(e) {
  _((n) => n.noteChangedFilesCompared(e));
}
function W$o(e) {
  _((n) => n.markToolSchemaBuildPart(e));
}
function xna(e) {
  _((n) => n.markMessageNormalizationPart(e));
}
function v9t(e) {
  _((n) => n.markRequestBuildPart(e));
}
function KWs(e, n) {
  _((r) => r.noteSentBuildSpan(e, n));
}
function h2l(e) {
  _((n) => n.noteToolSchemaBuildStart(e.size));
}
function g2l(e, n) {
  _((r) => r.noteToolSchemaBuildEnd(e, n.size));
}
function y2l(e, n) {
  _((r) => r.noteMessageNormalizationCounts(e, n));
}
function _2l(e) {
  _((n) => n.noteStoreConfirmWrite(e));
}
function $t(e) {
  _((n) => n.noteStoreConfirmPosts(e));
}
function S2l(e) {
  let n = et(e),
    r = n !== void 0,
    o = (u) => {
      if (n === void 0 || !r) return;
      return ((r = !1), et(() => n(u)));
    };
  return (
    _((u) =>
      u.holdStoreConfirmWatch(() => {
        o(performance.now());
      }),
    ),
    (u) => {
      let f = o(u);
      if (f) $t(f);
    }
  );
}
function et(e) {
  try {
    return e();
  } catch (n) {
    i(n);
    return;
  }
}
function Z7n(e, n) {
  je(Q[e], Q[n]), _((r) => r.endPhaseWithin(e, n));
}
async function _En(e, n, r) {
  Q7n(e, n);
  try {
    return await r();
  } finally {
    Z7n(e, n);
  }
}
function w2l(e) {
  return _((n) => n.close(e)) === !0;
}
function b2l() {
  let e = _((r) => r.openStream()),
    n = e && j$o("stream");
  return (
    e &&
    ((r, o) => {
      n?.();
      try {
        e(r, o);
      } catch (u) {
        i(H(u));
      }
    })
  );
}
function nt(e, n) {
  return () => {
    n?.();
    try {
      e?.();
    } catch (r) {
      i(H(r));
    }
  };
}
function VWs(e) {
  let n = It[e];
  return nt(
    _((r) => r.openWindow(e)),
    n && j$o(n),
  );
}
function Pna(e) {
  return nt(
    _((n) => n.openFirstEventWait(e)),
    j$o("send"),
  );
}
function eXn(e) {
  _((n) => n.noteRedrive(e));
}
function k2l(e, n) {
  return _((r) => r.consume(e, n));
}
function v2l() {
  return _((e) => e.turnIndex());
}
function E2l() {
  _((e) => e.end());
}
function T2l() {
  return _((e) => e.running());
}
import {
  mkdirSync as Jt,
  readFileSync as Qt,
  renameSync as st,
  unlinkSync as ut,
  writeFileSync as en,
} from "fs";
import { statfs as tn } from "fs/promises";
import { basename as nn, dirname as rn, join as sn } from "path";
import { readFile as jt, statfs as Er } from "fs/promises";
import { availableParallelism as Or, freemem as Dr, loadavg as Wr, totalmem as Gt } from "os";
import { posix as D } from "path";
var Ce = 2000,
  Ona = { memory: void 0, load: void 0, disk: void 0 },
  Xr = se({ value: !1 }, (e) => {
    e.value = !1;
  });
function Ht() {
  return { platform: E(), totalmem: Gt, readText: (e) => jt(e, "utf8") };
}
async function rt(e = Ht()) {
  if (e.platform !== "linux" && e.platform !== "wsl") return;
  let { available: n, container: r, hostOomKills: o } = await Yt(e),
    u = r === void 0 ? n : Kt(r, n);
  return u === void 0
    ? void 0
    : {
        availableBytes: u,
        totalBytes: r?.limit ?? e.totalmem(),
        limitedByCgroup: r !== void 0,
        oomKills: r === void 0 ? o : r.oomKills,
      };
}
function G$o(e) {
  return;
}
function Kt(e, n) {
  return Math.min(Math.max(0, e.limit - e.used), n ?? 1 / 0);
}
async function Yt(e) {
  let [n, r, o] = await Promise.all([j(e, "/proc/meminfo"), j(e, "/proc/vmstat"), Vt(e)]),
    u = z(/^MemAvailable:\s+(\d+) kB$/m, n);
  return {
    available: u === void 0 ? void 0 : u * 1024,
    hostOomKills: z(/^oom_kill (\d+)$/m, r),
    container: o,
  };
}
async function Vt(e) {
  let n = await j(e, "/proc/self/cgroup"),
    r = n === void 0 ? void 0 : wes(n);
  if (r === void 0) return;
  let o = r.v2
      ? {
          limit: "memory.max",
          usage: "memory.current",
          inactiveFile: /^inactive_file (\d+)$/m,
          oomKills: "memory.events",
        }
      : {
          limit: "memory.limit_in_bytes",
          usage: "memory.usage_in_bytes",
          inactiveFile: /^total_inactive_file (\d+)$/m,
          oomKills: "memory.oom_control",
        },
    u = e.totalmem(),
    f;
  for (let R of Xt(r.mountRoot, r.path)) {
    let M = z(/^(\d+)$/m, await Zt(e, D.join(R, o.limit)));
    if (M !== void 0 && M > 0 && M < u && (f === void 0 || M < f.limit)) f = { dir: R, limit: M };
  }
  if (f === void 0) return;
  let [p, h, g] = await Promise.all([
      j(e, D.join(f.dir, o.usage)),
      j(e, D.join(f.dir, "memory.stat")),
      j(e, D.join(f.dir, o.oomKills)),
    ]),
    T = z(/^(\d+)$/m, p);
  if (T === void 0) return;
  let x = z(o.inactiveFile, h) ?? 0;
  return { limit: f.limit, used: Math.max(0, T - x), oomKills: z(/^oom_kill (\d+)$/m, g) };
}
function Xt(e, n) {
  let r = [],
    o = D.normalize(D.join("/", n));
  for (;;) {
    if ((r.push(o === "/" ? e : D.join(e, o)), o === "/")) return r;
    o = D.dirname(o);
  }
}
function z(e, n) {
  if (n === void 0) return;
  let r = Number(e.exec(n)?.[1]);
  return Number.isFinite(r) ? r : void 0;
}
async function j(e, n) {
  try {
    return await e.readText(n);
  } catch (r) {
    t(`machine status: ${n} not read (${b(r) ?? "unreadable"}); its figures are left out`);
    return;
  }
}
async function Zt(e, n) {
  try {
    return await e.readText(n);
  } catch {
    return;
  }
}
var on = "tengu_ccr_disk_watchdog",
  an = "tengu_ccr_memory_watchdog",
  dt = "resource-watchdog.pid",
  it = 64,
  un = 60000,
  ot = 0.85,
  ve = 0.95,
  ke = 0.05,
  dn = 1.25,
  ee = 1048576,
  cn = 1024 * ee;
class ct {
  timer = void 0;
  lockPath = void 0;
  lockErrorReported = !1;
  warnArmed = !0;
  drainArmed = !0;
  memoryFractions = { warnArmed: !0, drainArmed: !0 };
  diskFree = { armed: !0, status: void 0, told: !1 };
  memoryFree = { armed: !0, status: void 0, told: !1 };
  diskReadStuck = !1;
  lateDiskReading = void 0;
}
var mn = new W(() => new ct());
function te() {
  return mn.of(F().host);
}
function at(e, n) {
  let r;
  if (n >= ve) {
    if (e.drainArmed) r = "drain";
    (e.drainArmed = !1), (e.warnArmed = !1);
  } else if (n >= ot) {
    if (e.drainArmed === !1 && n < ve - ke) e.drainArmed = !0;
    if (e.warnArmed) r = "low";
    e.warnArmed = !1;
  } else {
    if (n < ve - ke) e.drainArmed = !0;
    if (n < ot - ke) e.warnArmed = !0;
  }
  return r;
}
function mt(e, n, r) {
  let o = r * cn;
  if (n < o) {
    let u = e.armed;
    return ((e.armed = !1), u);
  }
  if (n >= o * dn) de(e);
  return !1;
}
var Ina = "Disk space is low: ";
function ln(e, n, r) {
  if (!(r > 0)) return (de(e), !1);
  let o = mt(e, n, r);
  if (o)
    (e.status = `${Ina}${wn(n)} free on the filesystem holding the working directory. If you need room, delete temporary files that you made. Ask the user before you delete any other file. If that does not free enough, tell the user.`),
      (e.told = !1);
  return o;
}
function Mna(e) {
  let n = e.frsize !== void 0 && e.frsize > 0n ? e.frsize : e.bsize,
    r = e.blocks * n;
  if (r <= 0n) return;
  let o = e.bavail * n,
    u = 1024n * 1024n,
    f = e.blocks - e.bfree + e.bavail,
    p = f > 0n ? f : e.blocks,
    h = 1 - Number((e.bavail * 10000n) / p) / 1e4,
    g = {
      usedFraction: h,
      availMB: Number(o / u),
      totalMB: Number(r / u),
      blockUsedPct: Math.round(h * 100),
    };
  if (e.files > 0n) {
    let T = 1 - Number((e.ffree * 10000n) / e.files) / 1e4;
    (g.inodeUsedPct = Math.round(T * 100)), (g.usedFraction = Math.max(h, T));
  }
  return g;
}
async function fn(e) {
  let n = te();
  if (n.diskReadStuck) return;
  let r = tn(e, { bigint: !0 })
      .then((u) => ({ reading: Mna(u) }))
      .catch(() => ({ reading: void 0 })),
    o = await ue(r, Ce);
  if (o === void 0) {
    if (ne())
      t(
        `resource watchdog: a disk read missed its ${Ce}ms deadline; not asking again until it returns`,
      );
    (n.diskReadStuck = !0),
      r.then((u) => {
        (n.diskReadStuck = !1), (n.lateDiskReading = u.reading);
      });
  }
  return o?.reading;
}
function A2l() {
  let e = te();
  return e.diskFree.status !== void 0 || e.memoryFree.status !== void 0;
}
function C2l(e) {
  let n = te();
  return [n.diskFree, n.memoryFree].flatMap((r) => {
    let { status: o } = r;
    if (
      o === void 0 ||
      (r.told &&
        e.some(
          (u) =>
            u.type === "attachment" &&
            u.attachment.type === "critical_system_reminder" &&
            u.attachment.content === o,
        ))
    )
      return [];
    if (((r.told = !0), ne())) c("low_resource_notice");
    return [{ type: "critical_system_reminder", content: o }];
  });
}
async function pn(e) {
  let n = te(),
    r = n.lateDiskReading;
  n.lateDiskReading = void 0;
  let o = xe() && S(on, !1),
    u = xe() && S(an, !1),
    { diskLowGib: f, memoryLowGib: p } = ft(),
    h = ne();
  if (!o) (n.warnArmed = !0), (n.drainArmed = !0);
  if (!u) n.memoryFractions = { warnArmed: !0, drainArmed: !0 };
  if (f === 0) de(n.diskFree);
  if (p === 0) de(n.memoryFree);
  let g = n.lockPath !== void 0;
  if ((o || u) && !g) {
    let C = gn(n);
    if (((g = C !== "held" && C !== "error"), C === "error" && !n.lockErrorReported)) {
      if (((n.lockErrorReported = !0), h)) m("ccr_disk_watchdog", "lock_unavailable");
    }
    if (C === "no_temp_root" && !n.lockErrorReported) {
      if (((n.lockErrorReported = !0), h)) a("ccr_disk_watchdog", "no_temp_root");
    }
  }
  let T = o && g,
    x = u && g,
    R = T || f > 0 ? ((await fn(e)) ?? r) : void 0;
  if (R) {
    let C = T ? at(n, R.usedFraction) : void 0;
    if (C) {
      let y = {
        used_pct: Math.round(R.usedFraction * 100),
        block_used_pct: R.blockUsedPct,
        avail_mb: R.availMB,
        total_mb: R.totalMB,
      };
      if (R.inodeUsedPct !== void 0) y.inode_used_pct = R.inodeUsedPct;
      if (h)
        t(`resource watchdog: disk_${C} (${y.used_pct}% used, ${y.avail_mb}MB free)`),
          l(C === "drain" ? "tengu_disk_drain" : "tengu_disk_low", y);
      J(C === "drain" ? "error" : "warn", `disk_${C}`, y);
    }
    if (ln(n.diskFree, R.availMB * ee, f) && h)
      t(`resource watchdog: disk_free_low (${R.availMB}MB free)`);
  }
  let M = x || p > 0 ? await rt() : void 0;
  if (M) {
    let C = 1 - M.availableBytes / M.totalBytes,
      y = x ? at(n.memoryFractions, C) : void 0;
    if (y) {
      let v = {
        used_pct: Math.round(C * 100),
        avail_mb: Math.floor(M.availableBytes / ee),
        total_mb: Math.floor(M.totalBytes / ee),
        cgroup_limited: M.limitedByCgroup ? 1 : 0,
        ...(M.oomKills !== void 0 && { oom_kills: M.oomKills }),
      };
      if (h)
        t(`resource watchdog: memory_${y} (${v.used_pct}% used, ${v.avail_mb}MB available)`),
          l(y === "drain" ? "tengu_memory_drain" : "tengu_memory_low", v);
      J(y === "drain" ? "error" : "warn", `memory_${y}`, v);
    }
    if (p > 0 && mt(n.memoryFree, M.availableBytes, p)) {
      if (h)
        t(`resource watchdog: memory_free_low (${Math.floor(M.availableBytes / ee)}MB available)`);
      (n.memoryFree.status = `Low memory: ${wn(M.availableBytes)} was available to this session at ${new Date().toISOString().slice(11, 16)} UTC${M.limitedByCgroup ? `, counting its ${wn(M.totalBytes)} container limit. It may have changed since. \`free\` does not show that limit; the memory files under /sys/fs/cgroup do.` : ". It may have changed since."}`),
        (n.memoryFree.told = !1);
    }
  }
}
function hn() {
  try {
    if (nm()) return;
    pn(re().cwd()).catch(() => {});
  } catch {}
}
function R2l() {
  try {
    _n();
  } catch {
    if (ne()) m("ccr_disk_watchdog", "boot_error");
  }
}
function _n() {
  let { diskLowGib: e, memoryLowGib: n } = ft();
  if (!xe() && e === 0 && n === 0) return;
  let r = te();
  if (r.timer !== void 0) return;
  if (((r.timer = setInterval(hn, un)), r.timer.unref?.(), ne())) c("ccr_disk_watchdog");
}
function lt(e) {
  try {
    let n = Qt(`/proc/${e}/stat`, "utf8");
    return n.slice(n.lastIndexOf(")") + 2).split(" ")[19] ?? "";
  } catch {
    return "";
  }
}
function bn(e, n) {
  try {
    process.kill(e, 0);
  } catch {
    return !1;
  }
  if (n === "") return !0;
  let r = lt(e);
  return r === "" || r === n;
}
function gn(e) {
  let n = `${s.CLAUDE_CODE_DIAGNOSTICS_FILE}.disk-watchdog.pid`;
  if (s.CCR_BYOC_RESOURCE_WATCHDOG_TELEMETRY)
    try {
      let r = my();
      Jt(r, { recursive: !0, mode: 448 }), oU(r), (n = sn(r, dt));
    } catch (r) {
      if (bI(r) || (r instanceof A && r.errorClass === Qsi)) return "disk_full";
      if (!e.lockErrorReported) i(r);
      return "no_temp_root";
    }
  for (let r = 0; r < 2; r++) {
    let o = !1;
    try {
      en(n, `${process.pid}:${lt(process.pid)}`, { flag: "wx" }), (o = !0);
    } catch (u) {
      if (bI(u)) return "disk_full";
      let f = bNn(n, it, { refuseLinkOnWindows: !0 });
      if (f.kind !== "ok") return "error";
      let p = f.text.trim(),
        [h, g = ""] = p.split(":"),
        T = Number(h);
      if (Number.isInteger(T) && T > 0 && bn(T, g)) return "held";
      let x = `${n}.stale.${process.pid}`;
      try {
        st(n, x);
      } catch {
        continue;
      }
      let R = bNn(x, it, { refuseLinkOnWindows: !0 });
      if (R.kind !== "ok" || R.text.trim() !== p) {
        try {
          st(x, n);
        } catch {}
        return "held";
      }
      try {
        ut(x);
      } catch {}
      continue;
    }
    if (o)
      return (
        (e.lockPath = n),
        Ut(() => {
          Sn(e);
        }),
        "acquired"
      );
  }
  return "error";
}
function Sn(e) {
  if (e.lockPath === void 0) return;
  try {
    if (nn(e.lockPath) === dt) oU(rn(e.lockPath));
    ut(e.lockPath);
  } catch {}
  e.lockPath = void 0;
}
function de(e) {
  (e.armed = !0), (e.status = void 0), (e.told = !1);
}
function xe() {
  if (s.CLAUDECODE) return !1;
  return s.CCR_BYOC_RESOURCE_WATCHDOG_TELEMETRY || Boolean(s.CLAUDE_CODE_DIAGNOSTICS_FILE);
}
function ne() {
  return s.CLAUDE_CODE_ENVIRONMENT_KIND !== "byoc" || s.CCR_BYOC_RESOURCE_WATCHDOG_TELEMETRY;
}
function ft() {
  return Ph()
    ? { diskLowGib: 0, memoryLowGib: 0 }
    : {
        diskLowGib: s.CLAUDE_CODE_WARN_DISK_FREE_GIB ?? 0,
        memoryLowGib: s.CLAUDE_CODE_WARN_MEMORY_FREE_GIB ?? 0,
      };
}
import { readFileSync as Rn } from "fs";
import { readFile as Cn } from "fs/promises";
import { readdir as yn } from "fs/promises";
var Mn = 2097152,
  Pn = 300;
class pt {
  #e = new Set();
  async otherPids(e) {
    return (await yn(e)).filter((n) => /^[0-9]+$/.test(n) && !this.#e.has(`${e}/${n}`));
  }
  note(e, n, r) {
    if (Number(n) >= Math.min(Pn, process.pid)) return;
    let o = r.slice(r.lastIndexOf(")") + 2).split(" ", 7)[6];
    if ((Number(o) & Mn) !== 0) this.#e.add(`${e}/${n}`);
  }
  reset() {
    this.#e.clear();
  }
}
var z$o = se(new pt(), (e) => e.reset());
var ht = 10,
  vn = 16,
  _t = 64,
  kn = /^[A-Za-z0-9_-]{1,128}$/;
function xn(e) {
  let n = b(e);
  return n === "ENOENT" || n === "ESRCH" ? "gone" : "unknown";
}
function An(e, n) {
  let r = rU(e);
  if (r === void 0 || r === "") return "unknown";
  if (r !== n || sU(Oz(e))) return "gone";
  return "running";
}
async function Dna(e) {
  let n = new Map();
  if (e.size === 0) return n;
  let r = await z$o.otherPids("/proc");
  for (let o = 0; o < r.length; o += _t) {
    let u = await Promise.all(
      r.slice(o, o + _t).map(async (f) => {
        let p = await Cn(`/proc/${f}/stat`, "utf8").catch(() => "");
        return (z$o.note("/proc", f, p), p);
      }),
    );
    for (let [f, p] of u.entries()) {
      let h = gTt(p),
        g = rU(p);
      if (h === void 0 || !e.has(h) || g === void 0 || g === "" || sU(Oz(p))) continue;
      let T = n.get(h) ?? [];
      if (T.length < vn) T.push([Number(r[o + f]), g]), n.set(h, T);
    }
  }
  return n;
}
function L$r(e) {
  try {
    return (process.kill(-e, 0), !0);
  } catch (n) {
    return b(n) === "EPERM";
  }
}
class gt {
  #e;
  #t = [];
  #n = new Set();
  enableCounting() {
    this.#e = Symbol("following");
  }
  isFollowing() {
    return this.#e !== void 0;
  }
  follows(e) {
    return (e === "turn" || e === "agent") && this.isFollowing();
  }
  countRunning(e = this.followedSessions()) {
    return Math.min(e.size, ht);
  }
  followedSessions() {
    return new Set([...this.#n, ...this.#t.filter(bt).map((e) => e.pgid)]);
  }
  noteCommandLeftProcesses(e, n) {
    if (!this.isFollowing() || !kn.test(n)) return Promise.resolve();
    let r = this.#e;
    return (
      this.#n.add(e),
      Dna(new Set([e]))
        .then((o) => {
          let u = o.get(e);
          if (u?.some(([f]) => f === e)) return;
          if (u !== void 0 && this.#e === r) this.#r({ tool_use_id: n, pgid: e, processes: u });
        })
        .catch(() => {})
        .finally(() => this.#n.delete(e))
    );
  }
  #r(e) {
    this.#t = [...this.#t.filter((n) => n.tool_use_id !== e.tool_use_id && bt(n)), e].slice(-ht);
  }
  reset() {
    (this.#t = []), (this.#e = void 0), this.#n.clear();
  }
}
function bt({ processes: e }) {
  return e.some(([n, r]) => {
    try {
      let o = Rn(`/proc/${n}/stat`, "utf8");
      return An(o, r) !== "gone";
    } catch (o) {
      return xn(o) !== "gone";
    }
  });
}
var E9t = se(new gt(), (e) => e.reset());
var En = 50,
  Fn = 65536,
  y0t = "com.anthropic/";
function SEn(e) {
  if (!Array.isArray(e)) return;
  let n = [],
    r = 2;
  for (let o of e) {
    if (n.length >= En) break;
    if (!De(o)) continue;
    if (o.type !== "resource_link" || typeof o.uri !== "string" || typeof o.name !== "string")
      continue;
    let u = { uri: o.uri, name: o.name };
    if (typeof o.title === "string") u.title = o.title;
    if (typeof o.description === "string") u.description = o.description;
    if (typeof o.mimeType === "string") u.mimeType = o.mimeType;
    if (typeof o.size === "number" && Number.isFinite(o.size)) u.size = o.size;
    if (k(o.annotations)) u.annotations = o.annotations;
    if (((r += JSON.stringify(u).length + (n.length > 0 ? 1 : 0)), r > Fn)) break;
    n.push(u);
  }
  return n.length > 0 ? n : void 0;
}
function YM(e) {
  if (e === void 0) return;
  let n;
  for (let o of Object.keys(e)) if (o.startsWith(y0t)) (n ??= { ...e }), delete n[o];
  let r = n ?? e;
  return Object.keys(r).length > 0 ? r : void 0;
}
export {
  kna,
  i2l,
  GWs,
  zWs,
  U$o,
  vna,
  a2l,
  B$o,
  I$r,
  M$r,
  KWe,
  j$o,
  Ena,
  Tna,
  k9t,
  Ana,
  l2l,
  d2l,
  Cna,
  D$r,
  J7n,
  c2l,
  u2l,
  QE,
  tE,
  Q7n,
  Rna,
  f2l,
  p2l,
  m2l,
  W$o,
  xna,
  v9t,
  KWs,
  h2l,
  g2l,
  y2l,
  _2l,
  S2l,
  Z7n,
  _En,
  w2l,
  b2l,
  VWs,
  Pna,
  eXn,
  k2l,
  v2l,
  E2l,
  T2l,
  Ona,
  G$o,
  Ina,
  Mna,
  A2l,
  C2l,
  R2l,
  z$o,
  Dna,
  L$r,
  E9t,
  y0t,
  SEn,
  YM,
};
