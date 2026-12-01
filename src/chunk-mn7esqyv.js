// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { bh } from "/$bunfs/root/chunk-e02svrb3.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var KS = fn(null);
function gl() {
  return Se(KS) !== null;
}
function gs(r) {
  let t = v(3),
    o = Se(KS),
    n;
  if (t[0] !== o || t[1] !== r)
    (n = o ? { rows: o.rows, columns: o.columns } : r), (t[0] = o), (t[1] = r), (t[2] = n);
  else n = t[2];
  return n;
}
function UE() {
  return Se(KS)?.scrollViewport ?? null;
}
function YMe() {
  return Se(KS)?.claimScrollBox ?? null;
}
V();
function Ke() {
  let r = Se(bh);
  if (!r) throw Error("useTerminalSize must be used within an Ink App component");
  return r;
}
export { KS, gl, gs, UE, YMe, Ke };
