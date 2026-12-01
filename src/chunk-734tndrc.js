// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { rz, Ve, k7 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { _le, spt } from "/$bunfs/root/chunk-n6tm4rf4.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function Vcs(L) {
  let o = v(20),
    { customApiKeyTruncated: a, onDone: s } = L,
    { storageV5: c } = Xe(),
    y = _le() ? 2 : 0,
    C;
  if (o[0] !== a || o[1] !== s || o[2] !== c)
    (C = function t(V) {
      G: switch (V) {
        case "yes": {
          Ve((k) => {
            let { approved: Y, rejected: H } = k7(k);
            return { ...k, customApiKeyResponses: { approved: [...Y, a], rejected: H } };
          }, c),
            rz(),
            s(!0);
          break G;
        }
        case "no": {
          Ve((D) => {
            let { approved: O, rejected: q } = k7(D);
            return { ...D, customApiKeyResponses: { approved: O, rejected: [...q, a] } };
          }, c),
            s(!1);
        }
      }
    }),
      (o[0] = a),
      (o[1] = s),
      (o[2] = c),
      (o[3] = C);
  else C = o[3];
  let t = C,
    d;
  if (o[4] !== t) (d = () => t("no")), (o[4] = t), (o[5] = d);
  else d = o[5];
  let P;
  if (o[6] === R) (P = e(spt, { bold: !0, children: "ANTHROPIC_API_KEY" })), (o[6] = P);
  else P = o[6];
  let i;
  if (o[7] !== a)
    (i = r(n, { children: [P, r(n, { children: [": sk-ant-...", a] })] })), (o[7] = a), (o[8] = i);
  else i = o[8];
  let p;
  if (o[9] !== y || o[10] !== i)
    (p = e(g, { paddingLeft: y, children: i })), (o[9] = y), (o[10] = i), (o[11] = p);
  else p = o[11];
  let I;
  if (o[12] === R) (I = e(n, { children: "Do you want to use this API key?" })), (o[12] = I);
  else I = o[12];
  let K;
  if (o[13] === R)
    (K = r(n, { children: ["No (", e(spt, { bold: !0, children: "recommended" }), ")"] })),
      (o[13] = K);
  else K = o[13];
  let u;
  if (o[14] !== t)
    (u = e(qr, {
      hideIndexes: !0,
      disablePrintableKeybindings: !0,
      focus: "cancel",
      cancelLabel: K,
      onConfirm: () => t("yes"),
      onCancel: () => t("no"),
    })),
      (o[14] = t),
      (o[15] = u);
  else u = o[15];
  let T;
  if (o[16] !== d || o[17] !== p || o[18] !== u)
    (T = r(Je, {
      title: "Detected a custom API key in your environment",
      color: "warning",
      onCancel: d,
      exitOnCtrlCD: !0,
      children: [p, I, u],
    })),
      (o[16] = d),
      (o[17] = p),
      (o[18] = u),
      (o[19] = T);
  else T = o[19];
  return T;
}
export { Vcs };
