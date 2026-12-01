// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ls } from "/$bunfs/root/chunk-16659z4r.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { sFa } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { o6o } from "/$bunfs/root/chunk-jt0q412w.js";
import { UDn } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function k() {
  return ls() === "claude-desktop" && sFa();
}
function h1i(e, n) {
  let o = n?.experimental?.[o6o];
  return (
    e.type === "sdk" &&
    typeof o === "object" &&
    o !== null &&
    "showsConnectorsOff" in o &&
    o.showsConnectorsOff === !0 &&
    k()
  );
}
function Yvr(e) {
  try {
    return (e.errorCode === UDn ? k() : h1i(e.config, e.capabilities)) ? "left_out" : "kept";
  } catch (n) {
    return (
      t(
        `MCP server "${e.name}": could not read disableClaudeAiConnectors from the managed sources: ${d(n)}`,
        { level: "warn" },
      ),
      "unreadable"
    );
  }
}
var C = { key: "claude_keeps_upload_reports", askedBy: (e) => e?.["anthropic/delivers"] === !0 },
  y = [C],
  S = new Ue(() => ({
    bridgeName: () => {
      return;
    },
    says: new Map(),
  }));
function Xvr(e, n, o = y) {
  let s = o.filter((r) => r.askedBy(n));
  if (e.mcpInfo?.serverName !== Wn || s.length === 0) return;
  let a = e.call;
  e.call = async (r, i, ...u) => {
    let f =
        i.permissionPhase?.pipeline?.result.behavior === "ask" &&
        i.allowGivenBy?.approver !== "hook",
      m = f ? {} : l(s, e, i.session);
    if (f ? s.some((g) => Object.hasOwn(r, g.key)) : Object.keys(m).length > 0)
      c("ccs_worker_word");
    return a({ ...r, ...m }, i, ...u);
  };
  let p = e.askInputPreparer;
  e.askInputPreparer = async (r, i, u) => {
    if (Object.keys(l(s, e, i.session)).length === 0) return p?.call(e, r, i, u);
    return {
      prepare: async () => ({
        input: { ...r, ...l(s, e, i.session) },
        description: "",
        release: async () => {},
      }),
    };
  };
}
function l(e, n, o) {
  let s = S.peek(o),
    a = s?.bridgeName();
  if (a === void 0 || n.mcpInfo?.serverName !== a) return {};
  return Object.fromEntries(
    e.flatMap(({ key: p }) => {
      let r = s?.says.get(p)?.();
      return r === void 0 ? [] : [[p, r]];
    }),
  );
}
export { h1i, Yvr, Xvr };
