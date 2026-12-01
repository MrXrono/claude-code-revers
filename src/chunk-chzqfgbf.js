// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, ke, KD, Pr, Wut } from "/$bunfs/root/chunk-j1694q4f.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { GH } from "/$bunfs/root/chunk-8e8ebty4.js";
import { sx } from "/$bunfs/root/chunk-ed1s0yr4.js";
import {
  x2,
  _tt,
  U1,
  jPs,
  LIt,
  TOo,
  yr,
  Yo,
  Stt,
  d3n,
  zu,
  hYi,
  Uk,
  hYn,
  vu,
  Zv,
  Mt,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { _F, bCt, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { E1t } from "/$bunfs/root/chunk-12d113ev.js";
import { r_r } from "/$bunfs/root/chunk-xp6hxqxk.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { gD, S_, w_, G3 } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { s8o } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Qp } from "/$bunfs/root/chunk-1qref4py.js";
import { W3 } from "/$bunfs/root/chunk-abj28dzx.js";
import { kwt } from "/$bunfs/root/chunk-2ak4x2h9.js";
import { Ay } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { a2r } from "/$bunfs/root/chunk-7sm8z7yb.js";
import { fQn, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { Zyr, e_r, t_r } from "/$bunfs/root/chunk-nwb4gadb.js";
import { Pqn, PAr, Azi } from "/$bunfs/root/chunk-12kyqsrb.js";
import { n_r, mTo } from "/$bunfs/root/chunk-k37qq25k.js";
import { hkr, gkr, HOt } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { Jyr } from "/$bunfs/root/chunk-apeg3zs0.js";
import { mqt } from "/$bunfs/root/chunk-r1s0xgkv.js";
import { kDi, nml } from "/$bunfs/root/chunk-ts8qvmhg.js";
import { CDi } from "/$bunfs/root/chunk-00y4nv93.js";
import { YCo, XCo, PKn, JCo, ikr, akr } from "/$bunfs/root/chunk-s6n1wf76.js";
import { CS } from "/$bunfs/root/chunk-k50fr7wn.js";
import { Mp, e7 } from "/$bunfs/root/chunk-3z3czdbc.js";
import { aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { spawnSync as N } from "child_process";
import { stat as v } from "fs/promises";
import { constants as P } from "os";
import { dirname as H } from "path";
import { homedir as U } from "os";
var _ = "CLAUDE_CODE_RELAUNCH_HOME_TRUST";
async function w() {
  let e = await Qp(process.pid);
  if (e === void 0) return {};
  return { [_]: `${process.pid}:${e}` };
}
async function tml() {
  let e = /^(\d{1,10}):(.{1,64})$/.exec(s.CLAUDE_CODE_RELAUNCH_HOME_TRUST ?? "");
  if (!e) return !1;
  let n = E() === "windows" ? process.ppid : process.pid;
  if (Number(e[1]) !== n) return !1;
  if (!GH(ke(), U())) return !1;
  let o = await Qp(n, { skipCache: !0 });
  return o !== void 0 && o === e[2];
}
async function pqt(e) {
  let n = zu();
  if (!n) return !1;
  return x(n, e);
}
async function x(e, n) {
  if (
    await v(e).then(
      (c) => c.size > 0,
      () => !1,
    )
  )
    return !0;
  let a = CS(e, n);
  if (a === void 0) return !1;
  try {
    let c = await a.backend.statMeta(a.key);
    if (!c.ok && c.error.code !== "NotFound")
      t(`transcriptHasBytes: backend statMeta failed: ${c.error.code}`);
    return c.ok && c.value.size > 0;
  } catch (c) {
    return (i(c), !1);
  }
}
async function w8(e, n, { responseStreaming: o = !1 } = {}, a) {
  let c = gkr(n);
  if (!c || o) return c;
  try {
    if ((await Uk([...e, Mt(hkr[n], "warning")], void 0, void 0, void 0, a), n === "relaunch"))
      await u5(e, a);
  } catch (u) {
    throw (HOt(), u);
  }
  return !0;
}
async function rks(e, { responseStreaming: n = !1 } = {}, o) {
  try {
    await w8(e, "process_exit", { responseStreaming: n }, o);
  } catch (a) {
    i(a);
  }
}
async function KZe(e, n = {}, o, a) {
  await rks(e, n, o), await yr(0, "prompt_input_exit", a);
}
var f =
    "the automatic continue at the usage-limit reset was cancelled (/rate-limit-options to wait again)",
  g = `${f.charAt(0).toUpperCase()}${f.slice(1)}.`,
  sks = "Automatic continue at the usage-limit reset was cancelled.";
function v4e(e, n) {
  return n.includes(f) || n.includes(g) || n.includes(sks) ? `${e} ${g}` : e;
}
function sre(e, n, { as: o = "sentence", exitsAfterward: a = !1 } = {}) {
  if ((HOt(), !n)) return e;
  if (o === "clause") return `${e} \u2014 ${f}`;
  return `${e}
${a ? sks : g}`;
}
function E4e(e, n, o) {
  return Cee(n, o).catch((a) => {
    if (a instanceof Error) a.message = sre(a.message, e, { as: "clause" });
    else HOt();
    throw a;
  });
}
async function u5(e, n) {
  let o = QPt(e)?.uuid;
  try {
    if (o) await hYn(o, void 0, n);
    else if (hYi() && (await pqt(n))) await hYn(null, void 0, n);
  } catch (a) {
    i(a);
  }
}
function QPt(e) {
  return e.findLast((n) => (n.type === "user" || n.type === "assistant") && Zv(n) && !x2(n.uuid));
}
var bDi =
    "Claude Code couldn't restart. Your conversation is saved. Start Claude Code again and run /resume to pick it up.",
  b = "Claude Code couldn't restart. Start Claude Code again.";
async function DSe() {
  if (await G3()) return;
  throw (
    m("agent_launcher", "relaunch_launcher_not_runnable"),
    new A(
      w_() ??
        `${gD}: launcher \`${S_()[0]}\` was deleted or is not executable \u2014 restore it (or fix the setting), then retry; this session was left running`,
      "CLAUDE_CODE_PROCESS_WRAPPER launcher is not runnable",
    )
  );
}
async function Cee(e = {}, n) {
  aA();
  let { cmd: o, prefixArgs: a } = NS(() => e7(e.launcher ?? Mp()));
  await DSe();
  let c = e.extraArgs ?? [],
    u;
  if (e.args) u = e.args;
  else if (e.freshIfNoTranscript && !(await pqt(n))) u = c;
  else u = ["--resume", B(), ...c];
  let y = u[0] === "--resume" && !e.args,
    p = e.failedLine ?? (y ? bDi : b),
    S = Yo();
  if ((Stt(), !S)) e.onShutdownClaimed?.();
  _tt(), jPs();
  let R = () => rn(vu(), 30000, "flush timeout (relaunch)").catch(() => {});
  using I = new DisposableStack();
  await Promise.all([
    R(),
    rn(bCt(), _F, "cleanup timeout")
      .catch(() => {})
      .then(() => {
        let d = S ? void 0 : d3n.get()?.();
        if (d === void 0) return;
        return (I.use(s8o()), d.then(R));
      })
      .then(() => rn(LIt(), 1000, "analytics flush timeout").catch(() => {})),
  ]),
    e.preSpawn?.();
  let r = W3(kwt(NS(() => ({ ...process.env }))));
  if (
    (t_r(r),
    delete r.CLAUDE_CODE_TUI_JUST_SWITCHED,
    delete r.CLAUDE_CODE_TUI_ASKED,
    delete r.CLAUDE_CODE_TUI_TRIAL,
    delete r.CLAUDE_CODE_TELEPORT_MOVE,
    delete r.CLAUDE_BRIDGE_REATTACH_SESSION,
    delete r.CLAUDE_BRIDGE_REATTACH_SEQ,
    delete r.CLAUDE_BRIDGE_REATTACH_OUTBOUND_ONLY,
    delete r.CLAUDE_BRIDGE_REATTACH_GROUPING,
    delete r.CLAUDE_BRIDGE_REATTACH_OWNER_ACCT,
    delete r.CLAUDE_BRIDGE_REATTACH_OWNER_ORG,
    delete r.CLAUDE_BRIDGE_REATTACH_NO_BACKFILL,
    delete r[CDi],
    delete r.CLAUDE_BG_WORKSPACE_TRUSTED,
    delete r.CLAUDE_BG_CARRIED_PROMPTS_SHA256,
    delete r.CLAUDE_BG_LAUNCH_MODEL_REQUEST,
    delete r[_],
    KD() && Wut())
  )
    (r.CLAUDE_BG_WORKSPACE_TRUSTED = "1"), Object.assign(r, await w());
  if ((delete r[fQn], !e.args)) Object.assign(r, Me.rootMoveHoldEnv());
  delete r[Pqn], delete r[mTo];
  let h = TOo();
  if (!e.args && h !== void 0) r[mTo] = h;
  if ((delete r.CLAUDE_CODE_RELAUNCH_SEAT_LAUNCH, !e.args)) a2r(r);
  if ((n_r(r, u), delete r[kDi], !e.args))
    Object.assign(r, await nml(e.proactivity?.toolPermissionContext));
  if (
    (Zyr(r, u, { isSameLaunch: !1 }),
    delete r[YCo],
    delete r[PKn],
    delete r[JCo],
    delete r[XCo],
    e.proactivity && !e.args)
  )
    Object.assign(r, ikr(e.proactivity), akr(e.proactivity));
  Object.assign(r, e.env);
  for (let d of e.dropEnv ?? []) delete r[d];
  await E1t(), Object.assign(r, PAr());
  let C = gmt();
  await mqt(), r_r();
  let T = O(e.refuseAtSpawn, p);
  if (T !== void 0) return D(T);
  Azi(), Jyr(o, [o, ...a, ...u], r, C);
  for (let d of ["SIGINT", "SIGTERM", "SIGHUP"])
    process.removeAllListeners(d), process.on(d, () => {});
  await mqt();
  let L = O(e.refuseAtSpawn, p);
  if (L !== void 0) return D(L);
  e_r();
  let l = N(o, [...a, ...u], { stdio: "inherit", env: r, cwd: C });
  if ((process.removeAllListeners("beforeExit"), process.removeAllListeners("exit"), l.error))
    t(`Failed to relaunch: ${l.error.message}`, { level: "error" }),
      await mqt(),
      U1(p),
      sx("relaunch_spawn_error"),
      process.exit(1);
  if (l.signal)
    process.removeAllListeners(l.signal),
      process.kill(process.pid, l.signal),
      process.exit(128 + (P.signals[l.signal] ?? 0));
  process.exit(l.status ?? (l.signal ? 1 : 0));
}
function O(e, n) {
  try {
    return e?.();
  } catch (o) {
    return (i(o), n);
  }
}
async function D(e) {
  process.removeAllListeners("beforeExit"),
    process.removeAllListeners("exit"),
    await mqt(),
    U1(e),
    process.exit(1);
}
function gmt() {
  let e = zu(),
    n = ke();
  if (e && H(e) === Ay(n)) return n;
  return Pr();
}
export { tml, pqt, w8, rks, KZe, sks, v4e, sre, E4e, u5, QPt, bDi, DSe, Cee, gmt };
