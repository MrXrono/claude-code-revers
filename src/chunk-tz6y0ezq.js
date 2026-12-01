// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { D2a, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Xg } from "/$bunfs/root/chunk-td9w3nc8.js";
function yf() {
  return t(s.MCP_TIMEOUT);
}
function Zcd(n) {
  return t(D2a.parse(n)) < Xg(yf);
}
function T9e() {
  return Math.min(yf(), 1e4);
}
function rve() {
  let n = s.MCP_CONNECT_TIMEOUT_MS;
  return n && n > 0 ? Math.min(n, 2147483647) : 5000;
}
var eud = 8000,
  tud = 500,
  nud = 5000;
function t(n) {
  return n && n > 0 ? Math.min(n, 2147483647) : 30000;
}
export { yf, Zcd, T9e, rve, eud, tud, nud };
