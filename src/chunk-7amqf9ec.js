// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Kc } from "/$bunfs/root/chunk-dp4gr656.js";
import { yeo, Dma, zxe } from "/$bunfs/root/chunk-x3pc8vx6.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { GMe, r2 } from "/$bunfs/root/chunk-awm3h4rq.js";
import { rd, xE } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { hk, Am } from "/$bunfs/root/chunk-amve48s7.js";
import { tR, _lo, gb } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ra } from "/$bunfs/root/chunk-v0gafg2n.js";
import { pSs } from "/$bunfs/root/chunk-nzgwyb9w.js";
import { Pu } from "/$bunfs/root/chunk-xyd3tbp7.js";
import { o2, pAe, hBe } from "/$bunfs/root/chunk-rxx75k3k.js";
import { x2t, lSe, RU } from "/$bunfs/root/chunk-0t8443we.js";
import { Di } from "/$bunfs/root/chunk-pah28ds6.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
var se = { [Kc]: "artifact content written by others", [hk]: "content from another device" };
function W(t) {
  let o = t,
    s = [];
  for (let l of Am.toReversed()) {
    let p = pSs(l);
    if (o.endsWith(p)) {
      let d = se[l];
      if (d === void 0) return null;
      (o = o.slice(0, -p.length)), s.unshift(d);
    }
  }
  return s.length > 0 &&
    o.endsWith(`
`)
    ? { body: o.slice(0, -1), label: `May include ${s.join(" and ")}` }
    : null;
}
function Te(he) {
  return he.verbose;
}
var O = "</cross-session-message>",
  j = "peer";
