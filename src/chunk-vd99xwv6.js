// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { m8 } from "/$bunfs/root/chunk-508nz7x0.js";
import { bs, O, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var NX = () => r,
  r = () => {},
  u = () => {
    return;
  };
function He(t, s) {
  let n = O(null);
  if (n.current === null) n.current = new i(bs(m8));
  let e = n.current;
  if (((e.select = s), e.source !== t)) e.bind(t);
  return Pt(e.subscribe, e.get, e.get);
}
function Pki(t, s, n) {
  let e = O(null);
  if (e.current === null) {
    let d = bs(t) ?? n?.();
    (e.current = new i(bs(m8))), e.current.bind(d);
  }
  let o = e.current;
  return ((o.select = s), Pt(o.subscribe, o.get, o.get));
}
class i {
  notifier;
  lastSelect = void 0;
  lastSnapshot = void 0;
  lastSelected = void 0;
  source = null;
  get = u;
  subscribe = NX;
  select = void 0;
  constructor(t) {
    this.notifier = t;
  }
  bind(t) {
    (this.source = t),
      (this.lastSelect = void 0),
      (this.lastSnapshot = void 0),
      (this.lastSelected = void 0),
      (this.subscribe = t ? (this.notifier?.paced(t.subscribe) ?? t.subscribe) : NX),
      (this.get = t
        ? () => {
            let s = t.getSnapshot(),
              n = this.select;
            if (!n) return s;
            if (this.lastSelect === n && this.lastSnapshot === s) return this.lastSelected;
            let e = n(s);
            return ((this.lastSelect = n), (this.lastSnapshot = s), (this.lastSelected = e), e);
          }
        : u);
  }
}
export { NX, He, Pki };
