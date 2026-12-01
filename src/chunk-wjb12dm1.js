// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Qn, xne, bp, Qr } from "/$bunfs/root/chunk-65c7tjb8.js";
async function _Se() {
  let { env: s } = await import("/$bunfs/root/chunk-h0yxzgay.js");
  return s.CLAUDE_CODE_CHILD_SESSION ? w : void 0;
}
var w =
    "This setting cannot be changed from an editor started inside a Claude Code session. Start the editor outside the session and try again.",
  h =
    "Claude Design cannot be signed in from inside a Claude Code session. Start the editor outside the session and try again.";
async function ncr(s) {
  let u = [],
    r = 0,
    e = Bun.stdin.stream().getReader();
  for (;;) {
    let { done: o, value: t } = await e.read();
    if (o) break;
    if (((r += t.byteLength), r > s)) return (await e.cancel(), null);
    u.push(t);
  }
  return new TextDecoder().decode(Buffer.concat(u));
}
function svi(s, u) {
  s
    .command("edit-permission-rules", { hidden: !0 })
    .allowExcessArguments(!1)
    .description(
      "Apply one permission-rule edit read as JSON from stdin (used by the VS Code extension)",
    )
    .requiredOption("--json", "Read the edit as JSON from stdin")
    .action(
      u(async (r) => {
        if (process.stdin.isTTY)
          return Qn(
            "claude edit-permission-rules reads one JSON edit from stdin; it is run by the VS Code extension, not by hand",
          );
        let e = await _Se();
        if (e !== void 0) return Qn(e);
        let {
            isPermissionRuleCheck: o,
            isPermissionRuleCompose: t,
            runPermissionRuleCheck: i,
            runPermissionRuleCompose: n,
            runPermissionRuleEdit: p,
          } = await import("/$bunfs/root/chunk-5z64epc3.js"),
          f = await ncr(2097152),
          l = f === null ? null : tt(f, !1);
        if (l === null) return Qn("claude edit-permission-rules: stdin is not a JSON edit");
        if (t(l)) {
          let d = await n(l);
          if (
            (await bp(
              y(d) +
                `
`,
            ),
            d.ok)
          )
            c("cli_compose_permission_rule");
          else a("cli_compose_permission_rule", d.refusal);
          return Qr(0);
        }
        if (o(l)) {
          let d = await i(l);
          if (
            (await bp(
              d.ok
                ? y(d) +
                    `
`
                : S(d),
            ),
            d.ok)
          )
            c("cli_check_permission_rule");
          else a("cli_check_permission_rule", d.refusal);
          return Qr(0);
        }
        let m = await p(l, r);
        if (!m.ok) return (await bp(S(m)), Qn(m.error));
        return (
          await bp(
            y({ ok: !0, warnings: m.warnings, stored: m.stored }) +
              `
`,
          ),
          xne()
        );
      }),
    ),
    s
      .command("edit-memory-settings", { hidden: !0 })
      .allowExcessArguments(!1)
      .description(
        "Apply one memory-settings edit read as JSON from stdin (used by the VS Code extension)",
      )
      .requiredOption("--json", "Read the edit as JSON from stdin")
      .action(
        u(async (r) => {
          if (process.stdin.isTTY)
            return Qn(
              "claude edit-memory-settings reads one JSON edit from stdin; it is run by the VS Code extension, not by hand",
            );
          let e = await _Se();
          if (e !== void 0) return Qn(e);
          let { runMemorySettingsEdit: o } = await import("/$bunfs/root/chunk-d72x076a.js"),
            t = await ncr(4096),
            i = t === null ? null : tt(t, !1);
          if (i === null) return Qn("claude edit-memory-settings: stdin is not a JSON edit");
          let n = await o(i, r);
          if (!n.ok) return Qn(n.error);
          return (
            await bp(
              y({ ok: !0, written: n.written }) +
                `
`,
            ),
            Qr(0)
          );
        }),
      ),
    s
      .command("edit-skill-overrides", { hidden: !0 })
      .allowExcessArguments(!1)
      .description(
        "Apply one skill state edit read as JSON from stdin (used by the VS Code extension)",
      )
      .requiredOption("--json", "Read the edit as JSON from stdin")
      .action(
        u(async (r) => {
          if (process.stdin.isTTY)
            return Qn(
              "claude edit-skill-overrides reads one JSON edit from stdin; it is run by the VS Code extension, not by hand",
            );
          let e = await _Se();
          if (e !== void 0) return Qn(e);
          let { runSkillOverrideEdit: o } = await import("/$bunfs/root/chunk-92nt5jnn.js"),
            t = await ncr(4096),
            i = t === null ? null : tt(t, !1);
          if (i === null) return Qn("claude edit-skill-overrides: stdin is not a JSON edit");
          let n = await o(i, fe(), r);
          if (!n.ok) return Qn(n.error);
          return (
            await bp(
              y({ ok: !0, written: n.written, changed: n.changed }) +
                `
`,
            ),
            xne()
          );
        }),
      ),
    s
      .command("edit-sandbox-settings", { hidden: !0 })
      .allowExcessArguments(!1)
      .description(
        "Apply one sandbox settings edit read as JSON from stdin (used by the VS Code extension)",
      )
      .requiredOption("--json", "Read the edit as JSON from stdin")
      .action(async () => {
        if (process.stdin.isTTY)
          return Qn(
            "claude edit-sandbox-settings reads one JSON edit from stdin; it is run by the VS Code extension, not by hand",
          );
        let r = await _Se();
        if (r !== void 0) return Qn(r);
        let { runSandboxSettingsEdit: e } = await import("/$bunfs/root/chunk-mvmj276e.js"),
          o = await ncr(4096),
          t = o === null ? null : tt(o, !1);
        if (t === null) return Qn("claude edit-sandbox-settings: stdin is not a JSON edit");
        let i = await e(t);
        if (!i.ok) return Qn(i.error);
        return (
          await bp(
            y({ ok: !0, written: i.written }) +
              `
`,
          ),
          Qr(0)
        );
      }),
    s
      .command("design-login", { hidden: !0 })
      .allowExcessArguments(!1)
      .description(
        "Run the Claude Design sign-in, or report its state, as JSON lines (used by the VS Code extension)",
      )
      .requiredOption("--json", "Write JSON lines to stdout")
      .option("--status", "Report whether design-system access is authorized, and exit")
      .action(
        u(async (r, e) => {
          if (process.stdin.isTTY)
            return Qn(
              "claude design-login --json is run by the VS Code extension, not by hand; use /design-login in a session",
            );
          let { isSpawnedByClaudeCodeSession: o } = await import("/$bunfs/root/chunk-qg3q0pas.js");
          if (o()) return Qn(h);
          let { designLoginStatus: t, runDesignLoginSignIn: i } = await import(
            "/$bunfs/root/chunk-rg2y93d0.js"
          );
          if (e.status)
            return (
              await bp(
                y(await t()) +
                  `
`,
              ),
              Qr(0)
            );
          let n = new AbortController(),
            { markPrintModeSignalHandlersRegistered: p } = await import(
              "/$bunfs/root/chunk-tghe28ps.js"
            );
          process.once("SIGTERM", () => n.abort()), process.once("SIGINT", () => n.abort()), p();
          let f = await i({
            stdin: process.stdin,
            write: (l) =>
              bp(
                l +
                  `
`,
              ),
            signal: n.signal,
          });
          return Qr(f.ok ? 0 : 1);
        }),
      ),
    s
      .command("edit-chrome-settings", { hidden: !0 })
      .allowExcessArguments(!1)
      .description(
        "Apply one Claude in Chrome settings edit read as JSON from stdin (used by the VS Code extension)",
      )
      .requiredOption("--json", "Read the edit as JSON from stdin")
      .action(
        u(async (r) => {
          if (process.stdin.isTTY)
            return Qn(
              "claude edit-chrome-settings reads one JSON edit from stdin; it is run by the VS Code extension, not by hand",
            );
          let e = await _Se();
          if (e !== void 0) return Qn(e);
          let { runChromeSettingsEdit: o } = await import("/$bunfs/root/chunk-c5e3t8vb.js"),
            t = await ncr(4096),
            i = t === null ? null : tt(t, !1);
          if (i === null) return Qn("claude edit-chrome-settings: stdin is not a JSON edit");
          let n = await o(i, r);
          if (!n.ok) return Qn(n.error);
          return (
            await bp(
              y({ ok: !0, written: n.written }) +
                `
`,
            ),
            xne()
          );
        }),
      );
}
function S(s) {
  return (
    y({ ok: !1, refusal: s.refusal, ...(s.refusal === "invalid_rule" && { detail: s.detail }) }) +
    `
`
  );
}
export { _Se, ncr, svi };
