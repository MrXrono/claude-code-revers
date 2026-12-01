// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, x, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { F9e } from "/$bunfs/root/chunk-x38cttzz.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $e, A, H, d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { gm } from "/$bunfs/root/chunk-c06abttg.js";
import { Bd } from "/$bunfs/root/chunk-n8pccja5.js";
import { kne, mva, Lqo, ikt, G9s, kva, f5r, p5r, m5r } from "/$bunfs/root/chunk-xzkd689e.js";
import { Jle } from "/$bunfs/root/chunk-80fdvzwc.js";
import { YM } from "/$bunfs/root/chunk-w8e0a1b2.js";
import { fre } from "/$bunfs/root/chunk-gy3w66hq.js";
import { Pms, vee } from "/$bunfs/root/chunk-6aeww3kc.js";
import { fet, zEs, KEs, Bmt } from "/$bunfs/root/chunk-jte905bz.js";
import { Rwo } from "/$bunfs/root/chunk-4a6pp4bk.js";
import { du } from "/$bunfs/root/chunk-qd7a6mhx.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { sC, go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { _b, jVe, gan } from "/$bunfs/root/chunk-2qvzymv8.js";
import { qn, xk } from "/$bunfs/root/chunk-c2tms4qc.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { hostname as Ne } from "os";
import { dirname as Re, join as be } from "path";
var N = mva,
  D = Lqo;
class S extends A {
  verdict;
  constructor(e, n, r) {
    super(n, r, e.code);
    this.verdict = e;
    this.name = "PassthroughCallError";
  }
}
function M8a(e, n) {
  return (
    e?.onToolVerdict?.({ kind: "refused", code: "not_served" }, n.message),
    { result: !1, message: n.message, errorCode: 1 }
  );
}
function D8a(e, n, r) {
  let i = new S({ kind: "refused", code: "not_served" }, n, r);
  throw (e?.onToolVerdict?.(i.verdict, i.message), i);
}
function L8a(e, n, r, i) {
  let a = new Set(i.values()),
    s = D.filter((m) => !a.has(m));
  return async (m, p) => {
    if (p.remoteCall === void 0) throw new S({ kind: "refused", code: "invalid_request" }, M, M);
    let l = e.toolTimeoutMs(n),
      { onToolVerdict: c, onMcpTask: g } = p.remoteCall,
      _,
      h = await e
        .callTool(
          n,
          { name: r, arguments: hn(m, s) },
          {
            signal: p.abortController.signal,
            timeout: l,
            imageLimits: { ...du(p.modelFacts.model), allowWebp: !1 },
            callingModel: p.modelFacts.model,
            ...(g && {
              taskToCaller: (v) => {
                _ = g(n, v, (T, J) => e.taskRequest(n, T, v.taskId, J, () => !0));
              },
            }),
          },
        )
        .catch((v) => {
          let T = Z(v, n);
          if (T instanceof S) c?.(T.verdict, T.message);
          throw T;
        });
    if (_ !== void 0) return (await _, { data: Q });
    return {
      data: h.content,
      ...((h._meta || h.structuredContent) && {
        mcpMeta: {
          ...(h._meta && { _meta: YM(h._meta) }),
          ...(h.structuredContent && { structuredContent: h.structuredContent }),
        },
      }),
    };
  };
}
var Q = "The tool started a background task on the linked computer; its result is not in yet.",
  M = "MCP passthrough tools run only for a remote tool call; the call did not run";
