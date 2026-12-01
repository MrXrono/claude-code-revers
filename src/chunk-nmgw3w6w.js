// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gR } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { yke } from "/$bunfs/root/chunk-qg8922hf.js";
function E2n() {
  return Ts() && gR() === "stream-json";
}
function mDd() {
  let o = gR();
  return E2n() || (zs() && (o === "stream-json" || o === "json"));
}
function Hpe() {
  return yke() || mDd();
}
export { E2n, mDd, Hpe };
