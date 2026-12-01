// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xW, iWt, oAt, aWt, eX, Lc, nX, u_e } from "/$bunfs/root/chunk-km97xqf9.js";
import { o, T, M, ce, x, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { kfi, cp, F, gR, cee, _qe } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b, R1, q, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { tqe } from "/$bunfs/root/chunk-mf6byc4a.js";
import { mCt, uP, cl, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { da } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { HH, Vss, Jxd } from "/$bunfs/root/chunk-16659z4r.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ox } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Hr } from "/$bunfs/root/chunk-damdrea3.js";
import { sXs, iXs, eve, uXs, Wcd, rFe, WN } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { e_, J } from "/$bunfs/root/chunk-fec5znh0.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Re, la, ms, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { Js, fo, bc, S, N2e, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { td } from "/$bunfs/root/chunk-4c2bzs43.js";
import { TH } from "/$bunfs/root/chunk-92yg74mg.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Hv, nI } from "/$bunfs/root/chunk-we8hdwty.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { $xe } from "/$bunfs/root/chunk-k84msqs0.js";
import { Ava, xva } from "/$bunfs/root/chunk-s65x7fs6.js";
import { hZn } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { Cte } from "/$bunfs/root/chunk-ny8905g4.js";
import { Gxn } from "/$bunfs/root/chunk-zpb0rbm9.js";
import { j3e } from "/$bunfs/root/chunk-gxz99hqm.js";
import { sHt } from "/$bunfs/root/chunk-xn77e1xf.js";
import { yHt } from "/$bunfs/root/chunk-se706vzb.js";
import { FT } from "/$bunfs/root/chunk-m71mxr1k.js";
import { Fst, LYe, BGe } from "/$bunfs/root/chunk-50k2y5ef.js";
import { Ww } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { Ij } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { wc, L$t } from "/$bunfs/root/chunk-txv8ydw0.js";
import { Df } from "/$bunfs/root/chunk-k7e28v9r.js";
import { ba } from "/$bunfs/root/chunk-n6wq2tta.js";
import { qn, io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { mKa, O_, bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { H6 } from "/$bunfs/root/chunk-x83fnzv5.js";
import { k, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { createHash as Ot } from "crypto";
import { readdir as Fe } from "fs/promises";
import { join as fe, sep as Ft } from "path";
var Je = 3,
  Mt = 1024,
  xe = 604800000,
  Nt = 5,
  Dt = 100,
  It = "tengu_linked_cocoa",
  zt = /^(\d+)-\d+-(?:([0-9a-f]{32})-)?[^-]+$/,
  Bt = new W(() => new Map());
function Ut(e) {
  return Ot("sha256")
    .update(e.startsWith(WN + Ft) ? rFe(e) : e)
    .digest("hex")
    .slice(0, 32);
}
function Qe(e) {
  return `${Date.now()}-${process.pid}-${Ut(e)}-`;
}
function bzs(e, n) {
  let r = Bt.of(F().host),
    g = r.get(e) ?? { running: Promise.resolve({ removed: 0, errors: 0 }) };
  r.set(e, g);
  let h = g.queued ?? {
    justMoved: new Set(),
    countsUntagged: !1,
    outcome: g.running.then(() => ((g.queued = void 0), (g.running = jt(e, h)), g.running)),
  };
  if (((g.queued = h), n === void 0)) h.countsUntagged = !0;
  else h.justMoved.add(n);
  return h.outcome;
}
async function jt(e, { justMoved: n, countsUntagged: r }) {
  let g = { removed: 0, errors: 0 };
  try {
    if (!S(It, !0)) return g;
    let h = new Map(),
      _ = 0;
    for (let C of await Fe(e, { withFileTypes: !0 })) {
      let N = C.isDirectory() || mCt(C) ? zt.exec(C.name) : null;
      if (N === null) continue;
      _++;
      let B = N[2];
      if (B !== void 0 || r) {
        let O = B ?? C.name,
          z = h.get(O) ?? [];
        h.set(O, z), z.push({ entry: C, movedAtMs: Number(N[1] ?? 0), justMoved: n.has(C.name) });
      }
    }
    let v = [],
      R = [];
    for (let C of h.values()) {
      let N = [],
        B = 0;
      for (let z of C.toSorted(Oe)) {
        let X = fe(e, z.entry.name);
        try {
          if (B >= Je) {
            if (Ij(z.movedAtMs, xe) || (await ne(g, () => Xe(e, z.entry)))) N.push(z);
            else await ne(g, () => cl(X)), g.removed++;
            continue;
          }
          if (C.length > Je) {
            if (!(await ne(g, () => uP(e, z.entry))).isDirectory) continue;
            if ((await ne(g, () => Fe(X))).length === 0) continue;
          }
          if ((B++, B === 1)) v.push(z);
          else N.push(z);
        } catch (Q) {
          he(g, Q);
        }
      }
      let O = N.findLast((z) => Ij(z.movedAtMs, xe));
      for (let z of N)
        if (z === O) v.push(z);
        else R.push(z);
    }
    let P = Math.max(0, v.length + R.length - Mt),
      E = v.filter((C) => !C.justMoved && !Ij(C.movedAtMs, xe)),
      L = [];
    for (let C of [...R.toSorted(Oe).toReversed(), ...E.toSorted(Oe).toReversed()]) {
      if (P === 0) break;
      try {
        if (await ne(g, () => Xe(e, C.entry))) {
          L.push(C);
          continue;
        }
        await ne(g, () => cl(fe(e, C.entry.name))), g.removed++;
      } catch (N) {
        he(g, N);
      }
      P--;
    }
    for (let C of L.slice(0, P))
      try {
        await ne(g, () => cl(fe(e, C.entry.name))), g.removed++;
      } catch (N) {
        he(g, N);
      }
    if (g.removed > 0) c("sync_trash_trim", { removed_count: g.removed, total: _ - g.removed });
  } catch (h) {
    he(g, h);
  }
  if (g.failure !== void 0)
    J("warn", "sync_trash_trim_failed", { code: g.failure }), a("sync_trash_trim", g.failure);
  return g;
}
async function Xe(e, n) {
  if (!(await uP(e, n)).isDirectory) return !1;
  let r = fe(e, n.name);
  for (let g of await Fe(r, { withFileTypes: !0 }))
    if (
      (await uP(r, g)).isDirectory &&
      (await $xe(fe(r, g.name)).catch(() => (J("warn", "sync_trash_in_use_probe_failed"), !0)))
    )
      return !0;
  return !1;
}
async function ne(e, n) {
  for (let r = 1; ; r++)
    try {
      return await n();
    } catch (g) {
      let h = b(g);
      if (r === Nt || e.failure !== void 0 || !(h === "ENOTEMPTY" || TH(h))) throw g;
      await G(r * Dt);
    }
}
function Oe(e, n) {
  return Number(n.justMoved) - Number(e.justMoved) || n.movedAtMs - e.movedAtMs;
}
function he(e, n) {
  if (!q(n)) e.errors++, (e.failure = b(n) ?? "unknown");
}
import {
  lstat as ye,
  mkdir as tt,
  mkdtemp as Ht,
  rename as $t,
  rm as Kt,
  rmdir as Wt,
  stat as Gt,
  writeFile as Vt,
} from "fs/promises";
import {
  basename as Ze,
  dirname as Me,
  isAbsolute as nt,
  join as le,
  relative as ie,
  sep as De,
} from "path";
function _rt(e) {
  return e
    .split(De)
    .join("/")
    .replaceAll("\\", "/")
    .split("/")
    .map((n) => Wcd(n) ?? n)
    .join("/");
}
class Che extends Error {
  reason;
  code;
  constructor(e, n) {
    super("sync-owned root refused", { cause: n?.cause });
    (this.name = "SyncOwnedRootRefusedError"), (this.reason = e), (this.code = n?.code);
  }
}
var Yt = new Map([["skills", "skills"]]);
function pe(e, n, r) {
  if (!(ae() && r !== void 0)) return;
  let g = ie(n, e);
  if (g === "" || g.startsWith("..") || nt(g)) return;
  let [h, ..._] = g.split(De).filter(Boolean);
  if (h === void 0) return;
  let v = Yt.get(h);
  if (v === void 0 || !_.every(Hr)) return;
  let R = [{ namespace: "userConfigDir", dir: v }];
  for (let P = 1; P <= _.length; P++)
    R.push({ namespace: "userConfigDir", dir: v, relPath: _.slice(0, P) });
  return { storageV5: r, chain: R, pipelineFolder: le(n, h) };
}
function we(e) {
  let n = e.at(-1);
  if (n === void 0) throw Error("empty sync-owned scope chain");
  return n;
}
function rt(e) {
  return new A(
    `sync-owned path probe: unexpected answer ${String(it(e, "kind"))}`,
    "sync-owned path probe: unexpected answer",
  );
}
function ke(e) {
  let n = O_(e);
  return Object.assign(
    new A(`sync-owned path probe failed: ${bn(e)}`, "sync-owned path probe failed"),
    n !== void 0 ? { code: n } : {},
  );
}
async function _e(e, n, r) {
  let g = ie(n, e);
  if (g.startsWith("..") || nt(g)) return "redirected";
  let h = pe(e, n, r);
  if (h !== void 0) {
    for (let [v, R] of h.chain.entries()) {
      let P = await h.storageV5.scopeKind(R, v === 0 ? { resolveLink: !0 } : void 0);
      if (!P.ok) {
        if (v === 0 && O_(P.error) === mKa) {
          let L = await Ne(h.pipelineFolder);
          if (L !== "directory") return L;
          continue;
        }
        throw ke(P.error);
      }
      let E = P.value;
      switch (E.kind) {
        case "directory":
          continue;
        case "absent":
          return "absent";
        case "other":
          return "not_a_directory";
        case "link":
          if (v > 0 || E.linkResolves !== !0) return "redirected";
          continue;
        default:
          throw rt(E);
      }
    }
    return "real";
  }
  let _ = n;
  for (let [v, R] of g.split(De).filter(Boolean).entries()) {
    _ = le(_, R);
    let P;
    try {
      P = await ye(_);
    } catch (E) {
      if (q(E)) return "absent";
      throw E;
    }
    if (P.isSymbolicLink()) {
      if (v > 0) return "redirected";
      let E = await Ne(_);
      if (E !== "directory") return E;
      continue;
    }
    if (!P.isDirectory()) return "not_a_directory";
  }
  return "real";
}
async function Ne(e) {
  let n;
  try {
    n = await Gt(e);
  } catch (r) {
    if (q(r)) return "redirected";
    throw r;
  }
  return n.isDirectory() ? "directory" : "not_a_directory";
}
function ot(e) {
  let n = le(e, eve);
  return [
    [n, "staging"],
    [le(n, String(process.pid)), "staging_pid"],
  ];
}
async function de(e, n, r) {
  let g = pe(e, n, r);
  if (g !== void 0) {
    let _ = await g.storageV5.scopeKind(we(g.chain));
    if (!_.ok) throw ke(_.error);
    switch (_.value.kind) {
      case "absent":
      case "directory":
        return _.value.kind;
      case "link":
        return "redirected";
      case "other":
        return "not_a_directory";
      default:
        throw rt(_.value);
    }
  }
  let h;
  try {
    h = await ye(e);
  } catch (_) {
    if (q(_)) return "absent";
    throw _;
  }
  if (h.isSymbolicLink()) return "redirected";
  return h.isDirectory() ? "directory" : "not_a_directory";
}
async function jJ(e, n, r, { checkStagingLeaf: g = !1, storageV5: h } = {}) {
  let _;
  try {
    if (((_ = await _e(e, n, h)), _ === "real" && g))
      for (let [v, R] of ot(e)) {
        let P = await de(v, n, h);
        if (P === "absent") break;
        if (P !== "directory")
          return (
            J("warn", r.event, { phase: r.phase, root: _rt(r.rootLabel), component: R, reason: P }),
            { refused: P }
          );
      }
  } catch (v) {
    return (
      J("warn", r.event, {
        phase: r.phase,
        root: _rt(r.rootLabel),
        reason: "unverified",
        code: b(v) ?? "unknown",
      }),
      { refused: "unverified" }
    );
  }
  switch (_) {
    case "real":
    case "absent":
      return _;
    case "redirected":
    case "not_a_directory":
      return (
        J("warn", r.event, { phase: r.phase, root: _rt(r.rootLabel), reason: _ }), { refused: _ }
      );
  }
}
function Jt(e) {
  return "source_unverifiable_unknown";
}
async function et(e) {
  try {
    return (await Ne(e)) === "not_a_directory" ? "source_unverifiable_ENOTDIR" : "gone";
  } catch (n) {
    return `source_unverifiable_${b(n) ?? "unknown"}`;
  }
}
async function Xt(e) {
  let n = await e.storageV5.scopeKind(we(e.chain));
  if (!n.ok) return `source_unverifiable_${O_(n.error) ?? "unknown"}`;
  if (n.value.kind !== "absent") return "batch_dir_vanished";
  for (let r = e.chain.length - 2; r >= 0; r--) {
    let g = e.chain[r];
    if (g === void 0) break;
    let h = await e.storageV5.scopeKind(g, r === 0 ? { resolveLink: !0 } : void 0);
    if (!h.ok) {
      if (r === 0 && O_(h.error) === mKa) return et(e.pipelineFolder);
      return `source_unverifiable_${O_(h.error) ?? "unknown"}`;
    }
    switch (h.value.kind) {
      case "absent":
        continue;
      case "directory":
        return "gone";
      case "other":
        return "source_unverifiable_ENOTDIR";
      case "link":
        if (r === 0) return et(e.pipelineFolder);
        return "source_unverifiable_parent_link";
      default:
        return Jt(h.value);
    }
  }
  return "gone";
}
async function Nsa({ dir: e, trashRoot: n, configHome: r, failureEvent: g, storageV5: h }) {
  let _;
  try {
    let v = await _e(Me(e), r, h);
    if (v === "redirected" || v === "not_a_directory") {
      let E = `source_root_${v}`;
      return (J("warn", g, { code: E }), { moved: !1, code: E });
    }
    let R = await _e(n, r, h);
    switch (R) {
      case "redirected":
      case "not_a_directory": {
        let E = `trash_root_${R}`;
        return (J("warn", g, { code: E }), { moved: !1, code: E });
      }
      case "absent": {
        let E = pe(n, r, h);
        if (E !== void 0) {
          let L = await E.storageV5.ensureScope(we(E.chain));
          if (!L.ok) throw ke(L.error);
        } else await tt(n, { recursive: !0 });
        break;
      }
      case "real":
        break;
    }
    _ = await Ht(le(n, Qe(ie(r, e))));
    let P = le(_, Ze(e));
    return (await $t(e, P), bzs(n, Ze(_)), { moved: !0, to: P });
  } catch (v) {
    if (_ !== void 0) await Wt(_).catch(() => {});
    if (_ !== void 0 && q(v)) {
      let P = "batch_dir_vanished",
        E = pe(e, r, h);
      if (E !== void 0) {
        let L = await Xt(E);
        if (L === "gone") return { moved: !0, to: null };
        P = L;
      } else
        try {
          await ye(e);
        } catch (L) {
          if (q(L)) return { moved: !0, to: null };
          P = `source_unverifiable_${b(L) ?? "unknown"}`;
        }
      return (J("warn", g, { code: P }), { moved: !1, code: P });
    }
    let R = b(v) ?? "unknown";
    return (J("warn", g, { code: R }), { moved: !1, code: R });
  }
}
async function sGe(e) {
  return (await Nsa(e)).moved;
}
async function kBr({ root: e, trashRoot: n, configHome: r, events: g, storageV5: h }) {
  try {
    for (let R of new Set([Me(n), Me(e)])) {
      let P = await _e(R, r, h);
      if (P === "redirected" || P === "not_a_directory") {
        let E = P === "redirected" ? "parent_symlink" : "parent_not_a_directory";
        throw (
          J("warn", g.refused, {
            phase: "round_head",
            root: _rt(ie(r, e)),
            component: "parent",
            reason: P,
          }),
          new Che(E)
        );
      }
    }
    let _ = await de(e, r, h),
      v = [
        [e, "root", _],
        [n, "trash_root", await de(n, r, h)],
      ];
    if (_ === "directory")
      for (let [R, P] of ot(e)) {
        let E = await de(R, r, h);
        if ((v.push([R, P, E]), E !== "directory")) break;
      }
    for (let [, R, P] of v) {
      if (P === "absent") continue;
      if (P !== "directory") {
        let E = R === "staging_pid" ? "staging" : R;
        throw (
          J("warn", g.refused, {
            phase: "round_head",
            root: _rt(ie(r, e)),
            component: R,
            reason: P,
          }),
          new Che(P === "redirected" ? `${E}_symlink` : `${E}_not_a_directory`)
        );
      }
    }
    if (_ !== "directory") {
      let R = pe(e, r, h);
      if (R !== void 0) {
        let P = await R.storageV5.ensureScope(we(R.chain));
        if (!P.ok) throw ke(P.error);
      } else await tt(e, { recursive: !0 });
    }
  } catch (_) {
    if (_ instanceof Che) throw _;
    let v = b(_) ?? "unknown";
    throw (
      J("warn", g.refused, {
        phase: "round_head",
        root: _rt(ie(r, e)),
        reason: "unverified",
        code: v,
      }),
      new Che("unverified", { cause: _, code: v })
    );
  }
}
function Zt({ root: e, rootLabel: n, configHome: r, event: g, storageV5: h }) {
  let _ = null;
  return {
    refused() {
      return _ !== null;
    },
    refusedReason() {
      return _;
    },
    async verify() {
      if (_ !== null) return !1;
      let v = await jJ(
        e(),
        r(),
        { event: g, phase: "landing", rootLabel: n },
        { checkStagingLeaf: !0, storageV5: h },
      );
      if (v === "real") return !0;
      if (v === "absent")
        J("warn", g, { phase: "landing", root: _rt(n), reason: "absent" }), (_ = "absent");
      else _ = v.refused;
      return !1;
    },
  };
}
function vBr(e) {
  return new Che(`landing_${e}`);
}
function EBr(e) {
  return { manifestRead: !1, guard: Zt(e), root: e.root() };
}
var t6l = { ok: !0 },
  pTn = {
    ok: !1,
    cause: "root_refused",
    reason: "sync root no longer verifies (changed mid-round)",
  };
function oJn(e, n) {
  return { ok: !1, cause: "extract", reason: e, step: n };
}
function TBr(e) {
  return { ok: !1, cause: "download", reason: e };
}
var Fsa = { ok: !1, cause: "deferred", reason: "another process is landing this item" };
function IBo(e) {
  return e === "ENOTEMPTY" || e === "EEXIST" || e === "ENOTDIR" || e === "EPERM" || e === "EACCES";
}
var rJn = {
  ok: !1,
  cause: "local",
  reason: "an existing directory at the target could not be displaced",
  step: "move_aside",
};
function sJn(e) {
  return {
    ok: !1,
    cause: "local",
    reason: `the downloaded copy could not be moved into place (${e ?? "unknown error"})`,
    step: "move_in",
    code: e,
  };
}
function n6l(e) {
  switch (e) {
    case "download":
      return "download_failed";
    case "root_refused":
      return "root_refused";
    case "extract":
      return "extract_failed";
    case "local":
      return "local_failed";
    case "deferred":
      return null;
  }
}
function o6l(e) {
  switch (e) {
    case "download":
      return "download failed";
    case "root_refused":
      return "sync root refused (a symlink or stray file is in the way, or it was removed mid-round)";
    case "extract":
      return "archive unusable";
    case "deferred":
      return "another process is landing this skill; retry shortly";
    case "local":
      return "a local filesystem error kept it from being placed on disk";
  }
}
async function SSt(e, n) {
  return (await wSt(e, n)) === "marked";
}
async function wSt(e, n) {
  try {
    return (await ye(uXs(e, n))).isFile() ? "marked" : "unmarked";
  } catch (r) {
    return q(r) ? "unmarked" : { unreadable: b(r) ?? "unknown" };
  }
}
async function ABr(e, n) {
  try {
    await Vt(uXs(e, n), "", { flag: "wx" });
  } catch (r) {
    if (b(r) !== "EEXIST") throw r;
  }
}
async function mTn(e, n) {
  await Kt(uXs(e, n), { force: !0 });
}
import { isDeepStrictEqual as en } from "util";
var $sa = 64,
  Usa = 20000,
  CBr = 1048576;
function uj(e, n) {
  let r = bSt(e, 1 / 0);
  if (!r.within)
    return (
      t(
        `a permission answer's input is past the answer bounds (${r.values} values, depth ${r.depth}, ${r.chars} string characters when the walk stopped)`,
        { level: "warn" },
      ),
      !1
    );
  if (r.chars > CBr) return cp(e, n);
  return en(te(y(e)), te(y(n)));
}
function bSt(e, n = CBr) {
  let r = { values: 0, depth: 0, chars: 0 },
    g = [],
    h = Ie(e, 0, 1, r, n, g);
  while (h && g.length > 0) {
    let { container: _, level: v } = H6(g);
    if (Array.isArray(_)) {
      for (let R = 0; h && R < _.length; R++) h = Ie(_[R], 0, v + 1, r, n, g);
      continue;
    }
    for (let R in _) {
      if (!h) break;
      if (Object.hasOwn(_, R)) h = Ie(_[R], R.length, v + 1, r, n, g);
    }
  }
  return { within: h, ...r };
}
function Ie(e, n, r, g, h, _) {
  if ((g.values++, (g.chars += n + (typeof e === "string" ? e.length : 0)), kfi(e)))
    (g.depth = Math.max(g.depth, r)), _.push({ container: e, level: r });
  return g.values <= Usa && g.depth <= $sa && g.chars <= h;
}
var fd = {
  "consent.unattended.title": "Let cloud sessions run commands on this computer in auto mode?",
  "consent.unattended.body": `${"This computer is serving tools to your cloud session. In auto mode, the cloud session decides which commands to run here without asking you each time \u2014 the same way auto mode works locally. Your deny rules and hooks on this computer still apply. Answer once per computer;"} change it later in /config.`,
  "consent.unattended.body.host": `${"This computer is serving tools to your cloud session. In auto mode, the cloud session decides which commands to run here without asking you each time \u2014 the same way auto mode works locally. Your deny rules and hooks on this computer still apply. Answer once per computer;"} change it later in Settings \u203A Claude Code.`,
  "consent.unattended.detail":
    "Until you answer, a cloud session in auto mode asks you before most commands here, as in Manual mode. Whatever you answer, a session set to edit files without asking can still create, edit, move and delete files here, in its folder and any other folder you or your settings let Claude work in, as it would locally.",
  consent_unattended_saved(e) {
    return `Yes and No are saved for this computer; to change the answer later, ${e}.`;
  },
  "auto_off.reason.consent_unset":
    "Unattended commands from cloud sessions are not yet allowed on this computer. Allow them in /config in claude, or in the Claude desktop app under Remote Control.",
  "auto_off.reason.consent_declined":
    "Unattended commands from cloud sessions are turned off on this computer. Turn them on in /config in claude, or in the Claude desktop app under Remote Control.",
  "auto_off.reason.sandbox_off":
    "Unattended commands need this computer's sandbox. Pick a mode in /sandbox there, then start claude remote-control again so the change is read.",
  "auto_off.reason.consent_unknown":
    "This computer could not read its unattended commands setting. If this repeats, check its Claude Code settings.",
  "auto_off.reason.consent_forced_off":
    "This computer's settings turn off unattended commands from cloud sessions in auto mode (remoteTools.allowUnattendedServing).",
  "auto_off.reason.settings": "This computer's settings turn auto mode off (disableAutoMode).",
  "auto_off.reason.breaker":
    "Auto mode is turned off for the Claude Code process running on this computer. Restarting it checks again.",
  auto_off_notice(e, n) {
    return `Cloud sessions ask you before most commands on ${e}. ${n}`;
  },
  "ask.outside_sandbox": "Runs outside the sandbox.",
  "ask.settings_person_only":
    "This may change Claude Code's settings or credentials, so only you can approve it.",
  ask_runs_in_vm(e) {
    return `This runs in a ${e} VM on this computer, not on the computer itself.`;
  },
  "serving_off.muted":
    "Remote tool serving was turned off by Anthropic (emergency switch). No new command is accepted until it is turned back on. A command Claude is waiting on may go on until the cloud session cancels it.",
  "serving_on.unmuted":
    "Remote tool serving was turned back on by Anthropic. Commands can run on this computer again.",
  "serving_off.profile_dirs_unreadable":
    "This computer's tools are not offered to your cloud session: Windows did not say where your profile folders are (AppData, the Start Menu, and Documents, where your PowerShell profile lives). Restarting Claude Code tries again; the debug log says why.",
  "serving_off.mount_table_unreadable":
    "This computer's tools are not offered to your cloud session: the list of mounted drives (/proc/self/mountinfo) could not be read in full. It is read again every few minutes; if this lasts, see the debug log.",
  "serving_off.bridge_trusted_devices":
    "This computer's tools are not offered to your cloud session over the device bridge. The bridge cannot check a device's proof, and trusted devices may be required for your organization or could not be checked. Remove the off switch for the session channel from your environment to serve over it instead.",
  "serving_off.vm_starting":
    "Your cloud session's calls wait on this computer for now: the VM they must run in is still starting. They run as soon as it is ready.",
  "serving_off.vm_unavailable":
    "Your cloud session's calls are refused on this computer: it is set to run them only inside a VM, and the VM is not available.",
  "call_refused.settings_unreadable":
    "A call from your cloud session was refused: this computer could not read all of its settings, so it could not tell whether tools must run inside a VM. Its tools are still offered, and the next call is judged afresh. Check that your settings files are valid and that your organization's settings have loaded.",
  "served_settings.folder_config_not_used":
    "This folder's hooks and plugin settings are not used while this computer serves a cloud session. The session may have written them: review them first; put only your own in ~/.claude/settings.json.",
  "served_settings.changed_while_attached":
    "This project's Claude Code settings changed while a cloud session was using this computer, so the change waits. Run claude apply-project-settings in a terminal in this folder to review. Cloud sessions keep using what you accepted. The cloud session may have made the change.",
  "served_settings.held_back":
    "This project's Claude Code settings differ from what you accepted for cloud sessions, which keep using what you accepted. Run claude apply-project-settings in a terminal in this folder to review. A cloud session may have made the change.",
  "served_settings.own_waiting":
    "Run claude apply-project-settings in a terminal: cloud sessions are not using your own Claude Code settings as they stand, and a change in them waits for you.",
  "served_settings.own_waiting.session_note":
    "The person's own Claude Code settings on this computer hold something they have not accepted for cloud sessions, so allow rules in them may not count here and a command may be asked about. Tell the user: to review, run claude apply-project-settings in a terminal on this computer.",
  "served_settings.taken_as_found":
    "A cloud session used this computer before: check .claude/settings.json and settings.local.json. Cloud sessions use them as they are; later changes wait until you run claude apply-project-settings.",
  "served_settings.record_unavailable":
    "Cloud sessions cannot use this computer until it can read and save its record of this folder's Claude Code settings. Check free disk space and that ~/.claude/state can be written, then reconnect it.",
  "served_settings.file_unreadable":
    "Cloud sessions cannot use this computer: .claude/settings.json or settings.local.json here cannot be read. Stop any command still running here, check both can be read, then reconnect it.",
  "served_settings.project_env_not_applied":
    "This project's Claude Code settings set environment variables not applied while this computer serves a cloud session. The session may have set them; put only your own in ~/.claude/settings.json here.",
  "refused.sandbox_custody":
    "This computer can't run this command inside its sandbox while protecting its credential files (a protected directory could not be prepared). Nothing was run. Ask the user to run it themselves on this computer, or continue without it.",
  "refused.path_too_long"(e, n) {
    return `${e} cannot open this path: written out in full it comes to ${n.toLocaleString("en-US")} bytes or more, and its operating system takes no path that long. Nothing was read or written.`;
  },
  "computer_folder.prompt.name": "Use a folder on your computer",
  "computer_folder.prompt.question": "Let this cloud session use a folder on your computer?",
  "computer_folder.prompt.meaning":
    "Claude in this cloud session can then run commands and read and change files in that folder, including in auto mode, under that computer\u2019s own sandbox, rules and hooks. To end it, stop claude remote-control on that computer or disconnect it in the Claude app.",
  "computer_folder.prompt.folder"(e) {
    return `folder: ${e}`;
  },
  "computer_folder.prompt.computer"(e) {
    return `on: ${e}`;
  },
  "repository_trust.state.trusted": "Repositories trusted",
  "repository_trust.state.no_repository": "No repository attached",
  "repository_trust.state.declined": "Repository trust declined",
  "repository_trust.state.not_marked": "Repositories not marked trusted",
  "repository_trust.prompt.meaning":
    "Answering yes marks everything attached to this cloud session as trusted, which lets the session act on your computer with your authority. Say yes only if you trust all of it.",
  "repository_trust.prompt.unbound":
    "This terminal is not the computer this cloud session is bound to, so an answer given here cannot prove which device it came from. Answer on a device that can: claude.ai on the web, the desktop app or the mobile app.",
  "repository_trust.prompt.not_shown_here":
    "Open claude.ai or the desktop or mobile app and say whether you trust what's attached to this session. The question can't be shown in full here. The session waits; esc stops this turn.",
  "repository_trust.prompt.answer_elsewhere"(e) {
    return `Open ${e} or the desktop or mobile app and say whether you trust what's attached to this session. A yes here doesn't count. The session waits for your answer.`;
  },
  "repository_trust.folder_waits.required":
    "Before this session can use a folder on your computer, it needs you to confirm you trust what is attached to it. It asks next.",
  "repository_trust.folder_waits.declined":
    "This session cannot use a folder on your computer: you declined to trust what is attached to it. Send it a new message if you want it to ask again.",
  "repository_trust.folder_waits.unavailable":
    "This session cannot use a folder on your computer right now: the service could not read what is attached to it. It can try again.",
  "repository_trust.folder_waits.not_elevated":
    "Before this session can use a folder on your computer, it needs you to agree to limit it to your trusted devices, for good. If it can ask you, it does so next; answer in Claude on the web or in the desktop app.",
  "repository_trust.folder_waits.marker":
    "(The service's own message to Claude is not shown here; the transcript view shows it.)",
  "repository_trust.served_calls.unvouched_in_vm":
    "This computer runs the cloud session\u2019s calls only in a VM: the service could not vouch for their sender. There they can run commands and read, but not change, the folder you offered. To end it, stop Claude Code on this computer or disconnect it in the Claude app.",
  "repository_trust.served_calls.unattested":
    "This computer refused a call from the cloud session: the service could not vouch for the call's sender under your organization's trusted-device policy.",
  "repository_trust.served_calls.unattested_untrusted_repo.not_marked":
    "This computer refused a call from the cloud session, because you have not yet said you trust what is attached to it. Ask Claude in that session to connect to this computer again. If you are then asked whether you trust what is attached, or to allow the folder again, a yes lets its calls through. If you are not asked, or your yes changes nothing, start a new session with no repository and none of your files.",
  "repository_trust.served_calls.unattested_untrusted_repo":
    "This computer refused a call from the cloud session: the session's attached repositories were not marked trusted. Answer the session's trust question to let its calls through.",
  "forwarding_off.reason.disabled_switch_off":
    "running tools there is not turned on for this session's cloud environment",
  "forwarding_off.reason.disabled_flag_off": "running tools there is not enabled for this account",
  "forwarding_off.reason.disabled_device_policy":
    "this session cannot confirm that it is limited to trusted devices",
  "forwarding_off.reason.not_ready":
    "it has not been able to check whether running tools there is enabled for this account",
  "forwarding_off.retracted":
    "Correction: this session now offers device tools that act on the user's computer, so the earlier note that it cannot run tools there no longer holds for them. When the user asks for something on their computer, use those tools.",
  forwarding_off(e) {
    return `The user's computer has connected to this cloud session, but this session cannot run tools on it, because ${e}. Do the work in this session's own cloud environment. When the user asks for something on their computer, tell them plainly that this session cannot reach it and why, and that you are working in the cloud environment instead. Do not describe this environment as their computer. Do not retry or look for another route: a tool that only reports information about that computer cannot run anything on it, and if it says the computer is not connected or may be back in a few seconds, this is the cause and waiting will not change it.`;
  },
  forwarding_off_for_now(e) {
    return `The user's computer has connected to this cloud session, but this session cannot run tools on it yet, because ${e}. If that changes, the computer's tools are listed for you. Until then, do the work in this session's own cloud environment and do not describe this environment as their computer. When the user asks for something on their computer, tell them plainly that this session cannot reach it yet and why, that there is nothing to change on their computer, and that a new session may help if it stays this way.`;
  },
  "serving_off.computer_too_old":
    "Local tools are off: Claude on this computer is too old for this cloud session. Update the Claude app or Claude Code, then open this session again.",
  "serving_off.session_too_old":
    "Local tools are off: this cloud session's Claude Code is too old for this computer. Start a new session.",
  announce_unverified(e) {
    return `The cloud session did not accept the device proof on this machine's requests, so commands meant for this machine are not routed here and the session uses its own environment instead \u2014 ${e}.`;
  },
};
var Gsa = "confirm_repository_trust",
  wrt = "request_computer_folder",
  tn = "request_browser",
  brt = "list_computer_folders";
function Se(e, n) {
  return e === `mcp__${td}__${n}`;
}
function vSt(e) {
  return Se(e, Gsa);
}
function use(e) {
  return Se(e, wrt);
}
function st(e) {
  return Se(e, tn);
}
function zsa(e) {
  return Se(e, brt);
}
function DBr(e) {
  return {
    subtype: e.subtype,
    tool_name: e.tool_name,
    input: e.input,
    tool_use_id: e.tool_use_id,
    ...(e.mcp_server !== void 0 && { mcp_server: e.mcp_server }),
    ...(e.title !== void 0 && { title: e.title }),
    ...(e.display_name !== void 0 && { display_name: e.display_name }),
    ...(e.description !== void 0 && { description: e.description }),
    ...(e.agent_id !== void 0 && { agent_id: e.agent_id }),
    suppress_always_allow_rule: !0,
    default_to_no: !0,
    requires_user_interaction: !0,
  };
}
function LBr(e) {
  return (
    Object.keys(e).length === 3 &&
    ["environment_id", "computer_name", "folder"].every((r) => {
      let g = e[r];
      return typeof g === "string" && g.trim() !== "";
    })
  );
}
function HBr(e) {
  return {
    subtype: e.subtype,
    tool_name: e.tool_name,
    input: e.input,
    tool_use_id: e.tool_use_id,
    ...(e.mcp_server !== void 0 && { mcp_server: e.mcp_server }),
    ...(e.agent_id !== void 0 && { agent_id: e.agent_id }),
    ...(e.server_prompt !== void 0 && { server_prompt: e.server_prompt }),
    ...(e.computer_folder !== void 0 && { computer_folder: e.computer_folder }),
    default_to_no: !0,
    suppress_always_allow_rule: !0,
    requires_user_interaction: !0,
  };
}
function s6l(e, n) {
  let r = e.path
    .split(/[\\/]+/)
    .filter(Boolean)
    .at(-1);
  return (
    typeof n.computer_name === "string" &&
    typeof n.folder === "string" &&
    typeof n.environment_id === "string" &&
    n.computer_name === e.computer_name &&
    r !== void 0 &&
    r === n.folder
  );
}
var nn = "config:repo-trusted",
  rn = "config:no-git-repo",
  on = "config:repo-trust-declined";
function sn(e) {
  let n = new Set(Array.isArray(e) ? e.filter((r) => typeof r === "string") : []);
  if (n.has(nn)) return "trusted";
  if (n.has(rn)) return "no_repository";
  return n.has(on) ? "declined" : "not_marked";
}
function i6l(e, n) {
  return sn(e.tags);
}
function Ksa(e) {
  return e === "not_marked" || e === "declined" || e === "nothing_to_mark";
}
function NBr(e, n) {
  return (e === "not_marked" || e === "nothing_to_mark") && !n ? void 0 : e;
}
function a6l(e) {
  return e === "nothing_to_mark" ? void 0 : e;
}
function l6l(e) {
  return fd[`repository_trust.state.${e}`];
}
var an = new RegExp(
  `^(?:<tool_use_error>)?\\s*(${wrt}|${brt}): \\[(?:repository_trust_(required|declined|unavailable)|session_(not_elevated))\\]`,
);
function un(e) {
  return e === "required" || e === "declined" || e === "unavailable" || e === "not_elevated";
}
function d6l(e, n) {
  let r = use(e) ? wrt : zsa(e) ? brt : void 0;
  if (r === void 0) return;
  let g = Array.isArray(n) ? n[0] : n,
    h =
      typeof g === "string"
        ? g
        : typeof g === "object" && g !== null && "text" in g && typeof g.text === "string"
          ? g.text
          : "",
    _ = an.exec(h);
  if (_ === null || _[1] !== r) return;
  let v = _[2] ?? _[3];
  return un(v) ? v : void 0;
}
var DBo = "served-calls-unattested",
  c6l = "served-calls-unattested-untrusted-repo",
  Czs = "served-calls-unvouched-in-vm",
  dn = 30000;
function u6l({ read: e, initial: n, now: r = Date.now }) {
  let g,
    h,
    _,
    v,
    R,
    P = ze(),
    E = (C) => {
      let N = C.then(
        (B) => {
          if (((_ = h = r()), B !== g)) (g = B), P.emit();
        },
        () => {
          _ = r();
        },
      )
        .catch(() => {})
        .then(() => {
          if (v === N) v = void 0;
          return g;
        });
      return ((v = N), N);
    },
    L = () => E(Promise.resolve().then(e));
  if (n !== void 0) E(n);
  return {
    current: () => g,
    held: () => (g === void 0 || h === void 0 ? void 0 : { state: g, ageMs: r() - h }),
    refresh: (C) => {
      if (v !== void 0) {
        if (C?.force !== !0) return v;
        return ((R ??= v.then(() => ((R = void 0), L()))), R);
      }
      if (C?.force !== !0 && _ !== void 0 && r() - _ < dn) return Promise.resolve(g);
      return L();
    },
    onChanged: (C) => P.subscribe(C),
  };
}
var ln = [
  "android",
  "ios",
  "desktop_app",
  "web_claude_ai",
  "claude_in_slack",
  "claude-in-slack",
  "claude_code_cli",
  "claude_code_vscode",
  "claude_code_remote",
  "claude_code_sdk",
  "claude_code_mcp",
  "claude_code_github_action",
  "claude_code_local_agent",
  "unknown",
  "scheduled_trigger",
  "force_run_trigger",
  "fire_routine",
  "github_webhook_trigger",
  "pr_steward",
  "claude-in-teams",
];
function iK(e) {
  let n = ln.find((r) => r === e);
  return me(n) ?? w("other");
}
var at = new Map([
    ["ios", "iOS app"],
    ["android", "Android app"],
    ["desktop_app", "desktop app"],
    ["web_claude_ai", "website"],
  ]),
  Rzs = new W(() => ({ app: void 0 }));
function FBr(e, n) {
  if (n !== void 0 && at.has(n)) Rzs.of(e.host).app = n;
}
function xzs() {
  return hZn() && S("tengu_rosy_llama", !1);
}
function Pzs(e, n, r) {
  if (!n.map(ba).some(st)) return [];
  let g = Rzs.of(e.host).app,
    h = g === void 0 ? void 0 : at.get(g);
  if (g === void 0 || h === void 0) return [];
  let _ = r.flatMap((v) =>
    v.type === "attachment" && v.attachment.type === "claude_app_notice" ? [v.attachment.app] : [],
  );
  if (g === _.at(-1)) return [];
  return (
    c("claude_app_notice", { messageClientPlatform: iK(g), count: _.length + 1 }),
    [
      {
        type: "claude_app_notice",
        lines: [`The user's latest message came from the Claude ${h}.`],
        app: g,
      },
    ]
  );
}
async function cn(e) {
  let n = (g, h) => (t(`[plugins-scope] ${g}: ${h}`), g);
  if (!Hv("allow_plugin_skill_search")) return n("send", "policy refuses the plugin routes");
  if (!Un()) return n("send", "not a first-party provider session");
  if (gt()) return n("send", "essential traffic only");
  if (Df()) return n("send", "CCR session token");
  try {
    await bc({ credentials: e });
  } catch (g) {
    t(`[plugins-scope] pre-check token freshen failed: ${d(g)}`);
  }
  let r = fo();
  if (!r?.accessToken) return n("send", "no claude.ai token");
  if (r.scopes?.includes(tqe)) return n("send", "token carries user:plugins");
  if (!r.refreshToken) return n("send", "host-injected token, scopes unknown here");
  if (r.clientId) return n("send", "third-party OAuth client");
  return n("skip_no_scope", "login token lacks user:plugins until its next refresh");
}
var fn = 1e4;
async function Srt(e, n, r = fn) {
  if (e?.aborted) return "send";
  let g = cn(n).catch((_) => (t(`[plugins-scope] unexpected gate error: ${d(_)}`), "send")),
    h;
  if (!e) h = await ue(g, r);
  else {
    let _,
      v = new Promise((R) => {
        (_ = () => R(void 0)), e.addEventListener("abort", _, { once: !0 });
      });
    try {
      h = await ue(Promise.race([g, v]), r);
    } finally {
      e.removeEventListener("abort", _);
    }
  }
  return h ?? "send";
}
import { createWriteStream as Mn } from "fs";
import { open as Nn, rm as Tt, writeFile as Dn } from "fs/promises";
import { Transform as In } from "stream";
import { pipeline as zn } from "stream/promises";
import { basename as ut, dirname as Be, join as lt, resolve as pn } from "path";
var mn = 2097152,
  ct = async (e = wc()) =>
    (await de(pn(e), e, void 0)) === "directory"
      ? lt(e, L$t)
      : Promise.reject(Error("the plugins folder is not a plain folder"));
async function ft(e = []) {
  let n = re(),
    r = Be(await ct()),
    g = await n.realpath(Be(r)).catch(() => Be(r)),
    h = lt(g, ut(r), L$t),
    _ = await e_(h, [h], { leaf: "replace" }),
    v = _.heldDirectory?.at,
    R = async (L, C) => {
      await _.recheckBeforeWrite(), await (v ? v.rename(ut(L), L$t) : n.rename(L, C));
    },
    P = async () => {
      await _.recheckBeforeWrite(), await (v ? v.unlink(L$t) : n.rm(_.ioPath, { force: !0 }));
    },
    E = async () =>
      ox(_.ioPath, y(e), {
        mode: 384,
        refuseLinks: !0,
        renameFn: (...L) => R(...L).finally(() => _.recheckBeforeWrite()),
      });
  return {
    write: () =>
      E().catch((L) =>
        ["ELOOP", "EMLINK"].includes(b(L) ?? "") ? P().then(E) : Promise.reject(L),
      ),
    remove: P,
    close: () => _.close().catch(() => {}),
  };
}
var gn = f(() => I(u({ jws: o(), attested: ce() }))),
  hn = f(() => u({ plugins: I(u({ content_digest: o(), installation_preference: o() })) }));
async function pt(e) {
  if (
    (await re().mkdir(wc()),
    await ft(e)
      .then((n) => n.write().finally(n.close))
      .catch(() => void (Z().signedPages = e)),
    BGe({ whenUnreadable: !1 }))
  )
    await RBr();
}
async function RBr() {
  await ft()
    .then((e) => e.remove().finally(e.close))
    .catch(() => {}),
    (Z().signedPages = []);
}
var MBo = () => _n().catch((e) => (i(e), !1));
async function _n() {
  let e = LYe();
  if (e.length === 0) return !1;
  let n = await ct().catch(() => {
      return;
    }),
    r = await j3e(L$t, mn, "cache");
  if (BGe()) return !1;
  let { signedPages: g, storedPageReads: h } = Z(),
    v = gn().safeParse(r.state === "read" && r.json).data ?? [];
  return (
    h.add(v),
    [n === void 0 && !h.has(g) && g.some((P) => oAt(mt(P, e)) !== "stale") ? [] : v, g].some((P) =>
      yn(P, e),
    )
  );
}
function mt({ jws: e, attested: n }, r) {
  try {
    return aWt({
      kind: "org-plugins",
      cachePath: L$t,
      live: { jws: e },
      body: n,
      bodySha: xW(n),
      account: void 0,
      pinnedOrgs: r,
      nowMs: Date.now(),
      roots: eX(),
    });
  } catch {
    return { trusted: !1, reason: "error" };
  }
}
function yn(e, n) {
  let r = Z(),
    g = !1;
  r.signedDigests.clear();
  for (let h of e) {
    let _ = hn().safeParse(h.attested);
    if (!_.success) continue;
    let v = mt(h, n),
      R = v.trusted && v.principal.orgUuid;
    if (!R) continue;
    (g = !0), (r.signedPages = e);
    for (let P of _.data.plugins)
      if (P.installation_preference === "required") r.signedDigests.set(P.content_digest, R);
  }
  return g;
}
function kzs(e, n) {
  if (!n.ok)
    return n.reason === "no-auth"
      ? { success: !1, error: n.detail, kind: "no_auth" }
      : { success: !1, error: n.reason, kind: "gated" };
  let r = PBr().safeParse(n.data);
  if (r.success) {
    let g = r.data.error.type ?? "error_envelope_no_type";
    J("warn", e === "skills" ? "skills_sync_list_error" : "plugins_sync_list_error", {
      serverError: g,
      status: n.status,
    });
    let h = Ezs(r.data.error);
    return {
      success: !1,
      error: g,
      kind: "server_error",
      status: n.status,
      ...(h !== void 0 && { sandboxRefusal: h }),
    };
  }
  return (
    J("warn", e === "skills" ? "skills_sync_list_malformed" : "plugins_sync_list_malformed"),
    { success: !1, error: `malformed list-${e} response`, kind: "malformed" }
  );
}
function vzs(e) {
  let { kind: n, message: r } = oa(e),
    g = R1(b(e));
  return { success: !1, error: r, kind: n, ...(g !== void 0 && { errno: g }) };
}
function gbe(e) {
  return e.kind === "server_error" && e.status === 404 && e.error === "not_found_error";
}
function kSt(e) {
  return e.status === 403 || e.kind === "no_scope" || gbe(e);
}
function Bsa(e) {
  switch (e.kind) {
    case "timeout":
    case "network":
    case "http":
    case "malformed":
      return !0;
    case "server_error":
      return e.status === void 0 || e.status === 408 || (e.status >= 500 && e.status !== 529);
    default:
      return !1;
  }
}
function xBr(e) {
  return e.kind !== "no_auth" && !Bsa(e);
}
function X0t(e) {
  return {
    kind: p(e.kind),
    ...(e.status !== void 0 && { status: e.status }),
    ...(e.errno !== void 0 && { errno: e.errno }),
  };
}
var PBr = f(() =>
  qt({
    error: qt({
      type: Re().optional(),
      message: Re()
        .nullish()
        .catch(void 0),
      details: qt({
        error_code: Re().optional(),
        error_visibility: Re()
          .optional()
          .catch(void 0),
      })
        .nullish()
        .catch(void 0),
    }),
  }),
);
function OBr(e) {
  try {
    let n = PBr().safeParse(te(e.toString("utf8", 0, 2048)));
    if (n.success) return (Ezs(n.data.error), n.data.error.type ?? "error_envelope_no_type");
  } catch {}
  return "non_json_body";
}
var ht = "account-skills-refused-in-sandbox",
  Sn =
    "Couldn't load skills and plugins from your claude.ai account, so they may be missing from this session. Nothing in your account was changed. This session runs in a sandbox with restricted network access and is signed in with a token that isn't its own. If you supplied that token, remove it so the session uses its own sign-in. Otherwise, run Claude Code outside the sandbox or in one with unrestricted network access.";
function Ezs(e) {
  if (e.details?.error_code !== "sandbox_egress_restricted") return;
  let n =
    (e.details.error_visibility === "user_facing" &&
      e.message &&
      da(e.message, { maxCodeUnits: 500 })) ||
    Sn;
  try {
    let r = _qe();
    if (!r.has(ht)) {
      if (
        (r.add(ht),
        t(n, { level: "warn" }),
        l("tengu_account_skills_refused_in_sandbox", {}),
        Js({
          type: "system",
          subtype: "informational",
          content: n,
          level: "warning",
          tag: "account_skills_refused_in_sandbox",
        }),
        gR() === "text" && s.CLAUDE_CODE_SESSION_KIND !== "bg")
      )
        zb(`${n}
`);
    }
  } catch (r) {
    i(Error("Failed to send the sandbox refusal notice", { cause: r }));
  }
  return n;
}
var _t = 100,
  je = "/api/oauth/organizations/:orgUUID/plugins/list-plugins?enabled_only=true&compact=true",
  yt = "&include_component_details=true&include_hooks=true&include_plugin_json_names=true";
function be(e, n) {
  return `${e}&limit=100&offset=${n * 100}`;
}
var jo = be(
  "/api/oauth/organizations/:orgUUID/plugins/list-plugins?enabled_only=true&compact=true&include_component_details=true&include_hooks=true&include_plugin_json_names=true",
  0,
);
function kt() {
  let e = ["agent", "if_pattern", "http"],
    n = S("tengu_woven_ladder", e);
  return new Set(Array.isArray(n) ? n : e);
}
var vn = "mcp_tool_on_connector";
function Tn(e) {
  return e.has("module") || e.has("hooks_beside_module");
}
function He(e, n = kt()) {
  return xva(e) || n.has("if_pattern");
}
var Pn = ["prompt", "agent", "http", "mcp_tool"],
  Rn = f(() =>
    u({
      type: x("command"),
      command: o(),
      args: I(o()).nullish(),
      if: o().nullish(),
      shell: o().nullish(),
      timeout: T().nullish(),
      on_failure: j(["continue", "block"]).nullish().catch("block"),
      status_message: o().nullish(),
      once: M().nullish(),
      async: M().nullish(),
      async_rewake: M().nullish(),
      rewake_message: o().nullish(),
      rewake_summary: o().nullish(),
    }),
  ),
  En = f(() =>
    u({
      type: x("prompt"),
      prompt: o(),
      if: o().nullish(),
      timeout: T().nullish(),
      model: o().nullish(),
      continue_on_block: M().nullish(),
      status_message: o().nullish(),
      once: M().nullish(),
    }),
  ),
  An = f(() =>
    u({
      type: x("agent"),
      prompt: o(),
      if: o().nullish(),
      timeout: T().positive().nullish(),
      model: o().nullish(),
      status_message: o().nullish(),
      once: M().nullish(),
    }),
  ),
  Ln = f(() =>
    u({
      type: x("http"),
      url: o().url(),
      if: o().nullish(),
      timeout: T().positive().nullish(),
      on_failure: j(["continue", "block"]).nullish().catch("block"),
      headers: Te(o(), o()).nullish(),
      allowed_env_vars: I(o()).nullish(),
      status_message: o().nullish(),
      once: M().nullish(),
    }),
  ),
  Cn = f(() =>
    u({
      type: x("mcp_tool"),
      server: o(),
      tool: o(),
      input: Te(o(), ce()).nullish(),
      if: o().nullish(),
      timeout: T().positive().nullish(),
      on_failure: ce().optional(),
      status_message: o().nullish(),
      once: M().nullish(),
    }),
  ),
  wt = /^plugin:[^:]+:./,
  xn = f(() => I(u({ event: o(), matchers: I(u({ matcher: o().nullish(), hooks: I(ce()) })) })));
function St(e, n = !1) {
  let r = kt();
  if (!Array.isArray(e.hook_modules) || (e.hook_modules.length > 0 && !n && !Tn(r))) return;
  let g = xn().safeParse(e.hooks === null ? [] : e.hooks);
  if (!g.success) return;
  let h = {},
    _ = {},
    v = {},
    R = 0,
    P = 0,
    E = !1,
    L = new Set(),
    C = !1,
    N = Lc;
  for (let { event: Q, matchers: oe } of g.data) {
    if (!N.includes(Q)) {
      P += oe.reduce((H, Pe) => H + Pe.hooks.length, 0);
      continue;
    }
    for (let { matcher: H, hooks: Pe } of oe) {
      let Ee = [],
        Ae = [],
        Ge = Pe.flatMap((V) => {
          let Ve = En().safeParse(V);
          if (Ve.success) {
            L.add("prompt");
            let { continue_on_block: U, status_message: K, ...Y } = Ve.data;
            if (!He({ if: Y.if ?? void 0 }, r)) return ((E = !0), []);
            return [io({ ...Y, continueOnBlock: U, statusMessage: K }, (ee) => ee != null)];
          }
          let Le = r.has("agent") ? An().safeParse(V) : void 0;
          if (Le?.success && He({ if: Le.data.if ?? void 0 }, r)) {
            L.add("agent");
            let { status_message: U, ...K } = Le.data;
            return [io({ ...K, statusMessage: U }, (Y) => Y != null)];
          }
          let Ye = r.has("http") ? Ln().safeParse(V) : void 0;
          if (Ye?.success) {
            L.add("http");
            let { on_failure: U, allowed_env_vars: K, status_message: Y, ...ee } = Ye.data;
            return [
              io({ ...ee, onFailure: U, allowedEnvVars: K, statusMessage: Y }, (Ce) => Ce != null),
            ];
          }
          let se = Cn().safeParse(V);
          if (se.success && wt.test(se.data.server)) {
            let U = R++ >= Gxn;
            (E ||= U), L.add("mcp_tool");
            let { on_failure: K, status_message: Y, ...ee } = se.data;
            return (
              (U ? Ae : Ee).push({
                ...io({ ...ee, statusMessage: Y }, (Ce) => Ce != null),
                ...(K !== void 0 && { onFailure: K }),
              }),
              []
            );
          }
          if (se.success && r.has(vn) && He({ if: se.data.if ?? void 0 }, r)) {
            L.add("mcp_tool"), (C = !0);
            let { on_failure: U, status_message: K, ...Y } = se.data;
            return [
              {
                ...io({ ...Y, statusMessage: K }, (ee) => ee != null),
                ...(U !== void 0 && { onFailure: U }),
              },
            ];
          }
          let qe = Rn().safeParse(V);
          if (!qe.success) {
            E = !0;
            let U = k(V) ? Pn.find((K) => K === V.type) : void 0;
            if (U !== void 0) L.add(U);
            return (
              (C ||=
                U === "mcp_tool" && k(V) && typeof V.server === "string" && !wt.test(V.server)),
              []
            );
          }
          let D = qe.data;
          return [
            {
              type: "command",
              command: D.command,
              ...(D.args != null && { args: D.args }),
              ...(D.if != null && { if: D.if }),
              ...(D.shell != null && { shell: D.shell }),
              ...(D.timeout != null && { timeout: D.timeout }),
              ...(D.on_failure != null && { onFailure: D.on_failure }),
              ...(D.status_message != null && { statusMessage: D.status_message }),
              ...(D.once != null && { once: D.once }),
              ...(D.async != null && { async: D.async }),
              ...(D.async_rewake != null && { asyncRewake: D.async_rewake }),
              ...(D.rewake_message != null && { rewakeMessage: D.rewake_message }),
              ...(D.rewake_summary != null && { rewakeSummary: D.rewake_summary }),
            },
          ];
        });
      if (Ge.length > 0) (h[Q] ??= []).push({ ...(H != null && { matcher: H }), hooks: Ge });
      if (Ee.length > 0) (_[Q] ??= []).push({ ...(H != null && { matcher: H }), hooks: Ee });
      if (Ae.length > 0) (v[Q] ??= []).push({ ...(H != null && { matcher: H }), hooks: Ae });
    }
  }
  let B = nX().safeParse(h),
    O = nX().safeParse(_),
    z = r.has("mcp_tool");
  if (!B.success || (!O.success && z)) return;
  let X = {
    hooks: qn(B.data, (Q) =>
      Q?.map((oe) => ({
        ...oe,
        hooks: oe.hooks.map((H) => (H.type === "mcp_tool" ? { ...H, [Ava]: !0 } : H)),
      })),
    ),
    unknownEvents: P,
    ...(C ? { hasMcpToolHookOnOtherServer: !0 } : void 0),
    ...(R > 0 &&
      O.success && {
        ...(z && { notConnected: O.data }),
        onPluginServers: {
          hooks: O.data,
          isWhole: !E,
          ...(R > Gxn && { pastBound: nX().safeParse(v).data }),
        },
      }),
    ...(e.hook_modules.length > 0 && { hasModule: !0 }),
  };
  if (E || (R > 0 && !z)) return { ...X, hasOtherKinds: !0, otherKinds: [...L] };
  return L.size > 0 ? { ...X, otherKinds: [...L] } : X;
}
function bt(e, { components: n = !1 } = {}) {
  let r = sXs(e.installation_preference),
    g = iXs(e.marketplace_kind),
    h = n ? Fn().safeParse(e.upstream).data : void 0;
  return {
    pluginId: e.id,
    name: e.name,
    description: e.description ?? "",
    version: e.version ?? null,
    updatedAt: e.updated_at ?? null,
    ...(typeof e.marketplace_name === "string" &&
      e.marketplace_name && { marketplaceName: e.marketplace_name }),
    ...(r && { installationPreference: r }),
    ...(g && { marketplaceKind: g }),
    ...(typeof e.presents_as === "string" && e.presents_as && { presentsAs: e.presents_as }),
    ...(n &&
      Array.isArray(e.components) && {
        components: e.components.flatMap((_) => {
          let v = On().safeParse(_);
          if (!v.success) return [];
          let { type: R, name: P, description: E, origin: L } = v.data;
          return [
            {
              type: R,
              name: P,
              ...(E != null && { description: E }),
              ...(R === "mcp_server" && L && { isRemote: !0 }),
            },
          ];
        }),
      }),
    ...(n &&
      typeof e.plugin_json_name === "string" &&
      e.plugin_json_name && { pluginJsonName: e.plugin_json_name }),
    ...(n &&
      typeof e.authored_version === "string" &&
      e.authored_version && { authoredVersion: e.authored_version }),
    ...(h && { upstream: { repoUrl: h.repo_url, pluginPath: h.plugin_path } }),
  };
}
var On = f(() =>
    u({
      type: o(),
      name: o(),
      description: o().nullish(),
      origin: o()
        .nullish()
        .catch(void 0),
    }),
  ),
  Fn = f(() => u({ repo_url: o().min(1), plugin_path: o().min(1) }));
function vt(e) {
  return e.enabled !== !1;
}
function $e(e, n) {
  return Array.isArray(e.withheld_from_applications) && e.withheld_from_applications.includes(n);
}
var IBr = 60000;
function MBr(e) {
  return e
    .map((n) => y([n.pluginId, n.name, n.version, n.updatedAt]))
    .toSorted()
    .join(`
`);
}
var Et = 1e4,
  We = 60000,
  At = 500,
  ge = 20,
  r6l = _t * ge,
  Ke = u_e;
function Bn() {
  return s.CLAUDE_CODE_SYNC_PLUGINS_DOWNLOAD_STALL_MS ?? We;
}
var jn = "&wrapped_skills_as_plugins=true",
  ve = "&installation_preference=required";
async function Hn(e) {
  let n = await e();
  if (n.ok) return n;
  return (await G(At), e());
}
async function S7t(e = {}) {
  let r =
      !(e.relay || e.earlyAnswer || e.requiredAlone) && Fst()
        ? import.meta.require("/$bunfs/root/chunk-p3whb80s.js")
        : void 0,
    g = r?.organizationAsLaunched(),
    h = await $n(
      `${je}${e.componentDetails === !0 ? yt : ""}${e.convertedSkillsAsPlugins === !0 ? jn : ""}${e.requiredAlone === !0 ? ve : ""}`,
      g === void 0 ? e : { ...e, isAsLaunched: () => r?.organizationAsLaunched() === g },
    );
  if (g !== void 0 && (h.success ? h.isSentAsLaunched && !h.degraded : gbe(h)))
    r?.noteOrganizationInstalls(g, h.success ? h.rows : []);
  return h.success
    ? {
        success: !0,
        plugins: h.rows.map((_) => bt(_, { components: e.componentDetails === !0 })),
        ...(h.degraded && { degraded: h.degraded }),
        ...(h.convertedSkillsAsPlugins && { convertedSkillsAsPlugins: h.convertedSkillsAsPlugins }),
        ...(e.componentDetails === !0 &&
          !Tzs() && {
            hooks: new Map(
              h.rows.flatMap((_) => {
                let v = Kn(_) ? void 0 : St(_);
                return v === void 0 ? [] : [[_.id, v]];
              }),
            ),
          }),
      }
    : h;
}
async function $n(...[e, n]) {
  if (!F().pluginsSync.requiredAlone && !sHt()) return Pt(e, n);
  let r = await Pt(e.includes(ve) ? e : `${e}${ve}`, n);
  return r.success
    ? { ...r, rows: r.rows.filter((g) => g.installation_preference === "required") }
    : r;
}
async function Pt(e, n) {
  if ((n.relay ? "send" : await Srt(n.signal, n.credentials)) === "skip_no_scope")
    return {
      success: !1,
      error: "claude.ai login lacks the user:plugins scope in this session",
      kind: "no_scope",
    };
  let g = await Rt(e, n);
  if (g.success || g.status === 403 || g.kind === "page_cap") return g;
  await G(At);
  let h = await Rt(e, n);
  return !h.success && gbe(h) && !gbe(g) ? { success: !1, error: h.error, kind: h.kind } : h;
}
async function Rt(e, n) {
  let r = [],
    g = 0,
    h = 0,
    _ = !1,
    v = !0,
    { isAsLaunched: R } = n,
    P = R !== void 0;
  try {
    for (let E = 0; E < ge; E++) {
      let L = n.relay
        ? { ok: !0, status: 200, data: n.relay.listing }
        : await Qt.get(be(e, E), {
            auth: "teleport-org",
            proxyOptionsFor: FT,
            isBackground: n.isBackground,
            timeout: Et,
            credentials: n.credentials,
            earlyAnswer: n.earlyAnswer,
            ...(R && { reportSentAuth: !0, proxyOptionsFor: (...O) => ((P &&= R()), FT(...O)) }),
          });
      if (!L.ok || !Array.isArray(L.data?.plugins)) {
        let O = kzs("plugins", L);
        return E > 0 && gbe(O) ? { success: !1, error: O.error, kind: O.kind } : O;
      }
      let C = L.data.plugins.filter(vt),
        N = C.filter((O) => !($e(O, "claude-code") && (HH() || Vss()))),
        B = N.filter((O) => !($e(O, "non-chat-sessions") && Jxd()));
      if (
        ((g += C.length - N.length),
        (h += N.length - B.length),
        r.push(...B),
        (_ ||= L.data.degraded === !0),
        (v &&= L.data.converted_skills_as_plugins === !0),
        (P &&=
          "sentAuthFingerprint" in L &&
          L.sentAuthFingerprint === N2e(`Bearer ${s.CLAUDE_CODE_OAUTH_TOKEN}`)),
        L.data.has_more !== !0)
      ) {
        if (g > 0) J("info", "plugins_sync_list_withheld_from_claude_code", { count: g });
        if (h > 0) J("info", "plugins_sync_list_withheld_outside_chats", { count: h });
        return {
          success: !0,
          rows: [
            ...r.filter((O) => O.installation_preference === "required"),
            ...r.filter((O) => O.installation_preference !== "required"),
          ],
          ...(_ && { degraded: _ }),
          ...(v && { convertedSkillsAsPlugins: v }),
          ...(P && { isSentAsLaunched: P }),
        };
      }
    }
    return (
      J("warn", "plugins_sync_list_page_cap", { pages: ge, collected: r.length }),
      { success: !1, error: `list-plugins page cap (${ge}) exceeded`, kind: "page_cap" }
    );
  } catch (E) {
    return vzs(E);
  }
}
function jsa(e) {
  Z().signedListTimer ??= setInterval(iJn, 3600000, e).unref();
}
async function iJn(e) {
  try {
    if (
      Ww() !== void 0 ||
      LYe().length === 0 ||
      Tzs() ||
      (await Srt(void 0, e)) === "skip_no_scope" ||
      BGe()
    )
      return;
    jsa(e);
    let n = [];
    for (let r = 0; r < ge; r++) {
      let g = await Qt.get(be(`${je}${ve}`, r), {
          auth: "teleport-org",
          proxyOptionsFor: FT,
          isBackground: !0,
          timeout: Et,
          credentials: e,
        }),
        h = g.ok ? iWt(g.response.headers) : void 0;
      if (!g.ok || h === void 0 || BGe()) return;
      if ((n.push({ jws: h, attested: g.data.attested }), g.data.has_more !== !0))
        return await pt(n);
    }
  } catch (n) {
    J("warn", "plugins_sync_signed_list_failed", { kind: oa(n).kind });
  }
}
function Tzs() {
  let e = nI("allow_account_plugins_sync"),
    n = e === "cache_miss" || e === "route_missing";
  return (Cte(), cee() || (e !== null && !(n && yHt())));
}
function Kn(e) {
  return e.enabled !== !0 || e.skills_display_degraded === !0;
}
function Wsa(e, n) {
  let r = [];
  if (n) r.push(`version=${encodeURIComponent(n)}`);
  if (s.CLAUDE_CODE_CCR_SURFACE === "tag")
    r.push("included_default_marketplaces=claude-tag-plugins");
  let g = r.length > 0 ? `?${r.join("&")}` : "";
  return `/api/oauth/organizations/:orgUUID/plugins/${encodeURIComponent(e)}/download${g}`;
}
async function Azs(e, n, r, g = {}) {
  if (g.relay) return g.relay.download({ id: e, version: r }, n);
  return Hn(() => Gn(e, n, r, g));
}
function Wn(e, n) {
  return Qt.get(e, {
    auth: "teleport-org",
    proxyOptionsFor: FT,
    isBackground: n.isBackground,
    timeout: We,
    responseType: "stream",
    credentials: n.credentials,
    signal: n.signal,
    ...(n.asSent && { headers: { "Accept-Encoding": "identity" }, decompress: !1 }),
  });
}
async function Gn(e, n, r, g) {
  let h = Wsa(e, r);
  if (s.CLAUDE_CODE_SYNC_PLUGINS_BUFFERED_DOWNLOAD) return Yn(h, n, g);
  let _ = 0,
    v = !1;
  try {
    let L = function () {
        (v = !0), E.destroy(Error("plugin download stream stalled"));
      },
      R = await Wn(h, g);
    if (!R.ok || !R.data) {
      let O = R.ok ? "empty_body" : R.reason;
      return (J("warn", "plugins_sync_download_not_ok", { reason: O }), { ok: !1, reason: O });
    }
    let P = setTimeout(L, Bn()),
      E = new In({
        transform(O, z, X) {
          if ((P.refresh(), (_ += O.length), _ > Ke))
            X(Error("plugin zip exceeds download byte cap"));
          else X(null, O);
        },
        flush(O) {
          clearTimeout(P), O();
        },
      });
    try {
      await zn(R.data, E, Mn(n));
    } finally {
      clearTimeout(P);
    }
    let C = Buffer.alloc(2048),
      N = await Nn(n, "r"),
      B;
    try {
      B = (await N.read(C, 0, C.length, 0)).bytesRead;
    } finally {
      await N.close();
    }
    if (B < 2 || C[0] !== 80 || C[1] !== 75) {
      await Tt(n, { force: !0 });
      let O = B === 0 ? "empty_body" : OBr(C.subarray(0, B));
      return (
        J("warn", "plugins_sync_download_not_zip", { serverError: O, bodyLen: _ }),
        { ok: !1, reason: O }
      );
    }
    return { ok: !0 };
  } catch (R) {
    await Tt(n, { force: !0 }).catch(() => {});
    let P = Vn(R),
      E = v ? "timeout" : _ > Ke ? "too_large" : P;
    return (J("warn", "plugins_sync_download_exception", { kind: E }), { ok: !1, reason: E });
  }
}
function Vn(e) {
  let n = it(it(e, "response"), "data");
  if (n !== null && typeof n === "object" && "destroy" in n && typeof n.destroy === "function")
    n.destroy();
  let r = e !== null && typeof e === "object" && "code" in e ? e.code : void 0;
  return r === "ECONNRESET" || r === "EPIPE" || r === "ETIMEDOUT" ? "network" : oa(e).kind;
}
async function Yn(e, n, r) {
  try {
    let g = await Qt.get(e, {
      auth: "teleport-org",
      proxyOptionsFor: FT,
      isBackground: r.isBackground,
      timeout: We,
      responseType: "arraybuffer",
      maxContentLength: Ke,
      credentials: r.credentials,
    });
    if (!g.ok || !g.data) {
      let _ = g.ok ? "empty_body" : g.reason;
      return (J("warn", "plugins_sync_download_not_ok", { reason: _ }), { ok: !1, reason: _ });
    }
    let h = Buffer.from(g.data);
    if (h.length < 2 || h[0] !== 80 || h[1] !== 75) {
      let _ = h.length === 0 ? "empty_body" : OBr(h);
      return (
        J("warn", "plugins_sync_download_not_zip", { serverError: _, bodyLen: h.length }),
        { ok: !1, reason: _ }
      );
    }
    return (await Dn(n, h), { ok: !0 });
  } catch (g) {
    let { kind: h } = oa(g);
    return (J("warn", "plugins_sync_download_exception", { kind: h }), { ok: !1, reason: h });
  }
}
var Jn = f(() => {
    let e = Re()
        .nullish()
        .transform((g) => g ?? ""),
      n = qt({
        id: e,
        name: e,
        description: e,
        version: e,
        directory: e,
        marketplace_name: Re()
          .nullish()
          .catch(void 0),
        is_official: la()
          .nullish()
          .catch(void 0),
      }).transform(({ marketplace_name: g, is_official: h, ..._ }) => ({
        ..._,
        ...(g && { marketplaceName: g }),
        ...(h === !0 && { isOfficial: !0 }),
      })),
      r = ms(n)
        .nullish()
        .transform((g) => g ?? []);
    return qt({ skills: r, plugins: r }).strict();
  }),
  Xn = 30000,
  Qn = 500;
class Ct {
  inflight = null;
  featureEventReported = new Set();
  startupResponse = null;
  fetch() {
    if (!this.inflight) {
      let e = Zn().finally(() => {
        if (this.inflight === e) this.inflight = null;
      });
      this.inflight = e;
    }
    return this.inflight;
  }
  discardInflight() {
    (this.inflight = null), (this.startupResponse = null);
  }
  async listEntries(e, { startup: n }) {
    let r = e === "skills" ? "sync_session_refs_skills" : "sync_session_refs_plugins",
      g = !this.featureEventReported.has(e);
    this.featureEventReported.add(e);
    let h = await (n ? (this.startupResponse ??= this.fetch()) : this.fetch());
    if (!h.ok) {
      if (
        (l(
          e === "skills"
            ? "tengu_skills_sync_manifest_failed"
            : "tengu_plugins_sync_manifest_failed",
          { unavailable: h.reason === "unavailable" },
        ),
        g)
      )
        m(r, h.reason);
      return { success: !1, error: `manifest ${h.reason}`, kind: "manifest" };
    }
    if (g) c(r);
    return { success: !0, entries: h[e] };
  }
}
var J0t = new Ue(() => new Ct());
async function Zn() {
  let e = await Lt();
  if (e.ok || e.reason === "no_auth" || e.reason === "gated") return e;
  return (await G(Qn), Lt());
}
async function Lt() {
  try {
    let e = await Qt.get("/worker/skill-manifest", {
      host: "ccr-session",
      auth: "session-jwt",
      proxyOptionsFor: FT,
      headers: { "anthropic-version": "2023-06-01" },
      timeout: Xn,
      validateStatus: () => !0,
    });
    if (!e.ok) {
      if (e.reason === "no-auth")
        return (J("warn", "session_refs_manifest_no_auth"), { ok: !1, reason: "no_auth" });
      return (
        J("warn", "session_refs_manifest_gated", { reason: e.reason }), { ok: !1, reason: "gated" }
      );
    }
    if (e.status === 503)
      return (J("warn", "session_refs_manifest_unavailable"), { ok: !1, reason: "unavailable" });
    if (e.status >= 300)
      return (
        J("warn", "session_refs_manifest_http_error", { status: e.status }),
        { ok: !1, reason: "http_error" }
      );
    let n = Jn().safeParse(e.data);
    if (!n.success)
      return (J("warn", "session_refs_manifest_malformed"), { ok: !1, reason: "malformed" });
    return {
      ok: !0,
      skills: n.data.skills.filter((r) => r.id),
      plugins: n.data.plugins.filter((r) => r.id),
    };
  } catch (e) {
    let { kind: n } = oa(e);
    return (
      J("warn", "session_refs_manifest_exception", { kind: n }), { ok: !1, reason: "transport" }
    );
  }
}
class xt {
  reader = void 0;
  register(e) {
    this.reader = e;
  }
  async read(e) {
    return (await this.reader?.(e)) ?? [];
  }
}
var $Br = new xt();
export {
  bzs,
  _rt,
  Che,
  jJ,
  Nsa,
  sGe,
  kBr,
  vBr,
  EBr,
  t6l,
  pTn,
  oJn,
  TBr,
  Fsa,
  IBo,
  rJn,
  sJn,
  n6l,
  o6l,
  SSt,
  wSt,
  ABr,
  mTn,
  $sa,
  Usa,
  CBr,
  uj,
  bSt,
  Srt,
  RBr,
  MBo,
  kzs,
  vzs,
  gbe,
  kSt,
  Bsa,
  xBr,
  X0t,
  PBr,
  OBr,
  Ezs,
  IBr,
  MBr,
  r6l,
  S7t,
  jsa,
  iJn,
  Tzs,
  Wsa,
  Azs,
  J0t,
  fd,
  Gsa,
  wrt,
  brt,
  vSt,
  use,
  zsa,
  DBr,
  LBr,
  HBr,
  s6l,
  i6l,
  Ksa,
  NBr,
  a6l,
  l6l,
  d6l,
  DBo,
  c6l,
  Czs,
  u6l,
  iK,
  Rzs,
  FBr,
  xzs,
  Pzs,
  $Br,
};
