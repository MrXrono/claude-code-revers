// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { qD, Ie, $e, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Sl } from "/$bunfs/root/chunk-09sg9z2y.js";
import { pU, tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { JP, Cie, DK, LK, aye, uBt, $ie } from "/$bunfs/root/chunk-jcvt2azr.js";
import { WK } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Jyn, P2, iN } from "/$bunfs/root/chunk-80fdvzwc.js";
import { aH, xy } from "/$bunfs/root/chunk-51v8sggp.js";
import { zP, nne } from "/$bunfs/root/chunk-t43v600v.js";
import { ug } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { yve } from "/$bunfs/root/chunk-e1ddqp4h.js";
import { hhn } from "/$bunfs/root/chunk-4zzfze0q.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
import { Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var L = 2,
  v =
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}\p{Script=Tibetan}]/gu,
  Q = new Set(["?", "\uFF1F", "\u061F"]),
  V = /^[\s\p{P}\p{S}\p{M}]$/u;
function b(e) {
  return U(e.split(/\s+/), Boolean);
}
function C(e) {
  return e.match(v)?.length ?? 0;
}
function W(e, n) {
  return b(e) >= n || C(e) >= n * L;
}
function Lys(e) {
  return Math.max(b(e), Math.floor(C(e) / L));
}
function Yil(e) {
  if (e < 3) return "0-2";
  if (e < 10) return "3-9";
  if (e < 40) return "10-39";
  return "40+";
}
function N(e) {
  let n = [...e];
  for (let r = n.length - 1; r >= 0; r--) {
    let i = n[r];
    if (Q.has(i)) return !0;
    if (!V.test(i)) return !1;
  }
  return !1;
}
function A(e) {
  return e.type === "user" || e.type === "assistant";
}
function Xil(e, n) {
  if (n === null || n === void 0) return U(e, A);
  let r = !1,
    i = 0;
  for (let o of e) {
    if (!r) {
      if (o.uuid === n) r = !0;
      continue;
    }
    if (A(o)) i++;
  }
  if (!r) return U(e, A);
  return i;
}
var Jil = 3;
function aGn(e) {
  let n = new Set(),
    r = new Set();
  for (let o of e)
    if (o.type === "assistant" && o.message.stop_reason === "refusal")
      for (let u of o.message.content) {
        if (u.type !== "thinking" && u.type !== "redacted_thinking") n.add(o.message.id);
        if (u.type === "tool_use") r.add(u.id);
      }
  if (n.size === 0) return e;
  let i = [];
  for (let o of e) {
    if (o.type === "assistant") {
      if (!n.has(o.message.id)) i.push(o);
      continue;
    }
    if (o.type !== "user") {
      i.push(o);
      continue;
    }
    if (o.refusedMessageId !== void 0 && n.has(o.refusedMessageId)) continue;
    let u = o.message.content;
    if (typeof u === "string") {
      i.push(o);
      continue;
    }
    let p = u.filter((f) => !(f.type === "tool_result" && r.has(f.tool_use_id)));
    if (p.length === u.length) i.push(o);
    else if (p.length > 0) i.push({ ...o, message: { ...o.message, content: p } });
  }
  return i;
}
function Qil(e) {
  return e.some((n) => n.type === "attachment" && n.attachment.type === "max_turns_reached");
}
function Zil(e) {
  return e.findLast((n) => n.type === "assistant")?.isApiErrorMessage === !0;
}
function eal(e, n, r, i = !1) {
  let o = n === void 0 ? -1 : e.findIndex((u) => u.uuid === n);
  if (o !== -1) return w(e.slice(o + 1), r);
  if (r) return w(i ? e.slice(J(e)) : e, !0);
  return n === void 0 && w(e, !1);
}
function J(e) {
  return Math.max(
    e.findLastIndex(
      (n) =>
        n.type === "user" &&
        n.interruptedByShutdown !== !0 &&
        !P2(n.message.content) &&
        !(n.promptSource === void 0 && yve(n)) &&
        aVt(n) !== void 0,
    ),
    0,
  );
}
function w(e, n) {
  let r = new Set();
  for (let i of e) {
    if (i.type === "user") {
      let u = i.message.content;
      if (
        Array.isArray(u) &&
        u.some((p) => p.type === "tool_result" && p.is_error !== !0 && r.has(p.tool_use_id))
      )
        return !0;
      continue;
    }
    if (i.type !== "assistant") continue;
    let o = i.message.content;
    if (!Array.isArray(o)) continue;
    for (let u of o) {
      if (n && u.type === "tool_use" && uBt.has(u.name)) return !0;
      if (u.type === "tool_use" && u.name === ug) {
        r.add(u.id);
        continue;
      }
      let p = XCi(u);
      if (p !== void 0 && $ie(p)) return !0;
    }
  }
  return !1;
}
var F = 3;
function j(e) {
  if (e.type !== "user" || e.isMeta) return !1;
  let n = e.message.content;
  if (typeof n === "string") return b(n) >= F;
  if (!Array.isArray(n)) return !1;
  return n.some((r) => r.type === "text" && b(r.text) >= F);
}
function tal(e, n) {
  for (let r = e.length - 1; r >= 0; r--) {
    let i = e[r];
    if (i === void 0 || !xy(i)) continue;
    if (i.type === "user") {
      if (!i.isMeta) return i.uuid;
    } else if (
      i.type === "attachment" &&
      i.attachment.type === "queued_command" &&
      !i.attachment.isMeta &&
      i.attachment.source_uuid !== void 0
    )
      return i.attachment.source_uuid;
  }
  return n?.uuid;
}
function nal(e, n) {
  let r = n === void 0;
  for (let i of e) {
    if (!r) {
      if (i.uuid === n) r = !0;
      continue;
    }
    if (j(i)) return !0;
  }
  if (!r) return e.some(j);
  return !1;
}
function Y(e, n) {
  if (n === void 0) return e;
  let r = e.findIndex((i) => i.uuid === n);
  return r === -1 ? e : e.slice(r + 1);
}
function aVt(e) {
  if (e.type === "attachment") {
    let { attachment: r } = e;
    return r.type === "queued_command" && !r.isMeta ? E(hhn(r)) : void 0;
  }
  if (e.type !== "user" || e.isMeta || e.isCompactSummary) return;
  let n = e.message.content;
  if (Array.isArray(n) && n.every((r) => r.type === "tool_result")) return;
  return E(n);
}
function E(e) {
  return typeof e === "string"
    ? e
    : e
        .filter((n) => n.type === "text")
        .map((n) => n.text)
        .join(`
`);
}
function O(e) {
  if (e.type !== "assistant") return;
  let n = e.message.content;
  return Array.isArray(n) ? E(n) : void 0;
}
function oal(e, n, r) {
  let o = e
    .flatMap((u, p) => {
      let f = aVt(u);
      return f === void 0 ? [] : [{ index: p, text: f }];
    })
    .at(-1);
  if (o === void 0) return !1;
  return W(YCi(e, r), n) || (o.text.trim() !== "" && z(e, o.index));
}
function YCi(e, n) {
  return e
    .flatMap((r) => aVt(r) ?? [])
    .slice(-Math.max(n, 1))
    .join(`
`);
}
function z(e, n) {
  for (let r = n - 1; r >= 0; r--) {
    let i = e[r];
    if (aVt(i) !== void 0) return !1;
    let o = O(i);
    if (o !== void 0 && o.trim() !== "") return N(o);
  }
  return !1;
}
function ral(e, n) {
  let r = Y(e, n).flatMap((o) => {
      let u = aVt(o);
      if (u === void 0) return [];
      let p =
        o.type === "attachment" && o.attachment.type === "queued_command"
          ? o.attachment.origin
          : o.type === "user"
            ? o.origin
            : void 0;
      return [{ message: o, text: u, origin: p }];
    }),
    i = r.filter((o) => xy(o.message));
  return {
    userTurns: r.length,
    ownWordsTurns: i.length,
    ownWordsChars: i.reduce((o, u) => o + u.text.length, 0),
    taskNotificationTurns: U(r, (o) => o.origin?.kind === "task-notification"),
    unstampedTurns: U(r, (o) => o.origin === void 0),
    proseWords: Lys(
      r
        .map((o) => o.text)
        .join(`
`),
    ),
  };
}
function XCi(e) {
  if (e.type !== "tool_use" || (e.name !== st && e.name !== Bt)) return;
  let n = e.input;
  if (typeof n === "object" && n !== null && "file_path" in n) {
    let r = n.file_path;
    return typeof r === "string" ? r : void 0;
  }
  return;
}
var G = 64,
  D = 20000,
  X = 'Answer with JSON only: {"write_likely": true} or {"write_likely": false}.',
  H = `

`,
  q = "\u2026",
  Z = [
    { fresh: !0, user: !0 },
    { fresh: !0, user: !1 },
    { fresh: !1, user: !0 },
    { fresh: !1, user: !1 },
  ];
