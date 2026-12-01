// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { YFn, ls, JFn } from "/$bunfs/root/chunk-16659z4r.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { zte } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { H7r } from "/$bunfs/root/chunk-jcvt2azr.js";
import { z6t } from "/$bunfs/root/chunk-80fdvzwc.js";
import { wHr } from "/$bunfs/root/chunk-pqrj3x4f.js";
import { jC } from "/$bunfs/root/chunk-gxfgh1q1.js";
function BX({ isEmployeeOrganization: g = !0, tenantEntrypoint: e, isLimitedChat: o = !1 } = {}) {
  let n = ao();
  if (n.builtinPluginsInitialized) return;
  n.builtinPluginsInitialized = !0;
  let i = e ?? s.CLAUDE_CODE_ENTRYPOINT,
    c = e !== void 0 || YFn(i),
    u = e ?? ls();
  if (
    (zte("cc-plugin-sec-default", () => import.meta.require("/$bunfs/root/chunk-k23nhawb.js")),
    zte("cc-plugin-agents-md", () => import.meta.require("/$bunfs/root/chunk-62h67y30.js")),
    !o)
  )
    zte("cc-plugin-telemetry", () => import.meta.require("/$bunfs/root/chunk-8yc5wfqp.js"));
  if (
    (zte("cc-plugin-privacy", () => import.meta.require("/$bunfs/root/chunk-v056g6ss.js")),
    zte("cc-plugin-hipaa-default", () => import.meta.require("/$bunfs/root/chunk-8w4eff10.js")),
    !o && i !== "local-agent")
  )
    zte("cc-plugin-plugin-authoring", () => import.meta.require("/$bunfs/root/chunk-wtz62y0j.js")),
      zte("cc-plugin-mods-guide", () => import.meta.require("/$bunfs/root/chunk-tqvcy1zp.js"));
  let l = e === void 0 && !s.CLAUDE_CODE_REMOTE,
    r = l && !jC();
  if (((n.namesKeptInChild = l && !r ? H7r() : []), r)) {
    let a = new Set();
    n.carrySeenMarks = async (p, d) =>
      (await import("/$bunfs/root/chunk-r3zag9jv.js")).carrySeenMarks(p, d, a);
  }
  if (r) zte("cc-plugin-tips", () => import.meta.require("/$bunfs/root/chunk-gc6aybw7.js"));
  if (i !== "local-agent") {
    if (!c) zte("cc-plugin-mermaid", () => import.meta.require("/$bunfs/root/chunk-fm73jckk.js"));
  }
  if (o) return;
  let t = i !== "local-agent" && !c;
  if (t || u === "remote")
    zte("cc-plugin-responsive-mode", () => import.meta.require("/$bunfs/root/chunk-v7zx8t11.js"));
  if (t) zte("cc-plugin-diff", () => import.meta.require("/$bunfs/root/chunk-jcvj0hgy.js"));
  if (r) {
    if (
      (zte("cc-plugin-promos", () => import.meta.require("/$bunfs/root/chunk-ztxa1pvb.js")),
      zte("cc-plugin-title-mark", () => import.meta.require("/$bunfs/root/chunk-0s17v94y.js")),
      !jC())
    )
      zte("cc-plugin-terminal-progress", () =>
        import.meta.require("/$bunfs/root/chunk-57e6c69a.js"),
      );
    zte("cc-plugin-keep-awake", () => import.meta.require("/$bunfs/root/chunk-f0qyj6ts.js")),
      zte("cc-plugin-example-prompts", () => import.meta.require("/$bunfs/root/chunk-4tzqbqr3.js"));
  }
  if (r || (e === void 0 && wHr()))
    zte("cc-plugin-verbs", () => import.meta.require("/$bunfs/root/chunk-wfm06f7j.js"));
  if (i !== "local-agent")
    zte("cc-plugin-you-should-know", () => import.meta.require("/$bunfs/root/chunk-m38mjsn3.js"));
  if (t || u === "remote_cowork" || z6t() || (qd.isSelfHostedRunnerChild && JFn.has(u ?? "")))
    zte("cc-plugin-easel", () => import.meta.require("/$bunfs/root/chunk-tdjzjnhc.js"));
  if (t) zte("claude-platform", () => import.meta.require("/$bunfs/root/chunk-xj094vek.js"));
}
export { BX };
