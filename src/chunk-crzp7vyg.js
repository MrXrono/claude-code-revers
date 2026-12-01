// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { TMe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { t, y, te, _U, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { kM, qss } from "/$bunfs/root/chunk-16659z4r.js";
import { ir } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Uu } from "/$bunfs/root/chunk-0pz3wppe.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { uss, Ian, fss, Fer, tm, Tpo, pss, gJe, UD, e_ } from "/$bunfs/root/chunk-fec5znh0.js";
import { Hui, DH, gU, Pa, RV } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { o, ce, x, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { BEe, jm, QR } from "/$bunfs/root/chunk-92yg74mg.js";
import { A0n, Az, En, HS, D0n, L0n } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Fad, Uad } from "/$bunfs/root/chunk-n8pccja5.js";
import { os, P8e, HPn, Vno, bba } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { qy } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { yF, CE } from "/$bunfs/root/chunk-7jg200t7.js";
import { join as $e } from "path";
import { randomBytes as me } from "crypto";
import { constants as pe } from "fs";
import {
  lstat as Y,
  open as ke,
  readdir as be,
  realpath as Ie,
  stat as _e,
  unlink as Se,
} from "fs/promises";
import { homedir as De } from "os";
import { basename as we, dirname as P, join as D } from "path";
function vde(e) {
  return (e.startsWith("\uFEFF") ? e.slice(1) : e).replaceAll(
    `\r
`,
    `
`,
  );
}
var KUs = 1,
  Re = 64,
  Fe = 1048576,
  VUs = ".proposed-",
  Oe = /^[0-9a-f]{8}$/,
  xe = 900000,
  Ne = {
    userSettings: "user_settings",
    projectSettings: "project_settings",
    localSettings: "local_settings",
    flagSettings: "policy_settings",
    policySettings: "policy_settings",
  },
  We = f(() =>
    u({
      id: o().min(1),
      path: o().min(1),
      resolvedPath: o().min(1),
      baseSha256: o().nullable(),
      proposedSha256: o(),
      proposedContent: o(),
      stagedAt: o(),
      by: u({ tool: j(["Write", "Edit"]), origin: j(["local", "served"]), sessionId: o() }),
    }),
  ),
  Ae = f(() => u({ version: x(KUs), entries: I(We()) }));