function Z(e, n) {
  if ($e(e) || e instanceof S) return e;
  if (e instanceof gm)
    return new gm(
      `MCP server "${n}" on this machine returned an error for the call (it reached the server and may have had effects): ${e.message}`,
      "MCP passthrough tool returned an error",
      e.mcpMeta,
    );
  if (re(e))
    return new S(
      { kind: "refused", code: "not_served" },
      `MCP server "${n}" on this machine needs a consent step in a browser there before this tool can run; the call did not run`,
      "MCP passthrough call needs URL consent on this machine",
    );
  if (e instanceof vee)
    return new S(
      { kind: "refused", code: "not_served" },
      `MCP server "${n}" on this machine: ${e.message}; the call did not run`,
      e.message,
    );
  return (
    t(`[deviceBridge] passthrough MCP call on ${n} failed: ${H(e).message}`),
    new S(
      { kind: "failed", code: "tool_error" },
      `MCP server "${n}" on this machine gave no usable result for the call (timeout, lost connection, or a protocol-level error); it may have run and had effects`,
      "MCP tool call failed on this machine",
    )
  );
}
var ee = -32042;
function re(e) {
  return e !== null && typeof e === "object" && "code" in e && e.code === ee;
}
var oe = kva,
  ie = f5r - 262144,
  se = G9s,
  ce = 65536,
  de = 256,
  ue = 512,
  me = {
    enterprise: 0,
    managed: 1,
    local: 2,
    user: 3,
    dynamic: 4,
    project: 5,
    claudeai: 6,
    agent: 7,
  },
  k = new Set(["enterprise", "managed"]);
async function H8a(e, n) {
  let r = U(e),
    i = await Promise.all(r.map((l) => Promise.all(l.tools.map((c) => he(l.name, c, n.target))))),
    a = le(r, i, n.configured),
    {
      tools: s,
      dropped: m,
      byServer: p,
    } = r.reduce(
      (l, c, g) => {
        let _ = L(c.scope) ? { reason: "enterprise_scope" } : a.server(c);
        return (i[g] ?? []).reduce((h, v) => pe(h, v, _, a, n), l);
      },
      { announced: new Set(), bytes: 0, tools: [], dropped: [], byServer: new Map() },
    );
  return { tools: s, dropped: m, byServer: p };
}
function le(e, n, r) {
  let i = U([...e, ...r.filter((c) => !e.some((g) => g.name === c.name))]),
    a = new Set(i.filter((c) => k.has(c.scope)).map((c) => c.name)),
    s = [...a].map((c) => `${_b(sC(c))}_`),
    m = (c, g) => !a.has(c) && s.some((_) => `${g}_`.startsWith(_)),
    p = b(i.map((c) => [_b(sC(c.name)), { server: c.name, admin: a.has(c.name) }])),
    l = b(
      n
        .flat()
        .map((c) => [_b(c.name), { server: c.server, admin: a.has(c.server), rawName: c.rawName }]),
    );
  return {
    server: (c) =>
      gan(c.name) || jVe(c.name) || m(c.name, _b(sC(c.name)))
        ? { reason: "collision" }
        : R(p.get(_b(sC(c.name))) ?? [], c.name, (g) => g.server === c.name),
    tool: (c) =>
      KEs(c.name)
        ? { reason: "service_reserved" }
        : !Bmt(c.name) || gan(c.name) || jVe(c.name) || m(c.server, _b(c.name))
          ? { reason: "collision" }
          : R(
              l.get(_b(c.name)) ?? [],
              c.server,
              (g) => g.server === c.server && g.rawName === c.rawName,
            ),
  };
}
function R(e, n, r) {
  let i = e.find((a) => a.admin) ?? (e.length === 1 ? e[0] : void 0);
  if (i === void 0)
    return { reason: "alias_collision", contenders: e.map((a) => a.server).filter((a) => a !== n) };
  return r(i) ? void 0 : { reason: "collision" };
}
function b(e) {
  return e.reduce((n, [r, i]) => {
    let a = n.get(r) ?? [];
    if (!a.some((s) => s.server === i.server)) n.set(r, [...a, i]);
    return n;
  }, new Map());
}
function pe(e, n, r, i, { isDenied: a, serve: s }) {
  let m =
    r ??
    i.tool(n) ??
    (n.tool.mcpInfo?.effectiveMaxPermission === "blocked"
      ? { reason: "permission_ceiling" }
      : a(n.tool)
        ? { reason: "deny_rule" }
        : fe(n, e));
  if ("reason" in m) return (e.dropped.push({ server: n.server, tool: n.rawName, ...m }), e);
  e.announced.add(n.name),
    (e.bytes += m.bytes),
    e.tools.push(s({ ...n, definition: m.definition, wireArguments: m.wireArguments }));
  let p = e.byServer.get(n.server);
  if (p === void 0) (p = []), e.byServer.set(n.server, p);
  return (p.push(m.definition), e);
}
function fe({ name: e, definition: n, wireArguments: r }, { announced: i, bytes: a }) {
  if (r === "reserved_argument") return { reason: "reserved_argument" };
  if (e.length > oe) return { reason: "name_length" };
  if (i.has(e)) return { reason: "collision" };
  if (n === void 0) return { reason: "definition_error" };
  let s = Buffer.byteLength(y(n));
  if (s > ce) return { reason: "definition_size" };
  if (!ikt(n.inputSchema, m5r)) return { reason: "schema_depth" };
  if (a + s > ie) return { reason: "announce_budget" };
  if (i.size >= se) return { reason: "announce_count" };
  return { definition: n, bytes: s, wireArguments: r };
}
function U(e) {
  return e
    .map((n, r) => ({ server: n, index: r, rank: ge(n.scope) }))
    .sort((n, r) => n.rank - r.rank || n.index - r.index)
    .map((n) => n.server);
}
function ge(e) {
  return me[e] ?? Number.MAX_SAFE_INTEGER;
}
async function he(e, n, r) {
  let i = n.mcpInfo?.toolName ?? n.name,
    a = Se(e, i),
    s = Te(n.inputJSONSchema),
    m = s === "reserved_argument" ? Rwo() : s;
  try {
    return {
      server: e,
      rawName: i,
      name: a,
      tool: n,
      definition: await Ae(a, n, r, m),
      wireArguments: s,
    };
  } catch (p) {
    return (
      t(`[deviceBridge] passthrough cannot describe '${a}': ${H(p).message}`, { level: "error" }),
      { server: e, rawName: i, name: a, tool: n, definition: void 0, wireArguments: s }
    );
  }
}
function Se(e, n) {
  return go(e, n).slice(5);
}
function O(e) {
  return `${e}_arg`;
}
var _e = new Set([
    "$schema",
    "$comment",
    "type",
    "title",
    "description",
    "properties",
    "required",
    "additionalProperties",
    "unevaluatedProperties",
    "$defs",
    "definitions",
    "default",
    "examples",
    "minProperties",
    "maxProperties",
  ]),
  ve = new Set([
    "$ref",
    "$dynamicRef",
    "$recursiveRef",
    "$anchor",
    "$dynamicAnchor",
    "$recursiveAnchor",
    "$id",
  ]);
