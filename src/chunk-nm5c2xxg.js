// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { w4e } from "/$bunfs/root/chunk-j93ptx7d.js";
import { Z4e, JAe } from "/$bunfs/root/chunk-9w8wt5by.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, M, ce, x, j, I, Te, u, pt, jo, qY } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { $zn } from "/$bunfs/root/chunk-eym78edq.js";
import { Ua, pee, Hc, Lw, wu } from "/$bunfs/root/chunk-8e8ebty4.js";
import { y, te, x_, WD, P_, WW, cC } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { bln } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { createHash as me } from "crypto";
import { constants as v } from "fs";
import z from "path";
import { open as L } from "fs/promises";
import J from "path";
var T = 120;
function U(e) {
  return e.length > T ? `${ne(e, T)}...` : e;
}
function Fw(e) {
  return bln(y(U(e)));
}
function wEi(e) {
  if (typeof e === "string") return Fw(e);
  let t = y(e) ?? String(e);
  return t.length <= T ? bln(t) : bln(y(U(t)));
}
async function CP(e, t, r, s = []) {
  let n = J.resolve(e, t),
    i = Fw(t),
    a = [e, ...s];
  if ((Lw(t) && !Hc(t)) || (Lw(n) && !Hc(n)))
    throw new A(
      `${r}: ${i} is an automounter path (macOS /Network, or the bare /net root) \u2014 refusing it (a lookup there is a network request)`,
      "plugin eval: a repo-authored path is an automounter path \u2014 refusing it",
    );
  let c = wu(n) || (wu(t) && !Ua(n, e));
  if (Ua(t, e) && s.every((h) => Ua(n, h)) && !c)
    throw new A(
      `${r}: ${i} is a network-reaching path (UNC / automount) \u2014 refusing it`,
      "plugin eval: a repo-authored path is network-reaching \u2014 refusing it",
    );
  let m,
    k = await WW(cC, n, {
      anchors: a,
      ...P_(),
      onOutcome: (h) => {
        if (h.kind === "resolved") m = h.path;
      },
    });
  if (k === WD)
    throw new A(
      `${r}: ${i} passes through a link whose target the operating system may resolve to a different folder than the one Claude Code checked (for example, a target that is not valid UTF-8, or on Windows one with ".." after a folder name or too many links in a row) \u2014 refusing it. Point each link on the way straight at its folder with a plain full path`,
      "plugin eval: a repo-authored path has a link the OS may resolve elsewhere \u2014 refusing it",
    );
  if (k === x_)
    throw new A(
      `${r}: ${i} passes through a component that cannot be examined (unreadable, a link or junction whose target does not exist, or a symlink chain too long to follow) \u2014 refusing it (it could not be vetted)`,
      "plugin eval: a repo-authored path has an unexaminable component \u2014 refusing it",
    );
  if (k !== void 0)
    throw new A(
      `${r}: ${i} passes through a symlink to a network-reaching path (or a dotted one that cannot be vetted) \u2014 refusing it`,
      "plugin eval: a repo-authored path links to a network-reaching path \u2014 refusing it",
    );
  if (m !== void 0 && pee(m))
    throw new A(
      `${r}: ${i} leads to an automounter map directory (/net, /net/<host>; macOS /Network, /home) \u2014 refusing it (naming anything in it asks the automounter or a host)`,
      "plugin eval: a repo-authored path lands on an automounter map directory \u2014 refusing it",
    );
}
import N from "path";
var Q = 8192,
  B = 50000000,
  ee = /^[is]*$/;
