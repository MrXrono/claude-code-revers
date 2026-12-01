// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { TFn } from "/$bunfs/root/chunk-2f28sjd2.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
var o = 2000,
  s = ["session_ingress_token", "environment_secret", "access_token", "secret", "token"],
  f = new RegExp(`"(${s.join("|")})"\\s*:\\s*"[^"]*"`, "g");
function g(e) {
  return e.replace(f, '"$1":"[REDACTED]"');
}
function Bfd(e) {
  let r = e.replaceAll(
    `
`,
    "\\n",
  );
  if (r.length <= o) return r;
  return r.slice(0, o) + `... (${r.length} chars)`;
}
function QJs(e) {
  let r = typeof e === "string" ? e : y(e),
    n = g(r);
  if (n.length <= o) return n;
  return n.slice(0, o) + `... (${n.length} chars)`;
}
function Sve(e) {
  return `sha12:${po(typeof e === "string" ? e : `${y(e)}`)}`;
}
function nio(e) {
  return typeof e === "string" && /^[\w.-]{1,64}$/.test(e) ? e : `<${typeof e}>`;
}
function g5o(e) {
  let r = d(e);
  if (e && typeof e === "object" && "response" in e) {
    let n = Kj(it(e.response, "data"));
    if (n) return `${r}: ${n}`;
  }
  return r;
}
function zj(e) {
  if (!e || typeof e !== "object") return;
  if ("message" in e && typeof e.message === "string") return e.message;
  if (
    "error" in e &&
    e.error !== null &&
    typeof e.error === "object" &&
    "message" in e.error &&
    typeof e.error.message === "string"
  )
    return e.error.message;
  return;
}
function Kj(e) {
  let r = zj(e);
  return r ? y5o(r, "error_message") : void 0;
}
function y5o(e, r) {
  if (TFn(e, 1024)) return e;
  t(
    `[error-detail] left the service's text (${r}) out of the error shown: it has ${e.length} UTF-16 units and is not one plain line of at most 1,024 units`,
  ),
    l("tengu_service_error_detail_not_plain", { length: e.length, source: p(r) });
  return;
}
function nvt(e) {
  if (!e || typeof e !== "object" || !("error" in e)) return;
  let r = e.error;
  if (!r || typeof r !== "object" || !("details" in r)) return;
  let n = r.details;
  if (n && typeof n === "object" && "error_code" in n && typeof n.error_code === "string")
    return n.error_code;
  return;
}
function I$(e, r, n, i) {
  if (r) t(r);
  l("tengu_bridge_repl_skipped", { reason: p(e), ...(n !== void 0 && { v2: n }), ...i });
}
export { Bfd, QJs, Sve, nio, g5o, zj, Kj, y5o, nvt, I$ };
