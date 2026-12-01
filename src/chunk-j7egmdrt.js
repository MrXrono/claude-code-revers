// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, j, yh, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { GDe } from "/$bunfs/root/chunk-hw30nkex.js";
import {
  Kwe,
  Iyt,
  Myt,
  uLt,
  fLt,
  C8n,
  zLr,
  R8n,
  cRe,
  x8n,
  Vwe,
  Dyt,
  KLr,
  J7i,
  Q7i,
  MYt,
} from "/$bunfs/root/chunk-36xtpedf.js";
import { fq } from "/$bunfs/root/chunk-hhdhzf5y.js";
import { e1e } from "/$bunfs/root/chunk-rq057za9.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var bVt = Is({
  kind: "ide_onboarding",
  payload: f(() =>
    u({ installationStatus: yh((n) => typeof n === "object" && n !== null).nullable() }),
  ),
  result: f(() => j(["dismissed", "cancelled"])),
  default: "cancelled",
});
var kVt = Is({
  kind: "left_arrow_confirm",
  payload: f(() =>
    u({
      summary: o(),
      carryOverCount: T(),
      monitorParkCount: T(),
      workflowAgents: u({ running: T(), finished: T(), rerun: T() }),
    }),
  ),
  result: f(() => j(["confirm", "stay", "cancelled"])),
  default: "cancelled",
  hideWhile: [],
});
var vVt = Is({
    kind: "lsp_recommendation",
    payload: f(() =>
      u({
        pluginName: o(),
        pluginDescription: o().optional(),
        marketplaceName: o(),
        fileExtension: o(),
      }),
    ),
    result: f(() => j(["yes", "no", "timeout", "never", "disable", "cancelled"])),
    default: "cancelled",
    hideWhile: ["panel", "draft"],
  }),
  EVt = Is({
    kind: "plugin_hint",
    payload: f(() =>
      u({
        pluginName: o(),
        pluginDescription: o().optional(),
        marketplaceName: o(),
        sourceCommand: o(),
      }),
    ),
    result: f(() => j(["yes", "no", "disable", "cancelled"])),
    default: "cancelled",
    hideWhile: ["panel", "draft"],
  });
var _De = new Set([
  vVt.kind,
  EVt.kind,
  kVt.kind,
  GDe.kind,
  e1e.kind,
  zLr,
  R8n,
  cRe,
  x8n,
  Vwe,
  Dyt,
  bVt.kind,
  KLr,
  ...[],
  ...(J7i === null ? [] : [J7i]),
  ...(Q7i === null ? [] : [Q7i]),
  Myt,
  C8n,
  Iyt,
  uLt,
  fLt,
  ...(MYt === null ? [] : [MYt]),
]);
function FU(n) {
  return (
    n.open.findLast(
      (e) =>
        e.userInvoked !== !0 && !_De.has(e.kind) && !(e.yields && Object(e.payload).isKept === !0),
    ) ?? null
  );
}
function Rle(n) {
  let e = n.open.filter(
    (t) => t.kind !== fq.kind || fq.payload().safeParse(t.payload).data?.canWait !== !0,
  );
  return FU({ open: e }) !== null;
}
function Ldl(n) {
  return Rle({
    open: n.open.filter(
      ({ askOrder: e, payload: t }) =>
        e === void 0 ||
        (typeof t === "object" && t !== null && "requestId" in t && Kwe(t.requestId)),
    ),
  });
}
function Hdl(n) {
  return n.open.findLast((e) => e.userInvoked !== !0 && e.askOrder !== void 0)?.askOrder;
}
export { bVt, kVt, vVt, EVt, _De, FU, Rle, Ldl, Hdl };
