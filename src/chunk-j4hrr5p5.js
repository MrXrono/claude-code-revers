// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S, _e, Qd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b, Zo, i_, rdn, sdn, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, te, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne, Sl, F6, mr } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { o, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { aX, uTe, WVe, yza, VWt, fTe } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Au, Sfo, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { kp, jt, oEt, uu, WIa, GIa, Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { doe } from "/$bunfs/root/chunk-tgngjq0q.js";
import { mY } from "/$bunfs/root/chunk-1qref4py.js";
import { KK } from "/$bunfs/root/chunk-bshgsv3r.js";
import { cM, mVe, c1 } from "/$bunfs/root/chunk-ztabswsf.js";
import { vLt, ELt, mBs, YE } from "/$bunfs/root/chunk-ah5jbsjz.js";
import { gD, S_, w_, G3, pie } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { sfn, Pwo, afn } from "/$bunfs/root/chunk-23jpz9gh.js";
import { zVt, iq, rre, Upn, Wvo, _gr, szn, eL, xPt } from "/$bunfs/root/chunk-e3x2nac0.js";
import { Lqs, G0, VXl, KWo, Cfa, xfa, czr, Nqs, Fqs, GHe } from "/$bunfs/root/chunk-spf5v72s.js";
import { m_, Mzr, xst, MYe, sce, UGe } from "/$bunfs/root/chunk-4mbfdw8k.js";
import { LUo, J9t } from "/$bunfs/root/chunk-j5pd7dr0.js";
import {
  Mm,
  mNo,
  gkn,
  EWe,
  _kn,
  u9n,
  YYt,
  hNo,
  XYt,
  JYt,
  dJi,
  M0r,
  cJi,
  PLt,
  ZYt,
  D0r,
  t0e,
  ki,
  mi,
  zyt,
} from "/$bunfs/root/chunk-cqfv5tqt.js";
import { Hw } from "/$bunfs/root/chunk-rjv33mrh.js";
import { Kcr } from "/$bunfs/root/chunk-96n6yyae.js";
import { Wcr, mEi, Bwo, iZe, jwo, Gcr } from "/$bunfs/root/chunk-rd76kt5a.js";
import { fte, ese } from "/$bunfs/root/chunk-qm5y7ft5.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { FQ } from "/$bunfs/root/chunk-x38cttzz.js";
import { qPe } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Yoe } from "/$bunfs/root/chunk-agkq7k5r.js";
import { Oxt, VV } from "/$bunfs/root/chunk-3b6bm7dc.js";
import { MJl, ZCn } from "/$bunfs/root/chunk-bky4p69x.js";
import { D2t, L2t } from "/$bunfs/root/chunk-kq1jbbcg.js";
import { cxt, yQa, _lr, Slr, Dqe } from "/$bunfs/root/chunk-w8vm0pv8.js";
import { Cpe } from "/$bunfs/root/chunk-qtqdnvp5.js";
import { TSe } from "/$bunfs/root/chunk-kk7pmgqa.js";
import { Ws } from "/$bunfs/root/chunk-hp6ztmkk.js";
import { WPo } from "/$bunfs/root/chunk-6tx77kpj.js";
import { GYt, e$, qE } from "/$bunfs/root/chunk-k50fr7wn.js";
import { AJl } from "/$bunfs/root/chunk-wwx7gept.js";
import { Mp, $ke } from "/$bunfs/root/chunk-3z3czdbc.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { dd } from "/$bunfs/root/chunk-789n3rpq.js";
import { uI, gVe } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { lstat as Nn, readFile as Ln, realpath as Mn, rm as We } from "fs/promises";
import { dirname as Ue } from "path";
import { setTimeout as Be } from "timers/promises";
class st {
  daemonConfirmedUp = !1;
  ensureInFlight = null;
  lastTransientSpawnAt = null;
  prefixAxis = "idle";
  prefixContractViolationLogged = !1;
  tmuxRgbApplied = !1;
  ownedBeacons = new Map();
  reset() {
    (this.daemonConfirmedUp = !1),
      (this.ensureInFlight = null),
      (this.lastTransientSpawnAt = null),
      (this.prefixAxis = "idle"),
      (this.prefixContractViolationLogged = !1),
      (this.tmuxRgbApplied = !1),
      this.ownedBeacons.clear();
  }
}
var Gt = new W(() => new st());
function MX() {
  return Gt.of(F().host);
}
import { setTimeout as Kt } from "timers/promises";
var qe = 120000,
  lt = 5000,
  dt = 5000;
