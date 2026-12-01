// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Z6 } from "/$bunfs/root/chunk-kn41hkgd.js";
import { J1n } from "/$bunfs/root/chunk-77nrj7xv.js";
import { ud } from "/$bunfs/root/chunk-mkmjxdey.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function AX(P) {
  let i = v(18),
    { label: s, onPress: a, onCancel: l } = P,
    { refuseInput: o } = Z6();
  if (et()) {
    let r;
    if (i[0] !== a || i[1] !== o)
      (r = function (d) {
        if (d.key === "return" && d.name === "return") {
          if ((d.preventDefault(), !o())) a();
        }
      }),
        (i[0] = a),
        (i[1] = o),
        (i[2] = r);
    else r = i[2];
    let t;
    if (i[3] !== s)
      (t = e(J1n, { active: !0, children: e(n, { children: s }) })), (i[3] = s), (i[4] = t);
    else t = i[4];
    let u;
    if (i[5] !== r || i[6] !== t)
      (u = e(ud, { onKeyDown: r, children: t })), (i[5] = r), (i[6] = t), (i[7] = u);
    else u = i[7];
    return u;
  }
  let r;
  if (i[8] !== s) (r = [{ label: s, value: "press" }]), (i[8] = s), (i[9] = r);
  else r = i[9];
  let t;
  if (i[10] !== a || i[11] !== o)
    (t = () => {
      if (o()) {
        return !1;
      }
      a();
    }),
      (i[10] = a),
      (i[11] = o),
      (i[12] = t);
  else t = i[12];
  let u;
  if (i[13] !== l || i[14] !== o || i[15] !== r || i[16] !== t)
    (u = e(yt, {
      options: r,
      hideIndexes: !0,
      disablePrintableKeybindings: !0,
      selectedValue: Jr,
      refuseInput: o,
      onChange: t,
      onCancel: l,
    })),
      (i[13] = l),
      (i[14] = o),
      (i[15] = r),
      (i[16] = t),
      (i[17] = u);
  else u = i[17];
  return u;
}
export { AX };