function Te(e) {
  let n = e?.properties,
    r = e?.required,
    i = new Set([
      ...(typeof n === "object" && n !== null ? Object.keys(n) : []),
      ...(Array.isArray(r) ? r.filter((l) => typeof l === "string") : []),
    ]),
    a = D,
    s = N;
  if (s.some((l) => i.has(O(l)))) return "reserved_argument";
  let m = a.filter((l) => i.has(l));
  if (m.length === 0) return Rwo();
  if (
    m.some((l) => !s.includes(l)) ||
    e === void 0 ||
    !W(e.type) ||
    Object.keys(e).some((l) => !_e.has(l)) ||
    ye(e) ||
    m.some(
      (l) => typeof n === "object" && n !== null && Object.hasOwn(n, l) && !G(Reflect.get(n, l)),
    )
  )
    return "reserved_argument";
  let p = new Map(m.map((l) => [O(l), l]));
  return [...p.keys()].some((l) => a.includes(l)) ? "reserved_argument" : p;
}
function ye(e) {
  let n = (r, i) => {
    if (i > m5r) return !0;
    if (Array.isArray(r)) return r.some((a) => n(a, i + 1));
    if (typeof r !== "object" || r === null) return !1;
    return Object.entries(r).some(([a, s]) => ve.has(a) || n(s, i + 1));
  };
  return n(e, 0);
}
async function Ae(e, n, r, i) {
  let a = await n.description(
      {},
      { isNonInteractiveSession: !1, toolPermissionContext: Bd(), tools: [] },
    ),
    s = Pe(n),
    m = Jle();
  return {
    name: e,
    description: a.length <= Math.min(m, p5r) ? a : E(a, Math.min(m, p5r - F.length)),
    inputSchema: we(n, i),
    ...(s && { annotations: s }),
    _meta: Me(n, r),
  };
}
var F = "\u2026 [truncated]";
function E(e, n) {
  return e.length > n ? ne(e, n) + F : e;
}
function we(e, n) {
  let r = e.inputJSONSchema;
  if (r === void 0 || !W(r.type)) return { type: "object", properties: {} };
  let i =
    typeof r.properties === "object" && r.properties !== null && !Array.isArray(r.properties)
      ? Ce(r.properties)
      : {};
  return De({ ...r, type: "object", properties: i }, n);
}
function De(e, n) {
  if (n.size === 0) return e;
  let r = new Map([...n].map(([s, m]) => [m, s])),
    i = qn(
      xk(e.properties, (s, m) => r.get(m) ?? m),
      (s, m) => {
        let p = n.get(m);
        return p === void 0 ? s : { ...s, description: Ee(p, s) };
      },
    ),
    a = Array.isArray(e.required) ? e.required.map((s) => r.get(s) ?? s) : void 0;
  return { ...e, properties: i, ...(a && { required: a }) };
}
function Ee(e, n) {
  let r = Reflect.get(n, "description"),
    i = `(The tool's own "${e}" parameter, passed under this name.)`;
  return typeof r === "string" && r !== "" ? `${r} ${i}` : i;
}
function W(e) {
  return e === void 0 || e === "object" || (Array.isArray(e) && e.includes("object"));
}
function Ce(e) {
  return Object.fromEntries(
    Object.entries(e).flatMap(([n, r]) => (G(r) ? [[n, r === !0 ? {} : r]] : [])),
  );
}
function G(e) {
  return e === !0 || (typeof e === "object" && e !== null && !Array.isArray(e));
}
function Pe(e) {
  let n = e.mcpInfo?.title,
    r = {
      ...(n !== void 0 && { title: E(n, de) }),
      ...(e.readOnlyHint !== void 0 && { readOnlyHint: e.readOnlyHint }),
      ...(e.isDestructive?.({}) === !0 && { destructiveHint: !0 }),
      ...(e.isOpenWorld?.({}) === !0 && { openWorldHint: !0 }),
    };
  return Object.keys(r).length > 0 ? r : void 0;
}
function Me(e, n) {
  let { inventory: r, ...i } = n,
    a = { v: zEs, tool: e.name, target: i };
  return {
    [fet]: a,
    ...(e.searchHint !== void 0 && { [kne.searchHint]: E(e.searchHint, ue) }),
    ...(e.alwaysLoad === !0 && { [kne.alwaysLoad]: !0 }),
    ...(e.persistenceThresholdCeiling !== void 0 && {
      [kne.maxResultSizeChars]: e.maxResultSizeChars,
    }),
    ...(e.requiresUserInteraction?.() === !0 && { [kne.requiresUserInteraction]: !0 }),
  };
}
var N8a = w("mcp_passthrough");
function L(e) {
  return k.has(e);
}
var C = !1;
function F8a(e) {
  return !L(e) && (C || e !== "project");
}
var z = 1;
function V() {
  return [
    Pms ? "each-call-asked" : "local-rules-decide",
    C ? "project-servers" : "no-project-servers",
  ].join("+");
}
var Oe = f(() =>
    u({
      version: x(z),
      choice: j(["accepted", "declined"]),
      terms: o(),
      decidedAt: o(),
      hostname: o(),
    }),
  ),
  B = "device-mcp-consent",
  K = "device-mcp-consent-not-now",
  X = 1;
