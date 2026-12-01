// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PT } from "/$bunfs/root/chunk-xa4pqhrh.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
function t(r) {
  return "isApiErrorMessage" in r && r.isApiErrorMessage === !0;
}
function UAo(r) {
  return t(r) && r.error == null && r.api_error_status == null;
}
function kwr(r) {
  return r.is_api_error_message === !0 || t(r);
}
function ret(r) {
  return PT(rd(r));
}
function vwr(r) {
  return r.map((e) =>
    e.type === "text" && "text" in e && typeof e.text === "string"
      ? { ...e, text: ret(e.text) }
      : e,
  );
}
export { UAo, kwr, ret, vwr };
