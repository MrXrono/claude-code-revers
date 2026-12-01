// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var s = 10,
  y = { ring: [], mode: { type: "idle" } };
function c(n, t) {
  switch (t.type) {
    case "kill": {
      if (t.text.length === 0) return n.mode.type === "idle" ? n : { ...n, mode: { type: "idle" } };
      let [r, ...i] = n.ring;
      return {
        ring:
          n.mode.type === "killing" && r
            ? [{ ...r, text: t.direction === "prepend" ? t.text + r.text : r.text + t.text }, ...i]
            : [{ text: t.text, pastes: [] }, ...n.ring].slice(0, s),
        mode: { type: "killing" },
      };
    }
    case "keepPastes": {
      let [r, ...i] = n.ring,
        l = t.pastes.filter((p) => !r?.pastes.some((d) => d.content === p.content));
      return r && l.length > 0 ? { ...n, ring: [{ ...r, pastes: [...r.pastes, ...l] }, ...i] } : n;
    }
    case "yank":
      return { ...n, mode: { type: "yanked", start: t.start, length: t.length, index: 0 } };
    case "yankPop": {
      if (n.mode.type !== "yanked" || n.ring.length <= 1) return n;
      let r = (n.mode.index + 1) % n.ring.length;
      return { ...n, mode: { ...n.mode, index: r } };
    }
    case "updateYankLength":
      if (n.mode.type !== "yanked") return n;
      return { ...n, mode: { ...n.mode, length: t.length } };
    case "interrupt":
      if (n.mode.type === "idle") return n;
      return { ...n, mode: { type: "idle" } };
  }
}
function Kun(n) {
  return n.ring[0]?.text ?? "";
}
function Wki(n) {
  if (n.mode.type !== "yanked") return;
  let { index: t, start: r, length: i } = n.mode;
  return { pastes: n.ring[t]?.pastes ?? [], start: r, end: r + i };
}
function Kdr(n) {
  if (n.mode.type !== "yanked" || n.ring.length <= 1) return null;
  let t = (n.mode.index + 1) % n.ring.length,
    { start: r, length: i } = n.mode;
  return { text: n.ring[t]?.text ?? "", start: r, length: i };
}
function ums() {
  let n = y;
  return {
    get state() {
      return n;
    },
    dispatch(t) {
      n = c(n, t);
    },
  };
}
var o = fn(null);
function Rjn(n) {
  let i = v(5),
    { handle: t, children: r } = n,
    l;
  if (i[0] !== t) (l = () => t ?? ums()), (i[0] = t), (i[1] = l);
  else l = i[1];
  let [p] = _(l);
  const d = t ?? p;
  let u;
  if (i[2] !== r || i[3] !== d)
    (u = e(o.Provider, { value: d, children: r })), (i[2] = r), (i[3] = d), (i[4] = u);
  else u = i[4];
  return u;
}
function oDe() {
  let n = Se(o);
  if (!n) {
    throw ReferenceError(
      "useKillRing cannot be called outside of a <KillRingProvider /> (mounted around every Ink root by src/ink.ts)",
    );
  }
  return n;
}
export { Kun, Wki, Kdr, ums, Rjn, oDe };
