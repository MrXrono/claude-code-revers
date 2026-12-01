// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, u } from "/$bunfs/root/chunk-43ad939j.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { LS } from "/$bunfs/root/chunk-38tv0nzg.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
function fxi(n) {
  switch (n.kind) {
    case "stdout-reader":
      return { authToken: void 0, tunnel: void 0 };
    case "bearer-minter":
      return { authToken: n.authToken, tunnel: void 0 };
    case "tool-container":
    case "runner":
      return { authToken: void 0, tunnel: n.tunnel };
  }
}
var p = f(() =>
  u({
    runner: u({
      pid: T().int().positive(),
      proc_start: o().min(1),
      token_fd: T()
        .int()
        .min(3)
        .optional()
        .catch(void 0),
    }).optional(),
  }),
);
async function jWd({ transport: n, port: e, line: d }) {
  let { tokenSocket: l } = await import("/$bunfs/root/chunk-1fr9kj93.js"),
    r = await x_s({ transport: n, port: e, line: d });
  if ("refusal" in r || r.named === void 0)
    return "refusal" in r ? r : { kind: "tool-container", tunnel: r.tunnel };
  let { tunnel: a, named: t } = r,
    i = { pid: t.pid, procStart: t.proc_start };
  if (s.CCR_AGENT_PROXY_ENABLED)
    return {
      refusal:
        "--session-tunnel does not serve a runner whose session routes git through the agent proxy: it cannot start that relay",
    };
  let { isRunnerSeen: c } = await import("/$bunfs/root/chunk-h47eb47t.js");
  if (!(await c(i)))
    return {
      refusal: `--session-tunnel cannot see the runner that started it (process ${i.pid}), so it could not tell when that runner is gone`,
    };
  return { kind: "runner", tunnel: a, runner: i, tokenFd: l(t.token_fd) };
}
async function x_s({ transport: n, port: e, line: d }) {
  let { parseSessionTunnelEnvelope: l, sessionTunnelRefusal: r } = await import(
      "/$bunfs/root/chunk-1fr9kj93.js"
    ),
    a = l(d),
    t = r(n, e, a);
  if (t !== void 0 || a === void 0)
    return { refusal: `--session-tunnel ${t ?? "needs an envelope on standard input"}` };
  let i = m(d);
  if (i === "unreadable")
    return {
      refusal: '--session-tunnel was handed a "runner" that is not a "pid" and its "proc_start"',
    };
  return { tunnel: a, named: i };
}
function m(n) {
  if (n === void 0) return;
  try {
    let e = p().safeParse(te(n));
    return e.success ? e.data.runner : "unreadable";
  } catch {
    return "unreadable";
  }
}
function WWd(n) {
  let e = LS.CLAUDE_CODE_MCP_SERVE_AUTH_TOKEN;
  if ((LS.unset("CLAUDE_CODE_MCP_SERVE_AUTH_TOKEN"), n !== void 0)) return n;
  return e === void 0 ? { kind: "stdout-reader" } : { kind: "bearer-minter", authToken: e };
}
export { fxi, jWd, x_s, WWd };
