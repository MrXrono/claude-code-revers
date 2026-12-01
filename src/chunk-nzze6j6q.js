// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { FWl } from "/$bunfs/root/chunk-nmxv13n0.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var n = 4096,
  r = 1024,
  i = new W(() => new o());
function uG() {
  return i.of(F().host);
}
function rji(e, t) {
  if (!e || !t) return;
  try {
    return btoa(`${e}:${t}`);
  } catch {
    return;
  }
}
function s() {
  return FWl() !== void 0;
}
class o {
  seen = new Set();
  off = !1;
  incomplete = !1;
  overflowNotice = null;
  record(e) {
    if (this.recordingOff()) return;
    if (typeof e !== "string" || e === "") return;
    let t = ne(e, r);
    if (this.seen.has(t)) return;
    if (this.seen.size >= n) {
      (this.incomplete = !0), (this.overflowNotice ??= !0);
      return;
    }
    this.seen.add(t);
  }
  recordingOff() {
    if (!this.off && s())
      (this.off = !0), this.seen.clear(), (this.incomplete = !1), (this.overflowNotice = null);
    return this.off;
  }
  takeOverflowNotice() {
    if (this.overflowNotice === !0) return ((this.overflowNotice = !1), !0);
    return !1;
  }
  snapshot() {
    return (this.recordingOff(), { atoms: [...this.seen], complete: !this.incomplete });
  }
}
export { uG, rji };
