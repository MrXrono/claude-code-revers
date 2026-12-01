// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Z7e, bdt, PEt, aoe, xQr } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { nd, tX } from "/$bunfs/root/chunk-km97xqf9.js";
import { JGe } from "/$bunfs/root/chunk-brektgf2.js";
import { Dji } from "/$bunfs/root/chunk-1dvze68z.js";
import { uTn } from "/$bunfs/root/chunk-bnb4aewh.js";
import { nve } from "/$bunfs/root/chunk-jt0q412w.js";
var G1i = ["Docs"],
  d = new Set(["claudedocs", "claudepages"]),
  r = [
    { titles: G1i, what: "a document", instead: "a page" },
    {
      titles: ["Sheets"],
      what: "a spreadsheet",
      instead: "the file you would have made without this listing",
    },
  ];
function i({ title: e, tier: t }) {
  return t === "core" && typeof e === "string"
    ? r.find((o) => o.titles.some((n) => JGe(e) === JGe(n)))
    : void 0;
}
function aEr(e) {
  return i(e) !== void 0;
}
function kvl(e) {
  let t = e.map(i);
  return r
    .filter((o) => t.includes(o))
    .map(
      ({ titles: o, what: n, instead: a }) =>
        `The ${o[0]} type is filled only through the first-party Claude Docs connector, which is not attached in this session: for ${n}, make ${a} instead of starting from that type.`,
    );
}
function lEr(e) {
  return (
    (e.config.type === "claudeai-proxy" && tX(e.config) && uTn(e.config)) ||
    z1i(e) ||
    (Dji() &&
      e.config.type === "sdk" &&
      ct(e.name) !== null &&
      d.has(aoe(e.serverInfo?.name ?? ""))) ||
    (s.CLAUDE_CODE_REMOTE === !0 &&
      e.config.type === "http" &&
      e.config.scope === "dynamic" &&
      (!nd(e.config) || uTn(e.config)) &&
      (xQr(e.config) || Z7e.has(e.name)))
  );
}
function z1i(e) {
  return e.config.type === "sdk" && nve(e, { path: PEt, serverId: bdt });
}
function Ogn(e) {
  return e.some(
    (t) => (t.type === "connected" || t.type === "pending" || t.type === "cached") && lEr(t),
  );
}
export { G1i, aEr, kvl, lEr, z1i, Ogn };