function D(e) {
  let r = 0,
    s = 1,
    n = 0,
    i = !1,
    a = !1,
    c = !1;
  for (let l = 0; l < e.length; l++) {
    let p = e[l];
    if (p === "(" || p === ")" || p === "|")
      return {
        problem:
          'expect: /regex/ guards use a small dialect \u2014 literals, ".", escapes, character classes, and quantifiers (* + ? {m,n}) on single atoms, with optional ^ and $; no groups "(\u2026)", alternation "|", backreferences, or lookaround. Use a list of literals, a type name, or several simpler guards instead',
      };
    if (p === "^") {
      if (l !== 0)
        return {
          problem:
            'expect: /regex/ guards use a small dialect \u2014 literals, ".", escapes, character classes, and quantifiers (* + ? {m,n}) on single atoms, with optional ^ and $; no groups "(\u2026)", alternation "|", backreferences, or lookaround. Use a list of literals, a type name, or several simpler guards instead',
        };
      (i = !0), (a = !1), (c = !1);
      continue;
    }
    if (p === "$") {
      if (l !== e.length - 1)
        return {
          problem:
            'expect: /regex/ guards use a small dialect \u2014 literals, ".", escapes, character classes, and quantifiers (* + ? {m,n}) on single atoms, with optional ^ and $; no groups "(\u2026)", alternation "|", backreferences, or lookaround. Use a list of literals, a type name, or several simpler guards instead',
        };
      continue;
    }
    let w = null;
    if (p === "*") w = { lo: 0, hi: 1 / 0 };
    else if (p === "+") w = { lo: 1, hi: 1 / 0 };
    else if (p === "?") {
      if (c) {
        c = !1;
        continue;
      }
      w = { lo: 0, hi: 1 };
    } else if (p === "{") {
      let g = /^\{(\d+)(?:,(\d*))?\}/.exec(e.slice(l));
      if (g) {
        let S = Number(g[1]),
          _ = g[2] === void 0 ? S : g[2] === "" ? 1 / 0 : Number(g[2]);
        if (_ < S) return { problem: `quantifier ${g[0]} has max < min` };
        (w = { lo: S, hi: _ }), (l += g[0].length - 1);
      }
    }
    if (w !== null) {
      if (!a) return { problem: "a quantifier must follow a single character, escape, or class" };
      if (((n += (w.hi === 1 / 0 ? w.lo : w.hi) - 1), w.hi === 1 / 0)) r++;
      else s *= w.hi - w.lo + 1;
      (a = !1), (c = !0);
      continue;
    }
    if (((c = !1), p === "\\")) {
      let g = e[l + 1];
      if (g === void 0) return { problem: "pattern ends with a lone backslash" };
      if (/[1-9]/.test(g) || g === "k")
        return {
          problem:
            'expect: /regex/ guards use a small dialect \u2014 literals, ".", escapes, character classes, and quantifiers (* + ? {m,n}) on single atoms, with optional ^ and $; no groups "(\u2026)", alternation "|", backreferences, or lookaround. Use a list of literals, a type name, or several simpler guards instead',
        };
      if (((a = g !== "b" && g !== "B"), a)) n++;
      l++;
      continue;
    }
    if (p === "[") {
      l++;
      while (l < e.length && e[l] !== "]") {
        if (e[l] === "\\") l++;
        l++;
      }
      if (l >= e.length) return { problem: "unterminated character class" };
      (a = !0), n++;
      continue;
    }
    (a = !0), n++;
  }
  if (s > B) return { problem: "too many optional/bounded repeats for an expect: guard" };
  let m = (l) => {
      let p = 1;
      for (let w = 1; w <= r; w++) p = (p * (l + w)) / w;
      return (i ? 1 : Math.max(1, l)) * p * s * (l + n);
    },
    k = 0,
    h = Q;
  while (k < h) {
    let l = Math.ceil((k + h) / 2);
    if (m(l) <= B) k = l;
    else h = l - 1;
  }
  if (k < 16)
    return {
      problem:
        "this combination of repeats leaves no useful subject length under the matching budget \u2014 use fewer quantifiers",
    };
  return { maxSubject: k, problem: null };
}
var re = new Set(["string", "number", "bool", "boolean", "object", "array"]);
function P(e, t) {
  let r = e;
  for (let s of t.split(".")) {
    if (!De(r)) return;
    if (Array.isArray(r)) {
      if (!/^\d+$/.test(s)) return;
      r = r[Number(s)];
      continue;
    }
    r = Object.hasOwn(r, s) ? r[s] : void 0;
  }
  return r;
}
function lWn(e, t, r = "") {
  for (let [s, n] of Object.entries(t)) {
    let i = r ? `${r}.${s}` : s,
      a = P(e, i),
      c = oe(a, n, i, e);
    if (c !== null) return c;
  }
  return null;
}
function oe(e, t, r, s) {
  if (Array.isArray(t))
    return t.some((i) => H(e, i)) ? null : `${r} = ${R(e)} is not one of [${t.join(", ")}]`;
  if (typeof t === "object" && t !== null) return lWn(s, t, r);
  let n = G(t);
  if (n !== null) {
    let i =
        typeof e === "string"
          ? e
          : typeof e === "number" || typeof e === "boolean"
            ? String(e)
            : null,
      a = D(n.source);
    if (!("maxSubject" in a)) return `${r}: ${t} is not a usable guard (${a.problem})`;
    let c = a.maxSubject;
    if (i !== null && i.length > c)
      return `${r} is ${i.length} characters, more than this /regex/ guard checks (${c})`;
    return i !== null && n.test(i) ? null : `${r} = ${R(e)} does not match ${t}`;
  }
  if (re.has(t)) {
    let i = t === "boolean" ? "bool" : t;
    return ie(e) === i ? null : `${r} = ${R(e)} is not a ${t}`;
  }
  return H(e, t) ? null : `${r} = ${R(e)} is not "${t}"`;
}
function H(e, t) {
  if (typeof e === "string") return e === t;
  if (typeof e === "number" || typeof e === "boolean") return String(e) === t;
  return !1;
}
function G(e) {
  let t = /^\/(.+)\/([a-z]*)$/s.exec(e);
  if (!t) return null;
  return new RegExp(t[1] ?? "", t[2] ?? "");
}
function ie(e) {
  if (Array.isArray(e)) return "array";
  if (e === null || e === void 0) return "missing";
  if (typeof e === "boolean") return "bool";
  return typeof e;
}
function R(e) {
  if (e === void 0) return "(missing)";
  let t = y(e);
  return t.length > 80 ? `${ne(t, 77)}...` : t;
}
var O = 32;
function bEi(e, t = "") {
  let r = [];
  if (t === "") {
    let s = X(e);
    if (s > O)
      return (
        r.push(
          `expect: ${s} guards is more than the ${O} one responder may carry \u2014 every call checks each of them; keep the ones that catch a wrong call`,
        ),
        r
      );
  }
  for (let [s, n] of Object.entries(e)) {
    let i = t ? `${t}.${s}` : s;
    if (Array.isArray(n)) {
      if (n.length === 0)
        r.push(
          `expect.${i}: an empty list of allowed values can never be satisfied \u2014 list at least one`,
        );
      continue;
    }
    if (typeof n === "object" && n !== null) {
      r.push(...bEi(n, i));
      continue;
    }
    if (/^\/.*\/[a-z]*$/s.test(n))
      try {
        let a = G(n),
          c = a ? D(a.source) : null;
        if (a && !ee.test(a.flags))
          r.push(`expect.${i}: ${n} \u2014 only the i and s flags are supported in expect: guards`);
        else if (c && c.problem !== null) r.push(`expect.${i}: ${n} \u2014 ${c.problem}`);
      } catch (a) {
        r.push(
          `expect.${i}: invalid regular expression ${n} (${a instanceof Error ? a.message : String(a)}) \u2014 a value written /like this/ is read as a regex; for a literal that starts and ends with a slash, write a one-element list: ["${n}"]`,
        );
      }
  }
  return r;
}
var se = /^(?!\.{1,2}$)[A-Za-z0-9._-]+$/;
async function hhs(e, t, r, s, n = Number.POSITIVE_INFINITY) {
  let i = null,
    a = [],
    c = 0;
  for (let k of e.matchAll(
    /\{\{\s*(input\.[A-Za-z0-9_.-]+|file:(?:[^{}]|\{input\.[A-Za-z0-9_.-]+\})+?)\s*\}\}/g,
  )) {
    a.push(e.slice(c, k.index)), (c = k.index + k[0].length);
    let h = k[1] ?? "";
    if (h.startsWith("input.")) {
      let g = P(t, h.slice(6)),
        S = g === void 0 ? "" : typeof g === "string" ? g : y(g);
      a.push(S.length > n ? `${ne(S, n)}\u2026 [${S.length - n} more characters omitted]` : S);
      continue;
    }
    let l = h.slice(5).trim(),
      p = null;
    if (
      ((l = l.replace(/\{input\.([A-Za-z0-9_.-]+)\}/g, (g, S) => {
        let _ = P(t, S),
          F = _ === void 0 || _ === null ? "" : String(_);
        if (!se.test(F)) p = `{input.${S}} = ${R(_)} is not a plain file-name segment`;
        return F;
      })),
      p !== null)
    ) {
      i ??= p;
      continue;
    }
    let w = N.resolve(r, l);
    if (!ae(r, w)) {
      i ??= `{{file:${l}}} names a path outside the mock's directory`;
      continue;
    }
    a.push(
      s(w).then((g) => {
        if (typeof g !== "string") return ((i ??= `{{file:${l}}}: ${g.problem}`), "");
        return g;
      }),
    );
  }
  a.push(e.slice(c));
  let m = await Promise.all(a);
  if (i !== null) return { ok: !1, reason: i };
  return { ok: !0, text: m.join("") };
}
function ae(e, t) {
  let r = N.relative(e, t);
  return r !== "" && !r.startsWith("..") && !N.isAbsolute(r);
}
function X(e) {
  let t = 0;
  for (let r of Object.values(e))
    if (((t += typeof r === "object" && r !== null && !Array.isArray(r) ? X(r) : 1), t > O)) break;
  return t;
}
import { createConnection as ue } from "net";
var Kwo = "eval aborted by mock",
  bpt = "mock agent responder failed";
