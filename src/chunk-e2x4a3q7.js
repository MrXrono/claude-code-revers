// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { homedir as i } from "os";
import { isAbsolute as c, join as o } from "path";
function r(e) {
  return { env: e?.env ?? process.env, home: e?.homedir ?? s.HOME ?? i() };
}
function Ycd(e) {
  let { env: n, home: t } = r(e);
  return n.XDG_STATE_HOME ?? o(t, ".local", "state");
}
function m(e) {
  let { env: n, home: t } = r(e);
  return n.XDG_CACHE_HOME ?? o(t, ".cache");
}
function G$t(e) {
  let { env: n, home: t } = r(e);
  return n.XDG_DATA_HOME ?? o(t, ".local", "share");
}
function Cat(e) {
  return o(G$t(e), "claude", "versions");
}
function m6o(e) {
  let n = m(e),
    { home: t } = r(e);
  return o(c(n) ? n : o(t, ".cache"), "claude", "staging");
}
function ove(e) {
  let { home: n } = r(e);
  return o(n, ".local", "bin");
}
export { Ycd, G$t, Cat, m6o, ove };
