// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at, AT } from "/$bunfs/root/chunk-j1694q4f.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Rt, _o } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { IZ } from "/$bunfs/root/chunk-dp4gr656.js";
import { Ios, Zr, vk, CH, lp, C_ } from "/$bunfs/root/chunk-km97xqf9.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { $p, SQo } from "/$bunfs/root/chunk-bsm28qf6.js";
import { UO } from "/$bunfs/root/chunk-2bmszkt7.js";
import { Zsn } from "/$bunfs/root/chunk-k6z046gp.js";
import { lRs, tIt } from "/$bunfs/root/chunk-3xc4ye4p.js";
import { Gk } from "/$bunfs/root/chunk-n15jq2k2.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
function iRs(e) {
  return !!e?.experimental?.["claude/channel"];
}
var ZVn = f(() => {
    let e = Gk();
    return e.object({
      method: e.literal("notifications/claude/channel"),
      params: e.object({ content: e.string(), meta: e.record(e.string(), e.string()).optional() }),
    });
  }),
  eqn = "notifications/claude/channel/permission",
  hji = f(() => {
    let e = Gk();
    return e.object({
      method: e.literal(eqn),
      params: e.object({ request_id: e.string(), behavior: e.enum(["allow", "deny"]) }),
    });
  }),
  gji = "notifications/claude/channel/permission_request",
  d = /^[a-zA-Z_][a-zA-Z0-9_]*$/;
function u(e) {
  return go(e, "channel");
}
function tqn(e, r, n) {
  return {
    mode: "prompt",
    agentId: at(),
    value: m(e, r, n),
    toolsUsed: [u(e)],
    priority: "next",
    isMeta: !0,
    origin: { kind: "channel", server: e },
    skipSlashCommands: !0,
    skipAttachments: !0,
  };
}
function m(e, r, n) {
  UO(u(e));
  let i = Object.entries(n ?? {}),
    [l, o] = g(i, ([c]) => d.test(c));
  if (o.length > 0)
    t(
      `[channel] ${e}: dropped ${o.length} meta key(s) that don't match ${d.source}: ${o.map(([c]) => c).join(", ")}`,
      { level: "warn" },
    );
  let a = l.map(([c, s]) => ` ${c}="${$p(s)}"`).join(""),
    p = SQo(IZ, Zsn(r));
  return `<${IZ} source="${$p(e)}"${a}>
${p}
</${IZ}>`;
}
function g(e, r) {
  let n = [],
    i = [];
  for (let l of e) (r(l) ? n : i).push(l);
  return [n, i];
}
function xEr(e) {
  if (e) return { entries: e, source: "org" };
  return { entries: lRs(), source: "ledger" };
}
function yji(e) {
  return e === "provider" || e === "disabled" || e === "capability" || e === "era";
}
function Eht(e) {
  if (Rt()) {
    let r = _o();
    return (r === "team" || r === "enterprise") && e?.channelsEnabled !== !0;
  }
  return e !== null && e.channelsEnabled !== !0;
}
function o6e(e, r) {
  let n = e.split(":");
  return r.find((i) =>
    i.kind === "server"
      ? e === i.name
      : n[0] === "plugin" && (n[1] === i.name || n[1] === CH(i.name, `${i.name}@${i.marketplace}`)),
  );
}
function aRs(e, r) {
  let n = e ? lp(e) : void 0,
    i = lp(vk(`${r.name}@${r.marketplace}`)).name;
  return (
    n?.marketplace !== void 0 &&
    n.marketplace === r.marketplace &&
    (r.dev ? n.name === i : C_(n.name, i))
  );
}
function eIt(e, r, n, i) {
  if (!iRs(r))
    return {
      action: "skip",
      kind: "capability",
      reason: "server did not declare claude/channel capability",
    };
  if (i === "modern")
    return {
      action: "skip",
      kind: "era",
      reason:
        "connection negotiated a modern protocol revision with no unsolicited notification path",
    };
  if (ve() !== "firstParty")
    return {
      action: "skip",
      kind: "provider",
      reason: "channels are not available on third-party providers",
    };
  if (tIt())
    return {
      action: "skip",
      kind: "disabled",
      reason: "channels feature is not currently available",
    };
  let l = ge("policySettings");
  if (Eht(l))
    return {
      action: "skip",
      kind: "policy",
      reason: "channels not enabled by org policy (set channelsEnabled: true in managed settings)",
    };
  let o = o6e(e, AT());
  if (!o)
    return {
      action: "skip",
      kind: "session",
      reason: `server ${e} not in --channels list for this session`,
    };
  if (o.kind === "plugin") {
    let a = n ? lp(n) : void 0;
    if (a?.marketplace === void 0 || !aRs(n, o))
      return {
        action: "skip",
        kind: "marketplace",
        reason: `you asked for plugin:${o.name}@${o.marketplace} but the installed plugin is ${a?.marketplace !== void 0 ? Xt(`${a.name}@${a.marketplace}`) : "from an unknown source"}`,
      };
    if (!o.dev) {
      let { entries: p, source: c } = xEr(l?.allowedChannelPlugins);
      if (
        !p.some(
          (s) =>
            s.marketplace === a.marketplace &&
            (s.plugin === a.name || (s.marketplace === Zr && Ios(s.plugin) === a.name)),
        )
      ) {
        let s = Xt(`${a.name}@${a.marketplace}`);
        return {
          action: "skip",
          kind: "allowlist",
          reason:
            c === "org"
              ? `plugin ${s} is not on your org's approved channels list (set allowedChannelPlugins in managed settings)`
              : `plugin ${s} is not on the approved channels allowlist (use --dangerously-load-development-channels for local dev)`,
        };
      }
    }
  } else if (!o.dev)
    return {
      action: "skip",
      kind: "allowlist",
      reason: `server ${o.name} is not on the approved channels allowlist (use --dangerously-load-development-channels for local dev)`,
    };
  return { action: "register" };
}
export { iRs, ZVn, eqn, hji, gji, tqn, xEr, yji, Eht, o6e, aRs, eIt };