function $8a() {
  return `delete ${Ms(xe())} to be asked again`;
}
function Trr() {
  return `delete ${Ms(He())}, then start a new claude --cloud session`;
}
function P(e) {
  return be(ot(), "state", `${e}.json`);
}
function xe() {
  return P(B);
}
function He() {
  return P(K);
}
async function qho(e) {
  let n;
  try {
    n = await e.readText();
  } catch (r) {
    return (t(`device-mcp consent: store unreadable (${d(r)})`, { level: "warn" }), "unreadable");
  }
  if (n === void 0) return "unset";
  try {
    let r = Oe().safeParse(te(n));
    return r.success &&
      fre(r.data.hostname) === fre(e.hostname()) &&
      (r.data.choice === "declined" || r.data.terms === V())
      ? r.data.choice
      : "unset";
  } catch {
    return "unset";
  }
}
async function Arr(e) {
  let n = await qho(e);
  return n === "unreadable" ? "unset" : n;
}
async function Crr(e, n) {
  try {
    return (
      await n.writeText(
        y(
          {
            version: z,
            choice: e,
            terms: V(),
            decidedAt: n.now().toISOString(),
            hostname: fre(n.hostname()),
          },
          null,
          2,
        ) +
          `
`,
      ),
      !0
    );
  } catch (r) {
    return (t(`device-mcp consent: answer not saved (${d(r)})`, { level: "warn" }), !1);
  }
}
var ke = f(() => u({ version: x(X), servers: I(o()), decidedAt: o(), hostname: o() }));
async function Tdn(e) {
  let n;
  try {
    n = await e.readText();
  } catch (r) {
    return (t(`device-mcp not-now: store unreadable (${d(r)})`, { level: "warn" }), []);
  }
  if (n === void 0) return [];
  try {
    let r = ke().safeParse(te(n));
    return r.success && fre(r.data.hostname) === fre(e.hostname()) ? r.data.servers : [];
  } catch {
    return [];
  }
}
async function Rrr(e, n) {
  try {
    return (
      await n.writeText(
        y(
          { version: X, servers: e, decidedAt: n.now().toISOString(), hostname: fre(n.hostname()) },
          null,
          2,
        ) +
          `
`,
      ),
      !0
    );
  } catch (r) {
    return (t(`device-mcp not-now: not saved (${d(r)})`, { level: "warn" }), !1);
  }
}
async function xrr(e) {
  try {
    await e.removeText();
  } catch (n) {
    t(`device-mcp not-now: not cleared (${d(n)})`, { level: "warn" });
  }
}
function Adn(e, n) {
  if (e.length === 0) return !1;
  let r = new Set(e);
  return n.every((i) => r.has(i));
}
function Y(e, n) {
  let r = ae() && n !== void 0 ? n : void 0,
    i = ut.state(e),
    a = P(e);
  return {
    readText: async () => {
      if (r) {
        let s = await r.readText([i]);
        if (!s.ok) throw Error("device-mcp state read failed");
        let m = s.value.items[0];
        return m.found ? m.value : void 0;
      }
      try {
        return await Xn().read(a);
      } catch (s) {
        if (q(s)) return;
        throw s;
      }
    },
    writeText: async (s) => {
      if (r) {
        if (!(await r.write(i, s, { mode: 384 })).ok) throw Error("device-mcp state write failed");
        return;
      }
      await Xn().mkdir(Re(a), 448), await Xn().atomicWrite(a, s, 384);
    },
    removeText: async () => {
      if (r) {
        if (!(await r.delete(i)).ok) throw Error("device-mcp state delete failed");
        return;
      }
      try {
        await Xn().delete(a);
      } catch (s) {
        if (!q(s)) throw s;
      }
    },
    now: () => new Date(),
    hostname: Ne,
  };
}
function dQe(e) {
  return Y(B, e);
}
function Eqe(e) {
  return Y(K, e);
}
function Yfe(e) {
  return F9e(e);
}
export { M8a, D8a, L8a, H8a, N8a, F8a, $8a, Trr, qho, Arr, Crr, Tdn, Rrr, xrr, Adn, dQe, Eqe, Yfe };
