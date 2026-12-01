// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l8 } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l, dl } from "/$bunfs/root/chunk-z5temhpa.js";
function cCt(e) {
  return (e.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z]+|\d+/g) ?? []).join("_").toLowerCase();
}
function eln(e) {
  return `tool_${cCt(e)}`;
}
function dMe(e) {
  return `cmd_${cCt(e)}`;
}
function Ooe(e) {
  return `hook_${cCt(e)}`;
}
function c(e, r) {
  l("tengu_feature_ok", { ...r, feature_name: p(e) });
}
function m(e, r, t) {
  l("tengu_feature_bad", { ...t, feature_name: p(e), error_code: l8(r) });
}
function a(e, r, t) {
  l("tengu_feature_sad", { ...t, feature_name: p(e), error_code: l8(r) });
}
async function Ur(e, r) {
  try {
    await dl("tengu_feature_ok", { ...r, feature_name: p(e) });
  } catch {}
}
async function en(e, r, t) {
  try {
    await dl("tengu_feature_bad", { ...t, feature_name: p(e), error_code: l8(r) });
  } catch {}
}
async function ti(e, r, t) {
  try {
    await dl("tengu_feature_sad", { ...t, feature_name: p(e), error_code: l8(r) });
  } catch {}
}
async function ps(e, r, t) {
  try {
    let o = await r();
    return (c(e), o);
  } catch (o) {
    throw (m(e, t?.(o) ?? "error"), o);
  }
}
export { cCt, eln, dMe, Ooe, c, m, a, Ur, en, ti, ps };
