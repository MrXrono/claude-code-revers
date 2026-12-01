// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function Ln(e) {
  return e?.type === "system" && e.subtype === "compact_boundary";
}
var x8r = Symbol("compactAnswer");
function Bat(e) {
  return (
    Ln(e) &&
    e.compactMetadata?.durationMs === 0 &&
    e.compactMetadata.preservedMessages?.anchorUuid === e.uuid
  );
}
function Xso(e) {
  let t = e.filter(Ln);
  return (
    t.some((s) => !Bat(s)) ||
    (t.length > 0 && e.some((s) => s.type === "user" && s.isCompactSummary === !0))
  );
}
function SUt(e) {
  if (e.type === "user") return e.replacesSpan === !0;
  return !1;
}
function wFe(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    let s = e[t];
    if (s && Ln(s)) return t;
  }
  return -1;
}
var P8r = "Loaded from the session's last compaction, so the messages it summarized aren't here.";
function O8r(e) {
  let t = wFe(e),
    s = e[t];
  if (!s || !Ln(s)) return !1;
  let o = s.compactMetadata?.preservedMessages?.uuids,
    r = new Set(Array.isArray(o) ? o : []);
  return e.slice(0, t).every((n) => r.has(n.uuid));
}
function uo(e, t) {
  let s = wFe(e);
  return s === -1 ? e : e.slice(s);
}
export { Ln, x8r, Bat, Xso, SUt, wFe, P8r, O8r, uo };
