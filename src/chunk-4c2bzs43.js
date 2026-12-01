// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var ZLn = "/v2/ccr-sessions/-/meta/mcp",
  td = "claude-code-remote",
  e0n = "send_later",
  c7o = "delete_trigger",
  FQr = "list_triggers",
  irn = [
    "list_triggers",
    "create_trigger",
    "update_trigger",
    "delete_trigger",
    "fire_trigger",
    "send_later",
  ],
  dZ = "send_message",
  ekd = "create_session",
  tkd = [
    ...irn.filter((e) => e !== "list_triggers"),
    "duplicate_trigger",
    "oncall_create_routine",
    "allow_wake",
    "subscribe_signals",
    "watch_url",
    "create_session",
    "propose_helper_session",
  ],
  Fye = "list_sessions",
  T0a = ["add_repo", "check_repo_access", "list_repos"],
  hdo = [...T0a, "register_repo_root"],
  $Qr = "Claude Code Remote",
  kz = "bf7c680d-5fdc-5ef4-b4a0-abadb619bf0a",
  A0a = "X-MCP-Server-ID";
function t0n(e, t) {
  return {
    type: "http",
    url: e,
    headers: {
      ["X-MCP-Server-ID"]: "bf7c680d-5fdc-5ef4-b4a0-abadb619bf0a",
      "X-Session-UUID": t,
      "anthropic-version": "2023-06-01",
    },
    alwaysLoad: !0,
  };
}
var zd = "hearthbot",
  nkd = "post_widget",
  C0a = "update_project_settings",
  okd = [
    C0a,
    "update_memory",
    "set_thread_reminder",
    "start_thread",
    "start_thread_session",
    "start_folder_thread",
    "start_rc_session",
    "start_remote_control",
    "start_user_session",
    "wake_task",
    "request_delegation",
    "resume_routine",
  ],
  d = {
    read_thread: "fetch_thread",
    read_project_chat: "fetch_project_timeline",
    read_messages_by_id: "fetch_messages",
    list_threads: "list_thread_sessions",
    list_prs: "list_project_prs",
    edit_message: "update_message",
    request_decision: "ask_decision",
    update_progress_checklist: "update_status",
  },
  n0n = { post_message: "reply", rename_thread: "set_thread_label" },
  T = { start_thread: "start_thread_session" };
function R(e, t) {
  return [
    ...e.map((s) => [s, s]),
    ...Object.entries(t).flatMap(([s, r]) => {
      let o = e.find((i) => i === r);
      return o === void 0 ? [] : [[s, o]];
    }),
  ];
}
function XOe(e, t = d) {
  return R(e, t).map(([s]) => s);
}
function _(e) {
  return `mcp__${zd}__${e}`;
}
var R0a = XOe([
    "fetch_messages",
    "fetch_thread",
    "fetch_project_timeline",
    "list_thread_sessions",
    "list_project_artifacts",
    "list_project_prs",
    "get_project_settings",
    "get_channel_session_id",
    "get_project_session_id",
  ]),
  x0a = XOe(["start_thread_session"], T),
  rri = [
    ...XOe([
      "reply",
      "post_message",
      "post_widget",
      "update_message",
      "react",
      "unreact",
      "no_reply_needed",
      "update_status",
      "ask_decision",
      "close_decision",
    ]),
    ...R0a,
    ...x0a,
  ],
  rkd = [
    "thread_id",
    "message_ids",
    "order",
    "limit",
    "cursor",
    "full_bodies",
    "since",
    "since_ts",
    "state",
    "find",
    "include_pull_requests",
  ],
  skd = [
    "thread_id",
    "message_id",
    "title",
    "instructions",
    "ack",
    "thread_ack",
    "project_ack",
    "attachments",
    "auto_attach",
    "context_message_ids",
    "model",
    "effort",
    "connectors",
    "end_turn",
    "outcome_branch",
    "project_post_id",
    "purpose",
    "task_id",
    "task_description",
  ],
  P0a = ["project_id", "project_ids", "claude_project_id", "project_slug", "channel_id"];
