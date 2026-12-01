// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ve, MS, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
function wKn() {
  try {
    return !1;
  } catch (e) {
    return (i(H(e)), !1);
  }
}
var r = 20,
  g = r + 1,
  WSl = 10,
  _ = 1209600000,
  JFi = [
    { text: "Showing fewer prompt suggestions" },
    { text: " \xB7 use one to bring them back", dim: !0 },
  ];
function STs() {
  let e = _e();
  if (u(e) < r) return !1;
  if (s.CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION === !0) return !1;
  if (wKn()) return !1;
  if (Date.now() - Date.parse(e.firstStartTime ?? "1970-01-01") < _) return !1;
  return !0;
}
function FCo(e, o, n) {
  if (e) {
    if (n) n.unusedInARow = 0;
    m(o, !1);
    return;
  }
  if (!n || u(_e()) >= r) return;
  if ((n.unusedInARow++, n.unusedInARow >= r)) (n.unusedInARow = 0), Ve(S, o);
}
function GSl(e, o) {
  if (o) o.unusedInARow = 0;
  m(e, !0);
}
function QFi(e) {
  if (!p(_e()) || !STs()) return !1;
  return (
    Ve((o) => (p(o) ? { ...o, promptSuggestionUnusedStreak: g } : o), e),
    c("prompt_suggestion_back_off_notice"),
    !0
  );
}
function m(e, o) {
  let n = u(_e());
  if (n === 0) return;
  if (!STs()) {
    Ve(d, e);
    return;
  }
  let l = { was_notice_claimed: n === g, via_config_toggle: o };
  MS(d, e)
    .then((f) => {
      if (f) c("prompt_suggestion_back_off_end", l);
      else a("prompt_suggestion_back_off_end", "reset_unconfirmed", l);
    })
    .catch((f) =>
      t(`Prompt suggestion back-off: could not log the end event: ${f}`, { level: "error" }),
    );
}
function d(e) {
  return u(e) === 0 ? e : { ...e, promptSuggestionUnusedStreak: 0 };
}
function S(e) {
  return u(e) >= r ? e : { ...e, promptSuggestionUnusedStreak: r };
}
function p(e) {
  let o = u(e);
  return o >= r && o !== g;
}
function u(e) {
  let o = e.promptSuggestionUnusedStreak;
  return typeof o === "number" && Number.isFinite(o) ? o : 0;
}
export { wKn, WSl, JFi, STs, FCo, GSl, QFi };
