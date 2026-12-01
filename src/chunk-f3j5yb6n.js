// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { Wh } from "/$bunfs/root/chunk-km97xqf9.js";
import { _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Gan } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Tz, ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { hXs, f6o } from "/$bunfs/root/chunk-abj28dzx.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
function smn() {
  if (s.NODE_EXTRA_CA_CERTS) return;
  let o = f();
  if (o)
    s.set("NODE_EXTRA_CA_CERTS", o),
      t(`CA certs: Applied NODE_EXTRA_CA_CERTS from config to process.env: ${o}`);
}
function f() {
  try {
    if (s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST && !rl() && Gan("NODE_EXTRA_CA_CERTS")) {
      t("CA certs: skipping settings-sourced NODE_EXTRA_CA_CERTS under host-managed provider");
      return;
    }
    if (Wh() || hXs("NODE_EXTRA_CA_CERTS")) return;
    if (Tz() || sd()) return;
    let o = _e(),
      e = f6o(o?.env, "globalConfig"),
      i = Yt("userSettings") ? ge("userSettings") : void 0,
      n = f6o(i?.env, "userSettings");
    t(
      `CA certs: Config fallback - globalEnv keys: ${e ? Object.keys(e).join(",") : "none"}, settingsEnv keys: ${n ? Object.keys(n).join(",") : "none"}`,
    );
    let r = n?.NODE_EXTRA_CA_CERTS || e?.NODE_EXTRA_CA_CERTS;
    if (r) t(`CA certs: Found NODE_EXTRA_CA_CERTS in config/settings: ${r}`);
    return r;
  } catch (o) {
    t(`CA certs: Config fallback failed: ${o}`, { level: "error" }),
      a("ca_certs_load", "config_read_failed");
    return;
  }
}
export { smn };