var pe = f(() =>
    u({
      verdict: j(["ok", "tool_error", "abort"]),
      text: o(),
      replay: j(["hit", "miss"]).optional(),
    }),
  ),
  fe = 4194304;
async function W(e, t, r) {
  try {
    let s = await ge(
      e.socketPath,
      `${y({ token: e.token, ...t })}
`,
      r,
    );
    return pe().parse(te(s));
  } catch (s) {
    return (
      process.stderr.write(`eval mock stand-in: agent relay failed: ${d(s)}
`),
      { verdict: "abort", text: `${bpt} (harness_unreachable) \u2014 see the eval debug log` }
    );
  }
}
function ge(e, t, r) {
  return new Promise((s, n) => {
    if (r.aborted) {
      n(Error("aborted"));
      return;
    }
    let i = ue({ path: e }),
      a = Buffer.alloc(0),
      c = !1,
      m = (h, l) => {
        if (c) return;
        if (((c = !0), r.removeEventListener("abort", k), i.destroy(), h !== null)) n(h);
        else s(l ?? "");
      },
      k = () => m(Error("aborted"));
    r.addEventListener("abort", k, { once: !0 }),
      i.once("connect", () => i.write(t)),
      i.on("data", (h) => {
        if (((a = Buffer.concat([a, h])), a.length > fe)) {
          m(Error("relay response too large"));
          return;
        }
        let l = a.indexOf(10);
        if (l !== -1) m(null, a.subarray(0, l).toString("utf8"));
      }),
      i.once("error", (h) => m(h)),
      i.once("close", () => m(Error("harness closed the relay without answering")));
  });
}
var de = f(() => {
    let e = qY(() => pt([o(), I(o()), Te(o(), e)])),
      t = Te(o(), e).nullable(),
      r = jo("kind", [
        u({ kind: x("fixed"), body: o(), isError: M(), expect: t, baseDir: o() }),
        u({
          kind: x("agent"),
          prompt: o(),
          abortWhen: o().nullable(),
          expect: t,
          baseDir: o(),
          replay: u({ mockHash: o(), replayDir: o(), pinned: Te(o(), o()) }).default({
            mockHash: "",
            replayDir: "",
            pinned: {},
          }),
        }),
      ]);
    return u({
      registeredName: o(),
      server: o(),
      nonce: o(),
      callLogPath: o(),
      tools: I(u({ name: o(), description: o(), inputSchema: Te(o(), ce()) })),
      responders: Te(o(), r),
      agent: u({ socketPath: o(), token: o() }).nullable(),
    });
  }),
  V = 1048576;