function a(e, t = d) {
  let [, s] = XOe([e], t);
  return _(s ?? e);
}
var gdo = _("reply"),
  ydo = a("reply", n0n),
  M = a("set_thread_label", n0n),
  g = a("start_thread_session", T),
  A = _("fetch_messages"),
  h = _("fetch_thread"),
  S = _("fetch_project_timeline"),
  IEt = new Set(XOe(["fetch_messages", "fetch_thread", "fetch_project_timeline"]).map(_));
function cZ(e, t) {
  return e.some((s) => t.some((r) => s.name === r || s.aliases?.includes(r)));
}
var O0a = XOe([
    "reply",
    "no_reply_needed",
    "post_message",
    "react",
    "update_message",
    "post_widget",
  ]).map(_),
  c = _("update_status"),
  _do = [c, a("update_status")],
  Sdo = [...O0a, ..._do],
  wdo = [_("start_thread_session"), g],
  u = [...wdo, _("start_folder_thread")],
  UQr = { reply: gdo, postIsAnswer: !1, status: c, reads: { messages: A, thread: h, timeline: S } };
function h$e(e) {
  let t = UQr,
    s = _(""),
    r = e.filter((n) => n.aliases !== void 0 || n.name.startsWith(s)),
    o = (n) => {
      let E = a(n.slice(s.length));
      return cZ(r, [E]) && !cZ(r, [n]) ? E : n;
    },
    i = cZ(r, [ydo]) && !cZ(r, [gdo, c, ...u]),
    { messages: p, thread: l, timeline: O } = t.reads;
  return {
    reply: i ? ydo : t.reply,
    postIsAnswer: i,
    status: o(t.status),
    reads: { messages: o(p), thread: o(l), timeline: o(O) },
  };
}
var I0a = /^[A-Za-z0-9_-]{1,160}$/;
function M0a(e) {
  return `/v2/ccr-sessions/${e}/hearthbot/mcp`;
}
function ikd(e, t) {
  return {
    type: "http",
    url: e,
    headers: { "X-Session-UUID": t, "anthropic-version": "2023-06-01" },
    alwaysLoad: !0,
  };
}
var akd = new Set([
    ...Object.keys(n0n),
    ...XOe([
      "reply",
      "update_status",
      "no_reply_needed",
      "switch_model",
      "fetch_thread",
      "fetch_project_timeline",
      "fetch_messages",
      "search_channels",
      "set_thread_label",
      "set_thread_reminder",
      "set_thread_resolved",
      "list_thread_sessions",
      "list_project_members",
      "list_project_artifacts",
      "list_project_prs",
      "list_project_files",
      "read_project_file",
      "react",
      "unreact",
      "update_message",
      "get_channel_session_id",
      "get_project_session_id",
      "suggest_connectors",
      "post_widget",
    ]),
  ]),
  lkd = new Set(
    XOe([
      "update_memory",
      "update_message",
      "set_thread_reminder",
      "set_thread_resolved",
      "switch_model",
      "pin_artifact",
      "unpin_artifact",
      "report_issue",
      "set_time_zone",
      "cookie_sign_in_request",
      "post_widget",
      "suggest_connectors",
    ]),
  );
export {
  ZLn,
  td,
  e0n,
  c7o,
  FQr,
  irn,
  dZ,
  ekd,
  tkd,
  Fye,
  T0a,
  hdo,
  $Qr,
  kz,
  A0a,
  t0n,
  zd,
  nkd,
  C0a,
  okd,
  n0n,
  XOe,
  R0a,
  x0a,
  rri,
  rkd,
  skd,
  P0a,
  gdo,
  ydo,
  IEt,
  cZ,
  O0a,
  _do,
  Sdo,
  wdo,
  UQr,
  h$e,
  I0a,
  M0a,
  ikd,
  akd,
  lkd,
};