function QHo() {
  return D(De(), ".claude", "state", "settings-review.json");
}
var le = ["policySettings", "flagSettings", ...Uu];
function z(e) {
  let n = os(e);
  return le.find((r) => {
    let s = En(r);
    return s !== void 0 && os(s) === n;
  });
}
async function ye(e) {
  let n;
  try {
    n = await R(e);
  } catch {
    return z(e);
  }
  return X(e, n);
}
async function X(e, n) {
  let r = z(e);
  if (r !== void 0) return r;
  let s = os(n);
  for (let a of le) {
    let g = En(a);
    if (g === void 0) continue;
    try {
      if (os(await R(g)) === s) return a;
    } catch {}
  }
  return;
}
function he(e) {
  let n = e.content.startsWith("\uFEFF");
  return {
    text: n ? e.content.slice(1) : e.content,
    encoding: e.encoding,
    bom: n,
    lineEndings: e.lineEndings,
  };
}
function K(e) {
  return {
    readStore: async () => {
      try {
        return await Xn().read(QHo());
      } catch (n) {
        if (q(n)) return;
        throw n;
      }
    },
    writeStore: async (n) => {
      let r = QHo();
      await Xn().mkdir(P(r), 448), await Xn().atomicWrite(r, n, 384);
    },
    deleteStore: async () => {
      try {
        await Xn().delete(QHo());
      } catch (n) {
        if (!q(n)) throw n;
      }
    },
    readTarget: async (n) => {
      try {
        return he(await CE(await ve(n), jm)).text;
      } catch (r) {
        if (q(r)) return null;
        throw r;
      }
    },
    writeTarget: async ({
      path: n,
      resolvedPath: r,
      baseSha256: s,
      content: a,
      blockedOnceWritten: g,
    }) => {
      let h = await X(n, r),
        S = h === void 0 ? void 0 : En(h),
        v =
          S === n ||
          (S !== void 0 &&
            (await R(S).catch(() => {
              return;
            })) === r),
        T = HS(),
        _ = T !== void 0 && (os(T) === os(n) || os(await R(T).catch(() => T)) === os(r)),
        C;
      try {
        C = await e_(r, [r], { createParents: !0 });
      } catch (w) {
        if (w instanceof tm) return "redirected";
        throw w;
      }
      let ee = we(r),
        G = `${VUs}${me(4).toString("hex")}`,
        ne = En("userSettings"),
        F;
      for (let w of [...le.map((N) => En(N)), T]) {
        if (w === void 0 || !(w === ne || TMe(P(w)))) continue;
        try {
          if ((await Y(w)).isSymbolicLink() && os(await R(w)) === os(r)) F = w;
        } catch (N) {
          if (!q(N)) F = w;
        }
      }
      if (F !== void 0 && !uss()) F = void 0;
      let H = D(P(r), DH),
        O = F === void 0 ? H : D(P(F), DH),
        k = D(P(C.ioPath), `${ee}${G}`),
        ie = !1;
      try {
        if (ne !== void 0 && uss()) Ian(D(P(ne), DH));
        if (((k = Fer(O, C.ioPath, G, F !== void 0)), O !== H && P(k) === P(C.ioPath)))
          (O = H), (k = Fer(O, C.ioPath, G, !1));
        let w = P(k) !== P(C.ioPath);
        await ze(P(k), ee);
        let N = async () => {
            let W;
            try {
              W = await C.readExisting(jm);
            } catch (J) {
              if (yF(J)) return "changed";
              throw J;
            }
            let L = W === null ? null : he(W);
            return (L === null ? null : Qe(L.text)) === s ? L : "changed";
          },
          U = await N();
        if (U === "changed") return "changed";
        let oe = U?.encoding ?? "utf8",
          se = (U?.bom ? "\uFEFF" : "") + gJe(a, U?.lineEndings ?? "LF"),
          ae = Buffer.from(se, oe);
        await RV(k, ae, 384), (ie = !0);
        let fe = w ? k : D(P(r), `${ee}${G}`);
        if (await g(fe)) return "blocked";
        if ((await N()) === "changed") return "changed";
        let de = await Le(k, fe, ae);
        if (de === null) return "tampered";
        await C.recheckBeforeWrite();
        let V = await Y(k).catch(() => null);
        if (V === null || V.isSymbolicLink() || V.ino !== de.ino || V.dev !== de.dev)
          return "tampered";
        if (w) Ian(O);
        try {
          await Pa(k, C.ioPath), (ie = !1);
        } catch (W) {
          let L = b(W);
          if (!gU.has(L ?? "")) throw W;
          let J = L !== "EXDEV" || fss(O) || D0n();
          await UD(C.ioPath, se, {
            encoding: oe,
            stagingDir: J ? O : H,
            refuseHardLinkedInPlace: !0,
            isJson: oe === "utf8",
          });
        }
        if (S !== void 0)
          if ((A0n(S, ae), v)) L0n(S, se);
          else ir().forgetLastRead(S);
        if (_) ir().forgetLastRead(T);
        return "written";
      } catch (w) {
        if (w instanceof Tpo) return "hard_linked";
        if (w instanceof tm) return "redirected";
        if (w instanceof pss) return "tampered";
        throw w;
      } finally {
        if (ie)
          await Se(k).catch((w) => {
            t(
              `settings review store: could not remove the proposal sibling (${d(w)}); the next accept of this file sweeps it`,
              { level: "warn" },
            );
          });
        await C.close();
      }
    },
    locate: R,
    isSettingsFile: async (n) => P8e(n) || (Vno(n) && HPn(n, await Q())),
    configChangeBlocked: async (n, r, s) => {
      let a = await X(n, r);
      if (a === void 0) return !1;
      if (e?.configChangeHookGate === void 0)
        return (i(Error("settings review store: ConfigChange hook gate not wired")), !0);
      return e.configChangeHookGate(Ne[a], s);
    },
    afterApplied: async (n, r) => {
      let s = await X(n, r);
      if (s !== void 0) vi.notifyChange(s);
    },
    now: () => new Date(),
  };
}
async function Le(e, n, r) {
  try {
    let s = E() === "windows";
    if (s && (await Y(e)).isSymbolicLink()) return null;
    let a = await ke(e, pe.O_RDONLY | (s ? 0 : pe.O_NOFOLLOW));
    try {
      let g = await a.stat();
      if (!g.isFile() || g.nlink !== 1) return null;
      if (Qe(await a.readFile()) !== Qe(r)) return null;
      let h = await _e(n);
      return h.dev === g.dev && h.ino === g.ino ? { dev: g.dev, ino: g.ino } : null;
    } finally {
      await a.close();
    }
  } catch {
    return null;
  }
}
async function ze(e, n) {
  let r;
  try {
    r = await be(e);
  } catch {
    return;
  }
  let s = `${n}${VUs}`,
    a = Date.now() - xe;
  for (let g of r) {
    if (!g.startsWith(s) || !Oe.test(g.slice(s.length))) continue;
    try {
      if ((await Y(D(e, g))).mtimeMs < a) await Se(D(e, g));
    } catch {}
  }
}
async function ve(e) {
  if (z(e) === "policySettings" || QR(e)) return e;
  let n = await _U(re(), e);
  return n.linksResolvedPath ?? n.resolvedPath;
}
async function R(e) {
  return ge(await ve(e));
}
async function ge(e) {
  try {
    return await Ie(e);
  } catch (n) {
    if (!q(n) || P(e) === e) throw n;
    return D(await ge(P(e)), we(e));
  }
}
async function Q() {
  return bba(ge);
}
async function M(e) {
  let n = await e.readStore();
  if (n === void 0) return [];
  let r;
  try {
    r = te(n);
  } catch {
    r = void 0;
  }
  let s = Ae().safeParse(r);
  if (!s.success) throw new Ce();
  return s.data.entries;
}
class Ce extends Error {
  constructor() {
    super("settings review store: malformed or of an unknown version");
  }
}
async function Me(e, n) {
  return (await n.isSettingsFile(e.path)) || (await n.isSettingsFile(e.resolvedPath));
}
async function Z(e, n) {
  if (e.length === 0) {
    await n.deleteStore();
    return;
  }
  await n.writeStore(
    y({ version: KUs, entries: e }, null, 2) +
      `
`,
  );
}
async function Pe(e, n = K()) {
  let r = await M(n),
    s = await n.readTarget(e.path),
    a = vde(e.proposedContent),
    g = {
      id: me(6).toString("hex"),
      path: e.path,
      resolvedPath: await n.locate(e.path),
      baseSha256: s === null ? null : Qe(s),
      proposedSha256: Qe(a),
      proposedContent: a,
      stagedAt: n.now().toISOString(),
      by: e.by,
    },
    h = os(g.path),
    S = os(g.resolvedPath),
    v = [...r.filter((_) => os(_.path) !== h && os(_.resolvedPath) !== S), g],
    T = 0;
  while (v.length > Re || y(v).length > Fe) {
    let _ = v.findIndex((C) => C !== g && C.by.sessionId === g.by.sessionId);
    if (_ === -1) throw Error("settings review store: no room, proposal not staged");
    v.splice(_, 1), T++;
  }
  if (T > 0)
    t(`settings review store: full, dropped the ${T} oldest pending proposal(s)`, {
      level: "warn",
    });
  return (await Z(v, n), g);
}
async function X$l(e, n = K()) {
  let s = (await M(n)).find((S) => S.id === e.id);
  if (s === void 0 || !(await Me(s, n))) return "gone";
  if (y(s) !== y(e) || Qe(s.proposedContent) !== s.proposedSha256) return "stale";
  if ((await n.locate(s.path)) !== s.resolvedPath) return "redirected";
  let a = await n.readTarget(s.resolvedPath);
  if ((a === null ? null : Qe(a)) !== s.baseSha256) return "conflict";
  let h;
  try {
    h = await n.writeTarget({
      path: s.path,
      resolvedPath: s.resolvedPath,
      baseSha256: s.baseSha256,
      content: s.proposedContent,
      blockedOnceWritten: (S) => n.configChangeBlocked(s.path, s.resolvedPath, S),
    });
  } catch (S) {
    let v = b(S);
    if (v === "EACCES" || v === "EPERM" || v === "EROFS" || v === "EBUSY") return "not_writable";
    throw S;
  }
  switch (h) {
    case "changed":
      return "conflict";
    case "redirected":
    case "hard_linked":
    case "blocked":
    case "tampered":
      return h;
    case "written":
      break;
  }
  await n.afterApplied(s.path, s.resolvedPath);
  try {
    let S = await M(n);
    await Z(
      S.filter((v) => v.id !== s.id),
      n,
    );
  } catch (S) {
    t(`settings review store: applied, but the store could not be updated (${d(S)})`, {
      level: "warn",
    });
  }
  return "applied";
}
async function J$l(e, n = K()) {
  let r = await M(n),
    s = r.filter((a) => a.id !== e);
  if (s.length === r.length) return !1;
  return (await Z(s, n), !0);
}
async function Q$l(e, n = K()) {
  let r = await M(n),
    s = n.now().getTime(),
    a = r.filter((g) => {
      let h = Date.parse(g.stagedAt);
      return Number.isFinite(h) && h >= e.getTime() && h <= s;
    });
  if (a.length !== r.length || r.length === 0) await Z(a, n);
  return r.length - a.length;
}
function qUs(e, n) {
  let r = (h) => {
      if (h === null) return {};
      try {
        let S = Te(o(), ce()).safeParse(te(vde(h)));
        return S.success ? S.data : void 0;
      } catch {
        return;
      }
    },
    s = r(e),
    a = r(n);
  if (a === void 0) return ["not valid JSON"];
  if (s === void 0) return ["replaces a file that was not valid JSON"];
  let g = [];
  for (let h of new Set([...Object.keys(s), ...Object.keys(a)]))
    if (!(h in s)) g.push(`adds ${h}`);
    else if (!(h in a)) g.push(`removes ${h}`);
    else if (y(s[h]) !== y(a[h])) g.push(`changes ${h}`);
  return g;
}
function Be({ session: e, served: n }) {
  return !n && kM() && Fad(e);
}
function Z$l({ session: e, served: n, cause: r }) {
  if (r !== "unapproved") return r;
  if (Be({ session: e, served: n })) return "card";
  return !n && qss() ? "cloud" : "review";
}
function YUs(e, n) {
  switch (n) {
    case "card":
      return `Not applied: ${e} was NOT modified. In the Claude desktop app, a change to a Claude Code settings file applies only when the user approves that edit on its permission card. Tell the user what you meant to change. Do not retry the edit or try to make the same change another way.`;
    case "cloud":
      return `Not applied: ${e} was NOT modified. A change to a Claude Code settings file applies only when a person approves it at the computer that Claude Code runs on, and a cloud session cannot take that approval. Approving the edit in this session does not apply it. The /settings-review command does not run in a cloud session, and on another computer it would not list this change. Tell the user what you meant to change. If the file is committed to a repository, the user can make the change themselves outside this session and push it. Do not retry the edit or try to make the same change another way.`;
    case "linked":
      return `Not applied: ${e} was NOT modified. The user approved this edit on its permission card, but this path reaches a Claude Code settings file through a symbolic link, so the approval does not apply it. Tell the user what you meant to change. Do not retry the edit or try to make the same change another way.`;
    case "policy":
      return `Not applied: ${e} was NOT modified. The user approved this edit on its permission card, but this path is, or may be, a managed policy settings file or the --settings file, so the approval does not apply it. Tell the user what you meant to change. Do not retry the edit or try to make the same change another way.`;
    case "review":
      return `Staged for review: ${e} was NOT modified. Changes to Claude Code settings files made without the owner of this computer approving them in person are held for their review; the owner applies or discards them with /settings-review, and the change takes effect only if they accept it. Do not retry the edit or try to make the same change another way.`;
  }
}
class ue extends A {
  constructor(e) {
    super(
      `Not written: ${e} was NOT modified. Claude Code could not resolve where its managed settings folder is, so it cannot rule out that this path is a managed settings file, and it does not write the file. Tell the user what you meant to change. Do not retry the edit or try to make the same change another way.`,
      "settings write refused: a managed drop-in directory did not resolve",
    );
  }
}
var Ge = "Staged for your review \xB7 not applied until you accept it in /settings-review",
  He =
    "Not applied \xB7 a cloud session can't apply Claude's edits to settings files \xB7 if you want this change, make it outside this session";
