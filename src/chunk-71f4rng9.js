// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function kv(t) {
  if (typeof t === "string") return t;
  let r = t.at(-1);
  return r?.type === "text" ? r.text : null;
}
function Qk(t) {
  let r = t.startsWith("/") ? t.slice(1) : t,
    n = r.search(/\s/);
  if (n === -1) return { name: r, args: "" };
  return { name: r.slice(0, n), args: r.slice(n + 1).trim() };
}
function mg(t) {
  if (typeof t === "string") return t.trim().startsWith("/");
  if (!Array.isArray(t)) return !1;
  let r = t.at(-1);
  return r?.type === "text" && typeof r.text === "string" && r.text.trim().startsWith("/");
}
function b9e(t) {
  return /^[a-zA-Z0-9_][a-zA-Z0-9:_-]*$/.test(t);
}
function z4o(t) {
  let r = mg(t) ? kv(t) : null;
  return r !== null && (!r.startsWith("/") || !b9e(Qk(r).name));
}
export { kv, Qk, mg, b9e, z4o };