function ee(e, n, r, i) {
  e = Jyn([...e]);
  let o = n === void 0 ? -1 : e.findIndex((l) => l.uuid === n),
    u = [],
    p = 0;
  for (let l = e.length - 1; l >= 0; l--) {
    let m = e[l],
      y =
        m.type === "assistant"
          ? m.isApiErrorMessage || m.message.model === Ss || m.message.stop_reason === "refusal"
            ? void 0
            : O(m)
          : JCi(m)
            ? void 0
            : aVt(m);
    if (y === void 0 || y.trim() === "") continue;
    let g = m.type !== "assistant";
    if ((u.push({ user: g, fresh: l > o, body: y.trim() }), g && ++p >= r)) break;
  }
  if (!u[0]?.fresh) return { text: "", userTurns: 0 };
  let f = new Map(),
    h = i;
  for (let { fresh: l, user: m } of Z)
    for (let [y, g] of u.entries()) {
      if (g.fresh !== l || g.user !== m) continue;
      let M = m ? "User: " : "Assistant: ",
        _ = (f.size > 0 ? H.length : 0) + M.length;
      if (_ + g.body.length <= h) {
        f.set(y, M + g.body), (h -= _ + g.body.length);
        continue;
      }
      let x = h - _ - q.length;
      if (x > 0) f.set(y, M + q + Sl(g.body, x));
      h = 0;
      break;
    }
  return {
    text: u
      .map((l, m) => f.get(m))
      .filter((l) => l !== void 0)
      .reverse()
      .join(H),
    userTurns: p,
  };
}
async function sal({ config: e, messages: n, sinceUuid: r, window: i, signal: o, credentials: u }) {
  let p = Date.now(),
    f = e.model ?? "",
    h = "",
    T = 0,
    l = (y, g) => {
      if (g !== void 0) a("ccr_memory_first_look", g);
      else if (y !== "empty") c("ccr_memory_first_look");
      return {
        verdict: y,
        error: g,
        model: f,
        durationMs: Date.now() - p,
        inputChars: h.length,
        userTurns: T,
      };
    },
    m = xr(o, { timeoutMs: D, refTimer: !0 });
  try {
    let y = e.model ?? s.ANTHROPIC_SMALL_FAST_MODEL ?? DK();
    f = e.model ?? JP();
    let g = ee(n, r, i, e.maxInputChars);
    if (((h = g.text), (T = g.userTurns), h === "")) return l("empty");
    if (!LK(f))
      return (
        t(
          `[extractMemories] first look: ${f} is not permitted by the organization's model policy; the pass is not skipped`,
        ),
        l("error", "policy")
      );
    if (Cie(y) !== y || Cie(f) !== f)
      return (
        t(
          `[extractMemories] first look: managed settings deny the first look's model (${y}, sent as ${f}); the pass is not skipped`,
        ),
        l("error", "managed_denied")
      );
    let [M, _] = aye(f),
      x = zP(n, void 0, !1),
      B = x.length > 0 ? nne(x) : "",
      K = WK(n)
        .map(
          (k) => `${k}
`,
        )
        .join(""),
      P = await gn(
        iN({
          model: f,
          system: e.instruction,
          skipSystemPromptPrefix: !0,
          messages: [
            {
              role: "user",
              content: `${B}${K}<exchanges>
${h}
</exchanges>

${X}`,
            },
          ],
          max_tokens: G + _,
          thinking: M,
          output_format: {
            type: "json_schema",
            schema: {
              type: "object",
              properties: { write_likely: { type: "boolean" } },
              required: ["write_likely"],
              additionalProperties: !1,
            },
          },
          timeout: D,
          maxRetries: 0,
          signal: m.signal,
          forceAttributionHeader: !0,
          querySource: "extract_memories_first_look",
          credentials: u,
        }),
        m.signal,
        () => new Ie(),
      ),
      R = P.content.find((k) => k.type === "text"),
      S = R?.type === "text" ? tt(pU(R.text), !1) : null,
      I = typeof S === "object" && S !== null && "write_likely" in S ? S.write_likely : void 0;
    if (typeof I !== "boolean")
      return (
        t(
          `[extractMemories] first look: the model did not answer {"write_likely": true|false} (stop reason ${P.stop_reason}); the pass is not skipped`,
        ),
        l("error", "no_boolean")
      );
    return l(I ? "yes" : "no");
  } catch (y) {
    return (
      t(`[extractMemories] first look failed: ${d(y)}; the pass is not skipped`),
      l(
        "error",
        y instanceof qD || (m.signal.aborted && !o.aborted)
          ? "timeout"
          : $e(y)
            ? "aborted"
            : "api_error",
      )
    );
  } finally {
    m.cleanup();
  }
}
function JCi(e) {
  let n =
    e.type === "attachment" && e.attachment.type === "queued_command"
      ? aH(e.attachment.origin, e.attachment.commandMode)
      : e.type === "user"
        ? e.origin
        : void 0;
  return n?.kind === "task-notification" && n.subkind !== "scheduled-trigger";
}
export { Lys, Yil, Xil, Jil, aGn, Qil, Zil, eal, tal, nal, aVt, oal, YCi, ral, XCi, sal, JCi };
