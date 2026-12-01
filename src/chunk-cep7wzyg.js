// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fh, qj } from "/$bunfs/root/chunk-jcvt2azr.js";
import { uf } from "/$bunfs/root/chunk-rx607c1h.js";
function WHi(e, t, i) {
  return i === "auto_mode_inherit"
    ? `Auto mode's safety check can't cover model "${Fh(e)}" on this provider. Using ${Fh(t)} instead.`
    : qj(e, t);
}
function r(e) {
  let t = Fh(e);
  return t === Fh("") ? "(unnamed agent)" : t;
}
function s(e, t, i, n) {
  return `${r(e)} agent: ${WHi(t, i, n)}`;
}
function d(e, t, i, n) {
  return {
    type: "notification",
    notification: {
      key: `agent-model-restricted-${r(e)}-${Fh(t)}`,
      text: s(e, t, i, n),
      priority: "medium",
      color: "warning",
      timeoutMs: 1e4,
    },
  };
}
function shn(e, t) {
  return (i, n, o) => {
    t?.(d(e, i, n, o));
  };
}
function Omt(e, t) {
  return (i, n, o) => {
    t?.(uf(s(e, i, n, o), "warning"));
  };
}
export { WHi, shn, Omt };
