// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { LH } from "/$bunfs/root/chunk-16659z4r.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { tMe } from "/$bunfs/root/chunk-592bdwx6.js";
import { oje, jme } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Kl } from "/$bunfs/root/chunk-br9k2f97.js";
import { Ou } from "/$bunfs/root/chunk-8qtefhks.js";
import { kjn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Yjn, $cr } from "/$bunfs/root/chunk-ear6hhe6.js";
import { p4t, Hhn } from "/$bunfs/root/chunk-bxk7kpbd.js";
async function IX(e, i, o = {}) {
  await vwi(e, i, o);
}
async function vwi(e, i, { storageV5: o, credentials: r, hookOrigin: n } = {}) {
  let a = Kl("preferredNotifChannel", "auto").value;
  await jme(oje(), e, { storageV5: o, credentials: r, hookOrigin: n });
  let f = await h(a, e, i);
  if (f === "error") m("notification_show", "send_failed");
  else c("notification_show");
  return (
    l("tengu_notification_method_used", {
      configured_channel: p(tMe.includes(a) ? a : "invalid"),
      notification_type: p(e.notificationType),
      method_used: p(f),
      term: kjn(s.terminal),
      attacher_term: kjn(Af()?.terminal),
    }),
    f
  );
}
var d = "Claude Code";
async function h(e, i, o) {
  if (e === "auto") {
    let n = await y();
    return (u(n, i, o), n);
  }
  let r;
  switch (e) {
    case "iterm2":
    case "iterm2_with_bell":
    case "kitty":
    case "ghostty":
    case "terminal_bell":
      r = e;
      break;
    case "notifications_disabled":
      r = "disabled";
      break;
    default:
      r = "none";
  }
  try {
    return (u(r, i, o), r);
  } catch {
    return "error";
  }
}
async function y() {
  if (LH() !== null) return "terminal_bell";
  switch (Af()?.terminal ?? s.terminal) {
    case "Apple_Terminal":
      return (await _()) ? "terminal_bell" : "no_method_available";
    case "iTerm.app":
      return "iterm2";
    case "kitty":
      return "kitty";
    case "ghostty":
      return "ghostty";
    default:
      return g() ?? "no_method_available";
  }
}
function g() {
  if (Zt() && !Af()) return;
  if (Ou().tmuxPane?.passthrough === "off") return;
  if (Hhn()) return "ghostty";
  let e = p4t()?.toLowerCase();
  if (e?.startsWith("iterm2")) return "iterm2";
  return e?.startsWith("kitty") ? "kitty" : void 0;
}
function u(e, i, o) {
  switch (e) {
    case "iterm2":
      o.notifyITerm2(i);
      return;
    case "iterm2_with_bell":
      o.notifyITerm2(i), o.notifyBell();
      return;
    case "kitty":
      o.notifyKitty({ ...i, title: i.title || d, id: N() });
      return;
    case "ghostty":
      o.notifyGhostty({ ...i, title: i.title || d });
      return;
    case "terminal_bell":
      o.notifyBell();
      return;
    case "disabled":
    case "none":
    case "no_method_available":
      return;
  }
}
function N() {
  return Math.floor(Math.random() * 1e4);
}
async function _() {
  try {
    let i = (
      await At("osascript", [
        "-e",
        'tell application "Terminal" to name of current settings of front window',
      ])
    ).stdout.trim();
    if (!i) return !1;
    let o = await At("defaults", ["export", "com.apple.Terminal", "-"]);
    if (o.code !== 0) return !1;
    let r = $cr(o.stdout);
    if (!Yjn(r))
      return (
        t("Failed to read Apple Terminal bell setting: defaults export is not a plist dict"), !1
      );
    let n = r["Window Settings"],
      a = Yjn(n) ? n[i] : void 0;
    if (!Yjn(a))
      return (
        t("Failed to read Apple Terminal bell setting: no settings dict for the current profile"),
        !1
      );
    return a.Bell === !1;
  } catch (e) {
    return (
      t(
        `Failed to read Apple Terminal bell setting: ${e instanceof Error ? e.message : String(e)}`,
        { level: "error" },
      ),
      !1
    );
  }
}
export { IX, vwi };
