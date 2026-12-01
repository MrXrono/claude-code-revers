// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { f1, FEe } from "/$bunfs/root/chunk-dp4gr656.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Vs } from "/$bunfs/root/chunk-yjb511s0.js";
import { Fh, qj, sye, Rv, on } from "/$bunfs/root/chunk-jcvt2azr.js";
import { zE } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Jmt, BM, kh, b5, S4t, ukr, sRo, v1e } from "/$bunfs/root/chunk-myrj7c99.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { v_e } from "/$bunfs/root/chunk-h56r03bj.js";
var c = `Usage: /model <name>. Available: ${v_e.join(", ")}, default, or a full model ID.`;
async function ODi(f, t) {
  let n = f.trim();
  if (!n || FEe.includes(n)) {
    let e = t.getAppState();
    return {
      type: "text",
      value: `${sRo(e)}
${c}`,
    };
  }
  if (f1.includes(n)) return { type: "text", value: c };
  l("tengu_model_command_inline", { args_hash: po(n), args_length: n.length });
  let m = async () => {
      let e = await ue(Jmt(n, t.storageV5, t.credentials), ukr);
      if (e === void 0)
        return {
          type: "text",
          value: `Couldn't confirm model '${Fh(n)}' is available (the check timed out) \xB7 try again`,
        };
      if (!e.ok) return { type: "text", value: e.message };
      if (e.model !== null && v1e(e.model)) {
        a("model_fable_consent", "noninteractive_set_blocked");
        let o = Rv(on(e.model));
        return {
          type: "text",
          value: `${o} uses usage credits and needs a one-time consent \xB7 pick ${sye(o)} from /model in an interactive session to set it up`,
        };
      }
      return { validation: e };
    },
    u = async (e) => {
      let o = await BM(t.session, t.getAppState, e.model, "command");
      if (o.decision === "block" || o.decision === "ask")
        return (
          a("model_switch", "blocked_by_hook"),
          {
            type: "text",
            value: b5(
              e.model,
              o.decision === "ask"
                ? `${o.reason ?? "confirmation required"} (run /model interactively to confirm)`
                : o.reason,
              o.messages,
            ),
          }
        );
      let i = !1,
        s = S4t(
          t.session,
          e.model,
          t.getAppState,
          t.setAppState,
          !t.options.isNonInteractiveSession,
          "command",
          e.substitutedFrom,
          t.storageV5,
          (r) => {
            i = r?.kind === "failed";
          },
        ),
        p =
          e.substitutedFrom !== void 0 && e.model !== null
            ? `${qj(e.substitutedFrom, e.model)}
`
            : "",
        g =
          o.messages.length > 0
            ? `
${o.messages.map(kh).join(`
`)}`
            : "";
      return { notice: s.then((r) => `${p}${r}${g}`), hasDefaultSaveFailed: () => i };
    };
  if (!t.options.isNonInteractiveSession && t.rowCommit.isHooked()) {
    let e = await zE(t.session, m);
    if (!("validation" in e)) return e;
    return {
      type: "text",
      value: (
        await t.rowCommit.savedModelPickReply(
          e.validation.model,
          t,
          async () => {
            let i = await zE(t.session, () => u(e.validation));
            if ("notice" in i) {
              let s = await i.notice;
              return i.hasDefaultSaveFailed() ? { unsaved: s } : s;
            }
            return { refused: i.type === "text" ? i.value : "The model was not changed" };
          },
          { persistsOffBox: () => Vs(t.session) },
        )
      ).text,
    };
  }
  let d = await zE(t.session, async () => {
    let e = await m();
    return "validation" in e ? u(e.validation) : e;
  });
  if ("notice" in d) return { type: "text", value: await d.notice };
  return d;
}
export { ODi };
