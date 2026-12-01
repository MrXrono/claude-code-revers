// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Re, so, la, ms, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { br, fl, Hm, eW, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { FJa, $Ja } from "/$bunfs/root/chunk-y6j9mdr9.js";
import { vR } from "/$bunfs/root/chunk-f7wgpz4v.js";
import { fw, r0, Nz } from "/$bunfs/root/chunk-8xgdh2e3.js";
var l = f(() =>
  ms(
    qt({
      id: Re(),
      title: Re().optional(),
      text: Re(),
      textIfUnusedLimitReset: Re()
        .optional()
        .catch(void 0),
      footer: Re().optional(),
      priority: so().default(0),
      maxImpressions: so().default(3),
      accentBar: la().default(!0),
      requiresModel: Re().optional(),
      fromVersion: Re().optional().catch(""),
      beforeVersion: Re().optional().catch(""),
    }),
  ).default([]),
);
function s() {
  return import.meta.require("/$bunfs/root/chunk-yfg04qe0.js").getDuePrivacyCheckup();
}
var i = [];
function c() {
  let e = eW("tengu_startup_announcements", i),
    t = l().safeParse(e);
  return t.success ? t.data : i;
}
function p(e) {
  if (e.requiresModel !== void 0 && !br(e.requiresModel)) return !1;
  try {
    return (
      (e.fromVersion === void 0 ||
        (Nz(e.fromVersion) &&
          fw(
            {
              ISSUES_EXPLAINER:
                "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://code.claude.com/docs/en/overview",
              VERSION: "2.1.333",
              FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
              BUILD_TIME: "2026-11-30T17:08:29Z",
              GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
              HOOKS_WORKER_URL:
                "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
              DD_SOURCEMAP_GROUP: "default",
            }.VERSION,
            e.fromVersion,
          ))) &&
      (e.beforeVersion === void 0 ||
        (Nz(e.beforeVersion) &&
          r0(
            {
              ISSUES_EXPLAINER:
                "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://code.claude.com/docs/en/overview",
              VERSION: "2.1.333",
              FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
              BUILD_TIME: "2026-11-30T17:08:29Z",
              GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
              HOOKS_WORKER_URL:
                "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
              DD_SOURCEMAP_GROUP: "default",
            }.VERSION,
            e.beforeVersion,
          )))
    );
  } catch {
    return !1;
  }
}
function d() {
  let e = _e().announcementImpressions ?? {};
  return c().filter((t) => (e[t.id] ?? 0) < t.maxImpressions && p(t));
}
function Nft(e) {
  let t = vR();
  if (t.startupAnnouncementPick !== void 0) return t.startupAnnouncementPick;
  let n = s(),
    o = d().sort((a, m) => m.priority - a.priority)[0],
    r =
      n !== void 0
        ? {
            id: n.id,
            text: n.text,
            url: n.url,
            priority: 0,
            maxImpressions: 1,
            accentBar: !0,
            fromServer: !0,
          }
        : o?.textIfUnusedLimitReset && FJa()
          ? { ...o, text: o.textIfUnusedLimitReset }
          : o;
  if (e && r !== void 0) t.startupAnnouncementPick = r;
  return r;
}
function _Ja(e, t) {
  if (d().some((n) => n.textIfUnusedLimitReset)) $Ja(e, t);
}
function SJa() {
  let e = c()
    .filter(p)
    .sort((t, n) => n.priority - t.priority)[0];
  if (e === void 0) return !1;
  return JSON.stringify({ id: e.id, title: e.title, text: e.text, footer: e.footer });
}
function wJa(e, t) {
  {
    let { refreshPrivacyCheckup: n } = import.meta.require("/$bunfs/root/chunk-yfg04qe0.js");
    n(e, t);
  }
}
function bJa() {
  let e = vR();
  if (e.idePrivacyCheckup === void 0) {
    let t = s();
    e.idePrivacyCheckup =
      t === void 0
        ? !1
        : y({
            id: t.id,
            eventId: t.eventId,
            text: t.text,
            url: t.url,
            linkText: t.linkText,
            endsAt: new Date(t.endsAt).toISOString(),
          });
  }
  return e.idePrivacyCheckup;
}
function kJa(e, t) {
  {
    let { recordPrivacyCheckupShown: n, refreshPrivacyCheckup: o } = import.meta.require(
      "/$bunfs/root/chunk-yfg04qe0.js",
    );
    return {
      refresh: () => void o(e, t),
      shown: (r) => n(r, "vscode", e, t),
      dismissed: (r) => n(r, "vscode", e, t, !0),
    };
  }
  return;
}
function e_o() {
  let { source: e } = Hm({ skipRetrievingKeyFromApiKeyHelper: !0 }),
    { source: t } = fl();
  if (e === "none" || t === "none") return null;
  if (e === "apiKeyHelper" && t === "apiKeyHelper") return null;
  return { tokenSource: t, apiKeySource: e };
}
export { e_o, Nft, _Ja, SJa, wJa, bJa, kJa };
