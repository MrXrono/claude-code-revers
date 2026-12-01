// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fmo, Ppi } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, Zo, ka } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { JGt } from "/$bunfs/root/chunk-6w9kfknr.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { eI, Mf, pu } from "/$bunfs/root/chunk-dkyakv15.js";
import { rC } from "/$bunfs/root/chunk-km97xqf9.js";
import { HXn, nBo, W0 } from "/$bunfs/root/chunk-c0f92sje.js";
import { Md } from "/$bunfs/root/chunk-9tghngef.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { randomUUID as M } from "crypto";
import {
  mkdir as j,
  open as O,
  readFile as D,
  rename as W,
  rm as L,
  stat as U,
  writeFile as I,
} from "fs/promises";
import { join as B } from "path";
class bte extends Error {
  constructor(e) {
    super(e);
    this.name = "SwarmPaneError";
  }
}
var F = /\p{Cc}/u;
function Rql(e) {
  return F.test(e);
}
function NUr(e) {
  let r = F.exec(e);
  if (r) {
    let n = rC(r[0], 0);
    throw new bte(
      `Refusing to send command containing control character U+${n.toString(16).padStart(4, "0").toUpperCase()} to terminal pane`,
    );
  }
}
function HUo(e) {
  return e === "tmux" || e === "iterm2";
}
function _(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
}
function pra(e) {
  return e.replaceAll("@", "-");
}
function NUo(e) {
  return B(JGt(), _(e));
}
function L0t(e) {
  return B(NUo(e), "config.json");
}
function v(e) {
  return ut.team(_(e));
}
function h(e) {
  let r = "failureClass" in e ? `/${e.failureClass}` : "",
    n = "telemetryCode" in e && e.telemetryCode !== void 0 ? ` [${e.telemetryCode}]` : "";
  return `${e.code}${r}${n}`;
}
function C(e) {
  return e.code === "Unavailable" && e.telemetryCode === "LockSuspect";
}
function z(e) {
  return e.code === "Unavailable" && e.telemetryCode === "LockContended";
}
function S(e) {
  return (
    e.code === "Unavailable" ||
    e.code === "NotFound" ||
    (e.code === "Failed" &&
      (e.failureClass === "permission" ||
        e.failureClass === "resource" ||
        e.failureClass === "environment" ||
        (e.failureClass === "unknown" && ka(e.cause))))
  );
}
function FUo(e) {
  if (typeof e !== "object" || e === null || Array.isArray(e)) return null;
  let r = e,
    n = Array.isArray(r.members) ? r.members.filter(V) : [],
    s = K(r.leadProcess) ? r.leadProcess : void 0;
  return Array.isArray(r.members) && n.length === r.members.length && s === r.leadProcess
    ? r
    : { ...r, members: n, leadProcess: s };
}
function K(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "pid" in e &&
    Number.isSafeInteger(e.pid) &&
    "pidSpace" in e &&
    typeof e.pidSpace === "string" &&
    "claimedAt" in e &&
    Number.isFinite(e.claimedAt) &&
    (!("procStart" in e) || typeof e.procStart === "string")
  );
}
function V(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "agentId" in e &&
    typeof e.agentId === "string" &&
    "name" in e &&
    typeof e.name === "string"
  );
}
async function nT(e, r) {
  if (r) {
    let n = await r.read([v(e)]);
    if (!n.ok)
      return (t(`[TeammateTool] Failed to read team file for ${e}: ${n.error.code}`), null);
    let s = n.value.items[0];
    if (!s.found) return null;
    try {
      return FUo(te(Buffer.from(s.value).toString("utf8")));
    } catch (o) {
      return (t(`[TeammateTool] Failed to read team file for ${e}: ${d(o)}`), null);
    }
  }
  try {
    let n = await D(L0t(e), "utf-8");
    return FUo(te(n));
  } catch (n) {
    if (b(n) === "ENOENT") return null;
    return (t(`[TeammateTool] Failed to read team file for ${e}: ${d(n)}`), null);
  }
}
function FUr(e, r) {
  if (ka(r))
    t(`[TeammateTool] Failed to write team file for ${e} (${b(r)}): ${d(r)}`, { level: "error" });
  else if (q(r))
    t(`[TeammateTool] Failed to write team file for ${e}: ${d(r)}`, { level: "error" });
  else i(r);
}
function q(e) {
  if (!(e instanceof Error) || e.cause === void 0 || e.cause === null) return !1;
  let r = e.cause;
  if (typeof r !== "object" || typeof it(r, "code") !== "string") return !1;
  return S(r);
}
var H = {
  realpath: !1,
  retries: { retries: 10, minTimeout: 5, maxTimeout: 100 },
  onCompromised: () => {},
};
function x(e) {
  return new A(
    `Internal error: team file for "${e}" not found. The session team should have been initialized at startup.`,
    "Team file missing (session team not initialized)",
  );
}
async function FRe(e, r, n, s) {
  if (s) return J(e, r, n, s);
  let o = L0t(e),
    f;
  try {
    f = await tc(o, { lockfilePath: `${o}.lock`, ...H });
  } catch (u) {
    if (b(u) === "ENOENT") throw x(e);
    throw u;
  }
  try {
    let u = await nT(e);
    if (!u) throw Error("Team config file unreadable (lock acquired, read failed)");
    let p = r(u);
    if (p === !1) return;
    try {
      let g = y(u, null, 2),
        l = await O(o, "r+");
      try {
        await I(l, g), await l.truncate(Buffer.byteLength(g));
      } finally {
        await l.close();
      }
    } catch (g) {
      if (!n?.bestEffortWrite) throw b(g) === "ENOENT" ? x(e) : g;
      FUr(e, g);
    }
    return p;
  } finally {
    try {
      await f();
    } catch (u) {
      t(`[TeammateTool] updateTeamFile lock release failed: ${d(u)}`);
    }
  }
}
async function mra(e, r, n) {
  try {
    await FRe(
      e,
      (s) => {
        let o = s.members.findIndex((f) => f.agentId === r);
        if (o === -1) return !1;
        s.members.splice(o, 1);
      },
      void 0,
      n,
    );
  } catch (s) {
    t(`[TeammateTool] removeTeamMember(${r}) failed: ${d(s)}`);
  }
}
async function J(e, r, n, s) {
  let o = v(e),
    f = 5,
    u = HXn(50),
    p,
    g = (T) => {
      if (T === void 0) return { skip: !0, result: { kind: "missing" } };
      let k;
      try {
        k = FUo(te(Buffer.from(T.value).toString("utf8"))) ?? void 0;
      } catch (P) {
        return { skip: !0, result: { kind: "unreadable", parseError: d(P) } };
      }
      if (!k) return { skip: !0, result: { kind: "unreadable" } };
      let w;
      try {
        w = r(k);
      } catch (P) {
        return { skip: !0, result: { kind: "threw", error: P } };
      }
      if (w === !1) return { skip: !0, result: { kind: "declined" } };
      return ((p = w), { write: y(k, null, 2), result: { kind: "applied", result: w } });
    },
    l;
  for (let T = 1; ; T++) {
    if (((l = await s.update(o, g)), !l.ok)) {
      if (C(l.error) && T < 5) {
        await u(T);
        continue;
      }
      break;
    }
    let k = l.value.result;
    if (k === void 0 || k.kind === "declined") return;
    switch (k.kind) {
      case "missing":
        throw x(e);
      case "unreadable":
        if (k.parseError !== void 0)
          t(`[TeammateTool] Failed to read team file for ${e}: ${k.parseError}`);
        if (T < 5) {
          await u(T);
          continue;
        }
        throw Error("Team config file unreadable (lock acquired, read failed)");
      case "threw":
        throw k.error;
      case "applied":
        return (c("swarm_team_file_update"), k.result);
      default:
        return k;
    }
  }
  if (z(l.error)) a("swarm_team_file_update", "lock_contended");
  if (!n?.bestEffortWrite) {
    let T = new A(
      `Team file update failed (${h(l.error)}) for ${e}`,
      "Team file update failed (storage v5)",
    );
    if (((T.cause = l.error), !S(l.error))) m("swarm_team_file_update", l.error.code);
    throw T;
  }
  if (!C(l.error) && S(l.error))
    t(`[TeammateTool] Failed to update team file for ${e} (${h(l.error)})`, { level: "error" });
  else {
    let T = new A(
      `Team file update failed (${h(l.error)}) for ${e}`,
      "Team file update failed (storage v5)",
    );
    (T.cause = l.error), m("swarm_team_file_update", l.error.code), i(T);
  }
  return p;
}
async function hra(e, r, n) {
  if (n) {
    let o = await n.write(v(e), y(r, null, 2), { precondition: { type: "none" } });
    if (!o.ok) {
      let f = new A(
        `Team file write failed (${h(o.error)}) for ${e}`,
        "Team file write failed (storage v5)",
      );
      throw ((f.cause = o.error), f);
    }
    return;
  }
  let s = NUo(e);
  await j(s, { recursive: !0 }), await I(L0t(e), y(r, null, 2));
}
async function Q9t(e, r, n) {
  let s = r.agentId || r.name;
  if (!s) return (t("[TeammateTool] removeTeammateFromTeamFile called with no identifier"), !1);
  let o = !1;
  try {
    let f =
      (await FRe(
        e,
        (u) => {
          o = !1;
          let p = u.members.length;
          u.members = u.members.filter((l) => {
            if (r.agentId && l.agentId === r.agentId) return !1;
            if (r.name && l.name === r.name) return !1;
            return !0;
          });
          let g = u.members.length !== p;
          return ((o = !g), g);
        },
        { bestEffortWrite: !0 },
        n,
      )) ?? !1;
    if (f) {
      if (r.name) nBo(W0(r.name, e));
      t(`[TeammateTool] Removed teammate from team file: ${s}`);
    } else if (o) t(`[TeammateTool] Teammate ${s} not found in team file for "${e}"`);
    return f;
  } catch (f) {
    return (t(`[TeammateTool] Cannot remove teammate ${s} from "${e}": ${d(f)}`), !1);
  }
}
async function Z9t(e, r, n, s) {
  let f = (await nT(e, s).catch(() => null))?.members.find((p) => p.agentId === r),
    u = f !== void 0 && f.joinedAt >= Date.parse(n);
  if (u)
    t(
      `[TeammateTool] Ignoring a shutdown approval for ${r}: it was sent before this member joined`,
    );
  return u;
}
async function $Uo(e, r, n, s) {
  let o = !1;
  try {
    let f =
      (await FRe(
        e,
        (u) => {
          let p = u.members.findIndex((l) => l.agentId === r),
            g = u.members[p];
          if (!g) return ((o = !1), !1);
          if (n?.onlyIfJoinedBefore !== void 0 && g.joinedAt >= n.onlyIfJoinedBefore)
            return ((o = !0), !1);
          return ((o = !1), u.members.splice(p, 1), !0);
        },
        { bestEffortWrite: !0 },
        s,
      )) ?? !1;
    if (f) t(`[TeammateTool] Removed member ${r} from team ${e}`);
    else if (o)
      t(
        `[TeammateTool] Skipped stale removal of ${r} from team ${e} (re-added after removal was initiated)`,
      );
    return f;
  } catch (f) {
    return (t(`[TeammateTool] removeMemberByAgentId(${r}) failed for team ${e}: ${d(f)}`), !1);
  }
}
async function UGs(e, r, n, s) {
  let o = "unchanged";
  try {
    if (
      (await FRe(
        e,
        (f) => {
          let u = f.members.find((p) => p.name === r);
          if (!u) return ((o = "absent"), !1);
          if (u.mode === n) return ((o = "unchanged"), !1);
          (o = "set"), (u.mode = n);
        },
        void 0,
        s,
      ),
      o === "absent")
    )
      t(`[TeammateTool] Cannot set member mode: member ${r} not found in team ${e}`);
    else if (o === "set") t(`[TeammateTool] Set member ${r} in team ${e} to mode: ${n}`);
  } catch (f) {
    t(`[TeammateTool] Cannot set member mode: ${d(f)}`);
  }
}
async function UUo(e, r, n) {
  if (!pu()) return;
  let s = r ?? Mf(),
    o = eI();
  if (s && o) await UGs(s, o, e, n);
}
async function BUo(e, r, n, s) {
  let o = "unchanged";
  try {
    if (
      (await FRe(
        e,
        (f) => {
          let u = f.members.find((p) => p.name === r);
          if (!u) return ((o = "absent"), !1);
          if (u.isActive === n) return ((o = "unchanged"), !1);
          (o = "set"), (u.isActive = n);
        },
        void 0,
        s,
      ),
      o === "absent")
    )
      t(`[TeammateTool] Cannot set member active: member ${r} not found in team ${e}`);
    else if (o === "set")
      t(`[TeammateTool] Set member ${r} in team ${e} to ${n ? "active" : "idle"}`);
  } catch (f) {
    t(`[TeammateTool] Cannot set member active: ${d(f)}`);
  }
}
function gra(e) {
  Fmo().add(e);
}
async function IVd(e) {
  return ps("swarm_session_cleanup", async () => {
    let r = Fmo();
    if (r.size === 0) return;
    let n = Array.from(r);
    t(`cleanupSessionTeams: removing ${n.length} orphan team dir(s): ${n.join(", ")}`),
      await Promise.allSettled(n.map((o) => Y(o, e)));
    let s = await Promise.allSettled(n.map((o) => $Ur(o)));
    r.clear();
    for (let o of s) if (o.status === "rejected") throw o.reason;
  }).catch(() => {});
}
function R(e, r) {
  return `${e}:${r}`;
}
function yra(e, r) {
  if (HUo(e) && r) Ppi().add(R(e, r));
}
async function Y(e, r) {
  let n = await nT(e, r);
  if (!n) return;
  let s = Ppi(),
    o = n.members.filter(
      (l) =>
        l.name !== Md &&
        l.tmuxPaneId &&
        l.backendType &&
        HUo(l.backendType) &&
        s.has(R(l.backendType, l.tmuxPaneId)),
    );
  if (o.length === 0) return;
  let [{ ensureBackendsRegistered: f, getBackendByType: u }, { isInsideTmux: p }] =
    await Promise.all([
      import("/$bunfs/root/chunk-370kk0bx.js"),
      import("/$bunfs/root/chunk-jzyk1hhh.js"),
    ]);
  await f();
  let g = !(await p());
  await Promise.allSettled(
    o.map(async (l) => {
      if (!l.tmuxPaneId || !l.backendType || !HUo(l.backendType)) return;
      let E = await u(l.backendType).killPane(l.tmuxPaneId, g);
      t(`cleanupSessionTeams: killPane ${l.name} (${l.backendType} ${l.tmuxPaneId}) \u2192 ${E}`);
    }),
  );
}
var Z = 3;
async function $Ur(e) {
  return ps(
    "swarm_team_cleanup",
    async () => {
      let r = NUo(e);
      try {
        let n = `${r}.deleted-${M()}`,
          s = await W(r, n).then(
            () => n,
            () => r,
          );
        for (let o = 1; ; o++) {
          if (
            (await L(s, { recursive: !0, force: !0 }),
            await U(s).then(
              () => !1,
              (u) => b(u) === "ENOENT",
            ))
          )
            break;
          if (o === Z)
            throw (
              t(`[TeammateTool] ${s} still exists after ${o} delete attempts`),
              Error("team folder still exists after every delete attempt")
            );
        }
        t(`[TeammateTool] Cleaned up team directory: ${r}`);
      } catch (n) {
        throw (t(`[TeammateTool] Failed to clean up team directory ${r}: ${d(n)}`), n);
      }
    },
    (r) => Zo(r) ?? "error",
  );
}
export {
  bte,
  Rql,
  NUr,
  HUo,
  pra,
  NUo,
  L0t,
  FUo,
  nT,
  FUr,
  FRe,
  mra,
  hra,
  Q9t,
  Z9t,
  $Uo,
  UGs,
  UUo,
  BUo,
  gra,
  IVd,
  yra,
  $Ur,
};
