// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On, SZ } from "/$bunfs/root/chunk-3az1ma9k.js";
import { hdt } from "/$bunfs/root/chunk-sbae8g7x.js";
var n = /^([a-z][a-z\d+\-.]*:)?\/\//i;
function r(o, t) {
  let s = t?.baseURL,
    i = n.test(o),
    e = null;
  if (i && !SZ(o)) e = o;
  else if (s != null && !SZ(s)) e = s;
  else if (!i && s == null) e = o;
  if (e !== null)
    throw Error(
      `downloads: request (url="${o}"` +
        (s != null ? `, baseURL="${s}"` : "") +
        ") does not resolve to the public CDN (downloads.claude.ai). Use firstPartyApi for api.anthropic.com (residency-gated) or externalHttp for non-Anthropic hosts.",
    );
}
var eQ = {
  get(o, t) {
    return (r(o, t), hdt(), On.get(o, t));
  },
};
export { eQ };
