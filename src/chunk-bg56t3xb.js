// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { GU } from "/$bunfs/root/chunk-3nez1anc.js";
import { LQr, NQr } from "/$bunfs/root/chunk-efszt7ay.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function a(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (e.host === "") return;
  return `${e.protocol}//${GU(e.host)}`;
}
function s(t, e) {
  let n = a(t),
    o = a(e);
  return n === void 0 || o === void 0 || n !== o;
}
function WEr(t, e) {
  let n = ta().lastExecutedTabUrlByScope.get(t);
  if (n === void 0) return;
  return s(n, e) ? { from: n, to: e } : void 0;
}
function GEr(t, e, n = !1) {
  let o = ta().lastExecutedTabUrlByScope;
  if (!n || !o.has(t)) o.set(t, e);
}
var jxo = {
  type: "safetyCheck",
  reason: "Claude in Chrome: cross-site navigation pending",
  classifierApprovable: !0,
};
function zEr(t, e) {
  return (
    e.chromeNavigationClassifierEnabled === !0 && (e.chromeClassifierFloorEnabled === !0 || ro(t))
  );
}
function KEr(t) {
  return (
    m("chrome_permission_prompt", t),
    {
      behavior: "deny",
      message: b[t],
      decisionReason: {
        type: "safetyCheck",
        reason: `Claude in Chrome: ${t}`,
        classifierApprovable: !1,
      },
    }
  );
}
var c = new Set([
    "tabs_context_mcp",
    "tabs_create_mcp",
    "tabs_close_mcp",
    "resize_window",
    "shortcuts_list",
    "list_connected_browsers",
  ]),
  d = new Set(["switch_browser", "select_browser"]),
  b = {
    tab_missing: LQr,
    batch_multiple_tabs: NQr,
    batch_after_navigate:
      "Claude in Chrome: a browser_batch cannot act on a page after navigating to it. Issue the navigate on its own, then batch the actions on the loaded page.",
    batch_browser_switch:
      "Claude in Chrome: switch browsers in its own call, not inside a browser_batch.",
    batch_malformed_item:
      "Claude in Chrome: a browser_batch action must be {name, input} and cannot nest another browser_batch.",
  };
function VEr(t, e) {
  let n = [];
  if (t === "browser_batch") {
    if (!Array.isArray(e.actions)) return { kind: "deny", code: "batch_malformed_item" };
    for (let i of e.actions) {
      if (!k(i) || typeof i.name !== "string" || i.name === "browser_batch")
        return { kind: "deny", code: "batch_malformed_item" };
      n.push({ name: i.name, input: k(i.input) ? i.input : {} });
    }
  } else n.push({ name: t, input: e });
  let o = new Set(),
    r = !1;
  for (let i of n) {
    if (i.name === "navigate") {
      r = !0;
      continue;
    }
    if (d.has(i.name)) {
      if (n.length > 1) return { kind: "deny", code: "batch_browser_switch" };
      continue;
    }
    if (c.has(i.name)) continue;
    if (r) return { kind: "deny", code: "batch_after_navigate" };
    if (typeof i.input.tabId !== "number") return { kind: "deny", code: "tab_missing" };
    o.add(i.input.tabId);
  }
  if (o.size === 0) return { kind: "none" };
  if (o.size > 1) return { kind: "deny", code: "batch_multiple_tabs" };
  return { kind: "tab", tabId: [...o][0] };
}
export { WEr, GEr, jxo, zEr, KEr, VEr };
