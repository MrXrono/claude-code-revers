// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { vb, y, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ese } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { oo } from "/$bunfs/root/chunk-0m0jz756.js";
import { fOr, wDl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { I1o } from "/$bunfs/root/chunk-mhwf42g5.js";
import { CGe } from "/$bunfs/root/chunk-0s40zhwk.js";
import { Yte } from "/$bunfs/root/chunk-hrbek959.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { promises as g } from "fs";
import { dirname as _, join as S } from "path";
var l = new Set([
    "model",
    "system",
    "tools",
    "max_tokens",
    "thinking",
    "output_config",
    "context_management",
    "metadata",
  ]),
  D = new Set([...l, "thread"]),
  R =
    / cc_(?:prev_req|prompt_id|turn_origin|prompt_index|turn_index|workload|prev_msg|prev_prompt_index|prev_turn_index)=[^;"\\]*;/g,
  k = /,\\"tk\\":\\"[0-9a-fA-F-]{36}\\"/g,
  A = /"(?:trigger|keep)":\{"type":"tool_uses","value":\d+\}/g,
  w = new Map([
    ["metadata", k],
    ["context_management", A],
  ]),
  E = 5;
class h {
  recording = !0;
}
var v = new W(() => new h());
function H() {
  return v.of(F().host).recording;
}
function qwl(t) {
  let { stateByAgent: n, retiredInitHashes: e } = oo().dumpPrompts,
    o = n.get(t)?.writtenInitDataHash;
  if ((n.delete(t), o !== void 0)) e.set(t, o);
}
function Ywl() {
  oo().dumpPrompts.stateByAgent.clear(), oo().dumpPrompts.retiredInitHashes.clear();
}
function P(t) {
  return;
}
function x(t) {
  return S(ot(), "dump-prompts", `${t ?? B()}.jsonl`);
}
function I(t, n, e, o) {
  oo()
    .dumpPrompts.appendQueue.run(t, async () => {
      if (e) {
        if (
          (
            await e.storageV5.append(e.key, [
              {
                data:
                  n +
                  `
`,
              },
            ])
          ).ok
        )
          o();
        return;
      }
      if (K()) return;
      await g.mkdir(_(t), { recursive: !0 }),
        await g.appendFile(
          t,
          n +
            `
`,
        ),
        o();
    })
    .catch(() => {});
}
function T(t, n, e, o, p) {
  try {
    return;
  } catch {
  } finally {
    e.dumpInFlight = !1;
  }
}
function Xwl(t, n) {
  if (!H()) return Ese;
  let e = x(t),
    o = ae() && n !== void 0 ? { storageV5: n, key: ut.log(t, "apiDump") } : void 0,
    p = async (c, i) => {
      let { stateByAgent: m, retiredInitHashes: d } = oo().dumpPrompts,
        s = d.get(t),
        u = m.get(t) ?? {
          initialized: s !== void 0,
          lastInitDataHash: s ?? "",
          writtenInitDataHash: s,
          dumpInFlight: !1,
        };
      if (
        (m.set(t, u), i?.method === "POST" && i.redirect !== "manual" && i.body && !u.dumpInFlight)
      ) {
        u.dumpInFlight = !0;
        let a = new Date().toISOString();
        setImmediate(T, Buffer.isBuffer(i.body) ? i.body.toString() : i.body, a, u, e, o);
      }
      return Ese(c, i);
    };
  return (fOr(p), wDl(p), p);
}
function q(t) {
  let n = t.get("thread");
  if (n === void 0) return !1;
  let e = di(n);
  if (typeof e !== "object" || e === null || !("type" in e) || e.type !== "continue") return !1;
  if (!t.has("tools")) return !0;
  let o = di(t.get("system") ?? "null");
  return Array.isArray(o) && o.length > 0 && o.every((p) => Yte(p));
}
export { qwl, Ywl, Xwl };
