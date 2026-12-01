// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { B, ke, Hut, KCt, ye, MUe, Kr, Ok, gP } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, H, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ut, t, y, te, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { amo, wtr, btr } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Jm, Qn, O9e, LB, z3, us } from "/$bunfs/root/chunk-65c7tjb8.js";
import { o, M, ce, x, I, u, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { mon } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Zs } from "/$bunfs/root/chunk-1qref4py.js";
import { by, hA, J_e, cor } from "/$bunfs/root/chunk-4ja1j94k.js";
import { yXe, Hco, Iz, fsn } from "/$bunfs/root/chunk-r9jdad8m.js";
import { El, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { f2e } from "/$bunfs/root/chunk-51v8sggp.js";
import { ri, sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { rs, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { qs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { m1, YEe, DVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { dr } from "/$bunfs/root/chunk-hh04f5zh.js";
import { x0n, Frn, ge, pae, Z7o } from "/$bunfs/root/chunk-xs6bnakv.js";
import { LIt, ame, il } from "/$bunfs/root/chunk-80fdvzwc.js";
import { fso } from "/$bunfs/root/chunk-s0722ngg.js";
import { Wc, IQ, jge, MQ } from "/$bunfs/root/chunk-abj28dzx.js";
import { VG } from "/$bunfs/root/chunk-n8pccja5.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { gie, Gd } from "/$bunfs/root/chunk-yhn4vepf.js";
import { Dko, Lko, hmr } from "/$bunfs/root/chunk-a8sphw9s.js";
import { Ykt } from "/$bunfs/root/chunk-qtb4xazy.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { vY } from "/$bunfs/root/chunk-qv51pjxt.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { WS } from "/$bunfs/root/chunk-x83fnzv5.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var g_s = 1000,
  NRi = 9;
function X(e, n) {
  try {
    e(n);
  } catch (r) {
    i(H(r));
  }
}
class Y {
  #r = !1;
  #i = !1;
  #u;
  #c = g_s;
  #s = 0;
  #t = [];
  #n;
  #o;
  #a;
  #d;
  #e;
  get isArmed() {
    return this.#r;
  }
  get isOpen() {
    return this.#i;
  }
  get openReason() {
    return this.#a;
  }
  arm(e = g_s) {
    if (this.#r || this.#i) return;
    (this.#r = !0),
      (this.#u = performance.now()),
      (this.#c = e),
      (this.#o = Ut(() => this.release("shutdown")));
  }
  expectHandshake() {
    if (!this.#r || this.#i || this.#n !== void 0) return;
    this.#l();
  }
  #l() {
    if (this.#n !== void 0) clearTimeout(this.#n);
    (this.#n = setTimeout(() => {
      if (((this.#n = void 0), this.#t.length > 0 && this.#s < NRi && this.#d?.())) {
        this.#s++, this.#l();
        return;
      }
      this.release("fallback_timeout");
    }, this.#c)),
      this.#n.unref?.();
  }
  hold(e, n) {
    if (!this.#r || this.#i) {
      n(this.#a ?? "not_armed");
      return;
    }
    this.#t.push({ name: e, task: n });
  }
  yieldToTurnWhen(e) {
    this.#d = e;
  }
  release(e) {
    let n = e === "shutdown" || e === "input_closed" || e === "not_applicable",
      r = this.#e ? this.#e.held.slice(this.#e.next) : [],
      l = n || (e === "turn_started" && this.#e?.reason === "host_initialized");
    if (this.#i && this.#t.length === 0 && !(l && r.length > 0)) return;
    let p = !this.#i;
    if (p) (this.#i = !0), (this.#a = e);
    if (this.#n !== void 0) clearTimeout(this.#n), (this.#n = void 0);
    let g = [...r, ...this.#t];
    if (((this.#t = []), this.#e)) (this.#e.next = this.#e.held.length), (this.#e = void 0);
    if (this.#r)
      t(
        `[startupWorkGate] ${p ? "open" : "draining remainder"} (${e}) after ${Math.round(performance.now() - (this.#u ?? 0))}ms; running ${g.length} held task(s): ${g.map((w) => w.name).join(", ")}`,
      );
    if (n) {
      for (let { task: w } of g) X(w, e);
      this.#f(e);
      return;
    }
    let h = { reason: e, held: g, next: 0 };
    this.#e = h;
    let S = () => {
      if (this.#e !== h) return;
      let w = h.held[h.next];
      if (w === void 0) {
        (this.#e = void 0), this.#f(e);
        return;
      }
      if (e === "host_initialized" && this.#d?.()) {
        (this.#t = [...h.held.slice(h.next), ...this.#t]),
          (this.#e = void 0),
          (this.#s = 0),
          this.#l(),
          t(
            `[startupWorkGate] a turn started during the idle release; ${this.#t.length} task(s) wait for it`,
          );
        return;
      }
      h.next++, X(w.task, e), setImmediate(S);
    };
    setImmediate(S);
  }
  #f(e) {
    if (e !== "shutdown") this.#o?.();
    this.#o = void 0;
  }
}
var kGn = new W(() => new Y());
function sll(e, n) {
  if (s.CLAUDE_CODE_DISABLE_STARTUP_WORK_GATE) return;
  kGn.of(e).arm(n);
}
function jpt(e, n, r) {
  kGn.of(e).hold(n, r);
}
function ill(e, n) {
  return new Promise((r) => jpt(e, n, r));
}
function all(e) {
  kGn.of(e).expectHandshake();
}
function lll(e, n) {
  kGn.of(e).yieldToTurnWhen(n);
}
function d4e(e, n) {
  kGn.of(e).release(n);
}
import { resolve as z } from "path";
import { isDeepStrictEqual as we } from "util";
function y_s(e) {
  switch (e) {
    case "first_line":
      return "initialize_not_first";
    case "managed_settings":
      return "managed_settings_not_delivered";
    case "settings":
    case "disallowed_tools":
      return "initialize_fields_not_delivered";
    case "plugins":
    case "mcp_servers":
      return;
  }
}
var __s = ["settings", "disallowedTools"],
  pmr = 268435456,
  ee = Symbol("first line too long"),
  Z = 65536,
  P,
  E,
  ve = f(() =>
    u({
      type: x("control_request"),
      request: Fn({
        subtype: x("initialize"),
        plugins: ce().optional(),
        mcpServers: ce().optional(),
        managedSettings: ce().optional(),
        settings: ce().optional(),
        disallowedTools: ce().optional(),
      }),
    }),
  );
function dll(e, n = !1, r = []) {
  if (P) return;
  let l = ne(e);
  (P = be(l)
    .then(
      (p) => Re(p, n, r),
      (p) => ((l.error = p), a("sdk_launch_initialize", "stdin_error"), { kind: "absent" }),
    )
    .catch(() => (m("sdk_launch_initialize", "parse_threw"), { kind: "absent" }))),
    P.then((p) => {
      if (p.kind === "applied")
        (l.managedSettings = p.managedSettings),
          (l.settings = p.settings),
          (l.disallowedTools = p.disallowedTools),
          (l.mcpServers = p.mcpServers),
          (l.mcpConfigItem = p.mcpConfigItem);
      return ie(l);
    });
}
function cll(e) {
  if (E) return;
  let n = ne(e);
  ie(n);
}
function ull(e) {
  let n = E;
  if (!n || !n.pumping || n.capped || n.adopted || n.watch) return;
  let r = { watcher: e, held: [], heldChars: 0, passing: !1 };
  n.watch = r;
  for (let l of n.stash.splice(0)) re(n, l);
  if (n.ended || n.error !== void 0) e.ended();
  return () => se(n, r);
}
function mVt() {
  return P ?? Promise.resolve(void 0);
}
function C() {
  let e = E;
  if (!e || e.adopted) return;
  if (e.watch) se(e, e.watch);
  return ((e.adopted = !0), Te(e));
}
function FRi(e) {
  let n = I(mon()).optional().safeParse(e);
  if (!n.success) return !1;
  let r = n.data;
  if (r === void 0 || r.length === 0) return;
  let l = Zs(),
    p = l?.preEnterOriginalCwd ?? l?.originalCwd ?? ke(),
    g = new Set(Ok().map((S) => z(p, S))),
    h = new Set(gP().map((S) => z(p, S)));
  return r.every((S) => (S.skipMcpDiscovery ? h.has(z(p, S.path)) : g.has(z(p, S.path))));
}
function $Ri(e) {
  if (e === void 0) return;
  return j(E?.managedSettings, e);
}
function Q(e, n) {
  if (n === void 0) return;
  return j(E?.[e], n);
}
function URi(e) {
  return {
    settings_applied: Q("settings", e.settings),
    disallowed_tools_applied: Q("disallowedTools", e.disallowedTools),
  };
}
function BRi(e) {
  if (e === void 0 || (k(e) && Object.keys(e).length === 0)) return;
  return j(E?.mcpServers, e);
}
function fll(e) {
  let n = E?.mcpConfigItem;
  return n !== void 0 && e[0] === n ? e.slice(1) : e;
}
function pll(e, n) {
  let r = e.getOptionValue("mcpConfig");
  e.setOptionValueWithSource(
    "mcpConfig",
    [n, ...(Array.isArray(r) ? r : [])],
    e.getOptionValueSource("mcpConfig"),
  );
}
function j(e, n) {
  try {
    return e !== void 0 && we(e, n);
  } catch {
    return !1;
  }
}
function ne(e) {
  let n = {
    generator: e(),
    stash: [],
    inflight: void 0,
    ended: !1,
    error: void 0,
    adopted: !1,
    capped: !1,
    pumping: !1,
    watch: void 0,
    managedSettings: void 0,
    settings: void 0,
    disallowedTools: void 0,
    mcpServers: void 0,
    mcpConfigItem: void 0,
  };
  return ((E = n), n);
}
async function be(e) {
  let n = "";
  for (;;) {
    let r = n.indexOf(`
`);
    if (r !== -1) {
      let p = n.slice(0, r);
      if (p.trim() !== "") return p;
      n = n.slice(r + 1);
      continue;
    }
    if (n.length > pmr) return ((e.capped = !0), ee);
    e.inflight = e.generator.next();
    let l = await e.inflight;
    if (((e.inflight = void 0), l.done)) return ((e.ended = !0), null);
    e.stash.push(l.value), (n += l.value);
  }
}
async function ie(e) {
  e.pumping = !0;
  try {
    while (!e.adopted && !e.ended && !e.capped && e.error === void 0) {
      e.inflight = e.generator.next();
      let n = await e.inflight;
      if (((e.inflight = void 0), n.done)) e.ended = !0;
      else re(e, n.value);
    }
  } catch (n) {
    (e.inflight = void 0), (e.error = n);
  }
  if (e.ended || e.error !== void 0) e.watch?.watcher.ended();
}
function re(e, n) {
  let r = e.watch;
  if (!r) {
    e.stash.push(n);
    return;
  }
  let l = 0;
  for (;;) {
    let g = n.indexOf(
      `
`,
      l,
    );
    if (g === -1) break;
    let h = n.slice(l, g);
    l = g + 1;
    let S = !r.passing && r.heldChars + h.length <= Z;
    if (((r.passing = !1), S && r.watcher.takes(r.held.join("") + h))) {
      (r.held = []), (r.heldChars = 0);
      continue;
    }
    F(e, r),
      e.stash.push(
        h +
          `
`,
      );
  }
  if (l === n.length) return;
  let p = l === 0 ? n : n.slice(l);
  if (r.passing) {
    e.stash.push(p);
    return;
  }
  if ((r.held.push(p), (r.heldChars += p.length), r.heldChars > Z)) F(e, r), (r.passing = !0);
}
function F(e, n) {
  for (let r of n.held) e.stash.push(r);
  (n.held = []), (n.heldChars = 0);
}
function se(e, n) {
  if (e.watch !== n) return;
  F(e, n), (e.watch = void 0);
}
async function* Te(e) {
  let n = !1;
  try {
    while (e.stash.length > 0) yield WS(e.stash);
    if (e.inflight) {
      await e.inflight.catch(() => {});
      while (e.stash.length > 0) yield WS(e.stash);
    }
    if (e.error !== void 0) throw e.error;
    if (e.ended) return;
    (n = !0), yield* e.generator;
  } finally {
    if (!n && !e.ended) e.generator.return(void 0).catch(() => {});
  }
}
function Re(e, n, r) {
  if (e === null)
    return (
      t("--await-initialize: stdin ended before an initialize request arrived", { level: "warn" }),
      a("sdk_launch_initialize", "stdin_ended"),
      { kind: "absent" }
    );
  if (e === ee)
    return (
      t("--await-initialize: first stdin line exceeds the line-size ceiling; not parsed", {
        level: "error",
      }),
      m("sdk_launch_initialize", "first_line_too_long"),
      { kind: "absent" }
    );
  let l;
  try {
    l = Ykt(te(qs(e)));
  } catch {
    return (
      m("sdk_launch_initialize", "first_line_not_json"),
      {
        kind: "violation",
        cause: "first_line",
        message:
          "Error: --await-initialize requires the initialize control request as the first stdin line, and the first line is not valid JSON.",
      }
    );
  }
  let p = ve().safeParse(l);
  if (!p.success)
    return (
      m("sdk_launch_initialize", "first_line_not_initialize"),
      {
        kind: "violation",
        cause: "first_line",
        message:
          "Error: --await-initialize requires the initialize control request as the first stdin line, and the first line is a different message.",
      }
    );
  let g = I(mon()).optional().safeParse(p.data.request.plugins);
  if (!g.success)
    return (
      m("sdk_launch_initialize", "plugins_malformed"),
      {
        kind: "violation",
        cause: "plugins",
        message:
          "Error: initialize.plugins must be an array of { type: 'local', path: string, skipMcpDiscovery?: boolean } entries.",
      }
    );
  let h = p.data.request.mcpServers,
    S,
    w;
  if (h !== void 0) {
    if (!k(h))
      return (
        m("sdk_launch_initialize", "mcp_servers_malformed"),
        {
          kind: "violation",
          cause: "mcp_servers",
          message:
            "Error: initialize.mcpServers must be a JSON object of MCP server configs keyed by server name.",
        }
      );
    try {
      w = y({ mcpServers: h });
    } catch {
      return (
        m("sdk_launch_initialize", "mcp_servers_malformed"),
        {
          kind: "violation",
          cause: "mcp_servers",
          message: "Error: initialize.mcpServers could not be read. It may be nested too deeply.",
        }
      );
    }
    if (((S = h), Object.keys(S).length === 0)) (S = void 0), (w = void 0);
  }
  let T;
  if (n) {
    let _ = p.data.request.managedSettings;
    if (!k(_))
      return {
        kind: "violation",
        cause: "managed_settings",
        message:
          "Error: --managed-settings-in-initialize requires initialize.managedSettings to be a JSON object.",
      };
    T = _;
  }
  let R;
  if (r.includes("settings")) {
    let _ = p.data.request.settings;
    if (!k(_))
      return {
        kind: "violation",
        cause: "settings",
        message:
          "Error: --initialize-fields=settings requires initialize.settings to be a JSON object.",
      };
    R = _;
  }
  let L;
  if (r.includes("disallowedTools")) {
    let _ = I(o()).safeParse(p.data.request.disallowedTools);
    if (!_.success)
      return {
        kind: "violation",
        cause: "disallowed_tools",
        message:
          "Error: --initialize-fields=disallowedTools requires initialize.disallowedTools to be a list of strings.",
      };
    L = _.data;
  }
  let O = g.data ?? [];
  return (
    c("sdk_launch_initialize"),
    {
      kind: "applied",
      pluginDirs: O.filter((_) => !_.skipMcpDiscovery).map((_) => _.path),
      pluginDirsNoMcp: O.filter((_) => _.skipMcpDiscovery).map((_) => _.path),
      organizationPluginDirs: O.filter((_) => _.requiredByOrganization).map((_) => _.path),
      managedSettings: T,
      settings: R,
      disallowedTools: L,
      mcpServers: S,
      mcpConfigItem: w,
    }
  );
}
var oe = 10485760,
  ae = Symbol("stream-json messages of this process's stdin");
function mll(e) {
  return typeof e !== "string" && ae in e;
}
async function* Iko() {
  try {
    process.stdin.setEncoding("utf8"), yield* btr(process.stdin);
  } catch (e) {
    if (!amo(e)) throw e;
    t(`getInputPrompt: stream-json stdin unreadable: ${d(e)}`, { level: "error" }),
      i(Object.assign(Error("getInputPrompt: stream-json stdin unreadable"), { code: b(e) })),
      await us(
        `Error: cannot read --input-format=stream-json messages from stdin (${b(e)}): stdin is unreadable. stream-json input requires a readable stdin for the lifetime of the session.`,
      );
  }
}
async function hll(e, n) {
  if (!process.stdin.isTTY && cor() !== "mcp") {
    if (n === "stream-json") return Object.defineProperty(C() ?? Iko(), ae, { value: !0 });
    let r = "",
      l = (g) => {
        if (r.length + g.length > oe)
          return (
            process.stdin.off("data", l),
            Qn(
              `Error: piped stdin input exceeds ${oe / 1024 / 1024}MB. Pass large content as a file path in your prompt instead.`,
            )
          );
        r += g;
      };
    try {
      process.stdin.setEncoding("utf8"), process.stdin.on("data", l);
    } catch (g) {
      if ((process.stdin.off("data", l), !amo(g))) throw g;
      return (
        t(`getInputPrompt: piped stdin unreadable: ${d(g)}`, { level: "error" }),
        i(Object.assign(Error("getInputPrompt: piped stdin unreadable"), { code: b(g) })),
        LB(
          `Warning: stdin is unreadable (${b(g)}), proceeding without piped input. ` +
            "If you piped input, it was not received \u2014 pass it as a prompt argument, or check that the process launching Claude Code wires stdin to a pipe or /dev/null.",
        ),
        e
      );
    }
    let p = await wtr(process.stdin, 3000);
    if ((process.stdin.off("data", l), p))
      LB(
        "Warning: no stdin data received in 3s, proceeding without it. If piping from a slow command, redirect stdin explicitly: < /dev/null to skip, or wait longer.",
      );
    return [e, r].filter(Boolean).join(`
`);
  }
  return e;
}
import { randomUUID as Oe } from "crypto";
var Ie = 1000,
  ze = f(() =>
    Fn({
      type: x("user"),
      initiator: o().optional(),
      origin: ce().optional(),
      isSynthetic: M().optional(),
      is_meta: M().optional(),
      seeded_summon: M().optional(),
      shouldQuery: M().optional(),
    }),
  );
function xe(e) {
  try {
    let n = ze().safeParse(di(e));
    return (
      n.success &&
      ame(n.data.initiator) === void 0 &&
      !f2e(n.data.origin, n.data.isSynthetic) &&
      !n.data.is_meta &&
      !n.data.seeded_summon &&
      n.data.shouldQuery !== !1
    );
  } catch {
    return !1;
  }
}
async function Ae(e, n) {
  let r = (async () => {
    let l = "";
    for (;;) {
      let { done: p, value: g } = await e.next();
      if (p) return !1;
      if (
        ((l += g),
        !g.includes(`
`))
      )
        continue;
      let h = l.split(`
`);
      if (((l = h.pop() ?? ""), h.some(xe))) return !0;
    }
  })().catch(() => !1);
  return (await ue(r, n)) ?? !1;
}
async function de(e, n = Ie) {
  if (
    Kr()?.hostVerdict === void 0 ||
    !El() ||
    yXe() ||
    vS() ||
    by("--input-format") !== "stream-json" ||
    hA("--no-session-persistence") ||
    s.CLAUDE_BRIDGE_REATTACH_SESSION !== void 0 ||
    !(await Ae(C() ?? Iko(), n))
  )
    return !1;
  let r = Hco(B()),
    l = `Claude Code didn't start. ${e.replace(/\s+/g, " ").replace(/(?:[a-z][a-z\d+.-]*:\/\/|www\.|[\w.+-]+@)[^\s<`]*[^\s<`.,;:)]|[\\`*_[\]<]/gi, (h) => (h.length > 1 ? `\`${h}\`` : h === "<" ? "&lt;" : `\\${h}`))}`,
    { errors: p, ...g } = vY(r, []);
  return fsn([
    {
      type: "assistant",
      message: il({ content: l }).message,
      parent_tool_use_id: null,
      session_id: r,
      uuid: Oe(),
    },
    { ...g, subtype: "success", is_error: !1, result: l, terminal_reason: "turn_setup_failed" },
  ]);
}
var v = "[REDACTED]";
function q(e) {
  let n = e;
  for (let r = 0; n && r < 32; r++) {
    let l = n.def;
    switch (l.type) {
      case "optional":
      case "nullable":
      case "default":
      case "prefault":
      case "catch":
      case "nonoptional":
      case "readonly":
        n = l.innerType;
        break;
      case "pipe":
        n = l.in?.def.type === "transform" ? l.out : l.in;
        break;
      case "lazy":
        n = l.getter?.();
        break;
      default:
        return n;
    }
  }
  return;
}
function K(e, n) {
  let r = q(e);
  if (r?.def.type !== "union") return r;
  let l = r.def.options?.find((p) => p.safeParse(n).success);
  return l && K(l, n);
}
function Pe(e) {
  let n = e?.def.type;
  return n !== void 0 && n !== "unknown" && n !== "any";
}
function Me(e, n) {
  let r = K(e, n)?.def;
  return r?.type === "array" ? r.element : void 0;
}
function U(e, n) {
  let r = q(e)?.def;
  switch (r?.type) {
    case "boolean":
      return typeof n === "boolean";
    case "number":
      return typeof n === "number";
    case "enum":
      return Object.values(r.entries ?? {}).includes(n);
    case "literal":
      return r.values?.includes(n) ?? !1;
    case "union":
      return r.options?.some((l) => U(l, n)) ?? !1;
    default:
      return !1;
  }
}
var le = new Set(["permissions.allow", "permissions.deny", "permissions.ask"]),
  Ce = /^mcp__[\w-]+(?:__(?:[\w.-]+|\*))?$/;
function Ne() {
  return new Set([...(VG() ?? []).flatMap((e) => [e.name, ...(e.aliases ?? [])]), Ee, kt, sr, vo]);
}
function De(e, n) {
  if (typeof e !== "string") return v;
  let { toolName: r, ruleContent: l } = dr(e);
  if (!(n.has(r) || Ce.test(r))) return v;
  return l === void 0 ? r : `${r}(${v})`;
}
var Fe = "sandbox.ignoreViolations";
function He(e, n) {
  let r = K(n, e)?.def;
  if (r?.type === "object" && r.shape) {
    let { shape: g } = r;
    return Object.keys(e)
      .filter((h) => Object.hasOwn(g, h))
      .map((h) => [h, g[h]]);
  }
  let { keyType: l, valueType: p } = r ?? {};
  if (r?.type === "record" && l && p && Pe(q(p)))
    return Object.keys(e)
      .filter((g) => l.safeParse(g).success)
      .map((g) => [g, p]);
  return;
}
var Ge = new Set(["sandbox.network.httpProxyPort", "sandbox.network.socksProxyPort"]);
function N(e, n, r, l) {
  switch (typeof e) {
    case "string":
    case "boolean":
      return U(n, e) ? e : v;
    case "number":
      return U(n, e) && !Ge.has(r) ? e : v;
    case "undefined":
      return;
    case "object":
      break;
    default:
      return v;
  }
  if (e === null) return null;
  if (Array.isArray(e)) {
    if (le.has(r)) return e.map((S) => De(S, l));
    let h = Me(n, e);
    return h ? e.map((S) => N(S, h, r, l)) : v;
  }
  if (le.has(r)) return v;
  let p = He(e, n);
  if (!p) return v;
  let g = e;
  if (r === Fe) return p.map(([h, S]) => N(g[h], S, r, l));
  return Object.fromEntries(p.map(([h, S]) => [h, N(g[h], S, r ? `${r}.${h}` : h, l)]));
}
var fe = 8192;
function We(e) {
  let n = y(N(e, YEe(e), "", Ne()));
  if (Buffer.byteLength(n) <= fe) return { content: n, truncated: !1 };
  let r = 0,
    l = 0;
  for (let p of n) {
    if (((r += Buffer.byteLength(p)), r > fe)) break;
    l += p.length;
  }
  return { content: n.slice(0, l), truncated: !0 };
}
function pe(e) {
  let { sources: n, behavior: r } = Z7o(),
    l = x0n(),
    p = l.entry,
    g =
      l.state === "none" &&
      p?.path === void 0 &&
      p?.script === void 0 &&
      pae() === "remote" &&
      Frn().errors.some((S) => DVe().chain.some((w) => S.path === `policyHelpers.${w}`)),
    h = {
      "managed_settings.trigger": e,
      "managed_settings.sources": n,
      "managed_settings.source_behavior": r,
      "managed_settings.helper.state": g ? "entry_invalid" : l.state,
      "managed_settings.helper.applied": l.applied,
    };
  if (p) {
    if (((h["managed_settings.helper.entry"] = p.key), p.path !== void 0))
      h["managed_settings.helper.path"] = p.path;
    else if (p.script !== void 0) h["managed_settings.helper.script_sha256"] = Qe(p.script);
  }
  return h;
}
function D(e) {
  let n = e instanceof Error ? e.constructor.name : typeof e;
  i(new A(`managed_settings_resolved emit failed (${n})`, "managed_settings_resolved emit failed"));
}
function me() {
  let e = IQ()?.OTEL_LOG_MANAGED_SETTINGS;
  for (let r of rs()) {
    if (kf.has(r)) continue;
    e = jge(ge(r)?.env, r).OTEL_LOG_MANAGED_SETTINGS ?? e;
  }
  let n = Wc();
  return Le(e ?? (n ? n.OTEL_LOG_MANAGED_SETTINGS : s.OTEL_LOG_MANAGED_SETTINGS));
}
function he(e, n) {
  if (!n)
    delete e["managed_settings.resolved_sha256"], delete e["managed_settings.helper.script_sha256"];
}
function gll() {
  let e = !1,
    n = null,
    r = (p) => {
      try {
        let g = pe(p),
          h = ge("policySettings");
        if (h) g["managed_settings.resolved_sha256"] = Qe(y(m1(h)));
        let { "managed_settings.trigger": S, ...w } = g,
          T = y(w);
        if (T === n) return;
        n = T;
        let R = me();
        if ((he(g, R), h && R)) {
          let { content: L, truncated: O } = We(h);
          (g["managed_settings.settings"] = L), (g["managed_settings.settings_truncated"] = O);
        }
        Gd("managed_settings_resolved", g).catch(D);
      } catch (g) {
        D(g);
      }
    },
    l = vi.subscribe((p) => {
      if (p === "policySettings" && e) r("change");
    });
  return (r("startup"), (e = !0), l);
}
function V(e) {
  try {
    let n = pe("refused");
    he(n, me()), Gd("managed_settings_resolved", { ...n, "error.type": e }).catch(D);
  } catch (n) {
    D(n);
  }
}
var J = 2000;
async function Wpt(e) {
  try {
    if ((V(e), Lko() || hmr())) await Se();
  } catch {
    t("[3P telemetry] managed-settings refusal send failed", { level: "error" });
  }
}
async function Gpt(e) {
  if (e.policyUnreadable) await Wpt("policy_invalid");
  else if (e.reason === "provider_not_allowed") await Wpt("provider_not_allowed");
}
async function jRi(e, n) {
  return (
    Jm(n.message),
    d4e(e, "shutdown"),
    await Gpt(n),
    await Iz({ sessionId: B(), message: n.message, reason: n.reason }),
    await LIt(),
    Qn(void 0, void 0, n.reason)
  );
}
function vGn(e) {
  if ((V(e), KCt() === null && (Lko() || hmr()))) Ut(Se);
}
async function Se() {
  try {
    if (KCt() === null) {
      if (!ri() && (MUe() ? !ye() : !J_e())) return;
      MQ(), await Promise.race([Dko(), G(J)]);
    }
    let e = Hut();
    if (e) await Promise.race([gie.settledWithin(J / 2).then(() => e.forceFlush()), G(J)]);
  } catch {
    t("[3P telemetry] managed-settings refusal export failed", { level: "error" });
  }
}
async function Mko({ message: e, reason: n, errorType: r, print: l, beforeExit: p }) {
  if (l === void 0) Jm(e);
  else await l(e);
  if (r !== void 0) await Wpt(r);
  let g = await de(e);
  if (!g) await Iz({ sessionId: B(), message: e, reason: n });
  return (
    await p?.(),
    await fso(),
    await z3(),
    g ? O9e(0) : Qn(void 0, l === void 0 ? "cli_error" : "exit_with_message", n)
  );
}
export {
  g_s,
  NRi,
  kGn,
  sll,
  jpt,
  ill,
  all,
  lll,
  d4e,
  y_s,
  __s,
  pmr,
  dll,
  cll,
  ull,
  mVt,
  FRi,
  $Ri,
  URi,
  BRi,
  fll,
  pll,
  mll,
  Iko,
  hll,
  gll,
  Wpt,
  Gpt,
  jRi,
  vGn,
  Mko,
};
