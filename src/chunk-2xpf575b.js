// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
var s = null,
  n = null,
  t = null,
  o = {
    name: import.meta.require("/$bunfs/root/chunk-smggvhz8.js").ARTIFACT_TOOL_NAME,
    names: import.meta.require("/$bunfs/root/chunk-smggvhz8.js"),
    ui: () => import.meta.require("/$bunfs/root/chunk-h64gms3q.js"),
  },
  M = [
    wt,
    Ee,
    st,
    Bt,
    xe,
    si,
    kt,
    ...(s ? [s.name] : []),
    ...(n ? [n.name] : []),
    ...(t ? [t.name] : []),
    ...(o
      ? [
          o.name,
          o.names.ARTIFACT_COMMENTS_TOOL_NAME,
          o.names.ARTIFACT_DATA_TOOL_NAME,
          o.names.ARTIFACT_CHECK_TOOL_NAME,
        ]
      : []),
  ],
  T = {
    get [wt]() {
      return import.meta.require("/$bunfs/root/chunk-xe2bgjjy.js").renderToolUseMessage;
    },
    get [Ee]() {
      return import.meta.require("/$bunfs/root/chunk-wkvfa0ba.js").renderToolUseMessage;
    },
    get [st]() {
      return import.meta.require("/$bunfs/root/chunk-xpgvckvx.js").renderToolUseMessage;
    },
    get [Bt]() {
      return import.meta.require("/$bunfs/root/chunk-td1rjwfd.js").renderToolUseMessage;
    },
    get [xe]() {
      return import.meta.require("/$bunfs/root/chunk-82af15w1.js").renderToolUseMessage;
    },
    get [si]() {
      return import.meta.require("/$bunfs/root/chunk-pr8nzfm0.js").renderToolUseMessage;
    },
    get [kt]() {
      return import.meta.require("/$bunfs/root/chunk-6m3x0naa.js").renderToolUseMessage;
    },
    ...(s && { [s.name]: s.ui.renderToolUseMessage }),
    ...(n && { [n.name]: n.ui.renderToolUseMessage }),
    ...(t && { [t.name]: t.ui.renderToolUseMessage }),
    ...(o && {
      [o.name]: (e, r) => o.ui().renderToolUseLine(e, r),
      [o.names.ARTIFACT_COMMENTS_TOOL_NAME]: (e, r) => o.ui().renderCommentsToolUseMessage(e, r),
      [o.names.ARTIFACT_DATA_TOOL_NAME]: (e, r) => o.ui().renderDataToolUseMessage(e, r),
      [o.names.ARTIFACT_CHECK_TOOL_NAME]: (e, r) => o.ui().renderCheckToolUseMessage(e, r),
    }),
  };
function v2t(e, r, l) {
  if (e.renderToolUseMessage) return e.renderToolUseMessage(r, l);
  return E2t(e.name, r, l);
}
function E2t(e, r, l) {
  if (Object.hasOwn(T, e)) return T[e]?.(r, l);
  return null;
}
export { v2t, E2t };
