// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { NX, He, Pki } from "/$bunfs/root/chunk-vd99xwv6.js";
import { fn, Se, oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { fXo } from "/$bunfs/root/chunk-yq9ppy7d.js";
V();
var QH = fn(null),
  nms = fn(null),
  QMe = fn(null);
function dKt() {
  let e = Se(QMe)?.mcpConnections;
  if (!e)
    throw ReferenceError("useMcpConnections cannot be called outside of an <AppStateProvider />");
  return e;
}
function mpe() {
  let e = Se(QMe)?.activePlugins;
  if (!e)
    throw ReferenceError("useActivePlugins cannot be called outside of an <AppStateProvider />");
  return e;
}
function Jb() {
  let e = Se(nms);
  if (!e)
    throw ReferenceError("useAppStateSession cannot be called outside of an <AppStateProvider />");
  return e;
}
function qo() {
  return Se(QH) ?? o();
}
function o() {
  throw ReferenceError(
    "useAppState/useSetAppState cannot be called outside of an <AppStateProvider />",
  );
}
function Q(e) {
  return Pki(QH, e, o);
}
function gSe(e) {
  let t = Se(QH) ?? n;
  return He(t, () => e());
}
var n = { subscribe: NX, getSnapshot: () => null };
function gr() {
  return qo().setState;
}
function Sjn() {
  let e = qo();
  return oe(() => fXo(e.setState), [e]);
}
function ra(e) {
  return Pki(QH, e);
}
export { QH, nms, QMe, dKt, mpe, Jb, qo, Q, gSe, gr, Sjn, ra };
