// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, k0, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { Mv } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { QY } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { lB, z0e } from "/$bunfs/root/chunk-xmnesbqk.js";
import { Sse } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { constants as p } from "fs";
import { open as g } from "fs/promises";
import { basename as h, dirname as N, join as u } from "path";
var y = ".saved-uploads.jsonl",
  D = /^[0-9a-f]{8}-image\.[a-z]+$/,
  C = 1048576;
function zAs() {
  return (
    (Tn() ||
      (s.CLAUDE_CODE_REMOTE === !0 && s.CLAUDE_CODE_ENVIRONMENT_KIND === "anthropic_cloud")) &&
    s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE !== "self_hosted" &&
    k0() === null &&
    !K()
  );
}
async function O(f) {
  let r = await g(u(f, y), Lr | Ho).catch((e) => (b(e) === "ENOENT" ? "" : void 0));
  if (typeof r !== "object") return r;
  try {
    let e = await r.stat(),
      o = e.isFile() ? await Mv(r, C, e.size) : void 0;
    return o === void 0 || o.overLimit ? void 0 : o.bytes.toString("utf8");
  } finally {
    await r.close();
  }
}
async function Lbl(f, r) {
  try {
    if (!zAs()) return;
    let e = await z0e(N(r));
    if (typeof e === "string") {
      a("bridge_attachment_record", e);
      return;
    }
    try {
      let o = await O(e.at);
      if (o === void 0) {
        a("bridge_attachment_record", "record_unreadable");
        return;
      }
      let l = QY({ name: h(r), file_uuid: f });
      if (o.includes(l)) return;
      let d = await g(u(e.at, y), p.O_WRONLY | p.O_APPEND | p.O_CREAT | Lr | Ho, 384);
      try {
        await d.appendFile(l);
      } finally {
        await d.close();
      }
      c("bridge_attachment_record");
    } finally {
      await e.release();
    }
  } catch (e) {
    i(e), a("bridge_attachment_record", "not_recorded");
  }
}
async function avr(f) {
  let r = [];
  try {
    if (!zAs()) return r;
    let e = new Set(f.map((o) => o.toLowerCase()));
    for (let o of Sse()) {
      let l = u(o, B()),
        d = await lB(l, 0);
      if (typeof d === "string") {
        if (d !== "absent") a("bridge_attachment_record", d);
        continue;
      }
      try {
        let _ = await O(d.at);
        if (_ === void 0) {
          a("bridge_attachment_record", "record_unreadable");
          continue;
        }
        let E = _.split(`
`).flatMap((t) => {
            let n = tt(t, !1);
            return k(n) && typeof n.name === "string" && typeof n.file_uuid === "string"
              ? [{ name: n.name, id: n.file_uuid.toLowerCase() }]
              : [];
          }),
          w = new Set(E.filter(({ id: t }) => !e.has(t)).map(({ name: t }) => t));
        for (let { name: t, id: n } of E)
          if (
            e.has(n) &&
            !w.has(t) &&
            h(t) === t &&
            !t.endsWith(".") &&
            (t.toLowerCase().startsWith(`${n.slice(0, 8).replace(/[^a-z0-9_-]/g, "_")}-`) ||
              D.test(t))
          )
            r.push({ file_uuid: n, path: u(l, t) });
      } finally {
        await d.release();
      }
    }
  } catch (e) {
    i(e), m("bridge_attachment_record", "threw");
  }
  return r;
}
export { zAs, Lbl, avr };
