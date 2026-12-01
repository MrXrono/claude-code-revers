// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, b, vm, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { nc, CM, Td, Hc, wqe, Xnr, Oa, Ab, BV, M_, C1 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { TM } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Zwd, XT, Re, so, la, bf, Ic, sp, ms, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Sr } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, at, ke, NUe, Su, But, Mmo, Rnr, _X, kF } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, y, te, x_, WD, jW, P_, N_e, kg, Ao, cC, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { IW } from "/$bunfs/root/chunk-km97xqf9.js";
import { Roe } from "/$bunfs/root/chunk-2f28sjd2.js";
import { hE, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { tm, SM, e_, Bza } from "/$bunfs/root/chunk-fec5znh0.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { C_e, I6, Pa, aP, Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { NXo, FXo } from "/$bunfs/root/chunk-y3ygk339.js";
import { y1, Wv } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { QBt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ml } from "/$bunfs/root/chunk-02075ryk.js";
import { Yve, Zs } from "/$bunfs/root/chunk-1qref4py.js";
import { pn, ZHn, uM, uw } from "/$bunfs/root/chunk-bsm28qf6.js";
import { DRe } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { SN } from "/$bunfs/root/chunk-8jjnvs3z.js";
import { S7i } from "/$bunfs/root/chunk-nabj303b.js";
import { ih, Hke, dqo, Ay, J9, zZt, ly } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { bXt, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { fg, LR } from "/$bunfs/root/chunk-rm6a714h.js";
import { WI } from "/$bunfs/root/chunk-n8pccja5.js";
import { J0, ANe, le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { Pll, Oll } from "/$bunfs/root/chunk-m8vdf3p9.js";
import { rje, W6t, uDl, vu, TDr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Dn } from "/$bunfs/root/chunk-vtkgx540.js";
import { ca } from "/$bunfs/root/chunk-321vg657.js";
import { pf } from "/$bunfs/root/chunk-nmxv13n0.js";
import { zJt } from "/$bunfs/root/chunk-472q6bep.js";
import { ki } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { v_r } from "/$bunfs/root/chunk-kspyvk7h.js";
import { qX, KAe, rL } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { s6e, s6t, Zpe } from "/$bunfs/root/chunk-07yqn1sj.js";
import { Dqt } from "/$bunfs/root/chunk-xktkx50m.js";
import { hSo, mun } from "/$bunfs/root/chunk-7d4kmdgt.js";
import { hmt, lq } from "/$bunfs/root/chunk-xhph73x6.js";
import { are } from "/$bunfs/root/chunk-svfrkjwb.js";
import { Xmn, cOt, SAo, Jmn } from "/$bunfs/root/chunk-q5hxh6tw.js";
import { rhn, Dvs, EAo } from "/$bunfs/root/chunk-ykcmazpf.js";
import { HO } from "/$bunfs/root/chunk-k50fr7wn.js";
import { dHe, m2s } from "/$bunfs/root/chunk-px5mn7p7.js";
import { QJ } from "/$bunfs/root/chunk-5geg76xb.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { tz } from "/$bunfs/root/chunk-4jbphyan.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { createHash as ht, randomBytes as Ue } from "crypto";
import { constants as ne } from "fs";
import {
  link as Be,
  mkdir as Pe,
  readdir as kt,
  readFile as wt,
  realpath as j,
  rm as At,
  rmdir as yt,
  stat as He,
  symlink as Ve,
  unlink as H,
  lstat as W,
  readlink as Ke,
  open as ue,
} from "fs/promises";
import {
  basename as ie,
  dirname as ee,
  isAbsolute as pe,
  join as Y,
  relative as Ge,
  sep as we,
} from "path";
import { copyFile as lt, unlink as ct } from "fs/promises";
import { dirname as pt, isAbsolute as ft, join as mt, relative as Fe } from "path";
var gt = "bot_protected_tengu_structured_piglet";
function ye() {
  return bXt() || Me.isSandboxingEnabled();
}
function ge() {
  return X(gt, { safe: !0 });
}
function Se(e) {
  if (W6t(e) !== "store") return !1;
  let n = pt(e),
    o = Ao(re(), n),
    r = [ih(), QBt()].find((d) => {
      let u = Fe(d, n);
      return !u.startsWith("..") && !ft(u);
    });
  return o.isCanonical && r !== void 0 && o.resolvedPath === mt(Ao(re(), r).resolvedPath, Fe(r, n));
}
function _e(e, n) {
  return lt(e, n);
}
async function Ce(e, n) {
  if (ge()) {
    await aP(n), await C_e(e, n, { exclusive: !0, nonBlocking: !0, oneName: !0 });
    return;
  }
  await _e(e, n);
}
async function Rbi(e, n) {
  if (Se(e)) {
    await _e(e, n);
    return;
  }
  if (ge() && E() === "windows" && ye())
    throw new tm(
      `Refusing to copy ${e}: this system can't stop a sandboxed command swapping it. Continue in this session instead.`,
    );
  await Ce(e, n);
}
async function fZa(e, n) {
  if (ge() && !Se(e)) {
    await Pll(e, n, ye());
    return;
  }
  await Rbi(e, n);
}
function Ne(e) {
  return ct(e);
}
async function Te(e, n, o) {
  if (!ge()) {
    await Ne(n).catch(() => {}), await _e(e, n);
    return;
  }
  if (!Se(n)) {
    await Oll(e, n, o, ye());
    return;
  }
  await Ne(n).catch((r) => {
    if (!q(r)) throw r;
  }),
    await Ce(e, n);
}
var uun = 120000,
  eMd = 60000,
  xbi = 4000,
  St = 250,
  ips = /^[\w-]+$/,
  G1n = 256,
  Wlr = 128,
  _t = 16777216;
function Ae(e) {
  let n = () => [...e(), ...[]],
    o = (r) => {
      let d = Td(r) ? wqe(r) : null;
      return d === null ? null : Xnr(d);
    };
  return Re().transform((r, d) => {
    let u = (v) => (d.addIssue({ code: XT.custom, message: v }), Zwd),
      s,
      m = () => {
        if (s === void 0) {
          let v = n(),
            I = v.map(M_).filter((C) => C !== null);
          s = { allowed: I, anchor: [...v, ...I] };
        }
        return s;
      };
    if (BV(r)) return u(`adopt path is remote UNC: ${r}`);
    let h = Ab(r);
    if (CM(h) || C1(h) || (h !== r && /[. ](?:[\\/]|$)/.test(h)))
      return u(
        `adopt path is a Windows device-namespace spelling (\\\\?\\, \\\\.\\ or \\??\\) other than a plain \\\\?\\<drive>:\\ path: ${r}`,
      );
    if (((r = h), !pe(r) || nc(r)))
      return u(`adopt path is not an absolute, dot-free spelling: ${r}`);
    let T = o(r),
      _ = T !== null && T.startsWith("/net/") ? m().anchor.filter((v) => o(v) === T) : [];
    if (T !== null && _.length === 0)
      return u(
        T.startsWith("/net/")
          ? `adopt path is on an automount host (or map) none of the allowed roots live on: ${r}`
          : `adopt path is under the macOS /Network/Servers automount directory, refused regardless of the allowed roots: ${r}`,
      );
    let P = kg(cC, r, _.length > 0 ? { anchors: _, ...P_() } : N_e());
    if (P === x_)
      return u(
        `adopt path runs through a directory that could not be examined or a symlink chain too long to follow: ${r}`,
      );
    if (P === WD)
      return u(
        `adopt path runs through a link whose target the operating system may resolve to a different folder than the one Claude Code checked (for example, a target that is not valid UTF-8, or on Windows ".." after a folder name), or on Windows a symlink chain too long to follow: ${r}`,
      );
    if (P !== void 0) return u(`adopt path traverses symlink/junction to remote UNC: ${P}`);
    let O = M_(r);
    if (O === null) return u(`adopt path unresolvable: ${r}`);
    if (IW(`${O}/.`)) return u(`adopt path is a file saved from a connector: ${r}`);
    let L = m().allowed;
    if (L.length === 0) return u("adopt path roots unresolvable");
    if (
      !L.some((v) => {
        let I = Ge(v, O);
        return I === "" || (!I.startsWith("..") && !pe(I));
      })
    )
      return u(`adopt path outside allowed roots: ${O}`);
    return O;
  });
}
function Xe() {
  let e = y1(ke()),
    n = NXo(e);
  return FXo(e).flatMap((o) => {
    let r = Y(fg(), o);
    if (o !== n)
      try {
        if (!cC.lstatSync(r).isDirectory()) return [];
      } catch {
        return [];
      }
    return [r + we];
  });
}
function fe() {
  return Re().max(G1n).regex(ips);
}
function Ye(e) {
  return qt({
    taskId: fe(),
    pid: so().int().positive(),
    procStart: Re().optional(),
    startTimeTicks: so().int().optional(),
    command: Re().transform((n) => WI(n) ?? ""),
    description: Re().transform((n) => WI(n) ?? ""),
    outputPath: Ae(e),
    lastReportedTotalLines: so().int(),
    toolUseId: Ic().transform(tz).optional(),
    kind: bf(["bash", "monitor"]).optional(),
    agentId: fe().optional(),
  });
}
var Tt = f(() => Ye(Xe)),
  $e = 1e5,
  vt = f(() =>
    qt({
      id: Re().max(G1n),
      cron: Re(),
      prompt: Re(),
      createdAt: so(),
      recurring: la().optional(),
      agentId: Re().max(G1n).optional(),
      plugin: Ic().optional(),
      kind: sp("loop").optional(),
      scheduledFor: so().optional(),
      reason: Re()
        .transform((e) => WI(e))
        .optional(),
      keepalive: sp(!0).optional(),
    }),
  ),
  bt = f(() =>
    qt({
      taskId: fe(),
      workflowRunId: Re().max(Wlr).regex(zJt),
      scriptPath: Re(),
      scriptSha256: Re()
        .regex(/^[0-9a-f]{64}$/)
        .optional(),
      argsJson: Re().optional(),
      description: Re().transform((e) => WI(e) ?? ""),
      startTime: so().optional(),
      withholdScriptFromSdkEvents: la().optional(),
      transcriptDir: Ae(() => [ih()]),
    }),
  ),
  Pt = f(() =>
    qt({
      agentId: fe(),
      agentType: Re().optional(),
      description: Re()
        .transform((e) => WI(e))
        .optional(),
      toolUseId: Ic().transform(tz).optional(),
      spawnDepth: so().int().optional(),
      startTime: so().optional(),
      transcriptPath: Ae(() => [ih()]).optional(),
      parentAgentId: fe().optional(),
      forkedSkillName: Re().min(1).max(256).optional(),
    }),
  ),
  Rt = f(() =>
    qt({
      slug: Re().uuid(),
      title: Re().min(1).max(256).optional(),
      writtenAtMs: so().finite().optional(),
      unattendedReplies: so().int().min(0).max(Jmn).optional(),
    }),
  );
function Qe(e = Tt()) {
  return qt({
    writtenAtMs: so(),
    origin: bf(["background", "exit"]).optional(),
    sessionIds: ms(Re()).max(64).optional().catch([""]),
    shells: ms(e),
    cron: ms(vt()),
    loopWakeFires: so().int().nonnegative().optional(),
    agents: ms(Pt()).optional(),
    workflows: ms(bt()).optional(),
    frameLive: ms(Rt()).optional(),
    prefill: qt({ text: Re(), boundaryUuid: Re().max(G1n).optional() }).optional(),
  });
}
var Je = f(() => Qe());
function Ze(e) {
  let n = Array.isArray(e) ? e : [e];
  return Qe(Ye(() => [...Xe(), ...n]));
}
var ve = 67108864;
async function aps(e, n) {
  let { shellCommand: o } = e,
    r = await o?.detach?.();
  if (!o || r === void 0) return null;
  let d = o.taskOutput.path,
    u = n?.rerootOutputsTo;
  if (u !== void 0) {
    let s = async (h) => {
        t(`[adopt] dropping shell ${e.id} from the handoff (${h})`, { level: "error" });
        try {
          await e.shellCommand?.kill?.();
        } catch {}
        return null;
      },
      m = !1;
    try {
      if (Oa(d) || Hc(d)) throw Error("network-spelled output path");
      let h = kg(cC, d, N_e());
      if (h === x_ || h === WD)
        throw Error(
          "output path goes through too many symlinks in a row, or through a link whose target the operating system may resolve to a different folder than the one Claude Code checked",
        );
      if (h !== void 0) throw Error("output path traverses a junction to remote UNC");
      if ((await W(d)).isSymbolicLink()) {
        let L = await Ke(d);
        if (Oa(L) || Hc(L)) throw Error("network-spelled symlink target");
        let F = pe(L) ? L : Y(ee(d), L);
        if (Oa(F) || Hc(F)) throw Error("network-spelled symlink hop");
        let v = kg(cC, F, N_e());
        if (v === x_ || v === WD)
          throw Error(
            "symlink target goes through too many symlinks in a row, or through a link whose target the operating system may resolve to a different folder than the one Claude Code checked",
          );
        if (v !== void 0) throw Error("symlink target traverses a junction to remote UNC");
        if ((await W(F)).isSymbolicLink()) throw Error("multi-hop symlink chain");
      }
      let _ = await j(d),
        P = await W(_);
      m = !0;
      let O = await j(u).catch(() => u);
      if (!_.startsWith(O + we)) {
        if (
          !(await Promise.all([fg(), ...[]].map((N) => j(N).catch(() => null))))
            .filter((N) => N !== null)
            .some((N) => _.startsWith(N + we))
        )
          return await s("its output resolves outside the task-output tree");
        let v = Y(u, "rerooted", `${e.id}.output`),
          I;
        try {
          I = await e_(v, [v], { createParents: !0, leaf: "replace" });
        } catch {
          return await s("reroot directory not trustworthy");
        }
        let C = I.ioPath;
        try {
          if (!P.isFile()) return await s("gate target is not a regular file");
          if (P.nlink !== 1) return await s("gate target has another name");
          let N = await ue(_, E() === "windows" ? "r" : ne.O_RDONLY | (ne.O_NONBLOCK ?? 0) | Lr);
          try {
            let V = await N.stat();
            if (!V.isFile() || V.nlink !== 1 || V.dev !== P.dev || V.ino !== P.ino)
              return await s("handle identity mismatch");
            {
              if ((await I.recheckBeforeWrite(), await H(C).catch(() => {}), V.size > ve))
                return await s("over-cap escaping output");
              let K;
              try {
                await I.recheckBeforeWrite(),
                  (K =
                    E() === "windows"
                      ? await ue(C, "wx")
                      : await SM(C, ne.O_WRONLY | ne.O_CREAT | ne.O_EXCL | ne.O_NOFOLLOW, E()));
              } catch {
                return await s("reroot destination not creatable");
              }
              try {
                let M = 0,
                  D = Buffer.allocUnsafe(65536);
                while (M < ve) {
                  let { bytesRead: x } = await N.read(D, 0, Math.min(D.length, ve - M), M);
                  if (x === 0) break;
                  let g = 0;
                  while (g < x) {
                    let { bytesWritten: k } = await K.write(D, g, x - g);
                    g += k;
                  }
                  M += x;
                }
              } finally {
                await K.close();
              }
              d = v;
            }
          } finally {
            await N.close();
          }
        } finally {
          await I.close();
        }
      }
    } catch {
      if (m) return await s("reroot failed after the gate");
    }
  }
  return {
    taskId: e.id,
    pid: r,
    procStart: await Yve(r),
    startTimeTicks: (await hSo(r)) ?? void 0,
    command: e.command,
    description: e.description,
    outputPath: d,
    lastReportedTotalLines: e.lastReportedTotalLines,
    toolUseId: e.toolUseId,
    kind: e.kind,
    agentId: e.agentId,
  };
}
async function Glr(e, n = {}) {
  let o = n.derivedTranscriptPath ?? ly(Sr(e.agentId));
  return {
    agentId: e.agentId,
    agentType: e.agentType,
    description: e.description,
    toolUseId: e.toolUseId,
    spawnDepth: e.spawnDepth,
    startTime: e.startTime,
    transcriptPath: await j(o).catch(() => {
      return;
    }),
    parentAgentId: e.parentAgentId,
    forkedSkillName: e.forkedSkillName,
  };
}
async function lps(e, n = {}) {
  let o = n.derivedTranscriptDir ?? are(e.workflowRunId);
  return {
    taskId: e.id,
    workflowRunId: e.workflowRunId,
    scriptPath: e.scriptPath,
    scriptSha256: e.script ? ht("sha256").update(e.script).digest("hex") : void 0,
    argsJson: e.args !== void 0 ? y(e.args) : void 0,
    description: e.description,
    startTime: e.startTime,
    withholdScriptFromSdkEvents: e.withholdScriptFromSdkEvents,
    transcriptDir: await j(o).catch(() => o),
  };
}
function dpe(e) {
  return hmt() && KAe(e) && e.frameLive !== void 0;
}
function _Be(e) {
  let n = new Set();
  if (!hmt()) return n;
  for (let o of Object.values(e)) if (dpe(o) && o.frameLive !== void 0) n.add(o.frameLive.slug);
  for (let o of Xmn()) n.add(o);
  for (let o of cOt()) n.add(o);
  return n;
}
function zlr(e) {
  let { supervisors: n, bootingWiredArms: o } = le().live,
    r = cOt(),
    d = [],
    u = Date.now();
  for (let s of _Be(e)) {
    let m = n.get(s),
      h = r.has(s) ? o.get(s) : void 0;
    if (m === void 0 && h === void 0) continue;
    let T = h?.title ?? m?.autoReactWiring?.title,
      _ = T !== void 0 && T.length >= 1 && T.length <= 256;
    d.push({ slug: s, writtenAtMs: u, ...(_ && { title: T }) });
  }
  return d;
}
async function uSo(e) {
  let n = gle(e),
    o = await Promise.all(
      Object.values(e)
        .filter((r) => qlr(r, n))
        .map((r) => Glr(r)),
    );
  await TDr(o.filter((r) => r.transcriptPath === void 0).map((r) => Sr(r.agentId)));
}
async function fSo(e, n) {
  let o = gle(e),
    r = Object.values(e).filter((g) => ups(g, o)),
    d = Object.values(e).filter((g) => qlr(g, o)),
    u = Object.values(e).filter((g) => Ylr(g, o)),
    s = (g) =>
      n
        .getCommandQueue()
        .filter(
          (k) =>
            k.taskId === g &&
            k.origin?.kind === "task-notification" &&
            k.origin.taskKind === "mcp-task" &&
            !n.isFoldInFlight(k),
        ),
    m = gle(qn(e, (g) => (s(g.id).length > 0 ? { ...g, status: "running" } : g))),
    h = Object.values(e).filter((g) => g.type === "mcp_task" && (m.get(g.id) ?? !1)),
    T = Su().filter((g) => Xft(g, o));
  if (
    r.length === 0 &&
    d.length === 0 &&
    u.length === 0 &&
    h.length === 0 &&
    T.length === 0 &&
    zlr(e).length === 0
  )
    return null;
  let _ = (await Promise.all(r.map((g) => aps(g, { rerootOutputsTo: LR() })))).filter(
      (g) => g !== null,
    ),
    P = await Promise.all(d.map((g) => Glr(g))),
    O = await Promise.all(u.map((g) => lps(g))),
    L = zlr(e),
    F = new Set(L.map((g) => g.slug)),
    v = Object.values(e)
      .filter((g) => dpe(g) && g.frameLive !== void 0 && F.has(g.frameLive.slug))
      .map((g) => g.id);
  if (
    _.length === 0 &&
    P.length === 0 &&
    O.length === 0 &&
    h.length === 0 &&
    T.length === 0 &&
    L.length === 0
  )
    return null;
  let I,
    C = !1,
    N = [],
    V = (g) => {
      let k = g.flatMap((R) => s(R.id));
      N.push(...k);
      try {
        n.consume(k, { reason: "carried_to_background" });
      } catch (R) {
        i(R);
      }
    },
    K = (g = "taken_back") => {
      if (I === void 0) return;
      let { rows: k, fork: R, storageV5: Q } = I;
      I = void 0;
      for (let z of k) {
        if (
          (Zpe(z.id, Q, R.sessionId, R.projectDir).catch((J) =>
            t(
              `[adopt] could not delete the new session's copy of MCP task ${z.id} (${b(J) ?? "error"})`,
              { level: "warn" },
            ),
          ),
          !C && z.status === "running")
        )
          z.sep2663TakeBack?.();
        a("mcp_task_move", g);
      }
      for (let z of C ? [] : N.splice(0)) n.enqueuePendingNotification(z);
    },
    M = !1,
    D = !1,
    x = (g) => {
      if (D) return;
      (D = !0), Dqt(F), SAo(F);
      let k = new Set(v);
      if (F.size > 0) {
        for (let R of Object.values(g.all()))
          if (qX(R) && R.status === "running" && R.frameLive !== void 0 && F.has(R.frameLive.slug))
            k.add(R.id);
      }
      for (let R of k) rL(R, g, { quiet: !0 });
    };
  return {
    payload: {
      writtenAtMs: Date.now(),
      shells: _,
      cron: T.map((g) => ({
        id: g.id,
        cron: g.cron,
        prompt: g.prompt,
        createdAt: g.createdAt,
        recurring: g.recurring,
        agentId: g.agentId,
        plugin: g.plugin,
        kind: g.kind,
        scheduledFor: g.scheduledFor,
        reason: g.reason,
        keepalive: g.keepalive,
      })),
      ...(Mmo() > 0 && { loopWakeFires: Mmo() }),
      agents: P,
      workflows: O,
      ...(L.length > 0 && { frameLive: L }),
    },
    mcpTasksMoved: () => I?.rows.length ?? 0,
    takeBackMcpTasks: () => K(),
    moveMcpTasks: async (g, k, R) => {
      let Q = Zs()?.worktreePath,
        z = Q === void 0 ? ke() : await Wv(Q, HO(R)),
        J = h.flatMap((Z) => {
          let oe = k.get(Z.id);
          return oe?.type === "mcp_task" && (oe.status === "running" || s(Z.id).length > 0)
            ? [oe]
            : [];
        });
      V(J);
      let Le = { sessionId: g, projectDir: Ay(z) };
      I = { rows: J, fork: Le, storageV5: R };
      let Oe = (
        await Promise.allSettled(
          J.map(async (Z) => {
            let oe = Z.sep2663MoveAway?.();
            if (oe === void 0) throw Error("an MCP task has no running poll loop to move");
            await s6t(Z.id, { ...oe, movedFrom: dt(Z) }, R, Le);
          }),
        )
      ).find((Z) => Z.status === "rejected");
      if (Oe !== void 0) {
        t(
          `[adopt] could not write an MCP task record for the new session, so all the tasks stay with this session (${b(Oe.reason) ?? "error"})`,
          { level: "warn" },
        ),
          K("not_written");
        return;
      }
      for (let Z of J) c("mcp_task_move");
    },
    checkpointAgents: async (g) => {
      for (let k of u) k.abortController?.abort(Ml("background")), v_r(k.id, g);
      if (P.length === 0) return;
      for (let k of _) if (k.agentId !== void 0) g.remove(k.taskId);
      for (let k of d) k.abortController.abort(Ml("background"));
      await ei(),
        await vu().catch((k) => {
          a("task_local_agent", "adopt_checkpoint_flush_failed"),
            t(`[adopt] checkpoint flush: ${k}`, { level: "warn" });
        });
    },
    stopCarriedWatches: x,
    disown: (g) => {
      x(g);
      for (let k of _) g.remove(k.taskId);
      for (let k of P) g.remove(k.agentId);
      for (let k of O) g.remove(k.taskId);
      (C = !0), V(I?.rows ?? []);
      for (let k of I?.rows ?? []) g.remove(k.id);
      if (T.length > 0) _X(T.map((k) => k.id));
    },
    abandon: (g) => {
      if (M) return;
      if (((M = !0), !g?.rowKept)) K();
      for (let k of r)
        try {
          k.shellCommand?.kill();
        } catch (R) {
          t(`[adopt] abandon ${k.id}: ${R}`, { level: "warn" });
        }
      for (let k of d) {
        let R = `Background agent "${fun(k.description)}" was checkpointed for the background fork but the fork failed to spawn; the agent was not resumed.`;
        se(k.agentId, R, n);
      }
      if (d.length > 0) a("task_local_agent", "adopt_spawn_failed");
      for (let k of u) {
        let R =
            k.withholdScriptFromSdkEvents === !0
              ? ""
              : it(
                  {
                    workflowRunId: k.workflowRunId ?? "",
                    scriptPath: k.scriptPath,
                    argsJson: k.args !== void 0 ? y(k.args) : void 0,
                  },
                  "",
                ),
          Q = `Background workflow "${fun(k.description)}" was checkpointed for the background fork but the fork failed to spawn; it was not resumed.${R}`;
        se(k.id, Q, n);
      }
      if (u.length > 0) a("task_local_workflow", "adopt_spawn_failed");
      if (D) {
        for (let k of v)
          se(
            k,
            "The background session didn't start, so automatic replies to Artifact comments stopped. Publish the Artifact again to turn them back on.",
            n,
          );
        if (L.length > 0) a("artifact_live_subscribe", "adopt_spawn_failed");
      }
    },
  };
}
function dps(e) {
  let n = new Map();
  for (let o of e)
    for (let r of o.entries) {
      let d = { ...r, writtenAtMs: r.writtenAtMs ?? o.fallbackBasis },
        u = n.get(r.slug),
        s = Math.min((u?.unattendedReplies ?? 0) + (r.unattendedReplies ?? 0), Jmn),
        m = u === void 0 || d.writtenAtMs > (u.writtenAtMs ?? 0) ? d : u;
      n.set(r.slug, s > 0 ? { ...m, unattendedReplies: s } : m);
    }
  if (n.size > J0) a("artifact_live_subscribe", "merged_consent_capped");
  return [...n.values()].sort((o, r) => (r.writtenAtMs ?? 0) - (o.writtenAtMs ?? 0)).slice(0, ANe);
}
function Et(e, n) {
  let o = (r, d, u) => [...r, ...d].filter((s, m, h) => h.findIndex((T) => u(T) === u(s)) === m);
  return {
    writtenAtMs: n.writtenAtMs,
    origin: n.origin ?? e.origin,
    sessionIds: o(e.sessionIds ?? [], n.sessionIds ?? [], String),
    shells: o(e.shells, n.shells, (r) => r.pid),
    cron: o(e.cron, n.cron, (r) => r.id),
    ...((n.loopWakeFires ?? e.loopWakeFires) !== void 0 && {
      loopWakeFires: n.loopWakeFires ?? e.loopWakeFires,
    }),
    agents: o(e.agents ?? [], n.agents ?? [], (r) => r.agentId),
    workflows: o(e.workflows ?? [], n.workflows ?? [], (r) => r.taskId),
    ...(((e.frameLive?.length ?? 0) > 0 || (n.frameLive?.length ?? 0) > 0) && {
      frameLive: dps([
        { entries: e.frameLive ?? [], fallbackBasis: e.writtenAtMs },
        { entries: n.frameLive ?? [], fallbackBasis: n.writtenAtMs },
      ]),
    }),
    prefill: n.prefill ?? e.prefill,
  };
}
async function It(e, n) {
  let o = await e.read([ut.job(n, ["adopt.json"])]);
  if (!o.ok) return (t(`[adopt] v5 merge read refused: ${bn(o.error)}`), null);
  let r = o.value.items[0];
  if (!r.found) return null;
  return Buffer.from(r.value).toString("utf8");
}
async function V2t(e, n, o = {}, r) {
  let d = Y(e, "adopt.json"),
    u = ie(e),
    s = ae() && r !== void 0 && Hr(u) && e === ki(u) ? r : void 0,
    m = n;
  try {
    let h = s ? await It(s, u) : await wt(d, "utf-8");
    if (h !== null && h.length <= 1e6) {
      let _ = (o.mergeShellOutputRoot !== void 0 ? Ze(o.mergeShellOutputRoot) : Je()).safeParse(
        te(h),
      );
      if (_.success) {
        if (
          _.data.shells.length +
            (_.data.cron?.length ?? 0) +
            (_.data.agents?.length ?? 0) +
            (_.data.workflows?.length ?? 0) +
            (_.data.frameLive?.length ?? 0) <=
          256
        )
          m = Et(_.data, n);
      }
    }
  } catch {}
  if (s) {
    let h = await s.write(ut.job(u, ["adopt.json"]), y(m), {
      publishDiscipline: "atomic",
      mode: 438 & ~process.umask(),
      parent: o.parent ?? "mustExist",
    });
    if (!h.ok)
      throw Object.assign(
        new A(`adopt.json v5 write failed: ${bn(h.error)}`, "adopt.json v5 write failed"),
        "telemetryCode" in h.error && h.error.telemetryCode !== void 0
          ? { code: h.error.telemetryCode }
          : {},
      );
    return;
  }
  await Po(d, y(m));
}
async function Pbi(e, n = {}) {
  if (!e) return null;
  let o = Y(e, "adopt.json"),
    r = `${o}.${process.pid}`,
    d = Date.now() + (n.waitMs ?? 0),
    u = !1;
  for (;;)
    try {
      u = await Pa(o, r);
      break;
    } catch (h) {
      let T = b(h);
      if (T === "ENOENT") {
        if (Date.now() < d) {
          await G(St);
          continue;
        }
        return (l("tengu_adopt_claim", { result: w("enoent") }), null);
      }
      return (
        t(`[adopt] rename failed: ${h}`, { level: "warn" }),
        l("tengu_adopt_claim", { result: T !== void 0 && I6.has(T) ? w("ebusy_gave_up") : vm(h) }),
        null
      );
    }
  let s = Date.now(),
    m = u ? w("ebusy_retry") : w("ok");
  try {
    let h = await QJ(r, _t);
    if (h.kind !== "ok")
      return (
        t(`[adopt] carrier not read: ${h.kind}`, { level: "warn" }),
        l("tengu_adopt_claim", { result: w("not_read") }),
        null
      );
    let T = h.content,
      P = (n.extraShellOutputRoot !== void 0 ? Ze(n.extraShellOutputRoot) : Je()).safeParse(
        JSON.parse(T),
      );
    if (!P.success)
      return (
        t(`[adopt] schema rejected: ${P.error.message}`, { level: "warn" }),
        l("tengu_adopt_claim", { result: w("schema_rejected") }),
        null
      );
    let O = s - P.data.writtenAtMs;
    if (P.data.origin !== "exit" && O > uun) {
      t(`[adopt] stale (age ${O}ms)`, { level: "warn" });
      let L = P.data.frameLive ?? [];
      if (L.length === 0) return (l("tengu_adopt_claim", { result: w("stale") }), null);
      return (
        l("tengu_adopt_claim", { result: w("stale"), frame_live_stale: w("true") }),
        a("artifact_live_subscribe", "carried_consent_stale_dropped"),
        {
          writtenAtMs: P.data.writtenAtMs,
          ...(P.data.origin !== void 0 && { origin: P.data.origin }),
          shells: [],
          cron: [],
          frameLive: L.map((F) => ({
            ...F,
            writtenAtMs: F.writtenAtMs ?? P.data.writtenAtMs,
            stale: !0,
          })),
        }
      );
    }
    if (P.data.frameLive !== void 0 && P.data.frameLive.length > 0) {
      let L = P.data.frameLive.map((v) => {
          let I = v.writtenAtMs ?? P.data.writtenAtMs,
            C = s - I;
          return C >= -eMd && C <= uun
            ? { ...v, writtenAtMs: I }
            : { ...v, writtenAtMs: I, stale: !0 };
        }),
        F = U(L, (v) => "stale" in v);
      if (F > 0) t(`[adopt] ${F}/${L.length} frameLive entries marked stale`, { level: "warn" });
      return (
        l("tengu_adopt_claim", { result: m, ...(F > 0 && { frame_live_stale: w("true") }) }),
        Object.assign(P.data, { frameLive: L })
      );
    }
    return (l("tengu_adopt_claim", { result: m }), P.data);
  } catch (h) {
    return (
      t(`[adopt] read/parse failed: ${h}`, { level: "warn" }),
      l("tengu_adopt_claim", { result: w("parse_failed") }),
      null
    );
  } finally {
    await H(r).catch(() => {});
  }
}
function Obi(e, n, o, r) {
  let d = rje();
  if (n.length === 0 && o.length === 0) {
    d.unresumedAdopt.delete(e);
    return;
  }
  d.unresumedAdopt.set(e, { agents: n, workflows: o, owner: r });
}
function Ibi(e, n) {
  if (rje().unresumedAdopt.get(e)?.owner !== n) return { agents: [], workflows: [] };
  return cps(e);
}
function cps(e) {
  let n = rje(),
    o = n.unresumedAdopt.get(e);
  return (n.unresumedAdopt.delete(e), { agents: o?.agents ?? [], workflows: o?.workflows ?? [] });
}
function Mbi(e, n, o) {
  let r = rje();
  if (n.length === 0) {
    r.unresumedFrameLive.delete(e);
    return;
  }
  r.unresumedFrameLive.set(e, { entries: n.map(({ stale: d, ...u }) => u), owner: o });
}
function Dbi(e, n) {
  if (rje().unresumedFrameLive.get(e)?.owner !== n) return [];
  return Klr(e);
}
function Klr(e) {
  let n = rje(),
    o = n.unresumedFrameLive.get(e);
  return (n.unresumedFrameLive.delete(e), o?.entries ?? []);
}
function Lbi(e, n, o) {
  let r = rje(),
    d = r.unresumedFrameLive.get(e);
  if (n.length === 0 || (d !== void 0 && d.owner !== o)) return;
  r.unresumedFrameLive.set(e, { entries: [...n], owner: o });
}
function Hbi(e, n, o) {
  let r = rje(),
    d = r.unresumedFrameLive.get(e);
  if (d === void 0 || d.owner !== o) return;
  let u = d.entries.filter((s) => s.slug !== n);
  if (u.length > 0) r.unresumedFrameLive.set(e, { entries: u, owner: o });
  else r.unresumedFrameLive.delete(e);
}
function Nbi(e, n) {
  if (n.length > 0) rje().exitRetryFrameLive.set(e, [...n]);
}
function Fbi(e) {
  if (e === void 0) return [];
  let n = rje(),
    o = n.exitRetryFrameLive.get(e) ?? [];
  return (n.exitRetryFrameLive.delete(e), o);
}
var Lt = new Set(["EXDEV", "EPERM", "ENOTSUP", "EOPNOTSUPP", "ENOSYS", "EMLINK"]),
  Ot = 1048576,
  qe = ".adopt-relink.";
function Ft(e) {
  return `${e}${qe}${process.pid}.${Date.now()}.${Ue(4).toString("hex")}`;
}
async function Mt(e, n, o, r) {
  let d;
  try {
    await r(e, n), (d = "UNVERIFIED");
  } catch (s) {
    let m = b(s);
    if (m === void 0 || !Lt.has(m)) throw s;
    d = m;
  }
  if (d === "UNVERIFIED") {
    let s = await W(n);
    if (s.isFile() && s.dev === o.dev && s.ino === o.ino)
      return { method: "hardlink", identity: o };
    await H(n);
  }
  let u = await Nt(e, n, o);
  return { method: "copy", fallbackCode: d, identity: u };
}
async function Nt(e, n, o) {
  let r = await ue(e, ne.O_RDONLY | Lr);
  try {
    let d = await r.stat();
    if (!d.isFile() || d.dev !== o.dev || d.ino !== o.ino)
      throw Object.assign(Error("adopted file copy source is not the validated inode"), {
        code: "ADOPT_IDENTITY_MISMATCH",
      });
    let u = await ue(n, "wx", Bza),
      s = !1;
    try {
      let m = Buffer.allocUnsafe(Ot);
      for (;;) {
        let { bytesRead: _ } = await r.read(m, 0, m.length, null);
        if (_ === 0) break;
        let P = 0;
        while (P < _) {
          let { bytesWritten: O } = await u.write(m, P, _ - P);
          if (O === 0)
            throw Object.assign(Error("adopted file copy made no progress"), {
              code: "ADOPT_COPY_STALLED",
            });
          P += O;
        }
      }
      let { dev: h, ino: T } = await u.stat();
      return (
        await u.utimes(d.atime, d.mtime).catch((_) => {
          t(`[adopt] copied file keeps fresh timestamps (${b(_) ?? "error"})`, { level: "warn" });
        }),
        await u.close(),
        (s = !0),
        { dev: h, ino: T }
      );
    } finally {
      if (!s) await u.close().catch(() => {}), await H(n).catch(() => {});
    }
  } finally {
    await r.close().catch(() => {});
  }
}
async function Ct(e, n, o) {
  let r;
  try {
    r = await W(n);
  } catch (d) {
    if (b(d) !== "ENOENT") throw d;
  }
  if (r !== void 0 && !r.isSymbolicLink()) {
    if (!r.isFile())
      throw Object.assign(Error("adopted agent name is held by a non-file entry"), {
        code: "ADOPT_NAME_NOT_FILE",
      });
    if (o) return "kept";
  }
  try {
    await Pa(e, n);
  } catch (d) {
    if (r === void 0 || b(d) !== "EEXIST") throw d;
    await H(n), await Pa(e, n);
  }
  return r === void 0 ? "created" : "replaced";
}
async function be(e, n, o, r, d) {
  if (d) {
    let _ = await W(e).catch(() => {
      return;
    });
    if (_ !== void 0 && !_.isSymbolicLink() && _.isFile()) return { method: "kept", created: null };
  }
  let u = Ft(e),
    s = await Mt(n, u, o, r),
    m = "kept";
  try {
    m = await Ct(u, e, d);
  } finally {
    await H(u).catch(() => {});
  }
  let { identity: h, ...T } = s;
  return m === "kept"
    ? { method: "kept", created: null }
    : { ...T, created: m === "created" ? h : null };
}
async function $bi(e, { storageV5: n, linkFn: o = Be } = {}) {
  if ((S7i(e.transcriptPath), n === void 0)) return $t(e);
  try {
    let r = await xt(e, o);
    if (r.method !== void 0)
      l("tengu_adopt_link", {
        kind: w("agent"),
        method: p(r.method),
        fallback_code: vm({ code: r.fallbackCode }),
      });
    return r;
  } catch (r) {
    throw (l("tengu_adopt_link", { kind: w("agent"), method: p("fail"), error_code: vm(r) }), r);
  }
}
async function $t(e) {
  if (!e.transcriptPath) return {};
  let n = ly(Sr(e.agentId)),
    o = (s) => s.replace(/\.jsonl$/, ".meta.json");
  await He(o(e.transcriptPath));
  let r = null,
    d,
    u = rhn(e.transcriptPath);
  if (e.forkedSkillName !== void 0) {
    let s = await EAo(u);
    if (s.status !== "valid")
      throw new A(
        `adopted agent ${e.agentId} declares forked-skill ${e.forkedSkillName} but its scoping record is unusable (${s.status})`,
        "adopted forked-skill scoping record unusable",
      );
    if (s.scoping.skillName !== e.forkedSkillName)
      throw new A(
        `adopted agent ${e.agentId} declares forked-skill ${e.forkedSkillName} but its scoping record names a different skill`,
        "adopted forked-skill scoping identity mismatch",
      );
    r = { parent: u, fork: rhn(n) };
  } else {
    let s = await EAo(u);
    switch (s.status) {
      case "absent":
        break;
      case "valid":
        (r = { parent: u, fork: rhn(n) }), (d = s.scoping.skillName);
        break;
      case "malformed":
      case "absent-but-marked":
      case "diskless":
        throw new A(
          `adopted agent ${e.agentId} has an unusable forked-skill scoping record (${s.status})`,
          "adopted forked-skill scoping record unusable",
        );
    }
  }
  if (n === e.transcriptPath) return { forkedSkillNameFromSidecar: d };
  if (
    (await j(n).catch(() => {
      return;
    })) === e.transcriptPath
  )
    return { forkedSkillNameFromSidecar: d };
  if ((await Pe(ee(n), { recursive: !0 }), r))
    await H(r.fork.provenanceMarker).catch(() => {}),
      await Dvs(r.fork.provenanceMarker, e.forkedSkillName ?? d),
      await Te(r.parent.scoping, r.fork.scoping, J9());
  for (let [s, m] of [
    [n, e.transcriptPath],
    [o(n), o(e.transcriptPath)],
  ])
    await H(s).catch(() => {}), await Ve(m, s);
  return { forkedSkillNameFromSidecar: d };
}
function de(e, n) {
  return Object.assign(e, { code: n });
}
async function xt(e, n) {
  if (!e.transcriptPath) return {};
  let o = ly(Sr(e.agentId)),
    r = (v) => v.replace(/\.jsonl$/, ".meta.json");
  if (ie(e.transcriptPath) !== ie(o))
    throw de(
      new A(
        `adopted agent ${e.agentId} carrier names a transcript that is not agent-${e.agentId}.jsonl`,
        "adopted agent transcript path has the wrong leaf name",
      ),
      "ADOPT_WRONG_LEAF",
    );
  let [d, u] = await Promise.all([W(e.transcriptPath), W(r(e.transcriptPath))]);
  if (!d.isFile() || !u.isFile())
    throw de(
      new A(
        `adopted agent ${e.agentId} parent transcript or .meta.json is not a regular file`,
        "adopted agent parent file is not a regular file",
      ),
      "ADOPT_PARENT_NOT_REGULAR",
    );
  let s = null,
    m,
    h = rhn(e.transcriptPath);
  if (e.forkedSkillName !== void 0) {
    let v = await EAo(h);
    if (v.status !== "valid")
      throw de(
        new A(
          `adopted agent ${e.agentId} declares forked-skill ${e.forkedSkillName} but its scoping record is unusable (${v.status})`,
          "adopted forked-skill scoping record unusable",
        ),
        "ADOPT_SCOPING_UNUSABLE",
      );
    if (v.scoping.skillName !== e.forkedSkillName)
      throw de(
        new A(
          `adopted agent ${e.agentId} declares forked-skill ${e.forkedSkillName} but its scoping record names a different skill`,
          "adopted forked-skill scoping identity mismatch",
        ),
        "ADOPT_SCOPING_MISMATCH",
      );
    s = { parent: h, fork: rhn(o) };
  } else {
    let v = await EAo(h);
    switch (v.status) {
      case "absent":
        break;
      case "valid":
        (s = { parent: h, fork: rhn(o) }), (m = v.scoping.skillName);
        break;
      case "malformed":
      case "absent-but-marked":
      case "diskless":
        throw de(
          new A(
            `adopted agent ${e.agentId} has an unusable forked-skill scoping record (${v.status})`,
            "adopted forked-skill scoping record unusable",
          ),
          "ADOPT_SCOPING_UNUSABLE",
        );
    }
  }
  if (o === e.transcriptPath) return { forkedSkillNameFromSidecar: m, method: "noop" };
  let T = await j(ee(o)).catch(() => {
    return;
  });
  if (T !== void 0 && Y(T, ie(o)) === e.transcriptPath)
    return { forkedSkillNameFromSidecar: m, method: "noop" };
  if ((await Pe(ee(o), { recursive: !0 }), s))
    await H(s.fork.provenanceMarker).catch(() => {}),
      await Dvs(s.fork.provenanceMarker, e.forkedSkillName ?? m),
      await Te(s.parent.scoping, s.fork.scoping, J9());
  let _ = await W(o).catch(() => {
      return;
    }),
    P =
      _ !== void 0 &&
      (_.isFile() ||
        (_.isSymbolicLink() &&
          (await j(o).catch(() => {
            return;
          })) === e.transcriptPath)),
    O = await be(r(o), r(e.transcriptPath), u, n, P),
    L;
  try {
    L = await be(o, e.transcriptPath, d, n, !0);
  } catch (v) {
    if (O.created !== null) {
      let I = O.created;
      await W(r(o))
        .then(async (C) => {
          if (C.dev === I.dev && C.ino === I.ino) await H(r(o));
        })
        .catch(() => {});
    }
    throw v;
  }
  let F = L.fallbackCode ?? O.fallbackCode;
  if (F !== void 0) {
    let v = [
      ...(L.method === "copy" ? ["transcript"] : []),
      ...(O.method === "copy" ? ["meta"] : []),
    ].join("+");
    t(
      `[adopt] agent ${e.agentId}: hard link impossible (${F}) \u2014 materialised a copy of ${v}`,
      { level: "warn" },
    ),
      a("task_local_agent", "adopt_link_fallback_copy");
  }
  return { forkedSkillNameFromSidecar: m, method: L.method, fallbackCode: F };
}
var Dt = /^agent-[\w-]+\.(?:jsonl|meta\.json)$/,
  zt = new RegExp(
    "^agent-[\\w-]+\\.(?:jsonl|meta\\.json)" +
      qe.replace(/[.]/g, "\\.") +
      "\\d+\\.(\\d+)\\.[0-9a-f]{8}$",
  ),
  Wt = 900000,
  jt = 64;
function et(e, n) {
  let o = Ge(e, n);
  if (o === "" || o.startsWith("..") || pe(o)) return null;
  let r = o.split(we);
  if (r.length < 3 || r[0] === void 0 || r[1] === void 0 || r[2] !== "subagents") return null;
  return { session: Y(r[0], r[1]), depth: r.length };
}
async function Ubi({ storageV5: e, linkFn: n = Be } = {}) {
  if (e === void 0) return;
  try {
    await Ut(zZt(), n);
  } catch (o) {
    if (b(o) !== void 0) {
      t(`[adopt] relink sweep abandoned: ${o}`, { level: "warn" });
      return;
    }
    i(o);
  }
}
async function Ut(e, n) {
  let o;
  try {
    o = await kt(e, { withFileTypes: !0 });
  } catch {
    return;
  }
  let r = Date.now(),
    d = [];
  for (let M of o) {
    let D = zt.exec(M.name);
    if (D) {
      if (Math.abs(r - Number(D[1])) > Wt) await H(Y(e, M.name)).catch(() => {});
      continue;
    }
    if (M.isSymbolicLink() && Dt.test(M.name)) d.push(M.name);
  }
  if (d.length === 0) return;
  let u = (M) => M.replace(/\.(?:jsonl|meta\.json)$/, ""),
    s = new Map();
  for (let M of d) {
    let D = s.get(u(M)) ?? {};
    if (M.endsWith(".jsonl")) D.transcript = M;
    else D.meta = M;
    s.set(u(M), D);
  }
  let m = [...s.entries()],
    h = m.length > 1 ? Ue(4).readUInt32BE() % m.length : 0,
    T = [...m.slice(h), ...m.slice(0, h)],
    [_, P] = await Promise.all([j(ih()).catch(() => null), j(e).catch(() => null)]);
  if (_ === null || P === null) return;
  let O = et(_, P);
  if (Hke(ee(ee(e))) === void 0 || O === null || O.depth !== 3) {
    t(
      `[adopt] relink sweep: ${d.length} symlinked name(s) left as is (session dir outside the transcript store)`,
      { level: "warn" },
    );
    return;
  }
  let L = O.session,
    F = 0,
    v = 0,
    I = 0,
    C = 0,
    N = [],
    V = (M) => {
      if (M === "copy") v++;
      else F++;
    },
    K = new Set();
  for (let [M, [D, x]] of T.entries()) {
    let g = [x.transcript, x.meta].filter((k) => k !== void 0);
    if (C + g.length > jt) {
      (I = T.slice(M).reduce((k, [, R]) => k + Number(!!R.transcript) + Number(!!R.meta), 0)),
        N.push(`${I} more (per-pass cap)`);
      break;
    }
    C += g.length;
    try {
      let k = `${D}.jsonl`,
        R = x.transcript !== void 0 ? await ze(e, k, _, L) : await Kt(e, k);
      if (typeof R === "string") {
        for (let z of g)
          N.push(
            `${z} (${z === x.meta && x.transcript !== void 0 ? "transcript not convertible" : R})`,
          );
        continue;
      }
      let Q;
      if (x.meta !== void 0) {
        let z =
          R !== null && R.gate.size === 0
            ? "meta beside an empty transcript"
            : await ze(e, x.meta, _, L, { besideDir: R === null ? void 0 : ee(R.real) });
        if (typeof z === "string") {
          for (let J of g) N.push(`${J} (${J === x.meta ? z : "meta not convertible"})`);
          continue;
        }
        Q = z;
      }
      if (R !== null) V(await We(R, n)), K.add(k);
      if (Q !== void 0 && x.meta !== void 0) V(await We(Q, n)), K.add(x.meta);
    } catch (k) {
      if (b(k) === void 0) i(k);
      for (let R of g) if (!K.has(R)) N.push(`${R} (${b(k) ?? "error"})`);
    }
  }
  if (v > 0) a("task_local_agent", "adopt_link_fallback_copy");
  t(
    `[adopt] relink sweep: ${F} hard-linked, ${v} copied, ${N.length - (I > 0 ? 1 : 0) + I} left as is${N.length > 0 ? ` (${N.slice(0, 5).join(", ")})` : ""}`,
    { level: N.length > 0 || v > 0 ? "warn" : "debug" },
  ),
    l("tengu_adopt_relink", { linked: F, copied: v, left: N.length - (I > 0 ? 1 : 0) + I });
}
var ce = 65536,
  Bt = f(() => qt({ agentType: Re() })),
  Ht = f(() => qt({ agentId: Re() }));
async function nt(e, n, o) {
  let r = await ue(e, ne.O_RDONLY | Lr);
  try {
    let d = await r.stat();
    if (d.dev !== n.dev || d.ino !== n.ino) return "target changed during the check";
    if (o.endsWith(".meta.json")) {
      if (d.size > ce) return "meta too large";
      let h = xe((await De(r)).toString("utf-8"));
      return Bt().safeParse(h).success ? void 0 : "not an agent meta";
    }
    if (d.size === 0) return;
    let u = o.slice(6, -6),
      s = await De(r),
      m = s.toString("utf-8");
    if (s.length >= ce && s.indexOf(10) === -1)
      return Vt(m, u) ? void 0 : "no record naming this agent in the first 64 KiB";
    for (let h of m.split(`
`)) {
      let T = xe(h);
      if (T === null) continue;
      let _ = Ht().safeParse(T);
      if (_.success && _.data.agentId === u) return;
    }
    return "no record naming this agent in the first 64 KiB";
  } finally {
    await r.close().catch(() => {});
  }
}
function xe(e) {
  try {
    return te(e);
  } catch {
    return null;
  }
}
async function De(e) {
  let n = Buffer.allocUnsafe(ce),
    o = 0;
  while (o < ce) {
    let { bytesRead: r } = await e.read(n, o, ce - o, o);
    if (r === 0) break;
    o += r;
  }
  return n.subarray(0, o);
}
function Vt(e, n) {
  if (e[0] !== "{") return !1;
  let o = `"agentId":"${n}"`,
    r = 0,
    d = !1,
    u = !1;
  for (let s = 0; s < e.length; s++) {
    let m = e[s];
    if (d) {
      if (u) u = !1;
      else if (m === "\\") u = !0;
      else if (m === '"') d = !1;
      continue;
    }
    if (m === "{" || m === "[") r++;
    else if (m === "}" || m === "]") {
      if ((r--, r === 0)) return !1;
    } else if (m === '"') {
      if (r === 1 && e.startsWith(o, s) && (e[s - 1] === "{" || e[s - 1] === ",")) return !0;
      d = !0;
    }
  }
  return !1;
}
async function ze(e, n, o, r, { besideDir: d } = {}) {
  let u = Y(e, n),
    s = await Ke(u);
  if (!pe(s) || ie(s) !== n || jW(s)) return "unexpected target spelling";
  let m;
  try {
    m = await W(s);
  } catch (O) {
    return `target ${b(O) ?? "unreadable"}`;
  }
  if (!m.isFile()) return m.isSymbolicLink() ? "chained link" : "non-regular target";
  let h = await j(s),
    T = et(o, h);
  if (T === null || T.depth < 4 || ie(h) !== n) return "outside the transcript store";
  if (T.session === r) return "this session's own file";
  if (d !== void 0 && ee(h) !== d) return "not beside its transcript";
  let _ = await W(h);
  if (!_.isFile() || _.dev !== m.dev || _.ino !== m.ino) return "target changed during the check";
  let P = await nt(h, m, n);
  if (P !== void 0) return P;
  return { linkPath: u, real: h, gate: m };
}
async function Kt(e, n) {
  let o = Y(e, n),
    r;
  try {
    r = await W(o);
  } catch {
    return "meta without its transcript";
  }
  if (!r.isFile() || r.size === 0) return "meta without its transcript";
  let d = await nt(o, r, n);
  return d === void 0 ? null : `transcript ${d}`;
}
async function We(e, n) {
  return (await be(e.linkPath, e.real, e.gate, n, !0)).method;
}
function Bbi(e) {
  return mun(e.pid, e.startTimeTicks, e.procStart);
}
async function jbi(e) {
  S7i(e.transcriptDir);
  let n = are(e.workflowRunId);
  if (n === e.transcriptDir) return;
  if (
    (await j(n).catch(() => {
      return;
    })) === e.transcriptDir
  )
    return;
  await He(Y(e.transcriptDir, "journal.jsonl")), await Pe(ee(n), { recursive: !0 });
  try {
    await H(n);
  } catch (o) {
    if (b(o) !== "ENOENT")
      try {
        await yt(n);
      } catch (d) {
        if (b(d) === "ENOTEMPTY") await At(n, { recursive: !0, force: !0 });
      }
  }
  await Ve(e.transcriptDir, n, void 0);
}
function pSo(e, n, o, r = "") {
  let d = e.withholdScriptFromSdkEvents === !0 ? "" : it(e, r),
    u = `Background workflow "${fun(e.description)}" was checkpointed for the background fork but could not be resumed (${bxt(n, Ee, me) ?? Ie}).${d}`;
  se(e.taskId, u, o);
}
var je = 16000,
  Gt = 4096,
  Ee = 1000,
  rt = "!#$%&(*+,\\-./:;<=>?@[\\\\\\]^_{|~\\u00b7\\u2013\\u2014\\u3001\\u3002",
  ot = `${rt})}`,
  Xt = new RegExp(`^(?:\\p{L}[\\p{Mn}\\p{Mc}]{0,4}|[\\p{N}\\p{Sc} '${ot}])*$`, "u"),
  me = new RegExp(`^(?:\\p{L}[\\p{Mn}\\p{Mc}]{0,4}|[\\p{N}\\p{Sc} '${rt}])*$`, "u"),
  Yt = new RegExp(`^(?:\\p{L}[\\p{Mn}\\p{Mc}]{0,4}|[\\p{N}\\p{Sc} '"${ot}])*$`, "u"),
  Qt =
    "\\u030b\\u030d-\\u030f\\u0312-\\u0315\\u0329\\u0334-\\u0338\\u0348\\u0350\\u0351\\u0354-\\u0358\\u0485\\u0486\\u059c-\\u059e\\u08f7-\\u08fd\\u1ab0-\\u1aff\\u1cd4\\u1ce2-\\u1ce8\\u1dce\\u1dfe\\u1dff\\u{10efa}\\u20d2\\u20d3\\u20d8-\\u20da\\u20e5\\u20e6\\u20ea\\u20eb\\u{10a39}\\u{16af0}-\\u{16af4}\\u{1bc9e}\\u{1d167}-\\u{1d169}",
  Jt = new RegExp(
    `[${ZHn}\\u02b0-\\u02ff\\u0559\\u07f4\\u07f5\\ua700-\\ua721\\ua788-\\ua78c\\u144a\\ua4f8-\\ua4ff${Qt}]|\\\\$`,
    "u",
  );
function bxt(e, n, o = Xt) {
  if (!(uM(e) === e && Ff(e) === e && o.test(e) && !Jt.test(e))) return;
  let d = pn(e);
  return d.length <= n || TM(d) <= n ? d : void 0;
}
function it(e, n) {
  if (e.scriptPath === void 0) return "";
  let o = bxt(e.scriptPath, Gt, me),
    r = bxt(e.workflowRunId, Wlr);
  if (o === void 0 || r === void 0)
    return " Its script's file name or run id holds what this notice does not repeat, so no call to resume it is given.";
  return ` To resume manually: Workflow({scriptPath: ${y(o)}, resumeFromRunId: ${y(r)}${tn(e.argsJson)}${n}`;
}
var Zt = "(a description this notice does not repeat)",
  Ie = "a reason this notice does not repeat",
  en = 1000;
function fun(e) {
  return bxt(e, en, me) ?? Zt;
}
var he =
  " The launch's args are not in this call: they are not JSON, are too long or too deeply nested for a notice, or hold characters a notice never repeats. Add them as args, or the run resumes without its input.";
function tn(e) {
  if (e === void 0) return "}).";
  if (e.length > je) return `}).${he}`;
  let n = tt(e, !1);
  if (n === null) return e.trim() === "null" ? "})." : `}).${he}`;
  try {
    let o = bxt(y(y(n)), je, Yt);
    return o === void 0 ? `}).${he}` : `, args: JSON.parse(${o})}).`;
  } catch {
    return `}).${he}`;
  }
}
function se(e, n, o, r = at(), d = "failed") {
  o.enqueuePendingNotification({
    value: ca({ taskId: pn(e), status: d, summary: n }),
    agentId: r,
    mode: "task-notification",
    rowSource: "harness",
    skipAttachments: !0,
    priority: "next",
    taskId: e,
  }),
    hE(e, d, { summary: uw(n) });
}
function Wbi(e) {
  let n = Ae(() => [ih()]).safeParse(e);
  if (!n.success)
    throw new A(n.error.issues[0]?.message ?? "scriptPath rejected", "adopt scriptPath rejected");
  return n.data;
}
function Gbi(e) {
  return e.mcp.clientsInitialized === !0 && !e.mcp.clients.some((n) => n.type === "pending");
}
function zbi(e) {
  return { emit: e.parentAgentId !== void 0 || e.forkedSkillName !== void 0 };
}
function Vlr(e, n, o, r) {
  let d = `Background agent "${fun(e.description ?? e.agentId)}" was checkpointed for the background fork but could not be resumed (${bxt(n, Ee, me) ?? Ie}).`;
  se(e.agentId, d, r, st(e, o));
}
function Kbi(e, n, o, r) {
  uDl(e.agentId, o),
    se(
      e.agentId,
      `Background agent "${fun(e.description ?? e.agentId)}" was checkpointed for the background fork and was not resumed (${bxt(n, Ee, me) ?? Ie}). Sending it a message with ${vn} asks to resume it again.`,
      r,
      st(e, o),
      "stopped",
    );
}
function st(e, n) {
  return e.parentAgentId !== void 0 && Dn(n.get(e.parentAgentId)) ? Sr(e.parentAgentId) : at();
}
function Vbi(e, n) {
  let o = Date.now(),
    r = new Set(Su().map((u) => u.id)),
    d = 0;
  for (let u of e) {
    if (u.prompt.length > $e) {
      a("task_local_agent", "adopt_cron_prompt_too_long"),
        t(
          `[adopt] cron ${Roe(u.id, 64)} skipped: prompt is ${u.prompt.length} characters, over the ${$e} limit`,
          { level: "warn" },
        );
      continue;
    }
    let { plugin: s, ...m } = u;
    if (s !== void 0 && !DRe(s)) {
      t(`[adopt] cron ${Roe(u.id, 64)} skipped: its plugin name fails the rule for a stored name`, {
        level: "warn",
      });
      continue;
    }
    if (!r.has(u.id))
      But({ ...m, ...(s !== void 0 && { plugin: s }), ...(u.recurring && { lastFiredAt: o }) }),
        r.add(u.id),
        d++;
  }
  if (d > 0) {
    if (SN()) NUe(!0);
  }
  for (let u = 0; u < (n ?? 0); u++) Rnr();
}
function gle(e) {
  let n = new Map();
  if (!hmt()) return n;
  let o = (s) => (m2s(s) ? void 0 : dHe(s)),
    r = new Map();
  for (let s of Object.values(e)) {
    if ((s.status !== "running" && s.status !== "pending") || (Dn(s) && s.forkWorker)) continue;
    let m = o(s);
    if (m !== void 0) {
      let h = r.get(m) ?? [];
      h.push(s), r.set(m, h);
    }
  }
  let d = (s) => {
      if (Dn(s))
        return (
          s.agentType !== "main-session" &&
          s.status === "running" &&
          s.isBackgrounded &&
          s.abortController !== void 0
        );
      if (pf(s))
        return (
          s.kind !== "monitor" &&
          s.status === "running" &&
          s.isBackgrounded &&
          s.shellCommand !== null &&
          s.shellCommand.detach !== void 0 &&
          s.shellCommand.handsOn !== !1
        );
      if (m2s(s))
        return (
          s.status === "running" &&
          s.scriptPath !== void 0 &&
          s.workflowRunId !== void 0 &&
          s.abortController !== void 0
        );
      if (s.type === "mcp_task") {
        let m = kF()?.find((h) => h.name === s.serverName)?.config;
        return (
          s.protocol === "sep2663" &&
          s.status === "running" &&
          s.sidecarSessionId === B() &&
          s.transportFingerprint !== void 0 &&
          m?.type !== void 0 &&
          m.type !== "stdio" &&
          m.type !== "sdk" &&
          !("headersHelper" in m && m.headersHelper) &&
          !("headers" in m && Object.keys(m.headers ?? {}).length > 0) &&
          dt(s) !== void 0 &&
          S("tengu_sorted_summit", !0)
        );
      }
      return !1;
    },
    u = (s, m) => {
      m.push(s.id);
      let h = d(s);
      for (let T of r.get(s.id) ?? []) h = u(T, m) && h;
      return h;
    };
  for (let s of Object.values(e)) {
    if (o(s) !== void 0) continue;
    let m = [],
      h = u(s, m);
    for (let T of m) n.set(T, h);
  }
  for (let s of Object.values(e))
    if (s.type === "mcp_task" && s.endingGoesTo !== void 0 && !n.get(s.calledByAgentId ?? ""))
      n.set(s.id, !1);
  return n;
}
function ups(e, n) {
  return pf(e) && (n.get(e.id) ?? !1);
}
function Xft(e, n) {
  return hmt() && (e.agentId === void 0 || (n.get(e.agentId) ?? !1));
}
function qlr(e, n) {
  return Dn(e) && (n.get(e.id) ?? !1);
}
function Ylr(e, n) {
  return m2s(e) && (n.get(e.id) ?? !1);
}
function dt(e) {
  if (e.sidecarSessionId === void 0) return;
  let n = dqo(s6e(e.sidecarSessionId, e.sidecarProjectDir));
  return n === void 0 ? void 0 : { sessionId: e.sidecarSessionId, projectKey: n };
}
function kxt(e, n) {
  return n.get(e.id) ?? !1;
}
function pun(e, n = gle(e)) {
  let o = _Be(e);
  return U(Object.values(e), (r) => kxt(r, n)) + U(Su(), (r) => Xft(r, n)) + o.size;
}
function z1n(e, n = gle(e)) {
  return lq(e).count - pun(e, n);
}
function vxt(e, n = gle(e)) {
  let o = 0,
    r = 0,
    d = 0;
  for (let u of Object.values(e)) {
    if (!Ylr(u, n)) continue;
    let s = 1 / 0;
    for (let m of u.workflowProgress)
      if (m.type === "workflow_agent" && m.state === "error") s = Math.min(s, m.index);
    for (let m of u.workflowProgress) {
      if (m.type !== "workflow_agent") continue;
      if (m.state === "done")
        if (m.index > s) d++;
        else r++;
      else if (
        m.state === "progress" ||
        (m.state === "start" && !(m.queuedAt !== void 0 && m.startedAt === void 0))
      )
        o++;
    }
  }
  return { running: o, finished: r, rerun: d };
}
function qbi(e, n = gle(e)) {
  return z1n(e, n) > 0 || _Be(e).size > 0 || vxt(e, n).running > 0;
}
function K1n(e, n) {
  let o = 0;
  for (let r of _Be(e)) if (!n.has(r)) o++;
  return o;
}
function Ybi(e) {
  return (
    e.shells.length > 0 ||
    (e.agents?.length ?? 0) > 0 ||
    (e.workflows?.length ?? 0) > 0 ||
    e.cron.length > 0
  );
}
function mSo(e) {
  return {
    adopted_shells: e?.shells.length ?? 0,
    adopted_agents: e?.agents?.length ?? 0,
    adopted_workflows: e?.workflows?.length ?? 0,
    adopted_cron: e?.cron.length ?? 0,
    adopted_frame_live: e?.frameLive?.length ?? 0,
  };
}
export {
  Rbi,
  fZa,
  uun,
  eMd,
  xbi,
  ips,
  G1n,
  Wlr,
  aps,
  Glr,
  lps,
  dpe,
  _Be,
  zlr,
  uSo,
  fSo,
  dps,
  V2t,
  Pbi,
  Obi,
  Ibi,
  cps,
  Mbi,
  Dbi,
  Klr,
  Lbi,
  Hbi,
  Nbi,
  Fbi,
  $bi,
  Ubi,
  Bbi,
  jbi,
  pSo,
  bxt,
  fun,
  Wbi,
  Gbi,
  zbi,
  Vlr,
  Kbi,
  Vbi,
  gle,
  ups,
  Xft,
  qlr,
  Ylr,
  kxt,
  pun,
  z1n,
  vxt,
  qbi,
  K1n,
  Ybi,
  mSo,
};
