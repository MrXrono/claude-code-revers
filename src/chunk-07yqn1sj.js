// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { XT, Re, so, bf, sp, ms, qt, ZB } from "/$bunfs/root/chunk-262h6c8g.js";
import { B, Dfe, ke, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { oP, cJe } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { dqo } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { TTr, hqn, gqn, ATr, CTr } from "/$bunfs/root/chunk-3n8x7271.js";
import { Iq } from "/$bunfs/root/chunk-7qap8k6e.js";
import { FYe, xse } from "/$bunfs/root/chunk-ww2n23v7.js";
import { R8r } from "/$bunfs/root/chunk-4jbphyan.js";
import { Sb, Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { dirname as M, join as h } from "path";
function gWi(e) {
  return CTr.find((n) => n === e) ?? "other";
}
var _ = /^k[0-9a-z]{8}$/,
  m = 256,
  I = f(() =>
    qt({
      taskId: Re().regex(_),
      serverName: Re().min(1).max(m).regex(hqn),
      toolName: Re().min(1).max(m).regex(hqn),
      mcpTaskId: Re().min(1).regex(hqn),
      pollIntervalMs: so().optional(),
      spawnedAt: so(),
      isStartUnknown: sp(!0)
        .optional()
        .catch(void 0),
      toolUseId: Re().regex(R8r).optional(),
      protocol: Re()
        .min(1)
        .max(m)
        .regex(/^[\x20-\x7e]+$/)
        .optional(),
      ttlExpiresAt: so().optional(),
      polledBy: bf(["service", "client"])
        .optional()
        .catch(void 0),
      pollerOffers: ZB([sp(!0), sp("at_message")])
        .optional()
        .catch(void 0),
      pollerSince: so()
        .optional()
        .catch(void 0),
      ticket: Re()
        .min(1)
        .max(512)
        .optional()
        .catch(void 0),
      pollerStopped: Re()
        .min(1)
        .transform(gWi)
        .optional()
        .catch(void 0),
      pollerGiveUpEvents: ms(Re().min(1).max(m))
        .transform((e) => e.slice(-TTr))
        .optional()
        .catch(void 0),
      transportFingerprint: Re().max(8192).optional(),
      workerWakeId: Re().regex(gqn).optional(),
      cancelReason: bf(ATr)
        .optional()
        .catch(void 0),
      movedFrom: qt({ sessionId: Re().uuid(), projectKey: Re().max(512).refine(Hr) })
        .optional()
        .catch(void 0),
    })
      .passthrough()
      .superRefine((e, n) => {
        if (e.protocol === "sep2663" && (e.mcpTaskId.length > FYe || !xse.test(e.mcpTaskId)))
          n.addIssue({
            code: XT.custom,
            path: ["mcpTaskId"],
            message: "sep2663 task id exceeds the wire bound",
          });
      }),
  );
function wTr(e) {
  return I().safeParse(e);
}
var bTr = "stopped_by_person",
  A = 1e4,
  l = 4194304,
  D = f(() =>
    qt({
      registryId: Re().regex(_),
      sessionId: Re().min(1).max(m),
      runId: Re().regex(R8r),
      toolUseId: Re()
        .regex(R8r)
        .optional()
        .catch(void 0),
      endedAt: so().int().min(0).max(8640000000000000),
      serverName: Re().min(1).max(m).regex(hqn),
      toolName: Re().min(1).max(m).regex(hqn),
      mcpTaskId: Re().max(FYe).regex(xse),
      status: bf(["completed", "failed", "cancelled"]),
      code: Re()
        .regex(/^[a-z_]{1,64}$/)
        .optional(),
      stoppedBy: bf(["user", "client"])
        .optional()
        .catch(void 0),
      ranMs: so()
        .optional()
        .catch(void 0),
      resultText: Re().optional(),
      resultHint: Re()
        .max(A)
        .regex(hqn)
        .optional()
        .catch(void 0),
      statusMessage: Re().optional(),
      isComputers: sp(!0)
        .optional()
        .catch(void 0),
      isRelayed: sp(!0)
        .optional()
        .catch(void 0),
    }),
  );
function swe() {
  return x();
}
function x() {
  return Dfe() ?? cJe() ?? oP(ke());
}
function s6e(e, n) {
  return e === B() ? swe() : (n ?? swe());
}
function P(e = B(), n = x()) {
  return h(n, e, "mcp-tasks");
}
function w(e, n = B(), r, i = "meta") {
  return h(P(n, r), `mcp-task-${e}.${i}.json`);
}
function k(e = swe()) {
  return dqo(e);
}
function z(e, n, r = B(), i = "meta") {
  return ut.sidecar(e, r, ["mcp-tasks", `mcp-task-${n}.${i}.json`]);
}
async function s6t(e, n, r, i) {
  let c = i?.projectDir ?? swe(),
    d = ae() && r !== void 0 ? k(c) : void 0,
    p = i?.sessionId ?? B(),
    o = Iq(c),
    s = o === void 0 ? void 0 : w(e, p, o);
  if (r && d !== void 0) {
    if (s !== void 0) await Xn().mkdir(M(s));
    let u = await r.write(z(d, e, p), y(n), { publishDiscipline: "inPlace" });
    if (!u.ok)
      throw (t(`writeMcpTaskMetadata: ${u.error.code}`), Error("mcp task metadata write failed"));
    return;
  }
  if (s === void 0) return;
  await Xn().mkdir(M(s)), await Xn().write(s, y(n));
}
async function kTr(e, n, r) {
  if (K()) return;
  let { registryId: i, sessionId: c } = e,
    d = ae() && n !== void 0 ? k(r) : void 0;
  if (n && d !== void 0) {
    let o = await n.write(z(d, i, c, "outcome"), y(e), { publishDiscipline: "atomic", mode: 384 });
    if (!o.ok)
      throw (t(`writeMcpTaskOutcome: ${o.error.code}`), Error("mcp task outcome write failed"));
    return;
  }
  if (typeof r === "object")
    throw Error(
      "mcp task outcome: the project folder is a storage scope and no storage backend can take it",
    );
  let p = w(i, c, r, "outcome");
  await Xn().mkdir(M(p), 448), await Xn().atomicWrite(p, y(e), 384);
}
function mqn(e, n, r, i) {
  return Zpe(e, n, r, i, "outcome");
}
async function Zpe(e, n, r, i, c = "meta") {
  let d = ae() && n !== void 0 ? k(i) : void 0;
  if (n && d !== void 0) {
    let o = await n.delete(z(d, e, r, c));
    if (!o.ok)
      throw (t(`deleteMcpTaskMetadata: ${o.error.code}`), Error("mcp task metadata delete failed"));
    return;
  }
  if (K() || typeof i === "object") return;
  let p = w(e, r, i, c);
  try {
    await Xn().delete(p);
  } catch (o) {
    if (_n(o)) return;
    throw o;
  }
}
function i6t(e) {
  return E("listMcpTaskMetadata", ".meta.json", wTr, e);
}
function vTr(e) {
  return E(
    "listMcpTaskOutcomes",
    ".outcome.json",
    (n, r) =>
      D()
        .refine(
          (i) => r === `mcp-task-${i.registryId}.outcome.json`,
          "the file is named for another task",
        )
        .safeParse(n),
    e,
  );
}
async function E(e, n, r, i) {
  let c = ae() && i !== void 0 ? k() : void 0;
  if (i && c !== void 0) return j(e, n, r, i, c);
  if (K()) return [];
  let d = P(),
    p;
  try {
    p = await Xn().list(d);
  } catch (s) {
    if (_n(s)) return [];
    throw s;
  }
  let o = [];
  for (let s of p) {
    if (!s.endsWith(n)) continue;
    try {
      let u = await R(h(d, s)),
        a = r(te(u), s);
      if (!a.success) {
        t(`${e}: skipping ${s}: ${String(a.error)}`);
        continue;
      }
      o.push(a.data);
    } catch (u) {
      t(`${e}: skipping ${s}: ${String(u)}`);
    }
  }
  return o;
}
async function R(e) {
  let n = Xn();
  if (Lr === 0 && (await n.lstat(e))?.isFile === !1) throw Error("not a regular file");
  let r = await n.readTail(e, l + 1, { noFollow: !0 });
  if (r.length > l) throw Error("over the size bound");
  return r.toString("utf8");
}
async function j(e, n, r, i, c) {
  let d = { namespace: "sidecar", projectKey: c, sessionId: B(), relPath: ["mcp-tasks"] },
    p = [],
    o = await Tc(
      (u) => i.listEntries(d, { cursor: u, skipKeyStats: !0, skipScopeStats: !0 }),
      (u) => {
        for (let a of u) {
          if (a.kind !== "key" || a.key.namespace !== "sidecar") continue;
          if ((a.key.relPath.at(-1) ?? "").endsWith(n)) p.push(a.key);
        }
      },
    );
  switch (o.status) {
    case "done":
      break;
    case "error":
      throw (t(`${e}: ${o.error.code}`), Error("mcp task metadata list failed"));
    case "capped":
      throw (
        t(`${e}: list exceeded ${Sb} pages`), Error("mcp task metadata list exceeded the page cap")
      );
  }
  let s = [];
  for (let u of p) {
    let a = u.relPath.at(-1) ?? "",
      T = await i.read([{ key: u, offset: 0, length: l + 1 }]);
    if (!T.ok) {
      t(`${e}: skipping ${a}: ${T.error.code}`);
      continue;
    }
    let S = T.value.items[0];
    if (!S.found) continue;
    if (S.totalBytes > l) {
      t(`${e}: skipping ${a}: over the size bound`);
      continue;
    }
    try {
      let g = r(te(Buffer.from(S.value).toString("utf8")), a);
      if (!g.success) {
        t(`${e}: skipping ${a}: ${String(g.error)}`);
        continue;
      }
      s.push(g.data);
    } catch (g) {
      t(`${e}: skipping ${a}: ${String(g)}`);
    }
  }
  return s;
}
export { gWi, wTr, bTr, swe, s6e, s6t, kTr, mqn, Zpe, i6t, vTr };
