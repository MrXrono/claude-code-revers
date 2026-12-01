// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var TTr = 8,
  yWi = "connector:",
  nyn = "relay:";
function fTl(_) {
  return _ !== void 0 && (_.startsWith("connector:") || _.startsWith("relay:"));
}
var hqn = /^(?:[^\p{Cc}\p{Cf}]|[\u200c\u200d])+$/u,
  gqn = /^[A-Za-z0-9_-]{1,128}$/,
  ATr = ["input_unservable"],
  CTr = [
    "time_limit",
    "server_not_responding",
    "task_unknown",
    "sign_in_stopped",
    "access_denied",
    "answer_too_large",
    "other",
  ];
export { TTr, yWi, nyn, fTl, hqn, gqn, ATr, CTr };