function Xe(n) {
  let e = {
    ...n,
    childExit: null,
    childExitAt: null,
    stderr: null,
    budgetExtended: !1,
    nextLivenessProbeAt: n.spawnIssuedAt + lt,
    siblingHolderSeen: !1,
  };
  return (
    n.child?.exited.then((u) => {
      (e.childExit = u), (e.childExitAt = Date.now());
    }),
    e
  );
}
async function ct(n, e) {
  let u = n.childExit;
  if (!u || n.siblingHolderSeen) return !1;
  if (u.code === 0 && u.signal === null) return !1;
  if (!jwo(e)) return !1;
  switch (await mEi(e)) {
    case "missing":
    case "fresh_stub":
      return !0;
    case "stale_stub":
      return !1;
    case "present":
      return (await $e(n)).includes(WPo);
  }
}
function ut(n) {
  if (n.trim().length === 0) return;
  if (n.includes(WPo)) return w("npm_stub");
  if (/current working directory was deleted|uv_cwd|getcwd/i.test(n)) return w("cwd_deleted");
  if (/launchctl|Could not switch to audit session|posix_spawn/.test(n)) return w("launchctl");
  if (/Cannot find module|MODULE_NOT_FOUND|Module not found/.test(n)) return w("module_not_found");
  if (
    /dyld|Segmentation fault|Illegal instruction|Abort trap|Killed: 9|panic|bun has crashed|^error: /im.test(
      n,
    )
  )
    return w("runtime");
  if (/^\s*(claude|Claude Code|daemon|bg manager)\b/im.test(n)) return w("claude_error");
  return w("other");
}
async function $e(n, e = !1) {
  if (n.stderr === null || e)
    n.stderr = n.stderrPath ? ((await kp(n.stderrPath, 1048576)) ?? "").slice(0, 2000) : "";
  return n.stderr;
}
async function Ze(n) {
  let e = n.childExit;
  if (!e || n.siblingHolderSeen) return !1;
  if (!n.budgetExtended) {
    if ((await $e(n)).trim().length === 0) return !1;
    if (n.wrapperConfigured && e.code === 0 && e.signal === null) return !1;
  }
  let u = await ft(n, Upn);
  if (u !== !1) return ((n.siblingHolderSeen = u === !0), !1);
  return !0;
}
async function Ne(n, e, u) {
  let _ = e;
  while (!0) {
    if (await Ze(n)) return !1;
    if (Date.now() >= _) return !1;
    if ((await Hw({ proto: Mm, op: "ping" })).ok) return !0;
    if (u && Date.now() >= n.nextLivenessProbeAt) {
      n.nextLivenessProbeAt = Date.now() + lt;
      let R = await ft(n, 1);
      if (!n.budgetExtended && R === !0)
        (n.budgetExtended = !0), (_ = Math.max(_, n.spawnIssuedAt + qe));
      else if (n.budgetExtended && R === !1 && Date.now() >= e) return !1;
    }
    await Kt(100);
  }
}
async function ft(n, e) {
  let u;
  try {
    u = await eL(e, n.storageV5);
  } catch {
    return null;
  }
  return u !== null && !u.bgDisabled && u.startedAt >= n.spawnIssuedAt - dt;
}
async function pt(n) {
  let e;
  try {
    e = await rre(n.storageV5);
  } catch {
    return { lock_at_deadline: w("unreadable") };
  }
  if (!e) return { lock_at_deadline: w("absent") };
  let u = {
    holder_age_ms: Math.max(0, Date.now() - e.startedAt),
    holder_version_skew:
      e.version !==
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
  };
  if ((n.child?.pid !== void 0 && e.pid === n.child.pid) || e.startedAt >= n.spawnIssuedAt - dt)
    return { lock_at_deadline: w("self_child"), ...u };
  try {
    process.kill(e.pid, 0);
  } catch (v) {
    if (b(v) !== "EPERM") return { lock_at_deadline: w("other_dead"), ...u };
    return { lock_at_deadline: (await _gr(e)) ? w("other_eperm_stale") : w("other_eperm"), ...u };
  }
  return {
    lock_at_deadline: (await Wvo(e.pid, mY(e), 1).catch(() => !1))
      ? w("other_alive")
      : w("other_dead"),
    ...u,
  };
}
import { randomBytes as yn } from "crypto";
import { unlink as yt } from "fs/promises";
import { createServer as Rn } from "net";
import { StringDecoder as vn } from "string_decoder";
var mt =
  /\x1b\[(?:<\d+;\d+;\d+[Mm]|M[\s\S]{3}|I|O|\??\d+;\d+(?:;\d+)*R|[?>]\d+(?:;\d+)*c|\?\d+(?:;\d+)*\$y|\?997;[12]n|\?\d+u)|\x1bP[^\x1b]*\x1b\\|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g;
function gt(n) {
  if (!n.includes("\x1B")) return !1;
  return n.replace(mt, "").length === 0;
}
var zt = "\x1B[<",
  Jt = /^(\d+);\d+;\d+[Mm]/,
  Yt = 96;
function ht(n) {
  return n
    .split(zt)
    .slice(1)
    .some((e) => {
      let u = Jt.exec(e)?.[1];
      return u !== void 0 && (Number(u) & Yt) === 0;
    });
}
var qt = 64,
  Xt =
    /^\x1b(?:$|\[(?:[<?>]?\d*(?:;\d*)*\$?|M[\s\S]{0,2})$|P(?:$|[>01][^\x1b]*\x1b?$)|\](?:$|\d[^\x07\x1b]*\x1b?$))/;
function iQa() {
  let n = "";
  return (e) => {
    let u = n + e;
    if (((n = ""), !u.includes("\x1B"))) return !1;
    let _ = u.replace(mt, "");
    if (_.length === 0) return !0;
    if (_.length <= qt && Xt.test(_)) return ((n = _), !0);
    return !1;
  };
}
import { closeSync as Zt, lstatSync as Qt, openSync as en, readSync as tn } from "fs";
var _t = 262144,
  nn = 32768,
  rn = 200,
  on = 4096,
  an = 50;
function sn(n) {
  let e = 0,
    u = 0,
    _ = 0;
  for (let h of n.split(`
`)) {
    let v = 0;
    while (v < h.length && (h[v] === ">" || h[v] === " ")) {
      if (h[v] === ">") _++;
      v++;
    }
    if (/^ {0,3}(?:=+|-+)\s*$/.test(h)) u++;
    for (let R = v; R < h.length; R++) {
      let x = h[R];
      if (x === "[") e++;
      else if (x === "]" && e > 0) e--;
    }
  }
  return e > 256 || u > 64 || _ > 512;
}
var ln = "\x1B[2m",
  St = "\x1B[0m",
  dn = 2,
  cn = "dark",
  wt = Fe.pointer,
  un = "  Session is starting, showing its transcript until then \xB7 Ctrl+Z to detach";
function fn(n) {
  if (!/[\x00-\x09\x0b-\x1f\x7f-\x9f]/.test(n)) return n;
  return rd(n)
    .replace(/\t/g, "  ")
    .replace(F6, "")
    .replace(/[\v\f\r]/g, "");
}
var bt = new RegExp(`(${oEt(";")})`),
  pn = new RegExp(`^${oEt(";")}$`),
  mn = new RegExp(bt.source, "g");
function gn(n) {
  if (!n.includes("\x1B")) return n;
  let e = "",
    u = 0;
  while (u < n.length) {
    let _ = n.indexOf("\x1B", u);
    if (_ < 0) {
      e += n.slice(u);
      break;
    }
    e += n.slice(u, _);
    let h = n[_ + 1];
    if (h === "[") {
      let v = _ + 2;
      while (v < n.length) {
        let R = n.charCodeAt(v);
        if (R >= 64 && R <= 126) {
          let x = n.slice(_, v + 1);
          if (pn.test(x)) e += x;
          v++;
          break;
        }
        if (R < 32 || R > 63) break;
        v++;
      }
      u = v;
    } else if (h === "]" || h === "P" || h === "X" || h === "^" || h === "_") {
      let v = _ + 2,
        R = n.length;
      while (v < n.length) {
        if (h === "]" && n.charCodeAt(v) === 7) {
          R = v + 1;
          break;
        }
        if (n.charCodeAt(v) === 27 && n[v + 1] === "\\") {
          R = v + 2;
          break;
        }
        v++;
      }
      u = R;
    } else if (h === void 0) u = n.length;
    else u = _ + 2;
  }
  return e;
}
var hn = 128;
function _n(n) {
  let e = n.filter((u) => u !== "").join(";");
  return e === "" || e.length > hn ? "" : `\x1B[${e}m`;
}
function wn(n, e) {
  if (ie(n) <= e) return [n];
  let u = [],
    _ = "",
    h = 0,
    v = WIa();
  for (let R of n.split(bt)) {
    if (R === "") continue;
    if (R.charCodeAt(0) === 27) {
      GIa(R, v), (_ += R);
      continue;
    }
    for (let { segment: x } of dd().segment(R)) {
      let O = x.length === 1 && x.charCodeAt(0) < 127 ? 1 : ie(x);
      if (h > 0 && h + O > e) u.push(v.some((N) => N !== "") ? _ + St : _), (_ = _n(v)), (h = 0);
      (_ += x), (h += O);
    }
  }
  return (u.push(_), u);
}
function Qe(n, e) {
  return uu(n, e, { hard: !1, trim: !1 })
    .split(`
`)
    .flatMap((u) => wn(u, e));
}
function En(n) {
  let e;
  try {
    e = di(n);
  } catch {
    return [];
  }
  if (typeof e !== "object" || e === null) return [];
  let u = e;
  if ((u.type !== "user" && u.type !== "assistant") || u.isSidechain === !0 || u.isMeta === !0)
    return [];
  let _ = u.message?.content;
  if (typeof _ === "string") {
    if (u.type === "user") return Et(uTe(_, u.pluginPrompt), aX(u));
    let x = _.trim();
    return x === "" ? [] : [{ role: "assistant", text: x }];
  }
  if (!Array.isArray(_)) return [];
  if (u.type === "user") {
    let x = [];
    for (let O of _) {
      let N = O;
      if (N?.type === "text" && typeof N.text === "string") x.push(N.text);
    }
    return Et(
      x.join(`
`),
      aX(u),
    );
  }
  let h = [],
    v = [],
    R = () => {
      let x = v
        .join(`
`)
        .trim();
      if (((v = []), x !== "")) h.push({ role: "assistant", text: x });
    };
  for (let x of _) {
    let O = x;
    if (O?.type === "text" && typeof O.text === "string") v.push(O.text);
    else if (O?.type === "tool_use" && typeof O.name === "string") {
      R();
      let N = "";
      if (typeof O.input === "object" && O.input !== null) {
        for (let D of Object.values(O.input))
          if (typeof D === "string" && D !== "") {
            N = D;
            break;
          }
      }
      h.push({ role: "tool", text: `${qPe(O.name)}(${N})` });
    } else if (O?.type === "thinking" && typeof O.thinking === "string" && O.thinking.trim() !== "")
      R(), h.push({ role: "thinking", text: O.thinking });
  }
  return (R(), h);
}
function Et(n, e) {
  let u = WVe(n).trim();
  if (u === "") return [];
  if (e) return [{ role: "user", text: u }];
  let _ = /^<bash-input>([\s\S]*?)<\/bash-input>/.exec(u);
  if (_) u = `! ${_[1].trim()}`;
  else if (yza.test(u)) return [];
  return [{ role: "user", text: u }];
}
function Sn(n, e) {
  return (
    Oxt(),
    gn(
      FQ.lexer(n)
        .map((u) =>
          VV(u, e, {
            listDepth: 0,
            orderedListNumber: null,
            parent: null,
            highlight: Yoe(),
            linkCap: !1,
            windowed: !1,
          }),
        )
        .join(""),
    ).trim()
  );
}
function bn(n, e, u, _) {
  let h = Math.max(1, e),
    v = _?.colorLevel ?? dn,
    R = _?.theme ?? cn,
    x = (I) => (v > 0 && I !== "" ? ln + I + St : I),
    O = (I) => Math.max(1, Math.ceil(ie(I) / h)),
    N = "\u2500".repeat(h),
    D = ["", N, wt, N, un],
    H = D.reduce((I, V) => I + O(V), 0),
    K = u - H;
  if (K < 1) return null;
  let Z = Math.min(Math.ceil((K + 1) / 2), rn),
    B = n.split(`
`),
    U = [],
    J = nn;
  e: for (let I = B.length - 1; I >= 0; I--) {
    let V = En(B[I]);
    for (let j = V.length - 1; j >= 0; j--) {
      if (U.length >= Z) break e;
      let ee = V[j];
      if (ee.text.length > J) {
        if (U.length === 0) {
          let Y = Sl(ee.text, J),
            re = Y.indexOf(`
`);
          if (re >= 0) Y = Y.slice(re + 1);
          if (Y.trim() !== "") U.unshift({ role: ee.role, text: Y });
        }
        break e;
      }
      (J -= ee.text.length), U.unshift(ee);
    }
  }
  if (U.length === 0) return null;
  let se = [],
    le = h >= 4 ? 2 : 0,
    ae = Math.max(1, h - le),
    Q = Pe.level;
  Pe.level = v;
  let de = performance.now();
  try {
    for (let I of U) {
      if (se.length > 0) se.push({ text: "", dim: !1 });
      let V = fn(I.text);
      switch (I.role) {
        case "tool": {
          let j = Ot(`${Au} ${V.replace(/\n/g, " ")}`, h);
          se.push({ text: j, dim: !0 });
          break;
        }
        case "thinking": {
          let j = V.replace(/\s+/g, " ").trim();
          for (let [ee, Y] of Qe(j, ae).entries()) {
            let re = le === 0 || Y === "" ? "" : ee === 0 ? `${Sfo} ` : "  ";
            se.push({ text: re + Pe.italic(Y), dim: !0 });
          }
          break;
        }
        case "assistant": {
          let j = V;
          if (V.length <= on && performance.now() - de < an && !sn(V))
            try {
              j = Sn(V, R);
            } catch {
              j = V;
            }
          let ee = Ws("text", R)(Au);
          for (let [Y, re] of Qe(j, ae).entries()) {
            let Ee = le === 0 || re === "" ? "" : Y === 0 ? `${ee} ` : "  ";
            se.push({ text: Ee + re, dim: !1 });
          }
          break;
        }
        case "user": {
          let j = Ws("inactive", R)(`${wt} `),
            ee = Ws("text", R),
            Y = Ws("userMessageBackground", R, "background");
          for (let [re, Ee] of Qe(V, ae).entries()) {
            let ye = le === 0 ? "" : re === 0 ? j : "  ";
            se.push({ text: Y(ye + ee(Ee)), dim: !1 });
          }
          break;
        }
        default:
          I.role;
      }
    }
  } finally {
    Pe.level = Q;
  }
  let pe = 0,
    T = [];
  for (let I = se.length - 1; I >= 0; I--) {
    let V = se[I],
      j = O(V.text);
    if (pe + j > K) break;
    (pe += j), T.unshift(V.dim ? x(V.text) : V.text);
  }
  if (T.length === 0) return null;
  let g = u - pe - H,
    r = [];
  for (let I = 0; I < g; I++) r.push("");
  r.push(...T);
  for (let I of D) r.push(x(I));
  let C = r.join(`\r
`);
  if (C.length > 65536 + u * h * 32) C = C.replace(mn, "");
  return ese + C;
}
function et(n, e, u, _) {
  let h;
  try {
    let v = Qt(n);
    if (!v.isFile() || v.size === 0) return null;
    let R = v.size;
    h = en(n, "r");
    let x = Math.max(0, R - _t),
      O = Buffer.alloc(Math.min(R, _t)),
      N = tn(h, O, 0, O.length, x),
      D = O.subarray(0, N).toString("utf8");
    if (x > 0) {
      let H = D.indexOf(`
`);
      if (H < 0) return null;
      D = D.slice(H + 1);
    }
    return bn(D, e, u, _);
  } catch {
    return null;
  } finally {
    if (h !== void 0)
      try {
        Zt(h);
      } catch {}
  }
}
var Me = 1048576,
  An = 5000,
  xn = 12000,
  tt = 1000,
  Rt = 500,
  kn = 6000,
  Cn = 30000;
function On() {
  let n = S("tengu_bg_attach_stall_ms", An);
  if (n === 0) return 0;
  let e = S_().length > 0 ? xn : 2000;
  return Math.max(e, n);
}
function Tn(n, e, u, _, h, v) {
  let R = n.dispatch;
  if (n.getPhase().kind !== "running" || e.destroyed || _()) return;
  h.add(R.short);
  let x = mi(ki(R.short), v).catch(() => null);
  n.kill("SIGTERM"),
    (async () => {
      let O = Date.now() + kn;
      while (Date.now() < O && !n.record.outcome) await G(100);
      if (!h.has(R.short)) return;
      let N = await mi(ki(R.short), v).catch(() => null),
        D = N === null ? await D2t(ki(R.short), v) : void 0,
        H = N?.resumeSessionId ?? R.sessionId,
        K = N?.cwd ?? R.cwd,
        Z = qE(e$(v)),
        B = await fTe(H, K, N?.linkScanPath, void 0, Z),
        U = B.hasMessages;
      if (!U && H === R.sessionId && (await GYt(B.path, R.createdAt))) return;
      if (!U) await VWt(B.path, Z);
      if (!h.has(R.short)) return;
      let J = N?.respawnFlags ?? R.respawnFlags,
        se = (await x)?.tempo === "active";
      if (D) L2t("attach_stall", D);
      await u({
        ...R,
        cwd: K,
        source: "respawn",
        reattachEnv: void 0,
        firstStart: void 0,
        attachStallRespawns: (R.attachStallRespawns ?? 0) + 1,
        launch: U
          ? {
              mode: "resume",
              sessionId: H,
              transcriptPath: B.path,
              fork: !1,
              flagArgs: se ? LUo(J) : J9t(J),
            }
          : H !== R.sessionId
            ? { mode: "prompt", args: ["--session-id", H, ...J] }
            : R.launch,
      });
    })()
      .catch((O) => i(O))
      .finally(() => h.delete(R.short));
}
var nt = 1e4,
  In = 2500;
async function aQa(
  n,
  e,
  u,
  _ = () => 0,
  h = () => !0,
  v = () => !1,
  R = new Promise(() => {}),
  x,
  O = async () => ({ retired: !1, reason: "no-state" }),
) {
  let N = GHe();
  await KWo();
  let D = await VXl();
  await yt(N).catch(() => {});
  let H = new Set(),
    K = new Set(),
    Z = new Map(),
    B = new Map(),
    U = ze(),
    le = {
      handles: n,
      onDispatch: e,
      onNudge: u,
      onShutdown: _,
      ready: h,
      whenReady: R,
      onYield: v,
      onRetireIfEmpty: O,
      addLease: (T, g) => {
        if (B.has(T)) return;
        B.set(T, g);
        let r = Dn(g?.label);
        l("tengu_daemon_lease", { op: w("open"), label: r }),
          T.once("close", () => {
            B.delete(T),
              l("tengu_daemon_lease", { op: w("close"), label: r }),
              U.emit({ op: "close", client: g });
          }),
          U.emit({ op: "open", client: g });
      },
      listLeases: () => {
        let T = [];
        for (let g of B.values()) if (g) T.push(g);
        return T;
      },
      stallRespawnPending: K,
      settledDispatches: Z,
      controlKey: D,
      holdsCredential: AJl(process.env),
      storageV5: x,
      legacyOpProbe: new kt(),
    },
    ae = !1,
    Q = Rn((T) => {
      if (ae) {
        T.destroy();
        return;
      }
      T.on("error", () => T.destroy()),
        T.setTimeout(30000, () => T.destroy()),
        H.add(T),
        T.once("close", () => H.delete(T));
      let g = MJl(T);
      if (g) {
        l("tengu_daemon_peer_uid_reject", {}),
          T.once("data", () => k(T, { ok: !1, code: "EPEERUID", error: g }));
        return;
      }
      let r = Buffer.alloc(0),
        C = (I) => {
          r = Buffer.concat([r, I]);
          let V = r.indexOf(10);
          if (V < 0) {
            if (r.length > Me)
              T.off("data", C),
                k(T, {
                  ok: !1,
                  code: "ETOOLARGE",
                  error: `request exceeds ${Me >> 20}MB \u2014 shorten the prompt or send in parts`,
                });
            return;
          }
          T.off("data", C), T.setTimeout(0);
          let j = r.subarray(0, V).toString("utf8"),
            ee = r.subarray(V + 1);
          Pn(le, T, j, ee).catch((Y) => {
            k(T, { ok: !1, error: d(Y), code: "EUNKNOWN" });
          });
        };
      T.on("data", C);
    }),
    de = !1;
  Q.on("error", (T) => {
    if (de) {
      t(`bg control server bind: ${G0(d(T))}`, { level: "warn" });
      return;
    }
    i(T);
  });
  let pe = Date.now() + nt;
  for (;;)
    try {
      await new Promise((T, g) => {
        let r = (C) => {
          (de = !1), g(C);
        };
        (de = !0),
          Q.once("error", r),
          Q.listen(N, () => {
            (de = !1), Q.removeListener("error", r), T();
          });
      });
      break;
    } catch (T) {
      if (b(T) !== "EADDRINUSE" || Date.now() >= pe) throw T;
      Q.removeAllListeners("listening"), await G(100);
    }
  return {
    close: (T) =>
      new Promise((g) => {
        for (let r of H) r.destroy();
        if (T?.skipUnlink) return ((ae = !0), Q.unref(), void g());
        Q.close(() => {
          if (!T?.skipUnlink) yt(N).catch(() => {});
          g();
        });
      }),
    leaseCount: () => B.size,
    onLeaseChange: U,
    announceExit: (T) => {
      for (let [g, r] of B)
        if (r?.label === ZYt)
          g.write(
            y({ op: "lease", closing: T }) +
              `
`,
          );
    },
    noteSettledDispatch: (T, g, r) => {
      Z.set(T, { nonce: g, refusal: r }),
        setTimeout(
          (C, I, V) => {
            if (C.get(I)?.nonce === V) C.delete(I);
          },
          Cn,
          Z,
          T,
          g,
        ).unref();
    },
  };
}
function k(n, e) {
  if (n.destroyed) return;
  n.end(
    y(e) +
      `
`,
  );
}
function Le(n, e) {
  if (n.destroyed) return;
  if (n.writableLength > Me) {
    n.destroy();
    return;
  }
  n.write(
    y(e) +
      `
`,
  );
}
function Oe(n) {
  return !n.record.outcome && !n.isRetiring && !n.isKilling;
}
function vt(n, e) {
  return n !== void 0 && e === void 0 ? ue(n, 25) : G(25);
}
async function At(n, e, u, _, h, v, R, x) {
  let O = Date.now() + Math.min(R, 30000),
    N = !1,
    D = !1,
    H,
    K,
    Z = x?.then(
      (B) => {
        K = B;
      },
      (B) => {
        i(B), (K = "dropped");
      },
    );
  while (Date.now() < O) {
    if (u.destroyed) return;
    let B = K === "dup-live" || K === "dropped" || K === "refused" || K === "closed",
      U = n.get(h),
      J = v !== void 0 && U?.record.nonce !== v ? e.get(h) : void 0;
    if (J !== void 0 && J.nonce === v) {
      if (J.refusal !== void 0) return k(u, { ok: !1, error: J.refusal, code: "ECWDGONE" });
      return k(u, { ok: !0, op: _, short: h, pid: 0, messagingSock: "", via: "cold" });
    }
    if (U) {
      if (v && U.record.nonce !== v) {
        if (((D = !0), (H = Oe(U) ? U : void 0), B)) break;
        if (!H && !N) (N = !0), (O += Math.min(R, 30000));
        await vt(Z, K);
        continue;
      }
      return k(u, {
        ok: !0,
        op: _,
        short: h,
        pid: U.record.pid,
        messagingSock: U.record.messagingSock ?? "",
        via: U.via,
      });
    }
    if (((H = void 0), B)) break;
    await vt(Z, K);
  }
  if (D) {
    if (H && n.get(h) === H && Oe(H))
      return k(u, {
        ok: !0,
        op: _,
        short: h,
        pid: H.record.pid,
        messagingSock: H.record.messagingSock ?? "",
        via: H.via,
      });
    return k(u, {
      ok: !1,
      error: "a previous dispatch with this id is still being cleaned up \u2014 retry in a moment",
      code: "ESTALE",
    });
  }
  return k(u, {
    ok: !1,
    error: `${YE()} didn't acknowledge in time \u2014 retry`,
    code: "ETIMEOUT",
  });
}
class kt {
  fired = new Set();
  markFired(n) {
    if (this.fired.has(n)) return !1;
    return (this.fired.add(n), !0);
  }
}
function xt(n, e) {
  if (!n.markFired(e)) return;
  l("tengu_dead_probe_bg_legacy_op", { op: p(e) });
}
async function Pn(n, e, u, _) {
  let {
      handles: h,
      onDispatch: v,
      onNudge: R,
      onShutdown: x,
      ready: O,
      whenReady: N,
      onYield: D,
      onRetireIfEmpty: H,
      addLease: K,
      listLeases: Z,
      stallRespawnPending: B,
      settledDispatches: U,
      controlKey: J,
      holdsCredential: se,
      storageV5: le,
      legacyOpProbe: ae,
    } = n,
    Q;
  try {
    Q = te(u);
  } catch {
    return k(e, { ok: !1, error: "bad json", code: "EUNKNOWN" });
  }
  if (!De(Q)) return k(e, { ok: !1, error: "bad json", code: "EUNKNOWN" });
  let de = Q.op;
  if (de === "ping")
    return k(e, {
      ok: !0,
      op: "ping",
      version: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
      proto: Mm,
      carriedPromptsFormat: Kcr,
      signInPinFormat: Mzr,
    });
  if (de === "nudge") {
    let r = await R();
    return k(e, {
      ok: !0,
      op: "nudge",
      restarting: r.restarting,
      upgradePending: r.upgradePending,
      version: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
      processWrapper: pie(),
    });
  }
  if (de === "yield") return k(e, { ok: !0, op: "yield", yielding: D() });
  if (de === "lease") {
    let r = PLt().safeParse(Q.client).data;
    K(e, r ? { ...r, pid: ZCn(e) ?? r.pid } : null),
      e.write(
        y({ ok: !0, op: "lease" }) +
          `
`,
      );
    return;
  }
  if (de === "leases") return k(e, { ok: !0, op: "leases", clients: Z() });
  if (de === "shutdown") {
    let r = Q.reapWorkers !== !1,
      C = x(r);
    return k(e, { ok: !0, op: "shutdown", reaped: C });
  }
  if (!O() && de === "attach") {
    if ((await Promise.race([N, G(In, void 0, { unref: !0 })]), e.destroyed)) return;
  }
  if (!O())
    return k(e, { ok: !1, error: `${YE()} starting (adoption in progress)`, code: "ESTARTING" });
  let pe = Q.proto;
  if (typeof pe !== "number" || !Number.isInteger(pe) || pe < mNo || pe > Mm)
    return (
      l("tengu_bg_proto_mismatch", {
        client_proto: typeof pe === "number" ? pe : -1,
        server_proto: Mm,
      }),
      k(e, {
        ok: !1,
        error: `proto mismatch (server=${Mm}, client=${pe}) \u2014 ${YE()} and CLI versions differ; restart claude`,
        code: "EPROTO",
        serverProto: Mm,
        serverVersion: {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
      })
    );
  let T = cJi().safeParse(Q);
  if (!T.success)
    return k(e, {
      ok: !1,
      error: `malformed request: ${T.error.issues[0]?.message ?? "invalid"}`,
      code: "EUNKNOWN",
    });
  let g = T.data;
  switch (g.op) {
    case "ping":
    case "nudge":
    case "yield":
    case "lease":
    case "leases":
    case "shutdown":
      return;
    case "list":
      return k(e, {
        ok: !0,
        op: "list",
        jobs: Array.from(h.values()).map((r) =>
          r.isKilling || r.isRetiring ? { ...r.record, dying: !0 } : r.record,
        ),
      });
    case "check-credential": {
      if (!KK(g.auth, J))
        return k(e, {
          ok: !1,
          error: "check-credential rejected: this client didn't present the daemon control key",
          code: "EAUTH",
        });
      return k(e, { ok: !0, op: "check-credential", held: await se(g.pin, g.fromSettings) });
    }
    case "has": {
      let r = h.get(g.short),
        C = B.has(g.short);
      return k(e, {
        ok: !0,
        op: "has",
        alive: (r !== void 0 && Oe(r)) || C,
        present: r !== void 0 || C,
        ready: r !== void 0 && !r.isBooting,
      });
    }
    case "await-ack":
      return At(h, U, e, "await-ack", g.short, g.nonce, g.timeoutMs);
    case "dispatch":
      if (!KK(g.auth, J))
        return k(e, {
          ok: !1,
          error: "dispatch rejected: this client didn't present the daemon control key",
          code: "EAUTH",
        });
      if ((await G(0), e.readableEnded || e.destroyed)) {
        l("tengu_bg_dispatch_stale_drop", {});
        return;
      }
      return At(h, U, e, "dispatch", g.d.short, g.d.nonce, g.timeoutMs, v(g.d));
    case "reply": {
      if (!KK(g.auth, J))
        return k(e, {
          ok: !1,
          error:
            g.auth === void 0
              ? "reply rejected: this window didn't present the daemon control key \u2014 it is likely running a Claude Code older than the daemon (left open across an update?); restart this window and retry, or stop driving the control socket directly"
              : "reply rejected: the presented daemon control key doesn't match \u2014 retry, and restart the Claude Code daemon if this persists",
          code: "EAUTH",
        });
      let r = h.get(g.short);
      if (B.has(g.short) && (!r || !Oe(r)))
        return k(e, {
          ok: !1,
          error: `worker ${YYt} \u2014 restarting it; retry reply`,
          code: "ERESPAWNING",
        });
      if (!r || r.isRetiring || r.isKilling || r.record.outcome)
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      if (r.isUpgrading)
        return k(e, {
          ok: !1,
          error: `job is restarting on the ${u9n}; retry reply`,
          code: "ERESPAWNING",
        });
      if (
        g.nextTurn === !0 &&
        r.record.cliVersion !==
          {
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
          }.VERSION
      )
        return k(e, { ok: !1, error: "it runs a different Claude Code build", code: "ESKEW" });
      if (
        (r.noteClientStartedBy(g.startedBy),
        !(await r.reply(g.text, { nextTurn: g.nextTurn === !0 })))
      ) {
        if (
          (r.isBooting || (r.isSpawnPending && r.isReplyQueueOnly)) &&
          !r.isUnverified &&
          !r.record.legacy
        ) {
          let C = "ERESPAWNING";
          if (!r.isBooting && g.nextTurn !== !0) {
            let I = ki(g.short);
            if (
              (TSe(g.text, null) ||
                (await zyt(I, le)
                  .then((j) =>
                    j === "absent" ? r.dispatch.source === "spare" : j !== null && TSe(g.text, j),
                  )
                  .catch(() => !1))) &&
              !r.isBooting
            )
              C = "ENOREPLY";
          }
          return k(e, { ok: !1, error: "the session is still starting", code: C });
        }
        return k(e, {
          ok: !1,
          error: "session isn't accepting replies right now",
          code: "ENOREPLY",
        });
      }
      return k(e, { ok: !0, op: "reply" });
    }
    case "kill": {
      if ((B.delete(g.short), g.evict))
        t0e((C) => {
          delete C.workers[g.short];
        }, le).catch((C) => i(C));
      let r = h.get(g.short);
      if (!r)
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      if (r.dispatch.launch.mode === "exec" && r.record.outcome)
        return (h.delete(g.short), k(e, { ok: !0, op: "kill" }));
      return (
        r.kill(g.signal ?? "SIGTERM", g.handoff ? "handoff" : "killed"),
        k(e, { ok: !0, op: "kill" })
      );
    }
    case "respawn-stale": {
      xt(ae, "respawn_stale");
      let r = h.get(g.short);
      if (!r)
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      let C = await r.respawnIfIdleStale();
      return k(e, { ok: !0, op: "respawn-stale", ...C });
    }
    case "retire-if-empty": {
      if (!KK(g.auth, J))
        return k(e, {
          ok: !1,
          error: "retire-if-empty rejected: the daemon control key is missing or doesn't match",
          code: "EAUTH",
        });
      let r = h.get(g.short);
      if (!r || r.record.sessionId !== g.sessionId)
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      let { retired: C } = await H(r);
      return k(e, { ok: !0, op: "retire-if-empty", retired: C });
    }
    case "resize": {
      let r = h.get(g.short);
      if (!r)
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      if (g.attachId) {
        let C = r.attachers.get(g.attachId);
        if (!C) return k(e, { ok: !0, op: "resize" });
        if (((C.cols = g.cols), (C.rows = g.rows), C.repaint))
          return (C.repaint(), k(e, { ok: !0, op: "resize" }));
      }
      return (r.resize(g.cols, g.rows), k(e, { ok: !0, op: "resize" }));
    }
    case "program-status": {
      let r = h.get(g.short);
      if (!r)
        return k(e, {
          ok: !1,
          error: "job not found \u2014 it may have already exited",
          code: "ENOJOB",
        });
      let C = r.attachers.get(g.attachId);
      if (C?.caps) (C.caps = { ...C.caps, programStatus: !0 }), r.sendProgramStatusViewers();
      return k(e, { ok: !0, op: "program-status" });
    }
    case "attach": {
      if (g.auth === void 0)
        t("[bg-attach] legacy client (no control key) \u2014 allowed via peerUid", {
          level: "warn",
        });
      else if (!KK(g.auth, J))
        return k(e, {
          ok: !1,
          error:
            "attach rejected: the presented daemon control key doesn't match \u2014 retry, and restart the Claude Code daemon if this persists",
          code: "EAUTH",
        });
      let r = h.get(g.short);
      if (B.has(g.short) && (!r || !Oe(r)))
        return k(e, {
          ok: !1,
          error: `worker ${YYt} \u2014 restarting it; retry attach`,
          code: "ERESPAWNING",
        });
      if (!r || r.isKilling || (r.record.outcome && r.dispatch.launch.mode !== "exec"))
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      if (r.isUnverified)
        return k(e, {
          ok: !1,
          error:
            "worker is live but supervisor could not verify its identity \u2014 try restarting the supervisor to re-adopt",
          code: "EUNVERIFIED",
        });
      if (r.isRetiring)
        return k(e, { ok: !1, error: "job is retiring; retry attach", code: "ERESPAWNING" });
      if (r.record.legacy) {
        let P = r.dispatch,
          M = await mi(ki(P.short), le).catch(() => null),
          we = M === null && P.launch.mode !== "exec" ? await D2t(ki(P.short), le) : void 0,
          ce = M?.resumeSessionId ?? P.sessionId,
          be = M?.cwd ?? P.cwd,
          Ie = qE(e$(le)),
          xe = await fTe(ce, be, M?.linkScanPath, void 0, Ie),
          Ce = xe.hasMessages,
          Ut = !Ce && ce === P.sessionId && (await GYt(xe.path, P.createdAt));
        if (!Ce) await VWt(xe.path, Ie);
        if (h.get(g.short) !== r || e.destroyed)
          return k(e, { ok: !1, error: "supervisor restarting", code: "ERESPAWNING" });
        if (!r.isKilling) {
          if ((l("tengu_bg_attach_legacy_autorespawn", {}), we)) L2t("legacy_attach", we);
          if ((r.kill("SIGTERM"), Ut))
            return k(e, { ok: !1, error: "job is retiring; retry attach", code: "ERESPAWNING" });
          v({
            ...P,
            cwd: be,
            source: "respawn",
            reattachEnv: void 0,
            firstStart: void 0,
            launch: Ce
              ? {
                  mode: "resume",
                  sessionId: ce,
                  transcriptPath: xe.path,
                  fork: !1,
                  flagArgs:
                    M?.tempo === "active"
                      ? LUo(M?.respawnFlags ?? P.respawnFlags)
                      : J9t(M?.respawnFlags ?? P.respawnFlags),
                }
              : ce !== P.sessionId
                ? {
                    mode: "prompt",
                    args: ["--session-id", ce, ...(M?.respawnFlags ?? P.respawnFlags)],
                  }
                : P.launch,
          }).catch((Vt) => i(Vt));
        }
        return k(e, {
          ok: !1,
          error: `${hNo} job respawning with worker-owned PTY; retry attach`,
          code: "ERESPAWNING",
        });
      }
      if (r.isUpgrading)
        return k(e, {
          ok: !1,
          error: `job is restarting on the ${u9n}; retry attach`,
          code: "ERESPAWNING",
        });
      if (await r.failIfHostExited("attach"))
        return k(e, {
          ok: !1,
          error: r.dispatch.launch.mode === "exec" ? JYt : XYt,
          code: "EHOSTDEAD",
        });
      if (e.destroyed) return;
      if (B.has(g.short) && (h.get(g.short) !== r || !Oe(r)))
        return k(e, {
          ok: !1,
          error: `worker ${YYt} \u2014 restarting it; retry attach`,
          code: "ERESPAWNING",
        });
      if (
        h.get(g.short) !== r ||
        r.isKilling ||
        (r.record.outcome && r.dispatch.launch.mode !== "exec")
      )
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      let C =
          r.liveTranscriptPath !== void 0
            ? r.liveTranscriptPath
            : r.dispatch.launch.mode === "resume"
              ? r.dispatch.launch.transcriptPath
              : void 0,
        I =
          g.holdingFrame !== !0 && r.isBooting && C != null
            ? et(C, g.cols, g.rows, { colorLevel: g.caps?.colorLevel, theme: g.caps?.systemTheme })
            : null;
      K(e, null);
      let j = r.marksCapable ? yn(16).toString("hex") : void 0;
      if (
        (e.write(
          y({
            ok: !0,
            op: "attach",
            imarkNonce: j,
            decModes: r.decModeSnapshot(),
            via: r.via,
            booting: r.bootingForAttachMetrics,
            tempo: r.record.tempo,
            state: r.record.state,
            cached: I !== null,
            stale: Boolean(
              r.record.cliVersion &&
                r.record.cliVersion !==
                  {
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
                  }.VERSION,
            ),
            workerCliVersion: r.record.cliVersion,
            programStatus: r.dispatch.launch.mode !== "exec",
          }) +
            `
`,
        ),
        l("tengu_bg_attach", {
          tempo: p(r.record.tempo),
          state: Cpe(r.record.state),
          via: p(r.via),
          attachers: r.attachers.size,
          stale: Boolean(
            r.record.cliVersion &&
              r.record.cliVersion !==
                {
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
                }.VERSION,
          ),
        }),
        I !== null)
      )
        e.write(c1 + cM + I);
      let ee = cM + mVe,
        Y = 6,
        re = [],
        Ee = 0,
        ye = "",
        ge = () => {},
        oe,
        Re = 0,
        ve = !1,
        Te = On(),
        Ae = Te === 0 ? 0 : Math.max(1, Math.ceil((Te - Rt) / tt)),
        L = (P) =>
          gkn(
            c1 +
              cM +
              `
  \x1B[2m${P}\x1B[0m
`,
          ),
        z,
        he = !1,
        Ge = () => {
          if (!he) return;
          if (((he = !1), typeof r.replayInteractiveMarksTo === "function"))
            r.replayInteractiveMarksTo(g.attachId ?? e);
        },
        ke = (P) => {
          if (re === null) return;
          z?.();
          let M = re;
          if (((re = null), clearTimeout(Ke), P && !e.destroyed)) for (let we of M) e.write(we);
          if (((he = !0), P && M.length > 0)) Ge();
          if (!e.destroyed) r.sendProgramStatusViewers();
        },
        Ke = setTimeout(() => {
          let P = re !== null && Ee === 0,
            M = P && (g.holdingFrame === !0 || I !== null);
          if (!M) ke(!0);
          if (P && !e.destroyed) {
            if (!M) {
              let ce = r.record.state,
                be =
                  ce === "starting" || ce === "resuming" || ce === "adopted" || ce === "crashed"
                    ? "Session is starting \xB7 Ctrl+Z to detach"
                    : "Waiting for session to redraw\u2026 Ctrl+Z to detach";
              e.write(L(be));
            }
            let we = Date.now();
            (oe = setInterval(() => {
              let ce = Date.now(),
                be = ce - we;
              if (((we = ce), be > tt * 3)) Re = 0;
              if (
                (Re++,
                Ae > 0 &&
                  Re >= Ae &&
                  !r.isKilling &&
                  !r.isRetiring &&
                  !r.isBooting &&
                  !r.heldOnSignIn &&
                  r.dispatch.launch.mode !== "exec")
              ) {
                clearInterval(oe), (oe = void 0), ge();
                let xe = r.dispatch.attachStallRespawns ?? 0,
                  Ce = { state: Cpe(r.record.state), via: p(r.via), attempt: xe };
                if (xe >= 2) {
                  if (
                    (l("tengu_bg_attach_stall_gave_up", Ce),
                    e.write(
                      L("Session keeps stalling at startup.") +
                        EWe(
                          M0r(
                            "ESTALLED",
                            g.caps?.sessionTabs,
                            `Session ${g.short} keeps stalling at startup \u2014 check ${ki(g.short)} for logs.`,
                          ),
                        ),
                    ),
                    !r.isKilling)
                  )
                    r.kill("SIGKILL", "failed", "session keeps stalling at startup");
                  return;
                }
                if (
                  (l("tengu_bg_attach_stall_respawn", Ce),
                  e.write(L("Session not responding \u2014 restarting it\u2026")),
                  Tn(r, e, v, () => ve, B, le),
                  !e.destroyed)
                )
                  e.write(EWe(M0r(_kn, g.caps?.sessionTabs, `worker ${YYt}, restarting`)));
                return;
              }
              let Ie = r.attachers.get(Se);
              ge(), (ge = r.resizeForRepaint(Ie?.cols ?? g.cols, Ie?.rows ?? g.rows));
            }, tt)),
              oe.unref();
          }
        }, Rt),
        ot = () => {
          if (oe) clearInterval(oe), (oe = void 0);
        },
        Je = r.onStream.subscribe((P) => {
          if (e.destroyed) return;
          if (((ve = !0), re !== null)) {
            let M = ye + P;
            if (M.includes(c1) || M.includes(ee)) {
              ot();
              let we = P.includes(c1) || P.includes(ee) ? P : M;
              if ((ge(), ke(!1), e.writableLength <= Me))
                e.write(r.decModeSnapshot().map(fte).join("") + we), Ge();
              else e.destroy();
              return;
            }
            if ((re.push(P), (Ee += P.length), (ye = M.slice(-Y)), Ee > 65536)) ke(!0);
            return;
          }
          if ((ot(), e.writableLength > Me)) {
            e.destroy();
            return;
          }
          e.write(P), Ge();
        }),
        Ye = r.onRepaintDone.subscribe(() => {
          ge(), ke(!0);
        });
      if (E() === "windows") for (let P of r.attachers.values()) P.kick();
      let Se = g.attachId ?? e;
      if (
        (r.attachers.set(Se, {
          cols: g.cols,
          rows: g.rows,
          caps: g.caps,
          imarkNonce: j,
          deliver: (P) => {
            if (!e.destroyed) e.write(P);
          },
          kick: () => {
            if ((l("tengu_bg_attach_kick", {}), oe)) clearInterval(oe), (oe = void 0);
            if ((clearTimeout(Ke), ge(), Je(), Ye(), e.removeAllListeners("data"), !e.destroyed))
              e.write(EWe(M0r("EKICKED", g.caps?.sessionTabs, dJi))), e.end();
            r.attachers.delete(Se);
          },
        }),
        I !== null && C != null)
      ) {
        let P = r.attachers.get(Se);
        if (P)
          (P.repaint = () => {
            if (e.destroyed) return;
            r.resize(P.cols, P.rows);
            let M = et(C, P.cols, P.rows, {
              colorLevel: g.caps?.colorLevel,
              theme: g.caps?.systemTheme,
            });
            e.write(c1 + cM + (M ?? ""));
          }),
            (z = () => {
              (P.repaint = void 0), (z = void 0);
            });
      }
      r.noteActivity(),
        r.seedFocus(!0),
        r.sendAttachedClientCapabilities(g.caps ?? null),
        r.noteClientStartedBy(g.startedBy);
      let He;
      if (r.dispatch.launch.mode === "exec") {
        let P = gkn(c1 + cM);
        e.write(P);
        for (let M of r.ringSnapshot()) e.write(M);
        if (
          (ke(!1),
          (He = () => {
            let M = r.attachers.get(Se);
            if (e.destroyed || !M) return;
            let we =
                r.record.outcome === "done"
                  ? "done"
                  : r.record.outcome === "killed"
                    ? "stopped"
                    : "failed",
              ce = gkn(`\r
\x1B[2m\u2014 ${we} \xB7 Ctrl+Z to return \u2014\x1B[0m\r
`);
            e.write(ce),
              (M.repaint = () => {
                if (e.destroyed) return;
                e.write(P);
                for (let be of r.ringSnapshot()) e.write(be);
                e.write(ce);
              });
          }),
          r.record.outcome)
        ) {
          He(),
            e.once("close", () => {
              clearTimeout(Ke), Je(), Ye(), r.attachers.delete(Se);
            });
          return;
        }
      }
      ge = r.resizeForRepaint(g.cols, g.rows);
      let Ft = r.onSettle.subscribe(() => {
          if (He && r.record.outcome !== "killed") return He();
          e.end();
        }),
        it = new vn("utf8"),
        Wt = g.caps?.sessionTabs !== void 0,
        at = (P) => {
          let M = it.write(P);
          if (M.length > 0 && (!gt(M) || (Wt && ht(M)))) r.lastInputAttacher = Se;
          r.write(M);
        };
      if (_.length) at(_);
      e.on("data", at),
        e.once("close", () => {
          if (oe) clearInterval(oe);
          if ((ge(), ke(!1), Je(), Ft(), Ye(), !r.attachers.delete(Se))) return;
          let P = it.end();
          if (P) r.write(P);
          if (r.attachers.size > 0) {
            let M = sl([...r.attachers.values()]);
            r.resizeForRepaint(M.cols, M.rows),
              r.sendAttachedClientCapabilities(M.caps ? { ...M.caps, systemTheme: void 0 } : null);
          } else r.seedFocus(!1), r.sendAttachedClientCapabilities(null);
          r.sendProgramStatusViewers();
        });
      return;
    }
    case "ensure-spare":
      return (xt(ae, "ensure_spare"), k(e, { ok: !0, op: "ensure-spare" }));
    case "permission-response":
      if (!KK(g.auth, J))
        return k(e, {
          ok: !1,
          error: "permission-response rejected: this client didn't present the daemon control key",
          code: "EAUTH",
        });
      return k(e, { ok: !0, op: "permission-response" });
    case "subscribe": {
      let r = h.get(g.short);
      if (!r)
        return k(e, {
          ok: !1,
          error: "session not found \u2014 it may have already ended",
          code: "ENOJOB",
        });
      if (
        (K(e, null),
        Le(e, { type: "snapshot", record: r.record, streamTail: r.tail(g.tail ?? 200) }),
        r.record.outcome)
      ) {
        Le(e, { type: "settled", outcome: r.record.outcome }), e.end();
        return;
      }
      let C = [
        r.onStream.subscribe((I) => Le(e, { type: "stream", line: I })),
        r.onState.subscribe((I) => Le(e, { type: "state", patch: I })),
        r.onSettle.subscribe((I) => {
          Le(e, { type: "settled", outcome: I }), e.end();
        }),
      ];
      e.on("close", () => {
        for (let I of C) I();
      });
      return;
    }
    default:
      return k(e, { ok: !1, error: `unknown op: ${g.op}`, code: "EUNKNOWN" });
  }
}
function Dn(n) {
  if (n === void 0) return;
  return me(D0r.find((e) => e === n)) ?? w("other");
}
var rpe = 45000;
async function x1n(n) {
  let e = Date.now() + n;
  while (Date.now() < e) {
    if ((await Hw({ proto: Mm, op: "ping" })).ok) return !0;
    await Be(100);
  }
  return !1;
}
async function vfs(n, e) {
  let u = Date.now() + n,
    _ = 0;
  while (!0) {
    let h = u - Date.now();
    if (h <= 0) return null;
    if (await x1n(Math.min(h, 1000))) {
      let v = Date.now();
      if (v >= _) {
        _ = v + 1000;
        let R = await eL(1, e).catch(() => null);
        if (R?.origin === "service") return R;
        if (R?.origin === "foreground") return null;
      }
      await Be(100);
    }
  }
}
async function Bn(n, e) {
  let u = Date.now(),
    _ = !1,
    h,
    v = "restarting",
    R;
  while (Date.now() < u + (_ ? 30000 : 1e4)) {
    let x = await Hw({ proto: Mm, op: "nudge" });
    if (x.ok && x.op === "nudge") {
      if (((_ = !0), (h = x.version), !x.restarting)) {
        if (await $n(x.version, n, x.processWrapper, x.upgradePending === !0, e)) return "retired";
        let O = w_();
        if (O && !x.processWrapper) return { refuse: O };
        if (!x.processWrapper && pie() !== "" && !(await G3())) return { refuse: rt() };
        Nt(x.processWrapper);
        let N =
          x.version !==
          {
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
          }.VERSION;
        if (Date.now() - u > 200 || N)
          l("tengu_bg_skew_nudge", {
            converged: !0,
            duration_ms: Date.now() - u,
            daemon_version: Qd(x.version),
            skewed: N,
          });
        return "up";
      }
      (v = "restarting"), await Be(100);
      continue;
    }
    if (!x.ok && x.code === "ETIMEOUT") {
      (_ = !0), (v = "etimeout"), await Be(100);
      continue;
    }
    if (!x.ok && x.code === "ENOCONN") {
      if (!_) {
        let O = await eL(1, e).catch(() => null);
        if (O?.bgDisabled) return "down";
        if (O) _ = !0;
      }
      if (((R = i_(x.errno)), !_)) return "down";
      (v = "enoconn"), await Be(100);
      continue;
    }
    {
      let O = w_();
      if (O) return { refuse: O };
      if (pie() !== "" && !(await G3())) return { refuse: rt() };
    }
    return "up";
  }
  return (
    l("tengu_bg_skew_nudge", {
      converged: !1,
      restarting: v === "restarting",
      etimeout: v === "etimeout",
      enoconn: v === "enoconn",
      daemon_version: Qd(h),
      ...(R && { connect_errno: R }),
    }),
    "down"
  );
}
async function Voe(n = {}, e) {
  if (E() !== "windows" && Lqs())
    return (
      m("daemon_ensure_running", "uid_collapse"), { ok: !1, reason: Cfa, causeCode: "uid_collapse" }
    );
  return It(n, e, !1);
}
async function It(n, e, u) {
  let _ = Date.now(),
    h = await Bn(n.forceTransient ?? !1, e);
  if (h === "up") return (Ve(u), { ok: !0 });
  if (typeof h === "object") {
    if (n.spawnIntent)
      return (
        m("daemon_ensure_running", "daemon_ensure_client_wrapper_refused"),
        m("agent_launcher", "raw_daemon_client_misconfigured"),
        { ok: !1, reason: h.refuse, causeCode: "wrapper" }
      );
    return (Ve(u), { ok: !0 });
  }
  let v = Date.now(),
    R = v - _ > 40000,
    x = n.standsDownAtExit && h !== "retired",
    O = await Pt(),
    N = O ? await Slr() : { execPathStale: !1, launcherPrefixDead: !1 },
    D = O && (N.execPathStale || N.launcherPrefixDead);
  if (D)
    l("tengu_bg_daemon_service_stale_exec", { launcher_dead: N.launcherPrefixDead }),
      t(
        N.execPathStale
          ? "daemon service exec path is stale (binary deleted) \u2014 falling back to transient spawn. Run 'claude daemon install' to repair."
          : "daemon service unit starts through a launcher that was deleted or is no longer executable \u2014 falling back to transient spawn. Run 'claude daemon install' to repair.",
        { level: "warn" },
      );
  let H = !1;
  if (O && !D) {
    if (((H = !0), x && jt())) return Ct(!0, _);
    n.onStarting?.();
    let L = await Tt(e);
    if (L)
      return (
        m("daemon_ensure_running", L.code), { ok: !1, reason: L.reason, causeCode: L.causeCode }
      );
    let z = await _lr(),
      he = await x1n(5000);
    if (
      (l("tengu_bg_daemon_install", {
        outcome_ok: he,
        via_service: !0,
        fresh_install: !1,
        clock_jump: R,
        duration_ms: Date.now() - _,
        platform_darwin: E() === "macos",
        platform_linux: E() === "linux",
        platform_windows: E() === "windows",
      }),
      he)
    )
      return (Ve(u), { ok: !0 });
    l("tengu_bg_daemon_service_poll_fallthrough", { sr_ok: z.ok }),
      t(
        `daemon service ${rdn} 5s${z.ok ? "" : ` (${z.error})`} \u2014 falling back to transient spawn. Run 'claude daemon install' to repair.`,
        { level: "warn" },
      );
  }
  if (
    !O &&
    !n.forceTransient &&
    mBs() === "ask" &&
    (await Lt()) &&
    !_e().daemonInstallPromptDismissed
  )
    return (
      l("tengu_bg_daemon_cold_start_ask", {}),
      {
        ok: !1,
        askInstall: !0,
        causeCode: "ask",
        reason:
          "The background service isn't running. Run 'claude daemon install' to keep it running.",
      }
    );
  if (!H) {
    let L = w_();
    if (!(await G3()) && (await eL(1, e).catch(() => null)))
      return (
        m("daemon_ensure_running", "daemon_ensure_client_wrapper_refused"),
        m("agent_launcher", "zombie_kill_client_misconfigured"),
        { ok: !1, reason: L ?? rt(), causeCode: "wrapper" }
      );
    if (x && jt()) return Ct(!1, _);
    n.onStarting?.();
    let z = await Tt(e);
    if (z)
      return (
        m("daemon_ensure_running", z.code), { ok: !1, reason: z.reason, causeCode: z.causeCode }
      );
  }
  let K = MX(),
    Z = K.lastTransientSpawnAt === null ? null : Date.now() - K.lastTransientSpawnAt;
  K.lastTransientSpawnAt = Date.now();
  let B = y({ label: Un(), cwd: fe(), ...n.spawnedBy, pid: process.pid }),
    U = Date.now(),
    J = ["daemon", "run", "--origin", "transient", "--spawned-by", B],
    se = () => Bwo(J, void 0, { withoutOAuthTokenEnv: n.withoutOAuthTokenEnv }),
    le = await se(),
    {
      err: ae,
      child: Q,
      recoveredAfterReinstallWait: de,
      gaveUpOnNpmInstallInProgress: pe,
      reinstallWaitedMs: T = 0,
    } = le,
    g = le.stderrPath;
  if (ae) {
    if (g) We(Ue(g), { recursive: !0, force: !0 }).catch(() => {});
    return (
      l("tengu_bg_daemon_spawn_failed", {
        errno_enoent: b(ae) === "ENOENT",
        errno_eacces: b(ae) === "EACCES",
        errno: Zo(ae) ?? w("unknown"),
        launcher_configured: S_().length > 0 || w_() !== null,
      }),
      m("daemon_ensure_running", "daemon_ensure_spawn_failed"),
      {
        ok: !1,
        reason: pe
          ? `Claude Code is being updated by npm on this machine (still not runnable after ${Math.round(Wcr / 60000)} min, ${Zo(ae) ?? "spawn failed"}) \u2014 try again when the update finishes`
          : `spawn ${YE()}: ${d(ae)}`,
        causeCode: Zo(ae) ?? "spawn",
      }
    );
  }
  let r = Xe({
      spawnIssuedAt: U + T,
      child: Q,
      stderrPath: g,
      wrapperConfigured: S_().length > 0,
      storageV5: e,
    }),
    C = await Ne(r, Date.now() + 30000, !1),
    I = Date.now() - v - T > 60000;
  if (!C && I) C = await Ne(r, Date.now() + 5000, !1);
  if (!C && !I) C = await Ne(r, Math.max(Date.now() + (rpe - 30000), r.spawnIssuedAt + rpe), !0);
  let V = !1,
    j = 0,
    ee = !1;
  if (!C && !I && (await ct(r, je()))) {
    let L = await Gcr(je());
    if (
      ((j += L.waitedMs),
      l("tengu_bg_daemon_spawn_reinstall_wait", {
        waited_ms: L.waitedMs,
        recovered: L.recovered,
        extended: L.extended,
        install_in_progress: L.installInProgressAtEnd,
        after_child_exit: !0,
      }),
      (ee = !L.recovered && L.installInProgressAtEnd),
      L.recovered)
    ) {
      let z = await se();
      if (z.err === null) {
        if (((V = !0), (j = 0), g)) We(Ue(g), { recursive: !0, force: !0 }).catch(() => {});
        (g = z.stderrPath),
          (r = Xe({
            spawnIssuedAt: Date.now(),
            child: z.child,
            stderrPath: g,
            wrapperConfigured: S_().length > 0,
            storageV5: e,
          })),
          t(
            `daemon: ${je()} was being reinstalled when the first daemon was spawned (it exited at once); restarted it after ${L.waitedMs}ms`,
          ),
          (C = await Ne(r, r.spawnIssuedAt + rpe, !0));
      } else if (
        (t(`daemon: respawn after the npm reinstall window failed: ${d(z.err)}`, { level: "warn" }),
        l("tengu_bg_daemon_spawn_failed", {
          errno: Zo(z.err) ?? w("unknown"),
          launcher_configured: S_().length > 0 || w_() !== null,
          after_reinstall_wait: !0,
        }),
        z.stderrPath)
      )
        We(Ue(z.stderrPath), { recursive: !0, force: !0 }).catch(() => {});
    }
  }
  let Y = r.budgetExtended ? qe : rpe,
    re = !C && !I && Date.now() - r.spawnIssuedAt - j > Y + 60000,
    Ee = !C && (I || re) && !u && !(await Ze(r)),
    ye = !1,
    ge,
    oe,
    Re;
  if (!C) {
    let L = await $e(r, !0);
    if (((Re = ut(L)), L.length > 0)) {
      (ye = !0),
        t(
          `daemon: transient spawn stderr:
${L}`,
          { level: "error" },
        ),
        (ge = [...L.matchAll(/\bE[A-Z]{2,14}\b/g)].find(
          (he) => !"/\\".includes(L[he.index - 1] ?? "."),
        )?.[0]);
      let z = L.split(/\r?\n/)
        .map((he) => mr(rd(he)))
        .find((he) => he.length > 0);
      oe = z && z.length > 200 ? `${ne(z, 200)}\u2026` : z;
    }
  }
  if (g) We(Ue(g), { recursive: !0, force: !0 }).catch(() => {});
  if (
    (l("tengu_bg_daemon_install", {
      outcome_ok: C,
      via_service: !1,
      fresh_install: !1,
      clock_jump: I || R || re,
      duration_ms: Date.now() - _,
      platform_darwin: E() === "macos",
      platform_linux: E() === "linux",
      platform_windows: E() === "windows",
      had_stderr: ye,
      child_exited: r.childExit !== null,
      ...(r.childExit?.code !== void 0 &&
        r.childExit.code !== null && { exit_code: r.childExit.code }),
      ...(r.childExit?.signal && { exit_signal: me(r.childExit.signal) }),
      ...(r.childExitAt !== null && {
        child_exit_ms: Math.max(0, r.childExitAt - r.spawnIssuedAt),
      }),
      ...(Re && { stderr_class: Re }),
      reinstall_respawn: V,
      budget_extended: r.budgetExtended,
      ...(Ee && { clock_jump_retry: w("scheduled") }),
      ...(u && { clock_jump_retry: w("retry") }),
      ...(Z !== null && { spawn_gap_ms: Z }),
      ...(n.spawnedBy !== void 0 && {
        spawned_by: me(D0r.find((L) => L === n.spawnedBy?.label)) ?? w("other"),
      }),
      ...(ge && { stderr_errno: i_(ge) }),
      ...(!C && (await pt(r))),
    }),
    C)
  ) {
    if ((Vn(), de || V)) a("daemon_ensure_running", "daemon_ensure_spawn_waited_reinstall");
    else Ve(u);
    if (S_().length > 0) {
      let L = await Hw({ proto: Mm, op: "nudge" }).catch(() => null);
      Nt(L?.ok && L.op === "nudge" ? L.processWrapper : void 0);
    }
    return { ok: !0 };
  }
  if (Ee)
    return (
      t(
        "daemon: the clock jumped during the cold start (machine slept?) and the daemon is still unreachable \u2014 retrying the whole start once",
        { level: "warn" },
      ),
      It({ ...n, onStarting: void 0, standsDownAtExit: !1 }, e, !0)
    );
  m("daemon_ensure_running", "daemon_ensure_transient_unreachable");
  let ve = ee
      ? ` \u2014 Claude Code is being updated by npm on this machine (still not runnable after ${Math.round(Wcr / 60000)} min); try again when the update finishes`
      : "",
    Te = S_()[0];
  if (Te)
    return (
      l("tengu_bg_daemon_spawn_failed", { launcher_configured: !0, failed_stage: w("unknown") }),
      m("agent_launcher", "daemon_never_reachable"),
      {
        ok: !1,
        causeCode: "timeout",
        reason: `launcher \`${Te}\` ran but Claude Code never started${oe ? ` \u2014 ${oe}` : ` (nothing on stderr within ${Y / 1000}s)`}${ve}`,
      }
    );
  let Ae = r.siblingHolderSeen ? null : r.childExit;
  if (Ae) {
    let L = Ae.signal ? `signal ${Ae.signal}` : `exit code ${Ae.code ?? "?"}`;
    return {
      ok: !1,
      causeCode: "exited",
      reason: oe
        ? `${YE()} ${sdn} (${L}): ${oe}${ve}`
        : `${YE()} ${sdn} (${L}, nothing on stderr) and no other ${YE()} answered within ${Math.round(Math.min(Date.now() - r.spawnIssuedAt - j, Y) / 1000)}s${ve}`,
    };
  }
  return { ok: !1, causeCode: "timeout", reason: `${YE()} ${rdn} ${Y / 1000}s${ve}` };
}
function Ct(n, e) {
  return (
    t("daemon: not started, because this process is exiting"),
    l("tengu_bg_daemon_stood_down_at_exit", { via_service: n, duration_ms: Date.now() - e }),
    a("daemon_ensure_running", "daemon_ensure_stood_down_at_exit"),
    {
      ok: !1,
      stoodDown: !0,
      viaService: n,
      causeCode: "exiting",
      reason: "this process is exiting",
    }
  );
}
function Ve(n) {
  if (n) {
    a("daemon_ensure_running", "daemon_ensure_clock_jump_retried");
    return;
  }
  c("daemon_ensure_running");
}
function je() {
  return Mp().target;
}
function Hn(n) {
  if (n.daemonOrigin !== "transient") return !1;
  if (n.daemonVersion === n.clientVersion) return !1;
  if (n.daemonTarget === n.clientTarget) return !1;
  let e = afn(n.daemonVersion),
    u = afn(n.clientVersion);
  if (e !== null && u !== null) {
    if (sfn(n.daemonVersion) !== sfn(n.clientVersion)) return !1;
    return u > e;
  }
  if (Pwo(n.daemonVersion) || Pwo(n.clientVersion)) return !1;
  return (
    uI(n.clientVersion) !== null &&
    uI(n.daemonVersion) !== null &&
    gVe(n.clientVersion, n.daemonVersion)
  );
}
async function $n(n, e, u, _, h) {
  if (w_() !== null) return !1;
  if (!S("tengu_bg_binary_takeover", !0)) return !1;
  let v =
      n !==
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
    R = v && !_,
    x = Wn(u, v);
  if (!R && !x) return !1;
  if (!(await G3())) return !1;
  if (await Pt()) return !1;
  if (!e && mBs() === "ask" && (await Lt()) && !_e().daemonInstallPromptDismissed) return !1;
  let O = await Mn(je()).catch(() => null);
  if (!O) return !1;
  let N = $ke().cmd;
  if (!(await iZe(N))) {
    let U = $ke({ pinToCurrentBinary: !0 }).cmd;
    if (U === N || !(await iZe(U))) return !1;
  }
  let D = await eL(1, h).catch(() => null);
  if (!D) return !1;
  if (!szn(D))
    return (
      t(`bg: skipping stale-daemon retire \u2014 lock pid ${D.pid} has no procStart identity`), !1
    );
  let H = Hn({
      daemonVersion: D.version,
      daemonOrigin: D.origin,
      daemonTarget: D.launchTarget,
      clientVersion: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
      clientTarget: O,
    }),
    K = R && H,
    Z =
      x &&
      D.origin === "transient" &&
      !D.processWrapper &&
      (D.version ===
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION ||
        (_ && H));
  if (!K && !Z) return !1;
  let B = await zVt(D.pid);
  if (B === "timed-out") {
    try {
      process.kill(D.pid, "SIGKILL");
    } catch {}
    B = await zVt(D.pid);
  }
  if (B !== "exited") return !1;
  if (Z) MX().prefixAxis = "took-over";
  return (
    t(
      K
        ? `bg: ${YE()} pid ${D.pid} runs ${D.version}; this binary (${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}) is a newer build \u2014 retired the stale ${YE()} so new sessions use the current binary`
        : `bg: ${YE()} pid ${D.pid} predates CLAUDE_CODE_PROCESS_WRAPPER and spawns sessions unwrapped \u2014 retired it so the replacement runs through the configured launcher`,
      { level: "warn" },
    ),
    l("tengu_bg_daemon_binary_takeover", {
      daemon_age_ms: Date.now() - D.startedAt,
      via_prefix: Z,
      via_version: K,
      daemon_version: Qd(D.version),
    }),
    !0
  );
}
function Wn(n, e) {
  if (pie() === "" || n) return !1;
  let _ = MX();
  if (_.prefixAxis === "took-over") {
    if (e) return !1;
    if (!_.prefixContractViolationLogged)
      (_.prefixContractViolationLogged = !0),
        t(
          `bg: a raw ${YE()} is running again after this session's launcher-driven restart. Two causes look identical from here: a claude session started BEFORE CLAUDE_CODE_PROCESS_WRAPPER was deployed cold-started it (restart those sessions), or the launcher does not pass that variable through in the environment it hands to \`exec\` (launcher contract #3). Sessions dispatched to it run unwrapped either way; \`claude daemon status\` shows the launcher it records.`,
          { level: "warn" },
        ),
        l("tengu_bg_launcher_replacement_raw", {});
    return !1;
  }
  if (e) return !0;
  if (_.prefixAxis === "attempted") return !1;
  return ((_.prefixAxis = "attempted"), !0);
}
async function Tt(n) {
  let e = await eL(1, n).catch(() => null);
  if (!e) return null;
  if (e.bgDisabled)
    return (
      l("tengu_bg_daemon_bg_disabled_skip", { origin_service: e.origin === "service" }),
      {
        reason:
          "the background service on this machine is running without background sessions \u2014 its control socket failed to start. " +
          "Check the cause with 'claude daemon status' (daemon.log), then restart the service (launchctl/systemctl, or reboot).",
        code: "daemon_ensure_bg_disabled",
        causeCode: "bg_disabled",
      }
    );
  if (Date.now() - e.startedAt <= nt + 5000) return null;
  let u = await Hw({ proto: Mm, op: "ping" }, { timeoutMs: 1000 }),
    _ = {
      started_ago_ms: Date.now() - e.startedAt,
      origin_transient: e.origin === "transient",
      origin_service: e.origin === "service",
      version_skew:
        e.version !==
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
    };
  if (u.ok || u.code === "ETIMEOUT")
    return (l("tengu_bg_daemon_zombie_false_positive", { ..._, recheck_etimeout: !u.ok }), null);
  if (!szn(e))
    return (
      t(
        `bg: supervisor lock pid ${e.pid} alive but identity unverifiable (no procStart) \u2014 not signalled`,
        { level: "warn" },
      ),
      {
        reason: `${xPt({ pid: e.pid, outcome: "unverified" })}. If no daemon is running, delete ${iq()}; if pid ${e.pid} is a live process you own, stop it yourself first.`,
        code: "daemon_ensure_zombie_unverified",
        causeCode: "zombie",
      }
    );
  let h = !1;
  try {
    h = await Nn(GHe()).then(
      () => !0,
      () => !1,
    );
  } catch {}
  if (
    (t(
      `bg: supervisor pid ${e.pid} alive but control socket unreachable \u2014 signalling restart`,
      { level: "warn" },
    ),
    (await zVt(e.pid)) === "eperm")
  )
    return {
      reason: `${YE()} socket missing; could not restart supervisor (EPERM)`,
      code: "daemon_ensure_zombie_kill_failed",
      causeCode: "zombie",
    };
  return (l("tengu_bg_daemon_zombie_restart", { pid: e.pid, ..._, sock_exists: h }), null);
}
async function Pt() {
  if (Dt() || !(await cxt())) return !1;
  return Dqe().catch(() => !1);
}
function Dt() {
  return Boolean(process.env.CLAUDE_CONFIG_DIR);
}
async function lQa() {
  return !Dt() && yQa();
}
function Un() {
  let n = process.argv.slice(2);
  if (n[0] === "agents") return "claude agents";
  if (n.includes("--bg")) return "claude --bg";
  return "claude";
}
async function Vn() {
  let n = E();
  if (n !== "linux" && n !== "wsl") return;
  let e = await Ln("/etc/systemd/logind.conf", "utf8").catch(() => "");
  if (!/^\s*KillUserProcesses\s*=\s*yes\b/im.test(e)) return;
  t(
    "logind KillUserProcesses=yes \u2014 SSH disconnect will kill the transient daemon and its background jobs. Run `loginctl enable-linger $USER` or `claude daemon install` to keep it alive across logout.",
    { level: "warn" },
  );
}
function rt() {
  return `${gD}: launcher \`${S_()[0]}\` was deleted or is not executable \u2014 restore it (or fix the setting); background sessions are not started unwrapped`;
}
function Nt(n) {
  let e = pie();
  if (e === "" || !n) return;
  if (n === e) c("agent_launcher");
  else a("agent_launcher", "served_by_skewed_wrapper");
}
async function Lt() {
  return ELt() && (await cxt()) && !process.env.CLAUDE_CONFIG_DIR && vLt();
}
import { lstat as jn, mkdir as Gn, unlink as Kn, writeFile as zn } from "fs/promises";
var Jn = "bot_protected_tengu_recursive_coral";
function M_o() {
  return X(Jn, { safe: !0 });
}
async function D_o(n) {
  if (!s.CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO || !M_o()) return;
  try {
    await Gn(Nqs(), { recursive: !0, mode: 448 }),
      await zn(Fqs(n), "", { flag: "wx", mode: 384 }).catch((e) => {
        if (b(e) !== "EEXIST") throw e;
      });
  } catch (e) {
    throw (
      t(`bg: cannot write the hold mark of ${n}: ${d(e)}`, { level: "warn" }),
      new A(
        `couldn't record that this job must stay in auto mode or stricter; check that ${Nqs()} is writable and the disk has space, then try again`,
        "cannot write the hold mark",
      )
    );
  }
}
async function dQa(n) {
  try {
    return (await jn(Fqs(n)), !0);
  } catch (e) {
    if (q(e)) return !1;
    return (
      t(`bg: cannot read the hold mark of ${n}, so holding it to auto mode: ${d(e)}`, {
        level: "warn",
      }),
      !0
    );
  }
}
async function cQa(n) {
  await Kn(Fqs(n)).catch(() => {});
}
import { access as Yn, mkdir as qn, readFile as Xn, unlink as Zn } from "fs/promises";
var Bt = f(() =>
    Fn({ [m_]: o().refine(UGe), ANTHROPIC_PROFILE: o().refine(doe).optional() }).refine(
      (n) => n.ANTHROPIC_PROFILE !== void 0 || !n[m_].startsWith("profile:"),
    ),
  ),
  Mt =
    "couldn't read which sign-in this session was on; to go on, run claude --resume as you started it",
  Qn = "couldn't update which profile this session is on, so it stays where it is",
  er =
    "this session was on another sign-in than the one it would be started with; to go on, run claude --resume as you started it",
  tr =
    "couldn't save which API key, token or workload identity this session is on; check that your Claude config folder is writable, then try again";
async function uQa(n, e = !1) {
  let u = n.env[m_],
    _ =
      !e &&
      n.fromRoster !== !0 &&
      (n.source === "slash" || (n.source === "shell" && n.launch.mode !== "resume")),
    h;
  try {
    h = await $t(n.short);
  } catch (R) {
    return (i(R), { changed: !1, refusal: Mt });
  }
  if (h !== void 0 && !_) {
    if (u !== void 0 && (u === xst ? "none" : MYe(u)) !== MYe(h[m_] ?? ""))
      return { changed: !1, refusal: er };
    let { ANTHROPIC_PROFILE: R, ...x } = n.env;
    return ((n.env = { ...x, ...h }), { changed: !1 });
  }
  let v =
    !_ &&
    (n.wakes === !0 ||
      n.fromRoster === !0 ||
      e ||
      (n.source !== "shell" && n.launch.mode === "resume"));
  if (v && u?.startsWith("profile:")) return { changed: !1, refusal: Mt };
  if (v || (h === void 0 && !Efs(n.env))) {
    if (v) {
      let { ANTHROPIC_PROFILE: R, ...x } = n.env;
      n.env = x;
    }
    return { changed: !1 };
  }
  try {
    await jwi(n);
  } catch (R) {
    return (i(R), { changed: !1, refusal: u !== void 0 && sce(u) ? tr : Qn });
  }
  return { changed: !0 };
}
function Efs(n) {
  let e = n[m_];
  return (
    e?.startsWith("profile:") === !0 ||
    (e !== void 0 && sce(e)) ||
    (e === "none" && n.ANTHROPIC_PROFILE !== void 0 && doe(n.ANTHROPIC_PROFILE))
  );
}
async function jwi(n) {
  if (!Efs(n.env)) {
    await Ht(n.short);
    return;
  }
  await Wwi(n.short, n.env);
}
async function Wwi(n, e) {
  let u = Bt().parse({ [m_]: e[m_], ANTHROPIC_PROFILE: e.ANTHROPIC_PROFILE || void 0 });
  await qn(xfa(), { recursive: !0, mode: 448 }), await Po(czr(n), y(u), 384);
}
async function fQa(n) {
  try {
    return (await Yn(czr(n)), !0);
  } catch (e) {
    return !q(e);
  }
}
async function pQa(n) {
  try {
    return (await $t(n))?.[m_]?.startsWith("profile:") === !0;
  } catch {
    return !0;
  }
}
async function mQa(n) {
  await Ht(n).catch(() => {});
}
async function Ht(n) {
  try {
    await Zn(czr(n));
  } catch (e) {
    if (!q(e)) throw e;
  }
}
async function $t(n) {
  let e;
  try {
    e = await Xn(czr(n), "utf8");
  } catch (_) {
    if (q(_)) return;
    throw _;
  }
  let u = Bt().parse(te(e));
  return { [m_]: u[m_], ...(u.ANTHROPIC_PROFILE && { ANTHROPIC_PROFILE: u.ANTHROPIC_PROFILE }) };
}
export {
  MX,
  iQa,
  aQa,
  rpe,
  x1n,
  vfs,
  Voe,
  lQa,
  M_o,
  D_o,
  dQa,
  cQa,
  uQa,
  Efs,
  jwi,
  Wwi,
  fQa,
  pQa,
  mQa,
};
