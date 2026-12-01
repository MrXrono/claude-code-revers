// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import { Cqo } from "/$bunfs/root/chunk-te9dvq8h.js";
import { dl } from "/$bunfs/root/chunk-z5temhpa.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import { s4, kj } from "/$bunfs/root/chunk-gqybr0da.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
function t(r, e) {
  if (!ll().claim("mcp_tree_id_tripwire")) return;
  Cqo(
    dl("tengu_mcp_tripwire", {
      expected: p(r),
      loaded: e === "v1" || e === "v2" ? p(e) : w("other"),
    }).catch(() => {}),
  );
}
function f() {
  s4();
  let r = import.meta.require("/$bunfs/root/chunk-12akftdn.js"),
    e = r.MCP_TREE_ID;
  if (e !== "v2")
    throw (
      t("v2", e),
      Error(
        "MCP runtime accessor tripwire: resolved generation is v2 but the loaded client module does not carry MCP_TREE_ID v2",
      )
    );
  return r;
}
function m() {
  import.meta.require("/$bunfs/root/chunk-12akftdn.js");
}
function l() {
  if ((s4(), kj())) return;
  return import.meta.require("/$bunfs/root/chunk-12akftdn.js").createSep2663TaskBinding;
}
function v() {
  return (s4(), import.meta.require("/$bunfs/root/chunk-1sx46kp5.js"));
}
function E() {
  return (s4(), import.meta.require("/$bunfs/root/chunk-80g17xm4.js"));
}
function j() {
  return (s4(), import.meta.require("/$bunfs/root/chunk-xye9kkak.js"));
}
function y() {
  return (s4(), import.meta.require("/$bunfs/root/chunk-3bvjgb1g.js"));
}
function k() {
  return (s4(), import.meta.require("/$bunfs/root/chunk-7xc6n5ky.js"));
}
function h() {
  return (s4(), import.meta.require("/$bunfs/root/chunk-s3hfp0cw.js"));
}
function _() {
  return (s4(), import.meta.require("/$bunfs/root/chunk-qqyv94qw.js"));
}
function q() {
  return import.meta.require("/$bunfs/root/chunk-6nqn74nm.js");
}
export {
  t as emitTripwireEvent,
  m as loadDefaultMcpClientModule,
  v as mcpAuthModule,
  f as mcpClientModule,
  k as mcpDirectoryReadModule,
  E as mcpElicitationHandlerModule,
  h as mcpIsListAuthErrorModule,
  y as mcpSdkErrorClassificationModule,
  l as mcpSep2663TaskBinding,
  q as mcpSkillsListModule,
  j as mcpTaskWatcherModule,
  _ as mcpXaaIdpLoginModule,
};
