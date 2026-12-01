// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { bDe } from "/$bunfs/root/chunk-3za12arx.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
var yul = (t) => `${t.path} (${wn(t.bytes)})`;
var fOi = (t, r) => [t].filter((e) => e > 0).map((e) => `and ${e} more ${P(e, r)} not named here`);
var jSs = (t) => (/^ */.exec(t)?.[0] ?? "") + Xt(t, bDe);
var pOi = (t) =>
  [t]
    .filter((r) => r > 0)
    .map(
      (r) =>
        `${r} ${P(r, "entry stays", "entries stay")} on this machine (secrets, links, ignored files)`,
    );
var mOi = (t) =>
  [t ?? []].flat().flatMap((r) => [
    `Writes this manifest first, to ${r.path}:`,
    ...r.text.trimEnd().split(`
`),
  ]);
var a = (t) => `stays here: ${t.path} (${t.words})`;
var hOi = (t) =>
  [
    ...t.files.map(yul),
    ...fOi(t.unnamed?.files ?? 0, "file"),
    ...t.stays.map(a),
    ...fOi(t.unnamed?.stays ?? 0, "entry"),
  ].map(jSs);
export { yul, fOi, jSs, pOi, mOi, hOi };
