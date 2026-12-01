// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne, Dw, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Vs } from "/$bunfs/root/chunk-yjb511s0.js";
import { Lz, fM, sNn } from "/$bunfs/root/chunk-dp4gr656.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { uJe } from "/$bunfs/root/chunk-2f28sjd2.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { pn, Wuo } from "/$bunfs/root/chunk-bsm28qf6.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { h9t, nta, H7n, n2l } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Npt } from "/$bunfs/root/chunk-009r54jg.js";
function eGn(e, r) {
  if (!Vs(r)) return d(e);
  return (
    t(`bash spawn failure detail: ${d(e)}`, { level: "error" }),
    "shell command failed (detail withheld on this connection)"
  );
}
import { randomUUID as N } from "crypto";
var H = 262144,
  oko =
    "Not run: this command was sent for a different folder than the one the session is in now. Ask Claude to run it instead.";
async function Sys(e) {
  if (!h9t()) return;
  let r = await H7n({ signal: e, caller: nta, batch: N() });
  if (r === "go") return;
  return r === "stopped"
    ? "Not run: this command was stopped before it started. Send it again if you still want it."
    : r.refused;
}
var b = 600000,
  wys = "[interrupted]",
  y = "[timed out after 10 minutes]",
  U = "[stopped: the command printed more than 100 MB]";
async function tWd(e) {
  let r = e.cwd ?? fe(),
    s = await Sys(e.abortSignal);
  if (s !== void 0) return { outputText: `<${fM}>${pn(s)}</${fM}>`, exitCode: 1 };
  let { command: o } = e,
    u = e.maxOutputChars ?? H,
    { file: l, args: n } =
      Npt() === "powershell"
        ? { file: "pwsh", args: ["-NoProfile", "-Command", o] }
        : { file: "/bin/sh", args: ["-c", o] },
    i = new AbortController(),
    p = setTimeout((M) => M.abort(), b + 2000, i),
    f = AbortSignal.any(e.abortSignal === void 0 ? [i.signal] : [e.abortSignal, i.signal]),
    {
      stdout: g,
      stderr: O,
      code: _,
      exitCode: F,
      timedOut: A,
      maxBufferExceeded: R,
      error: h,
    } = await dt(l, n, {
      abortSignal: f,
      timeout: b,
      cwd: r,
      stdin: "ignore",
      env: await n2l(e.session.host, Gs()),
      extendEnv: !1,
      preserveOutputOnError: !0,
      withoutControllingTerminal: !0,
      abortEndsProcessGroup: !0,
      waitForExitAfterKill: !0,
    }).finally(() => clearTimeout(p)),
    a =
      A || i.signal.aborted
        ? "timeout"
        : e.abortSignal?.aborted === !0
          ? "interrupt"
          : R
            ? "output_limit"
            : void 0,
    S = h && a === void 0 && !h.startsWith(`Command failed with exit code ${_}`) ? h : "";
  if (S) m("input_remote_bash", "spawn_failed");
  else if (a === "timeout") m("input_remote_bash", "timed_out");
  else if (a === "output_limit") m("input_remote_bash", "output_limit");
  else c("input_remote_bash", { interrupted: a === "interrupt" });
  let B = S ? eGn(S, e.session) : "",
    D = a === "timeout" ? y : a === "interrupt" ? wys : a === "output_limit" ? U : "",
    w = F ?? (a === "interrupt" ? 130 : a === "timeout" ? 124 : _);
  return {
    outputText: `<${Lz}>${T(g, u, "")}</${Lz}><${fM}>${T(O || B, u, D)}</${fM}><${sNn}>${w}</${sNn}>`,
    exitCode: w,
  };
}
function T(e, r, s) {
  let o =
      s === ""
        ? ""
        : `
${s}`,
    u = r - o.length,
    l = ne(e, Math.max(u, 0)),
    n = e.length - l.length,
    i = bys(l),
    p = pn(i),
    f = n === 0 && p.length <= u ? p : pn(Wuo(i, u, (g) => P(g + n)));
  return `${f}${f === "" ? s : o}`;
}
function P(e) {
  return `
[output truncated: ${e.toLocaleString("en-US")} more characters not shown]`;
}
var C = /\x1b\[[0-9;:]*m/g;
function I(e) {
  let r = [],
    s = e.slice(2, -1).split(";");
  for (let o = 0; o < s.length; o++) {
    let u = s[o],
      l = qe(u, ":"),
      n = l === "" ? 0 : Number(l);
    if (n === 38 || n === 48 || n === 58) {
      let i = u.includes(":")
        ? u.split(":")
        : s[o + 1] === "5"
          ? s.slice(o, o + 3)
          : s[o + 1] === "2"
            ? s.slice(o, o + 5)
            : [u];
      if (!u.includes(":")) o += i.length - 1;
      if (n !== 38) continue;
      if (i[1] === "5" && i.length === 3 && x(i[2])) r.push("38", "5", i[2]);
      else if (i[1] === "2") {
        let p = i.slice(-3);
        if ((i.length === 5 || i.length === 6) && p.every(x)) r.push("38", "2", ...p);
      }
      continue;
    }
    if (
      n === 0 ||
      n === 1 ||
      n === 2 ||
      n === 3 ||
      n === 4 ||
      n === 9 ||
      (n >= 21 && n <= 24) ||
      n === 29 ||
      (n >= 30 && n <= 37) ||
      n === 39 ||
      (n >= 90 && n <= 97)
    )
      r.push(String(n));
  }
  return r.length === 0 ? "" : `\x1B[${r.join(";")}m`;
}
function bys(e, r = {}) {
  if (r.keepColors !== !0) return E(e);
  let s = e.match(C) ?? [];
  return e
    .split(C)
    .map((o, u) => E(o) + (s[u] === void 0 ? "" : I(s[u])))
    .join("");
}
function E(e) {
  return uJe(Dw(e))
    .replace(
      /\r\n?/g,
      `
`,
    )
    .replace(
      /(?![\t\n])[\p{Cc}\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\u206A-\u206F\u061C\u034F\u180E\u115F\u1160\u3164\uFFA0\uFEFF\uFFF9-\uFFFB\u{E0000}-\u{E007F}]/gu,
      "",
    );
}
function x(e) {
  return e !== void 0 && /^\d{1,3}$/.test(e);
}
export { eGn, oko, Sys, wys, tWd, bys };