async function zjd(e, t) {
  if (!e) throw Error("missing spec path");
  let r = await Se(e);
  if (t !== void 0 && me("sha256").update(r).digest("hex") !== t)
    throw Error(
      "spec file does not match the hash the harness launched this stand-in with \u2014 refusing to serve it",
    );
  let s = xe(r),
    n = he(s),
    i = new $zn();
  if (!(await K(s.callLogPath, y({ ready: s.nonce, server: s.server }))))
    throw Error(
      "could not write the identity line to the run call log \u2014 refusing to serve unidentified",
    );
  await n.connect(i),
    process.stdin.on("end", () => void n.close()),
    process.stdin.on("error", () => void n.close());
}
function he(e) {
  let t = 0,
    r = new AbortController(),
    s = { spec: e, signal: r.signal },
    n = new w4e({ name: `eval-mock/${e.server}`, version: "1" }, { capabilities: { tools: {} } });
  (n.onclose = () => r.abort()),
    n.setRequestHandler(Z4e, async () => ({
      tools: e.tools.map((c) => ({
        name: c.name,
        description: c.description,
        inputSchema: { type: "object", ...c.inputSchema },
      })),
    }));
  let i = Promise.resolve();
  n.setRequestHandler(JAe, (c) => {
    let m = i.then(() => a(c.params));
    return ((i = m.catch(() => {})), m);
  });
  async function a(c) {
    let m = c.name,
      k = c.arguments ?? {},
      h = Date.now(),
      l = Object.hasOwn(e.responders, m) ? e.responders[m] : void 0,
      p =
        l === void 0
          ? { verdict: "tool_error", text: `no mock for ${e.server}/${m}` }
          : await be(l, k, s, m),
      w = {
        nonce: e.nonce,
        seq: t++,
        server: e.server,
        tool: m,
        responder: l?.kind ?? "fixed",
        input: ye(k),
        verdict: p.verdict,
        output: Y(p.text),
        ms: Date.now() - h,
        ...(p.replay && { replay: p.replay }),
      };
    if (!(await K(e.callLogPath, y(w))) && p.verdict === "abort")
      process.stderr.write(`eval mock stand-in: could not write the abort record to the call log
`);
    switch (p.verdict) {
      case "ok":
        return { content: [{ type: "text", text: Ycr(p.text) }] };
      case "tool_error":
        return { content: [{ type: "text", text: Ycr(p.text) }], isError: !0 };
      case "abort":
        return {
          content: [{ type: "text", text: `${Kwo} ${e.nonce}: ${e.server}/${m} \u2014 ${p.text}` }],
          isError: !0,
        };
    }
  }
  return n;
}
async function be(e, t, r, s = "") {
  if (e.expect !== null) {
    let n = lWn(t, e.expect);
    if (n !== null) return { verdict: "abort", text: `input violates expect: ${n}` };
  }
  switch (e.kind) {
    case "agent": {
      if (!r || r.spec.agent === null)
        return {
          verdict: "tool_error",
          text: "agent mock responder called without a harness relay",
        };
      return W(
        r.spec.agent,
        { registeredName: r.spec.registeredName, tool: s, input: t },
        r.signal,
      );
    }
    case "fixed": {
      let n = await hhs(e.body, t, e.baseDir, ghs);
      if (!n.ok) return { verdict: "tool_error", text: n.reason };
      return { verdict: e.isError ? "tool_error" : "ok", text: n.text };
    }
  }
}
async function ghs(e) {
  try {
    await CP(z.dirname(e), z.basename(e), "mock fixture");
    let t = await L(e, v.O_RDONLY | (E() === "windows" ? 0 : v.O_NONBLOCK));
    try {
      let r = await t.stat();
      if (!r.isFile()) return { problem: "is not a regular file" };
      if (r.size > V) return { problem: `is ${r.size} bytes, over the ${V}-byte fixture limit` };
      return (await Z(t, r.size)).toString("utf8");
    } finally {
      await t.close();
    }
  } catch (t) {
    return { problem: q(t) ? "no such fixture" : `could not be read (${b(t) ?? d(t)})` };
  }
}
var kEi = 16384,
  C = 16384;
