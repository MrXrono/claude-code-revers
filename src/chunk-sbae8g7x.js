// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sd, On, zx } from "/$bunfs/root/chunk-3az1ma9k.js";
var c = globalThis.fetch;
function Dye(e, t) {
  if (e instanceof Request) return { method: (t?.method ?? e.method).toUpperCase(), url: e.url };
  return { method: (t?.method ?? "GET").toUpperCase(), url: String(e) };
}
function hdt() {}
function YLa(e, t, r) {}
function XLa(e, t, r) {}
function oQr(e, t, r) {}
function rQr(e, t) {}
async function sQr(e, t, r) {
  let s = globalThis.fetch,
    { method: n, url: u } = Dye(e, t);
  YLa(s, n, u);
  let i = await (r && s === c ? r : s)(e, t);
  return (XLa(s, n, i), i);
}
var d = new Set([
  "ERR_BAD_OPTION",
  "ERR_BAD_OPTION_VALUE",
  "ERR_BAD_REQUEST",
  "ERR_BAD_RESPONSE",
  "ERR_CANCELED",
  "ERR_DEPRECATED",
  "ERR_FORM_DATA_DEPTH_EXCEEDED",
  "ERR_FR_MAX_BODY_LENGTH_EXCEEDED",
  "ERR_FR_TOO_MANY_REDIRECTS",
  "ERR_INVALID_URL",
  "ERR_NOT_SUPPORT",
  "ERR_STREAM_WRITE_AFTER_END",
]);
function ZA(e) {
  return Sd(e) && e.response === void 0 && !d.has(e.code ?? "");
}
function o(e, t) {
  for (let r of [e, t?.baseURL])
    if (r && zx(r))
      throw Error(
        `externalHttp: ${r} is Anthropic-operated. Use firstPartyApi from ` +
          "src/services/http/firstParty \u2014 it enforces the 3P data-residency gate.",
      );
}
var ec = {
  get(e, t) {
    return (o(e, t), hdt(), On.get(e, t));
  },
  head(e, t) {
    return (o(e, t), hdt(), On.head(e, t));
  },
  post(e, t, r) {
    return (o(e, r), hdt(), On.post(e, t, r));
  },
  put(e, t, r) {
    return (o(e, r), hdt(), On.put(e, t, r));
  },
  patch(e, t, r) {
    return (o(e, r), hdt(), On.patch(e, t, r));
  },
  delete(e, t) {
    return (o(e, t), hdt(), On.delete(e, t));
  },
};
export { Dye, hdt, YLa, XLa, oQr, rQr, sQr, ZA, ec };