function F(t) {
  let o = zxe.find((h) => t.startsWith(h)),
    l = (o ? t.slice(o.length) : t).match(/^<cross-session-message\b([^>]*)>/)?.[1] ?? "",
    p = l.match(/\bfrom="([^"]+)"/)?.[1],
    d = l.match(/\bfrom-name="([^"]+)"/)?.[1];
  return te(d, p);
}
function te(t, o) {
  return (t && tR(t)) || (o && tR(Re(o))) || j;
}
function G(t, o) {
  let s = t,
    l = zxe.find((d) => s.startsWith(d));
  if (l) s = s.slice(l.length);
  let p = s.lastIndexOf(O) + O.length;
  if (p > O.length - 1) {
    let d = s.slice(p);
    if (yeo.includes(d) || (o && Dma.includes(d))) s = s.slice(0, p);
  }
  return s
    .replace(/^<cross-session-message[^>]*>\n/, "")
    .replace(/\n<\/cross-session-message>$/, "");
}
function jSi(t, o) {
  let s = G(t, o),
    l = xE(rd(s.replace(/\p{Cs}/gu, "\u200B")), " ", { keepEmojiJoiners: !0 })
      .replace(/\s+/g, " ")
      .trim();
  return _lo(s) !== l;
}
function KId(t) {
  let m = v(23),
    {
      addMargin: o,
      param: s,
      hostInjected: l,
      verbose: p,
      isTranscriptMode: d,
      messageId: h,
      origin: a,
      followsSpeakerLabel: D,
    } = t,
    { text: E } = s,
    u = D === void 0 ? !1 : D,
    i = r2(p, d),
    w;
  if (m[0] !== E) (w = F(E)), (m[0] = E), (m[1] = w);
  else w = m[1];
  let x = w;
  const I = l === !0;
  let M;
  if (m[2] !== I || m[3] !== E) (M = G(E, I)), (m[2] = I), (m[3] = E), (m[4] = M);
  else M = m[4];
  let k = M,
    y;
  if (m[5] !== a)
    (y = a?.kind === "peer" && a.plugin !== void 0 ? tR(a.plugin) : ""), (m[5] = a), (m[6] = y);
  else y = m[6];
  let T = y;
  const b = i || u;
  let c;
  if (m[7] !== x) (c = { name: x }), (m[7] = x), (m[8] = c);
  else c = m[8];
  let f;
  if (m[9] !== o || m[10] !== k || m[11] !== x || m[12] !== i || m[13] !== u || m[14] !== T)
    (f = (N) =>
      e(q, {
        addMargin: o,
        displayName: x,
        senderPlugin: T,
        expanded: i,
        followsSpeakerLabel: u,
        delivered: k,
        body: N,
      })),
      (m[9] = o),
      (m[10] = k),
      (m[11] = x),
      (m[12] = i),
      (m[13] = u),
      (m[14] = T),
      (m[15] = f);
  else f = m[15];
  let S;
  if (m[16] !== k || m[17] !== h || m[18] !== a || m[19] !== b || m[20] !== c || m[21] !== f)
    (S = { messageId: h, stored: a, text: k, isExpanded: b, sender: c, draw: f }),
      (m[16] = k),
      (m[17] = h),
      (m[18] = a),
      (m[19] = b),
      (m[20] = c),
      (m[21] = f),
      (m[22] = S);
  else S = m[22];
  return lSe.useUserMessageSite(S);
}
function q(t) {
  let i = v(35),
    {
      addMargin: o,
      displayName: s,
      senderPlugin: l,
      expanded: p,
      followsSpeakerLabel: d,
      delivered: h,
      body: a,
    } = t,
    D = ra(Te) === !0,
    E = GMe(),
    u = D || E;
  if (!p && !d) {
    let m;
    if (i[0] !== o || i[1] !== a || i[2] !== s)
      (m = e(hBe, { displayName: s, addMargin: o, fallbackLabel: j, body: a })),
        (i[0] = o),
        (i[1] = a),
        (i[2] = s),
        (i[3] = m);
    else m = i[3];
    return m;
  }
  let m;
  if (i[4] !== a || i[5] !== u) (m = u ? null : _(a)), (i[4] = a), (i[5] = u), (i[6] = m);
  else m = i[6];
  let w = m,
    x;
  if (i[7] !== h || i[8] !== u || i[9] !== w)
    (x = u ? void 0 : (_(h) ?? w)?.label), (i[7] = h), (i[8] = u), (i[9] = w), (i[10] = x);
  else x = i[10];
  let I = x,
    M = w !== null && w.label === I ? w.body : a,
    k;
  if (i[11] !== I)
    (k =
      I === void 0 ? null : e(g, { marginTop: 1, children: e(n, { dimColor: !0, children: I }) })),
      (i[11] = I),
      (i[12] = k);
  else k = i[12];
  let y = k,
    T = y === null ? void 0 : "blockquote";
  if (d) {
    let b;
    if (i[13] !== M) (b = e(RU, { text: M })), (i[13] = M), (i[14] = b);
    else b = i[14];
    let c;
    if (i[15] !== T || i[16] !== b)
      (c = e(g, { "aria-role": T, children: b })), (i[15] = T), (i[16] = b), (i[17] = c);
    else c = i[17];
    let f;
    if (i[18] !== y || i[19] !== c)
      (f = r(ee, { compact: !0, children: [c, y] })), (i[18] = y), (i[19] = c), (i[20] = f);
    else f = i[20];
    return f;
  }
  let b;
  if (i[21] === R) (b = o2(void 0)), (i[21] = b);
  else b = i[21];
  const c = l ? `<${l} plugin>` : void 0;
  let f;
  if (i[22] !== s || i[23] !== c)
    (f = e(pAe, { name: s, color: b, source: c })), (i[22] = s), (i[23] = c), (i[24] = f);
  else f = i[24];
  let N;
  if (i[25] !== M) (N = e(Pu, { stripPromptTags: !1, children: M })), (i[25] = M), (i[26] = N);
  else N = i[26];
  let S;
  if (i[27] !== T || i[28] !== N)
    (S = e(g, { paddingLeft: 2, "aria-role": T, children: N })),
      (i[27] = T),
      (i[28] = N),
      (i[29] = S);
  else S = i[29];
  let oe;
  if (i[30] !== o || i[31] !== y || i[32] !== f || i[33] !== S)
    (oe = r(Di, { addMargin: o, children: [f, S, y] })),
      (i[30] = o),
      (i[31] = y),
      (i[32] = f),
      (i[33] = S),
      (i[34] = oe);
  else oe = i[34];
  return oe;
}
function _(t) {
  let o = W(t);
  return o !== null && _lo(o.body) !== "" ? o : null;
}
function Re(t) {
  let { scheme: o, target: s } = gb(t);
  switch (o) {
    case "uds":
      return s.slice(Math.max(s.lastIndexOf("/"), s.lastIndexOf("\\")) + 1).replace(/\.sock$/, "");
    case "bridge":
      return "(untitled)";
    case "did":
    case "other":
      return t;
  }
}
export { jSi, KId };
