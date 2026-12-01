// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sin, qns, cfo, Yns, J1a, rWt, aCd, ffo } from "/$bunfs/root/chunk-gp5zg7y0.js";
import { execFile as p } from "child_process";
var d = new Set(["EAGAIN", "EMFILE", "ENFILE", "ENOMEM"]);
function cFa(e) {
  return (
    e.status === "timeout" ||
    e.status === "killed" ||
    (e.status === "spawn_error" && e.errno !== null && d.has(e.errno))
  );
}
class c {
  promise = null;
  start() {
    if (this.promise) return;
    this.promise = MZr();
  }
  reset() {
    this.promise = null;
  }
}
var m = new c();
function S(e) {
  if (!e) return { status: "ok", exitCode: 0, errno: null, signal: null };
  let t = e,
    n = typeof t.signal === "string" && t.signal ? t.signal : null;
  if (typeof t.code === "string")
    return { status: "spawn_error", exitCode: null, errno: t.code, signal: null };
  if (t.killed === !0) return { status: "timeout", exitCode: null, errno: null, signal: n };
  if (n) return { status: "killed", exitCode: null, errno: null, signal: n };
  return {
    status: "exited",
    exitCode: typeof t.code === "number" ? t.code : null,
    errno: null,
    signal: null,
  };
}
function _(e, t, n, s) {
  let u = Date.now();
  return new Promise((r) => {
    try {
      p(
        e,
        t,
        {
          encoding: "utf-8",
          timeout: Yns,
          windowsHide: !0,
          ...(n !== void 0 && { maxBuffer: n }),
          ...s,
        },
        (o, a, i) => {
          r({ stdout: a ?? "", stderr: i ?? "", ...S(o), durationMs: Date.now() - u });
        },
      );
    } catch (o) {
      let a = o.code;
      r({
        stdout: "",
        stderr: "",
        status: "spawn_error",
        exitCode: null,
        errno: typeof a === "string" ? a : null,
        signal: null,
        durationMs: Date.now() - u,
      });
    }
  });
}
function l(e) {
  return {
    status: e.status,
    exitCode: e.exitCode,
    errno: e.errno,
    signal: e.signal,
    durationMs: e.durationMs,
    answered:
      e.status === "ok" || (e.status === "exited" && e.exitCode === 1 && e.stderr.includes(aCd)),
  };
}
function uFa(e) {
  return (
    !e.answered &&
    !(e.status === "exited" && e.exitCode === 1) &&
    !(e.status === "spawn_error" && (e.errno === null || !d.has(e.errno)))
  );
}
function h(e) {
  return e.status === "spawn_error" && e.errno === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER";
}
function MZr(e = !1) {
  return (async () => {
    if (ffo()) return w((t) => _(rWt, t, J1a), e);
    return {
      plistStdouts: null,
      hklmStdout: null,
      hkcuStdout: null,
      outcomes: { hklm: null, hkcu: null },
    };
  })();
}
var k = `the value exceeds ${J1a / 1048576} MiB`;
async function w(e, t) {
  let n = (o) => e(["query", o, "/v", cfo]),
    [s, u] = await Promise.all([n(Sin), n(qns)]),
    r = l(s);
  if (s.status === "ok" && !R(s.stdout)) r.answered = !1;
  if (t && !r.answered && s.status === "exited" && s.stderr.trim() !== "") r.answered = await g(e);
  return {
    plistStdouts: null,
    hklmStdout: s.status === "ok" ? s.stdout : null,
    ...(h(s) && { hklmUnreadReason: k }),
    hkcuStdout: u.status === "ok" ? u.stdout : null,
    outcomes: { hklm: r, hkcu: l(u) },
  };
}
function R(e) {
  return new RegExp(`^[ \\t]+${cfo}[ \\t]+REG_`, "im").test(e);
}
async function g(e) {
  let t = await e(["query", Sin]);
  if (t.status === "ok" && t.stdout !== "") return !R(t.stdout);
  let n = Sin.lastIndexOf("\\"),
    s = await e(["query", Sin.slice(0, n)]),
    u = Sin.slice(n).toLowerCase(),
    r = s.stdout.split(/\r?\n/).filter((o) => o.startsWith("HKEY_"));
  return s.status === "ok" && r.length > 0 && !r.some((o) => o.trimEnd().toLowerCase().endsWith(u));
}
function fFa() {
  m.start();
}
function pFa() {
  return m.promise;
}
export { cFa, uFa, MZr, fFa, pFa };
