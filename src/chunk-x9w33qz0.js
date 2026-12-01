// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { RJl } from "/$bunfs/root/chunk-4mbfdw8k.js";
var r =
    "Nothing was sent: this background session can't use its API key, token or workload identity here. To go on, stop it, then run claude --resume in a terminal that has it.",
  o =
    "To continue here, sign in again to the organization this session began on. Run /login in an interactive session, choose Anthropic Console account, then Sign in with your Console account. If another tool made this sign-in, use that tool.",
  AZn = "from an organization whose policy disables using it outside that organization",
  xwt = `this session has held a conversation ${AZn}. To go on, you can sign in to that organization with no API key or token set in its place, or restart Claude Code.`,
  Yhe = `Nothing was sent: ${xwt}`,
  Izr = `Remote Control is off: ${xwt}`,
  i =
    "Nothing was sent: this session's sign-in couldn't be confirmed. Try again. If this continues, start a new session.",
  s =
    "Nothing was sent: this session can't continue on your current sign-in. To continue it here, sign in again with the account or API key it began with. To keep your current sign-in, start a new session",
  t =
    "Nothing was sent: this session can't continue on your current sign-in. ANTHROPIC_PROFILE or a workload identity sets that sign-in, so a claude.ai login won't take its place. To continue this session, change ANTHROPIC_PROFILE or the workload identity. To keep your current sign-in, start a new session",
  e =
    ", or run /fork to continue in a copy. The copy sends this session's earlier messages with your current sign-in.",
  a = {
    admin:
      "Your organization's settings need an update. Ask your administrator to fix the API key helper configuration.",
    settings_unloaded:
      "Couldn't load your organization's settings. Check your connection, then restart Claude Code.",
    session_environment: r,
    restart_needed: "Restart Claude Code to finish signing in.",
    session_profile_signed_out: `Nothing was sent: this session's sign-in is gone, possibly after a /login or /logout in another terminal. ${o} To use another sign-in, start a new session.`,
    session_profile_moved: `Nothing was sent: this session's sign-in was replaced by one for a different or unknown organization. ${o} To use the new sign-in, start a new session.`,
    session_profile_unnamed:
      "Nothing was sent: the organization of this session's sign-in wasn't known when it began, so there's no way to confirm that the sign-in is unchanged. If this session is interactive, run /login here, choose Anthropic Console account, then Sign in with your Console account, and sign in to the organization it began on. Otherwise sign in again with the tool that made this sign-in, then start a new session.",
    session_profile_overruled:
      'Nothing was sent: a key, token, or provider set since this session began would replace its sign-in. It may come from the "env" block of a settings file (/status shows what is in use, but not a key set in ANTHROPIC_CUSTOM_HEADERS). Remove it, then send again. If this session still sends nothing, exit and run claude --resume. A new session would use it too, so remove it before you reopen this session.',
    session_profile_address:
      'Nothing was sent: ANTHROPIC_BASE_URL was changed from what Claude Code was started with, so this session and its sign-in would go to another address. It usually comes from the "env" block of a settings file (/status shows the address in use). Remove it there, then exit and run claude --resume. If you reopen this session before removing it, the session may go to that address.',
    session_profile_unsettled: i,
    session_owner:
      "This session belongs to another account, so nothing was sent. Send a message to choose which account to use.",
    kept_conversation: Yhe,
    session_owner_profile: `${s}${e}`,
    session_owner_login: `${s}${e}`,
    session_owner_marked: `${s}.`,
    session_owner_fixed: `${t}${e}`,
    session_owner_fixed_marked: `${t}.`,
    session_owner_unsettled: i,
    session_profile: RJl,
    organization_gateway:
      "Your organization's gateway doesn't accept your own Anthropic sign-in. Claude Code didn't send it.",
  };
class cb extends A {
  reason;
  constructor(n) {
    super(a[n], "Stored login held back", `stored_login_refused_${n}`);
    this.reason = n;
    this.name = "StoredLoginHeldBackError";
  }
}
export { AZn, xwt, Yhe, Izr, cb };
