// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, x, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { MS, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { createHash as g } from "crypto";
var S = 64,
  d = f(() =>
    u({
      generation: T().int().min(1),
      etag: o().optional(),
      allow: I(o()),
      at: T(),
      tried: x(!0).optional(),
    }),
  );
function MUi(n) {
  return g("sha256").update(n, "utf8").digest("hex").slice(0, 32);
}
function c(n) {
  return Bn(n);
}
function ERo(n) {
  let e = _e().remoteHomeSettingsSent?.[c(n)];
  if (e === void 0) return;
  let r = d().safeParse(e);
  return r.success ? r.data : void 0;
}
function abl(n) {
  let e = ERo(n);
  return e !== void 0 && e.tried !== !0;
}
async function wAs(n, e, r) {
  let i = c(n);
  if (
    !(await MS(
      (a) => ({
        ...a,
        remoteHomeSettingsSent: w({
          ...a.remoteHomeSettingsSent,
          [i]: p(a.remoteHomeSettingsSent?.[i], e),
        }),
      }),
      r,
    ))
  )
    l("tengu_home_seed_record_unwritten", {}),
      t("home settings: the record of what was sent could not be written", { level: "warn" });
}
function p(n, e) {
  let r = d().safeParse(n).data,
    { tried: i, ...s } = e,
    a = !e.etag && (r ? r.tried : e.tried);
  return {
    ...s,
    ...(a && { tried: !0 }),
    generation: Math.max(e.generation, r?.generation ?? 0),
    allow: e.allow.filter((m) => e.etag || !r || r.allow.includes(m)),
  };
}
function w(n) {
  let e = Object.entries(n).flatMap(([r, i]) => {
    let s = d().safeParse(i);
    return s.success && Number.isFinite(s.data.at) ? [[r, s.data]] : [];
  });
  return Object.fromEntries(e.toSorted(([, r], [, i]) => i.at - r.at).slice(0, S));
}
export { MUi, ERo, abl, wAs };