function Y(e) {
  return e.length > C ? `${ne(e, C)}\u2026[truncated]` : e;
}
function ye(e) {
  let t = y(e) ?? "";
  return t.length > C ? Y(t) : e;
}
async function K(e, t) {
  try {
    let r = v.O_WRONLY | v.O_APPEND | v.O_CREAT | (E() === "windows" ? 0 : v.O_NONBLOCK),
      s = await L(e, r, 384);
    try {
      if (!(await s.stat()).isFile()) return !1;
      let n = Buffer.from(
          `${t}
`,
          "utf8",
        ),
        i = 0;
      while (i < n.length) {
        let { bytesWritten: a } = await s.write(n, i);
        if (a <= 0) return !1;
        i += a;
      }
      return !0;
    } finally {
      await s.close();
    }
  } catch {
    return !1;
  }
}
async function Z(e, t) {
  let r = Buffer.alloc(t),
    s = 0;
  while (s < t) {
    let { bytesRead: n } = await e.read({ buffer: r, offset: s, position: s });
    if (n <= 0) break;
    s += n;
  }
  return r.subarray(0, s);
}
function Ycr(e) {
  return ke.test(e.trimStart()) ? `${we}${e.trimStart()}` : e;
}
var we = "| ",
  ke = new RegExp(
    `^(?:${Kwo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}|MCP server "|MCP error -32000: Connection closed)`,
  );
function xe(e) {
  return de().parse(te(e));
}
var Ee = 4194304;
async function Se(e) {
  await CP(z.dirname(e), z.basename(e), "mock spec");
  let t = await L(e, v.O_RDONLY | (E() === "windows" ? 0 : v.O_NONBLOCK));
  try {
    let r = await t.stat();
    if (!r.isFile()) throw Error("spec path is not a regular file \u2014 refusing to read it");
    if (r.size > Ee)
      throw Error("spec file is over the size limit the harness writes \u2014 refusing to read it");
    return (await Z(t, r.size)).toString("utf8");
  } finally {
    await t.close();
  }
}
export { Fw, wEi, CP, lWn, bEi, hhs, Kwo, bpt, zjd, ghs, kEi, Ycr };
