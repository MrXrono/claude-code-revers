// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { nf } from "/$bunfs/root/chunk-146dcaqz.js";
import { Q3s } from "/$bunfs/root/chunk-qg8922hf.js";
import { xit } from "/$bunfs/root/chunk-6n4d71ge.js";
import { sn, $G } from "/$bunfs/root/chunk-xqza341a.js";
import { Lxr, kl, KE } from "/$bunfs/root/chunk-80fdvzwc.js";
function Dee(r) {
  if (xit())
    Q3s(
      Lxr(r).map(([, t]) => Z$i(t)),
      () => KE(kl(B())),
    );
}
function Z$i(r) {
  let t = nf(r.url);
  return {
    url: r.url,
    title: r.title,
    favicon: r.favicon,
    type_id: t === null ? void 0 : $G(sn(t)),
    kind: "frame",
    updated_at: new Date(r.updatedAt).toISOString(),
  };
}
export { Dee, Z$i };