function s0r(e) {
  return e === "cloud" ? He : Ge;
}
async function eUl(e, n, r) {
  let s = e.remoteCall !== void 0;
  if (!Hui({ served: s })) return;
  if (s) {
    let { settingsSpellings: T, unclassified: _ } = await Ee(n),
      [C] = T;
    if (C !== void 0) return { path: C, cause: "unapproved" };
    if (_ !== void 0) throw new ue(r.absolutePath);
    return;
  }
  if (e.permissionSurface !== void 0) return;
  let { settingsSpellings: a, unclassified: g, dropIns: h } = await Ee(n),
    [S] = a;
  if (S === void 0) {
    if (g !== void 0) throw new ue(r.absolutePath);
    return;
  }
  if (!Uad(e.session, e.toolUseId, r)) return { path: S, cause: "unapproved" };
  let v = await je(r.absolutePath, n, a, h ?? (await Q()));
  return v === "covered" ? void 0 : { path: S, cause: v };
}
async function Ee(e) {
  let n = e.some(Vno) ? await Q() : void 0;
  return {
    settingsSpellings: e.filter((r) => P8e(r) || (n !== void 0 && HPn(r, n))),
    unclassified: n === void 0 || n.allResolved ? void 0 : e.find(Vno),
    dropIns: n,
  };
}
async function je(e, n, r, s) {
  if (!r.includes(e)) return "linked";
  let a = n.filter((h) => h !== e);
  if (await Ue(n, s)) return a.length === 0 ? "policy" : "linked";
  if (a.length === 0) return "covered";
  let g = z(e);
  if (g === void 0) return "linked";
  for (let h of a) if ((await ye(h)) !== g) return "linked";
  return "covered";
}
async function Ue(e, n) {
  if (!n.allResolved || !n.allLocated) return !0;
  let r = new Set();
  for (let s of Ve()) {
    r.add(qy(s));
    try {
      r.add(qy(await R(s)));
    } catch {
      return !0;
    }
  }
  for (let s of e) {
    let a;
    try {
      a = await R(s);
    } catch {
      return !0;
    }
    if (HPn(s, n) || HPn(a, n) || r.has(qy(Dt(s))) || r.has(qy(a))) return !0;
  }
  return !1;
}
function Ve() {
  let e = En("flagSettings");
  return [...BEe(Az()).map((n) => $e(n, "managed-settings.json")), ...(e === void 0 ? [] : [e])];
}
async function tUl(e) {
  let n = e.writeCtx.remoteCall === void 0 ? "local" : "served";
  try {
    await Pe({
      path: e.absolutePath,
      proposedContent: e.proposedContent,
      by: {
        tool: e.tool,
        origin: n,
        sessionId: e.writeCtx.remoteCall?.origin.callerSessionId ?? B(),
      },
    });
  } catch (r) {
    throw (
      m("settings_quarantine", "stage_failed"),
      new A(
        `Could not stage this change to a Claude Code settings file for the owner's review, so nothing was written. (${d(r)})`,
        "settings review store: stage failed",
      )
    );
  }
  l("tengu_settings_change_staged", {
    origin: p(n),
    tool: p(e.tool),
    source_kind: p(z(e.absolutePath) ?? "other"),
    key_count: qUs(e.currentContent, e.proposedContent).length,
  }),
    c("settings_quarantine");
}
export { vde, KUs, VUs, QHo, X$l, J$l, Q$l, qUs, Z$l, YUs, s0r, eUl, tUl };
