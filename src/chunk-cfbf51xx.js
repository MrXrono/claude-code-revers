// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ci } from "/$bunfs/root/chunk-j1694q4f.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, oe, O, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var d = fn(null),
  i = fn(null),
  h = () => () => {};
function vps(c) {
  let s = v(11),
    { session: o, children: n } = c,
    r;
  if (s[0] !== o)
    (r = () => ({ subscribe: o.subscribe, get: () => ci(o) })), (s[0] = o), (s[1] = r);
  else r = s[1];
  let [u] = _(r),
    { host: t } = o,
    l;
  if (s[2] !== t || s[3] !== u) (l = { host: t, project: u }), (s[2] = t), (s[3] = u), (s[4] = l);
  else l = s[4];
  let p = l,
    S;
  if (s[5] !== n || s[6] !== p)
    (S = e(i.Provider, { value: p, children: n })), (s[5] = n), (s[6] = p), (s[7] = S);
  else S = s[7];
  let w;
  if (s[8] !== o || s[9] !== S)
    (w = e(d.Provider, { value: o, children: S })), (s[8] = o), (s[9] = S), (s[10] = w);
  else w = s[10];
  return w;
}
function Eps(c) {
  let r = v(8),
    { host: o, project: n, children: s } = c,
    u;
  if (r[0] !== n) (u = () => ({ subscribe: h, get: () => n })), (r[0] = n), (r[1] = u);
  else u = r[1];
  let [t] = _(u),
    l;
  if (r[2] !== o || r[3] !== t) (l = { host: o, project: t }), (r[2] = o), (r[3] = t), (r[4] = l);
  else l = r[4];
  let p = l,
    S;
  if (r[5] !== s || r[6] !== p)
    (S = e(i.Provider, { value: p, children: s })), (r[5] = s), (r[6] = p), (r[7] = S);
  else S = r[7];
  return S;
}
function ua() {
  let c = Se(i)?.host;
  if (!c) {
    throw ReferenceError(
      "useHost cannot be called outside of a <SessionProvider /> or <HostProjectProvider />",
    );
  }
  return c;
}
function DM(c) {
  let o = Se(i)?.project;
  if (!o) {
    throw ReferenceError(
      "useProject cannot be called outside of a <SessionProvider /> or <HostProjectProvider />",
    );
  }
  return P(o, o.subscribe, o.get, c);
}
function SC() {
  return Se(d) ?? void 0;
}
function Dr(c) {
  let n = v(2),
    o = Se(d);
  if (!o) {
    throw ReferenceError("useSession cannot be called outside of a <SessionProvider />");
  }
  let s;
  if (n[0] !== o) (s = () => o), (n[0] = o), (n[1] = s);
  else s = n[1];
  return P(o, o.subscribe, s, c);
}
function P(c, o, n, s) {
  let r = O(null);
  if (r.current === null || r.current.owner !== c) {
    let t = {
      owner: c,
      read: n,
      selector: s,
      get: () => {
        let l = t.read();
        return t.selector ? t.selector(l) : l;
      },
    };
    r.current = t;
  }
  (r.current.read = n), (r.current.selector = s);
  let u = r.current.get;
  return Pt(o, u, u);
}
export { vps, Eps, ua, DM, SC, Dr };
