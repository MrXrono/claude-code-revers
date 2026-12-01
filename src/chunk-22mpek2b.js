// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qTe } from "/$bunfs/root/chunk-tvdv4xj0.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { sx } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { en } from "/$bunfs/root/chunk-a897rq0n.js";
import { yH } from "/$bunfs/root/chunk-gf8j5gbz.js";
import { z3, Qr } from "/$bunfs/root/chunk-65c7tjb8.js";
import { dor } from "/$bunfs/root/chunk-4ja1j94k.js";
import { r_r } from "/$bunfs/root/chunk-xp6hxqxk.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { gD, S_, w_, G3 } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { TOo, Stt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Zs } from "/$bunfs/root/chunk-1qref4py.js";
import { W3 } from "/$bunfs/root/chunk-abj28dzx.js";
import { kwt } from "/$bunfs/root/chunk-2ak4x2h9.js";
import { a2r } from "/$bunfs/root/chunk-7sm8z7yb.js";
import { fQn, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { Zyr, e_r, t_r } from "/$bunfs/root/chunk-nwb4gadb.js";
import { n_r, mTo } from "/$bunfs/root/chunk-k37qq25k.js";
import { Pqn, PAr, hxs } from "/$bunfs/root/chunk-12kyqsrb.js";
import { YCo, XCo, PKn, JCo, ikr, akr, nwl, owl } from "/$bunfs/root/chunk-s6n1wf76.js";
import { Mp } from "/$bunfs/root/chunk-3z3czdbc.js";
import { aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { spawn as p, spawnSync as h } from "child_process";
import { closeSync as v, openSync as R, writeSync as g } from "fs";
import { constants as S } from "os";
import { isatty as _ } from "tty";
function Ghs() {
  for (let r = 0; r < 32; r++) {
    if (r === 1 || r === 2) continue;
    try {
      if (_(r)) v(r), C(r);
    } catch {}
  }
}
function C(r) {
  let i = -1;
  while (i < r) i = R("/dev/null", "r+");
}
async function Vjd({ proactivity: r, pinToCurrentBinary: i } = {}) {
  if ((aA(), await new Promise((o) => setImmediate(o)), !(await G3())))
    return (
      await en("agent_launcher", "relaunch_launcher_not_runnable"),
      process.stderr.write(`
${w_() ?? `${gD}: launcher \`${S_()[0]}\` was deleted or is not executable \u2014 restore it (or fix the setting), then start claude again`}
`),
      Qr(1)
    );
  let a = NS(() => ({ invocation: Mp({ pinToCurrentBinary: i }), env: { ...process.env } })),
    { cmd: c, prefixArgs: m } = a.invocation,
    t = process.argv.slice(2),
    l =
      (Zs()?.vcsCopy?.madeBy === "mod" &&
        dor(t).some((o) => /^(-[a-z]*w|--worktree\b)/.test(o)) &&
        qTe) ||
      void 0,
    e = W3(kwt(a.env));
  t_r(e),
    a2r(e),
    delete e[Pqn],
    Object.assign(e, PAr()),
    delete e[fQn],
    Object.assign(e, Me.rootMoveHoldEnv()),
    n_r(e, t),
    Zyr(e, t, { isSameLaunch: !0 });
  let u = TOo();
  if (u !== void 0) e[mTo] = u;
  if ((delete e[YCo], delete e[PKn], delete e[JCo], delete e[XCo], r)) {
    if ((Object.assign(e, akr(r)), owl(t))) Object.assign(e, ikr(r), nwl(r));
  }
  if ((r_r(), E() === "windows")) {
    for (let n of ["SIGINT", "SIGTERM", "SIGHUP", "SIGBREAK"])
      process.removeAllListeners(n), process.on(n, () => {});
    await Promise.all([
      rn(yH(), 2000, "write queue drain timeout (relaunch)").catch(() => {}),
      z3(),
    ]),
      e_r();
    let o = h(c, [...m, ...t], { cwd: l, stdio: "inherit", env: e });
    if (o.error)
      process.stderr.write(`Failed to relaunch Claude Code: ${o.error.message}
`),
        sx("relaunch_child_error");
    process.exit(o.status ?? 1);
  }
  let s = p(c, [...m, ...t], { cwd: l, stdio: [hxs(), "inherit", "inherit"], env: e });
  Stt(), Ghs();
  let d = ["SIGINT", "SIGTERM", "SIGHUP"];
  for (let o of d)
    process.on(o, () => {
      try {
        s.kill(o);
      } catch {}
    });
  return new Promise(() => {
    s.on("close", (o, n) => {
      let f = n ? 128 + (S.signals[n] ?? 0) : 0;
      process.exit(o ?? f);
    }),
      s.on("error", (o) => {
        try {
          g(
            2,
            `Failed to relaunch Claude Code: ${o.message}
`,
          );
        } catch {}
        sx("relaunch_child_error"), process.exit(1);
      });
  });
}
export { Ghs, Vjd };
