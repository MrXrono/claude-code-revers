// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { jg } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { F$, FK, Hei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xu } from "/$bunfs/root/chunk-ttrycs6v.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { DB } from "/$bunfs/root/chunk-yhn4vepf.js";
import { MCa, hFe } from "/$bunfs/root/chunk-qq7bzm8v.js";
import { JJ } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { SOt } from "/$bunfs/root/chunk-zh1836pe.js";
import { h5o } from "/$bunfs/root/chunk-7fpnmqhs.js";
import { Lgo } from "/$bunfs/root/chunk-gvnvjghh.js";
import { Bfn, nVt } from "/$bunfs/root/chunk-4jf6g9f1.js";
import { aPt } from "/$bunfs/root/chunk-qxe85wdn.js";
import { randomUUID as y } from "crypto";
var g = 200;
async function Pyi(o, r, e, i, s, l) {
  let u = Lgo(r.filter(hFe), g),
    c =
      pe() && l !== void 0
        ? import.meta.require("/$bunfs/root/chunk-wzxwyk0v.js").forkHistoryTools(l)
        : void 0,
    m = Bfn({ mode: nVt, placeAccountMemoryTool: DB(() => l), accountMemoryInPlay: () => aPt(s) });
  m.note(r);
  let f = m
    .redact(SOt(m.withoutMemoryCallAttachments(u), c))
    .flatMap((p) =>
      typeof p.uuid === "string" ? [{ ...p, uuid: p.uuid, session_id: o, [MCa]: !0 }] : [],
    );
  if (f.length === 0) return null;
  let n = await Hei(Xu(o), f, e, jg);
  if (!n.ok || n.droppedEvents === f.length)
    return (
      t(`[rc-fork] History upload to ${o} failed: ${n.ok ? "every event refused" : n.reason}`, {
        level: "error",
      }),
      "history_upload_failed"
    );
  if (n.droppedEvents > 0) a(i, "history_events_dropped");
  return null;
}
var v = "This forked session could not be started. Fork the conversation again to retry.";
async function Oyi(o, r) {
  try {
    let e = await Hei(
      Xu(o),
      [
        {
          type: "system",
          subtype: "informational",
          content: v,
          level: "warning",
          uuid: y(),
          session_id: o,
          [MCa]: !0,
        },
      ],
      r,
      () => !1,
    );
    if (!e.ok || e.droppedEvents > 0)
      t(
        `[rc-fork] Could not post the failure notice to ${o}: ${e.ok ? "event refused" : e.reason}`,
        { level: "warn" },
      );
  } catch (e) {
    t(`[rc-fork] Could not post the failure notice to ${o}: ${d(e)}`, { level: "warn" });
  }
}
async function Iyi(o, r) {
  try {
    let { accessToken: e, orgUUID: i } = await F$(r),
      s = await h5o(mn().BASE_API_URL, e, o, 1e4, {
        useV2: JJ(),
        orgUUID: i,
        trustedDeviceToken: (await FK())["X-Trusted-Device-Token"],
      });
    if (s !== 200 && s !== 409)
      t(`[rc-fork] Could not archive abandoned fork session ${o}: ${s}`, { level: "warn" });
  } catch (e) {
    t(`[rc-fork] Could not archive abandoned fork session ${o}: ${d(e)}`, { level: "warn" });
  }
}
export { Pyi, Oyi, Iyi };
