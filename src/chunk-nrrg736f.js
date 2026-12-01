// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { rc, ep } from "/$bunfs/root/chunk-qg4qcnzv.js";
var n = new Set([-32002, rc.InvalidParams]);
function w2d(o) {
  return o instanceof ep ? o.code : void 0;
}
function aji(o) {
  return o instanceof ep && o.code === rc.MethodNotFound;
}
function b2d(o) {
  return o instanceof ep && (o.code === rc.MethodNotFound || o.code === rc.InvalidParams);
}
function k2d(o) {
  return o instanceof ep && n.has(o.code);
}
function v2d(o) {
  return o instanceof ep && o.code === rc.InvalidParams;
}
function E2d(o) {
  return o instanceof ep && o.code === rc.UrlElicitationRequired;
}
export { w2d, aji, b2d, k2d, v2d, E2d };
