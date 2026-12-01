// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Vs } from "/$bunfs/root/chunk-yjb511s0.js";
import { ty } from "/$bunfs/root/chunk-km97xqf9.js";
import { Qwr, oKn, iCo, kOt, Thn, Zwr } from "/$bunfs/root/chunk-23p30jdv.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function k(r) {
  if (r.length === 0) return Pe.dim("  (no skills loaded)");
  let { cells: t, widths: e } = iCo(r),
    o = Pe.dim(
      `  ${Qwr("skill", e.name)}  ${Qwr("source", e.source)}  ${oKn("context", e.context)}  ${oKn("7d tokens", e.week)}  ${oKn("uses", e.uses + 1)}  last used`,
    ),
    u = r
      .map((n, f) => {
        let p = L(t, f),
          h = `  ${Qwr(n.name, e.name)}  ${Pe.dim(Qwr(n.source, e.source))}  ${oKn(p.context, e.context)}  ${oKn(p.week, e.week)}  ${oKn(String(n.usageCount), e.uses)}\xD7  ${p.lastUsed}`;
        return n.usageCount === 0 ? Pe.yellow(h) : h;
      })
      .join(`
`);
  return `${o}
${u}`;
}
async function y(r) {
  let {
      rows: t,
      unusedOwned: e,
      unusedSynced: o,
      unusedFromPlugins: u,
      unusedFromMcp: n,
      unusedMcpServers: f,
      disusedPlugins: p,
      weekTokensNote: h,
    } = await Zwr(Thn(r)),
    s = [];
  if ((s.push(Pe.bold("Skills loaded this session")), s.push(""), s.push(k(t)), t.length > 0))
    s.push(""),
      s.push(
        Pe.dim(
          "  context = this skill's one-line listing in the system prompt, included every turn",
        ),
      ),
      s.push(
        Pe.dim(
          "  (dash = not in the current listing, costs nothing; full SKILL.md loads only when it runs)",
        ),
      ),
      s.push(
        Pe.dim(
          h === null
            ? "  7d tokens = tokens attributed to the skill over the last 7 days of sessions on this machine"
            : `  7d tokens: ${h}`,
        ),
      );
  if ((s.push(""), e.length > 0))
    s.push(
      Pe.yellow(
        `${e.length} ${P(e.length, "skill")} loaded but never used. Each one adds to the system prompt every turn. Disable in /skills, or remove from .claude/skills.`,
      ),
    );
  if (o.length > 0)
    s.push(
      Pe.yellow(
        `${o.length} ${P(o.length, "skill")} synced from claude.ai loaded but never used. Each one adds to the system prompt every turn. Disable in /skills, or turn ${o.length === 1 ? "it" : "them"} off on claude.ai \u2014 a deleted synced copy is re-downloaded on the next sync.`,
      ),
    );
  if (u.length > 0) {
    let l = C(u.map((g) => (g.pluginKey === void 0 ? g.source : ty(g.pluginKey))));
    s.push(
      Pe.yellow(
        `${u.length} plugin ${P(u.length, "skill")} loaded but never used, from ${l.join(", ")}. Each one adds to the system prompt every turn. Plugin skills can't be turned off individually \u2014 disable ${l.length === 1 ? "the plugin" : "those plugins"} in /plugin.`,
      ),
    );
  }
  if (n.length > 0) {
    let l = f.length > 0 ? `, from ${f.join(", ")}` : "",
      g = f.length <= 1;
    s.push(
      Pe.yellow(
        `${n.length} MCP ${P(n.length, "skill")} loaded but never used${l}. Each one adds to the system prompt every turn. MCP skills live on the server, not on disk \u2014 turning ${g ? "that server" : "those servers"} off in /mcp also removes ${g ? "its" : "their"} tools.`,
      ),
    );
  }
  if (t.length > 0 && t.every((l) => l.usageCount > 0))
    s.push(Pe.green("All loaded skills have been used at least once."));
  if (p.length > 0) {
    s.push(""), s.push(Pe.bold("Plugins not used recently")), s.push("");
    for (let l of p)
      s.push(`  ${Pe.yellow(ty(l.name))}  ${Pe.dim(`last used ${l.daysSinceLastUse} days ago`)}`);
    s.push(""), s.push(Pe.dim("  Manage these in /plugin"));
  }
  if (t.length === 0) a("cli_skill_doctor", "no_user_skills");
  else if (h !== null) a("cli_skill_doctor", "scan_policy_denied");
  else c("cli_skill_doctor");
  return s.join(`
`);
}
var eFi = async (r, t) => {
  if (Vs(t.session))
    return { type: "text", value: "Skill usage reports are not available on this connection." };
  try {
    let e = await y(t);
    if (Vs(t.session))
      return { type: "text", value: "Skill usage reports are not available on this connection." };
    return { type: "text", value: e };
  } catch (e) {
    let o = e instanceof kOt ? e.cause : e;
    if (
      (i(o),
      m("cli_skill_doctor", e instanceof kOt ? e.featureErrorCode : "render_failed"),
      Vs(t.session))
    )
      return { type: "text", value: "Couldn't compute skill usage.", outcome: { kind: "failed" } };
    return {
      type: "text",
      value: `Couldn't compute skill usage. Run with --debug for details. (${d(o)})`,
      outcome: { kind: "failed" },
    };
  }
};
export { eFi };
