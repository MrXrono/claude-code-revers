// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { stat as s } from "fs/promises";
import { homedir as l } from "os";
import { join as c } from "path";
async function u(e, a) {
  await Ve((r) => ({ ...r, appleTerminalSetupInProgress: !0, appleTerminalBackupPath: e }), a);
}
async function cbo(e) {
  await Ve((a) => ({ ...a, appleTerminalSetupInProgress: !1 }), e);
}
function p() {
  let e = _e();
  return {
    inProgress: e.appleTerminalSetupInProgress ?? !1,
    backupPath: e.appleTerminalBackupPath || null,
  };
}
function ubo() {
  return c(l(), "Library", "Preferences", "com.apple.Terminal.plist");
}
async function fol(e) {
  let a = ubo(),
    r = `${a}.bak`;
  try {
    let { code: n } = await At("defaults", ["export", "com.apple.Terminal", a]);
    if (n !== 0) return null;
    try {
      await s(a);
    } catch {
      return null;
    }
    return (await At("defaults", ["export", "com.apple.Terminal", r]), await u(r, e), r);
  } catch (n) {
    if (_n(n)) return (t(`backupTerminalPreferences: fs inaccessible: ${n}`), null);
    return (i(n), null);
  }
}
async function Nur(e) {
  let { inProgress: a, backupPath: r } = p();
  if (!a) return { status: "no_backup" };
  if (!r) return (await cbo(e), { status: "no_backup" });
  try {
    await s(r);
  } catch {
    return (await cbo(e), { status: "no_backup" });
  }
  let n = !1;
  try {
    let { code: o } = await At("defaults", ["import", "com.apple.Terminal", r]);
    if (o !== 0) return { status: "failed", backupPath: r };
    return ((n = !0), await At("killall", ["cfprefsd"]), await cbo(e), { status: "restored" });
  } catch (o) {
    if (_n(o)) t(`checkAndRestoreTerminalBackup: fs inaccessible: ${o}`);
    else i(o);
    return (await cbo(e), n ? { status: "restored" } : { status: "failed", backupPath: r });
  }
}
export { cbo, ubo, fol, Nur };
