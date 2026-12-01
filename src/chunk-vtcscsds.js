// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { an, Qs } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Fr } from "/$bunfs/root/chunk-1fvrae1a.js";
import { dg } from "/$bunfs/root/chunk-j8xyp0yg.js";
import { aEa, ydd } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { PA, Fc, p6n, NOl, LIo, rb, xVi, uMt, dSn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { W$t } from "/$bunfs/root/chunk-abj28dzx.js";
var A = {
  env: "from CLAUDE_CODE_AUTO_COMPACT_WINDOW",
  "unknown-model": "default for an unrecognized model",
  "model-default": "default for this model",
  settings: "from settings",
};
function W(o, t) {
  let { window: a, configured: e, source: r } = rb(o, t),
    m = e > a ? ` \xB7 capped to ${Fr(a)} by model` : "",
    n =
      r === "auto"
        ? "auto"
        : r === "experiment" || r === "clientdata"
          ? `auto (${Fr(e)} tokens)${m}`
          : `${Fr(e)} tokens (${A[r]})${m}`,
    i = [`Auto-compact window for ${Qs(o.settingsKey)}: ${n}`],
    u = W$t(s.CLAUDE_CODE_AUTO_COMPACT_WINDOW);
  if (u !== null) i.push(u);
  if (!dg()) i.push("Auto-compact is off (see /config)");
  if (
    (i.push(
      "Auto-compact summarizes the conversation as the context nears this size, or your model's maximum context window if that is smaller.",
    ),
    Mbr(o.settingsKey))
  )
    i.push(
      "The auto setting picks a window tuned for your model and is strongly recommended for the best cost and performance.",
    );
  if (uMt(r) && Dbr(o, e))
    i.push(
      "Overriding auto may result in high token usage, especially when resuming long sessions.",
    );
  return i.join(`
`);
}
function Mbr(o) {
  return !ydd(o);
}
function Dbr(o, t) {
  return Math.min(PA(o), t) > xVi(o).window;
}
async function a4t(o, t, a) {
  let e = Fc(t.loopModel);
  if (rb(e, void 0).source === "env")
    return "CLAUDE_CODE_AUTO_COMPACT_WINDOW is set and takes precedence. Unset it to change this setting.";
  let r = o.trim().toLowerCase(),
    n = r === "reset" || r === "unset" || r === "default" ? "auto" : LIo(r);
  if (n === void 0)
    return `Couldn't parse '${o}'. Expected 'auto' or at least 100k tokens (e.g. 500k, 200000, or 200 as shorthand)`;
  let i = n === "auto" ? void 0 : n,
    u = dSn(e, t.options.autoCompactWindow),
    { error: C } = await pr(
      "userSettings",
      aEa(t.loopModel, { autoCompactWindow: n }, { autoCompactWindow: i }),
      void 0,
      t.storageV5,
    );
  if (C) return `Couldn't save setting: ${C.message}`;
  NOl(e.settingsKey, n);
  let { window: d, configured: y, source: v } = rb(e, p6n()),
    c = (v === "settings" ? y : void 0) !== i;
  t.onQueryEvent?.({ type: "apply_flag_settings", settings: { autoCompactWindow: null } }),
    l("tengu_autocompact_command", {
      action: w(n === "auto" ? "auto" : "set"),
      ...(i !== void 0 && { tokens: i }),
      window_model: an(e.settingsKey),
      previous_tokens: u.window,
      previous_origin: p(u.origin),
      resulting_tokens: d,
      overridden: c,
      route: p(a),
    });
  let f = `Auto-compact window for ${Qs(e.settingsKey)}`;
  if (n === "auto")
    return c
      ? `${f} set to auto in settings, but a higher-priority override is active (${Fr(d)} tokens)`
      : `${f} set to auto`;
  let g = "";
  if (c) g = `, but a higher-priority override is active (${Fr(d)} tokens)`;
  else if (d < n) g = ` (capped to model limit of ${Fr(d)})`;
  return `${f} set to ${Fr(n)} tokens${g}`;
}
var _zd = async (o, t) => {
  let a = o.trim();
  if (!a) return { type: "text", value: W(Fc(t.loopModel), t.options.autoCompactWindow) };
  return { type: "text", value: await a4t(a, t, "noninteractive") };
};
export { Mbr, Dbr, a4t, _zd };
