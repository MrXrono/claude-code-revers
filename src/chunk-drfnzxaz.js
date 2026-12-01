// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { zo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { RI } from "/$bunfs/root/chunk-hgysy571.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Bft } from "/$bunfs/root/chunk-3b148mzx.js";
import { EPr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Se, D, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function ibi({ configHome: g, storageV5: k, origin: d, onDone: w }) {
  let s = d === "first_run",
    t = Bft(w, {
      selfOpened: s,
      onCancelled: (o) => a("ccr_home_seed_mode_prompt", o ? "cancelled_saving" : "cancelled"),
    }),
    C = Se(RI),
    [h, y] = _(0);
  Gn("confirm:no", () => u("not_now"), { context: "Confirmation", isActive: s && !t.decided }),
    D(() => {
      l("tengu_home_settings_mode_prompt_shown", { origin: p(d) });
    }, [d]);
  function u(o) {
    if (!t.take()) return;
    if ((l("tengu_home_settings_mode_prompt", { choice: p(o), origin: p(d) }), o === "not_now")) {
      a("ccr_home_seed_mode_prompt", "dismissed"), t.handBack(o);
      return;
    }
    EPr(o, k).then(
      (f) => {
        if (t.settled()) return;
        switch (f) {
          case "refused":
            m("ccr_home_seed_mode_prompt", "not_written"), t.handBack("not_saved");
            return;
          case "not_stored":
            m("ccr_home_seed_mode_prompt", "not_stored"), t.handBack("not_stored");
            return;
          case "unconfirmed":
            a("ccr_home_seed_mode_prompt", "unconfirmed");
            break;
          case "written":
            if (o === "forward") c("ccr_home_seed_mode_prompt");
            else a("ccr_home_seed_mode_prompt", "declined");
            break;
        }
        t.handBack(o);
      },
      (f) => {
        if ((i(f), t.settled())) return;
        m("ccr_home_seed_mode_prompt", "write_failed"), t.handBack("not_saved");
      },
    );
  }
  if (t.decided)
    return t.exitHintShowing
      ? r(n, { dimColor: !0, italic: !0, children: ["Press ", t.exit.keyName, " again to exit"] })
      : null;
  return r(Je, {
    title: "Use this machine's settings in cloud sessions?",
    onCancel: () => u("not_now"),
    isCancelActive: !s,
    inputGuide: t.exit.pending
      ? r(n, { children: ["Press ", t.exit.keyName, " again to exit"] })
      : r(ft, {
          children: [
            h > 0 ? "Use \u2191/\u2193 and Enter" : e(Ae, { chord: "enter", action: "confirm" }),
            e(pi, {
              action: "confirm:no",
              context: "Confirmation",
              fallback: "Esc",
              description: "skip for now",
            }),
          ],
        }),
    children: [
      r(ee, {
        children: [
          e(n, { bold: !0, children: zo(g) }),
          e(n, {
            children:
              "Send the CLAUDE.md, rules, output styles, and preferences in this folder, plus your portable permission rules, into each claude --cloud session. It skips credential files and files your Read rules or sandbox settings deny (your preferences and permission rules are still sent), never sends hooks, environment variables, MCP servers, or plugins, and copies no file from outside this folder, even through a link or an @import. Deny and ask rules can go with their paths; file rules need a ~/ or relative path. What is sent is encrypted at rest, and each launch shows whether it was sent.",
          }),
          e(n, {
            dimColor: !0,
            children:
              "Without this, cloud sessions keep their own default settings, as they do today. Yes and No are saved for this machine; /config changes it later, from a session started without --cloud.",
          }),
        ],
      }),
      e(
        RI,
        {
          value: s ? C : () => y((o) => o + 1),
          children: e(yt, {
            options: [
              { label: "Yes, send my settings", value: "forward" },
              { label: "No, keep them on this machine", value: "keep_local" },
              { label: "Not now", value: "not_now" },
            ],
            defaultFocusValue: "not_now",
            declineValue: s ? void 0 : "not_now",
            declineTakesClick: !0,
            hideIndexes: s,
            disablePrintableKeybindings: s,
            isDisabled: t.choicesDisabled,
            refuseInput: t.refuseInput,
            onChange: u,
            onCancel: () => u("not_now"),
          }),
        },
        h,
      ),
    ],
  });
}
export { ibi };
