// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import { Wfe } from "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import { sx } from "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { fX } from "/$bunfs/root/chunk-jrsqz6tb.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-qcterhrz.js";
import { ZDn, KK } from "/$bunfs/root/chunk-bshgsv3r.js";
import { f$, m3, Dxe } from "/$bunfs/root/chunk-spf5v72s.js";
import { pel } from "/$bunfs/root/chunk-6qc4sn3v.js";
import { KAr } from "/$bunfs/root/chunk-jdsztvae.js";
import { jEn, OUr, OUo, oSt, MUo, HJ, IUr } from "/$bunfs/root/chunk-f73k5mwa.js";
import "/$bunfs/root/chunk-e2x4a3q7.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { appendFileSync as Z, createWriteStream as ee, mkdirSync as te } from "fs";
import { appendFile as re, mkdir as ne, unlink as H, writeFile as ie } from "fs/promises";
import { createServer as oe } from "net";
import { getPriority as se, setPriority as ce } from "os";
import { dirname as X } from "path";
var ae = 1048576,
  le = 5000;
async function ke(i) {
  let t = i.indexOf("--"),
    n = i.includes("--bg-spare", t + 1);
  if (!n) await pel();
  if ((s.unset("CLAUDE_PTY_HOST_NO_STABLE_PATH"), KAr(), t < 3 || t === i.length - 1))
    return b(void 0, "bad argv: --bg-pty-host <sock> <cols> <rows> -- <file> [args...]");
  let o = i[0];
  process.on("uncaughtException", (e) => b(o, `uncaught: ${e?.stack ?? String(e)}`)),
    process.on("unhandledRejection", (e) => b(o, `unhandledRejection: ${e?.stack ?? String(e)}`));
  let d = Number(i[1]) || 200,
    S = Number(i[2]) || 50,
    h = i[t + 1],
    p = i.slice(t + 2),
    a = process.env.CLAUDE_PTY_HOST_EXEC === "1";
  s.unset("CLAUDE_PTY_HOST_EXEC");
  let g = process.env.CLAUDE_BG_PTY_AUTH;
  s.unset("CLAUDE_BG_PTY_AUTH");
  let k = process.env.CLAUDE_BG_SOCKET_TOKENS_PATH;
  if (k) {
    let e = await ZDn(k);
    if (e?.ptyAuth) g = e.ptyAuth;
    else if (!g) await Q(o, "tokens-file unreadable; DATA gate fail-open");
    if (a) s.unset("CLAUDE_BG_SOCKET_TOKENS_PATH"), await H(k).catch(() => {});
  }
  let V = s.CLAUDE_BG_SOCK_ADMIT_SILENT_PEERS === "1";
  if (a) s.unset("CLAUDE_BG_SOCK_ADMIT_SILENT_PEERS");
  let j = V || (!g && !k),
    q = s.CLAUDE_BG_SILENT_PEER_TIMEOUT_MS || le;
  if (E() !== "windows")
    try {
      ce(0, Math.min(se(0) + 5, 19));
    } catch {}
  let L = ue(OUo),
    u = new Set(),
    U = new WeakMap(),
    D = new WeakSet(),
    O = new WeakSet(),
    m = !1,
    K,
    P = !1,
    M = !1,
    W = process.ppid,
    N = 0,
    A = null,
    Y = pe(process.env.CLAUDE_PTY_RECORD, d, S);
  function F(e) {
    for (let r of u) {
      if (r.destroyed) {
        u.delete(r);
        continue;
      }
      if (r.writableLength > ae) {
        r.destroy(), u.delete(r);
        continue;
      }
      r.write(e);
    }
  }
  let I, f;
  try {
    (I = new Bun.Terminal({
      cols: d,
      rows: S,
      data(e, r) {
        M = !0;
        let c = Buffer.from(r);
        if ((L.push(c), Y?.write(c), u.size)) F(MUo(c));
      },
    })),
      (f = Bun.spawn([h, ...p], {
        cwd: process.cwd(),
        env: { ...process.env, TERM: "xterm-256color" },
        terminal: I,
        windowsHide: !0,
        detached: !1,
        ...(n && { argv0: "claude bg-spare" }),
      }));
  } catch (e) {
    b(o, `spawn failed: ${String(e)}`);
  }
  function w(e, r) {
    if (!e.destroyed) e.write(r);
  }
  function J(e) {
    switch (e.t) {
      case "resize": {
        let r = Number(e.cols),
          c = Number(e.rows);
        if (r > 0 && r <= oSt && c > 0 && c <= oSt && !m && !P) {
          if ((I.resize(r, c), E() !== "windows")) {
            try {
              process.kill(-process.pid, "SIGWINCH");
            } catch {}
            try {
              f.kill("SIGWINCH");
            } catch {}
          }
        }
        return;
      }
      case "kill": {
        let r = e.sig === "SIGKILL" ? "SIGKILL" : "SIGTERM";
        try {
          P = fe(r, f, I) || P;
        } catch {}
        if (r === "SIGTERM")
          setTimeout(() => {
            if (!m)
              try {
                f.kill("SIGKILL");
              } catch {}
          }, 5000).unref();
        return;
      }
      default:
        return;
    }
  }
  await H(o).catch(() => {});
  let B = oe((e) => {
    e.on("error", () => e.destroy()), e.once("close", () => u.delete(e));
    let r = !1,
      c = !1;
    function T() {
      if (r || e.destroyed) return;
      (r = !0),
        (c = m),
        e.setTimeout(0),
        w(
          e,
          HJ({
            t: "hello",
            replPid: f.pid,
            version:
              typeof {
                ISSUES_EXPLAINER:
                  "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.1.333",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2026-11-30T17:08:29Z",
                GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
                HOOKS_WORKER_URL:
                  "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
                DD_SOURCEMAP_GROUP: "default",
              } < "u"
                ? {
                    ISSUES_EXPLAINER:
                      "report the issue at https://github.com/anthropics/claude-code/issues",
                    PACKAGE_URL: "@anthropic-ai/claude-code",
                    README_URL: "https://code.claude.com/docs/en/overview",
                    VERSION: "2.1.333",
                    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                    BUILD_TIME: "2026-11-30T17:08:29Z",
                    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
                    HOOKS_WORKER_URL:
                      "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
                    DD_SOURCEMAP_GROUP: "default",
                  }.VERSION
                : void 0,
          }),
        );
      for (let l of L.chunks) w(e, MUo(l));
      if (
        (w(e, HJ({ t: "live" })),
        u.add(e),
        (N = 0),
        U.set(e, { armed: !1, missed: 0 }),
        w(e, HJ({ t: "ping" })),
        m)
      )
        w(e, HJ({ t: "exit", code: R, signal: x })), e.end(), K?.();
    }
    if (j) {
      if ((T(), m)) return;
    } else e.setTimeout(q, () => e.destroy());
    let y = IUr(
      (l) => {
        if (!r) T();
        if (c) return;
        if (l.kind === jEn) {
          if (g && !D.has(e)) {
            if (!O.has(e)) O.add(e), w(e, HJ({ t: "auth-required" }));
            return;
          }
          if (!m && !P) {
            if ((I.write(l.payload), a && E() !== "windows")) {
              let _ = l.payload.includes(3) ? "SIGINT" : l.payload.includes(28) ? "SIGQUIT" : null;
              if (_) {
                A = _;
                try {
                  process.kill(-process.pid, _);
                } catch {}
                setImmediate(() => {
                  A = null;
                });
              }
            }
          }
        } else if (l.kind === OUr)
          if (l.ctrl.t === "pong") {
            let _ = U.get(e);
            if (_) (_.armed = !0), (_.missed = 0);
          } else if (l.ctrl.t === "auth") {
            if (KK(l.ctrl.token, g)) D.add(e);
          } else J(l.ctrl);
      },
      () => e.destroy(),
    );
    e.on("data", y);
  });
  B.on("error", (e) => {
    try {
      f.kill("SIGTERM");
    } catch {}
    b(o, `server error: ${String(e)}`);
  }),
    B.listen(o),
    B.unref();
  let v, C;
  if (E() !== "windows") {
    let e = Wfe(process.env.CLAUDE_PTY_HEARTBEAT_MS) || 60000,
      r = 3;
    (C = setInterval(() => {
      if (m) return;
      for (let y of u) {
        let l = U.get(y);
        if (!l?.armed) continue;
        if ((l.missed++, l.missed >= 3)) y.destroy(), u.delete(y);
        else w(y, HJ({ t: "ping" }));
      }
    }, e)),
      C.unref();
    let c = Wfe(process.env.CLAUDE_PTY_ORPHAN_CHECK_MS) || 2000,
      T = 30;
    (v = setInterval(() => {
      if (m) return;
      if (process.ppid === W || u.size > 0) {
        N = 0;
        return;
      }
      if (++N < T) return;
      clearInterval(v),
        clearInterval(C),
        Q(o, `orphan watchdog: ppid ${W}\u2192${process.ppid}, no client for ${T * c}ms`),
        sx("ptyhost_orphan_watchdog");
      try {
        f.kill("SIGTERM");
      } catch {}
      setTimeout(() => {
        if (!m)
          try {
            f.kill("SIGKILL");
          } catch {}
      }, 5000).unref();
    }, c)),
      v.unref();
  }
  for (let e of ["SIGTERM", "SIGINT", "SIGHUP"])
    process.on(e, () => {
      if (A === e) return;
      try {
        f.kill(e === "SIGHUP" ? "SIGTERM" : e);
      } catch {}
    });
  if (a && E() !== "windows")
    process.on("SIGQUIT", () => {
      if (A === "SIGQUIT") return;
      try {
        f.kill("SIGQUIT");
      } catch {}
    });
  let R = 0;
  R = await f.exited;
  let z = 0;
  for (let e = 0; e < 20; e++)
    if (((M = !1), await G(5), M)) z = 0;
    else if (++z >= 2) break;
  let x = f.signalCode ?? void 0;
  if (((m = !0), a))
    try {
      let e = Dxe(o),
        r = Buffer.concat(L.chunks).subarray(-4096),
        c = 0;
      while (c < 3 && c < r.length && (r[c] & 192) === 128) c++;
      let T = r.subarray(c).toString("utf8");
      fX(e, JSON.stringify({ code: R, signal: x, tail: T }), 384);
    } catch {}
  if (v) clearInterval(v);
  if (C) clearInterval(C);
  if (!P) I.close();
  if ((Y?.close(), a && E() !== "windows")) {
    A = "SIGHUP";
    try {
      process.kill(-process.pid, "SIGHUP");
    } catch {}
  }
  if ((F(HJ({ t: "exit", code: R, signal: x })), u.size === 0)) {
    let e = new Promise((r) => {
      K = r;
    });
    await de(e, a ? () => ie(m3(o), Buffer.concat(L.chunks)) : void 0);
  }
  for (let e of u) e.end();
  if (
    (await Promise.race([new Promise((e) => B.close(() => e())), G(2000, void 0, { unref: !0 })]),
    E() !== "windows")
  )
    await H(o).catch(() => {});
  process.exit(R);
}
async function de(i, t, n = 5000) {
  let o = (t ? t().catch(() => {}) : Promise.resolve()).then(() => G(n));
  await Promise.race([i, o]);
}
function fe(i, t, n) {
  if (i === "SIGTERM" && E() === "windows") return (n.close(), !0);
  return (t.kill(i), !1);
}
function ue(i) {
  let t = [],
    n = 0,
    o = 0;
  function d() {
    if (n > 0) (t = t.slice(n)), (n = 0);
  }
  return {
    get chunks() {
      return (d(), t);
    },
    push(S) {
      t.push(S), (o += S.length);
      while (o > i && t.length - n > 1) {
        o -= t[n++].length;
        for (let h = 0; h < 3; ) {
          let p = t[n],
            a = 0;
          while (h + a < 3 && a < p.length && (p[a] & 192) === 128) a++;
          if (a > 0) (t[n] = p.subarray(a)), (o -= a), (h += a);
          if (t[n].length > 0 || t.length - n === 1) break;
          n++;
        }
      }
      if (n >= t.length - n) d();
    },
  };
}
function pe(i, t, n) {
  if (!i) return;
  let o = process.hrtime.bigint(),
    d;
  try {
    d = ee(i, { flags: "w" });
  } catch {
    return;
  }
  d.on("error", () => {
    d?.destroy(), (d = void 0);
  });
  let S = Buffer.allocUnsafe(8);
  return (
    S.writeUInt32BE(t, 0),
    S.writeUInt32BE(n, 4),
    d.write(S),
    {
      write(h) {
        if (!d) return;
        let p = Buffer.allocUnsafe(8 + h.length),
          a = Number((process.hrtime.bigint() - o) / 1000n);
        p.writeUInt32BE(a >>> 0, 0), p.writeUInt32BE(h.length, 4), h.copy(p, 8), d.write(p);
      },
      close() {
        d?.end();
      },
    }
  );
}
async function Q(i, t) {
  try {
    let n = f$(i);
    await ne(X(n), { recursive: !0 }),
      await re(
        n,
        `${new Date().toISOString()} ${t}
`,
      );
  } catch {}
}
function b(i, t) {
  if (i)
    try {
      let n = f$(i);
      te(X(n), { recursive: !0 }),
        Z(
          n,
          `${new Date().toISOString()} ${t}
`,
        );
    } catch {}
  process.exit(1);
}
export { ke as runPtyHost };
