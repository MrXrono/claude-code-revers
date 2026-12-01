// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Kr, hP } from "/$bunfs/root/chunk-j1694q4f.js";
import { Gz, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { $W, Yer, Lss } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { yYo, Ogd, oY, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pO, _in } from "/$bunfs/root/chunk-92yg74mg.js";
import { En, Um, Nrn, ge, _m } from "/$bunfs/root/chunk-xs6bnakv.js";
import { UTa } from "/$bunfs/root/chunk-abj28dzx.js";
import { sFe } from "/$bunfs/root/chunk-br9k2f97.js";
import { Bdd } from "/$bunfs/root/chunk-zrbddt86.js";
import { oWo } from "/$bunfs/root/chunk-4g4070vf.js";
import { Vce } from "/$bunfs/root/chunk-yhn4vepf.js";
import { fG, Uwe, $k } from "/$bunfs/root/chunk-80fdvzwc.js";
import { VKn } from "/$bunfs/root/chunk-8bxbeb7b.js";
var _ = ["metrics", "logs", "traces"];
function O() {
  if (
    !Le(process.env.CLAUDE_CODE_ENABLE_TELEMETRY) ||
    !1 ||
    s.ENABLE_BETA_TRACING_DETAILED ||
    hP(Kr())
  )
    return [];
  let t = _.filter(
      (o) =>
        (o !== "traces" || oWo()) &&
        (s[`OTEL_${Vce[o]}_EXPORTER`] ?? "").split(",").some((i) => i.trim() === "otlp"),
    ),
    r = s.OTEL_EXPORTER_OTLP_ENDPOINT ? [] : t.filter((o) => !h(o)),
    n = s.OTEL_EXPORTER_OTLP_PROTOCOL
      ? []
      : r.filter((o) => !s[`OTEL_EXPORTER_OTLP_${Vce[o]}_PROTOCOL`]);
  if (n.length > 0) {
    let o = n[0] === "traces" ? "metrics and traces aren't sent" : "telemetry can't start";
    return [`OpenTelemetry: No endpoint or protocol is set for ${u(n)}, so ${o}. ${T(n)}`];
  }
  if (r.length > 0 && t.some(h))
    return [
      `OpenTelemetry: No endpoint is set for ${u(r)}, so they go to localhost, where they're lost unless a collector is running. ${T(r)}`,
    ];
  return [];
}
function h(t) {
  return !!s[`OTEL_EXPORTER_OTLP_${Vce[t]}_ENDPOINT`];
}
function T(t) {
  return `Set OTEL_EXPORTER_OTLP_ENDPOINT or ${u(t.map((r) => `OTEL_EXPORTER_OTLP_${Vce[r]}_ENDPOINT`))}, or take otlp out of ${u(t.map((r) => `OTEL_${Vce[r]}_EXPORTER`))}. Then restart Claude Code.`;
}
function u(t) {
  return new Intl.ListFormat("en").format(t);
}
function VDe() {
  let t = _m(),
    r = Uwe.flatMap((e) => $k(e).errors.map((E) => (E.file ? E : { ...E, file: fG(e) }))),
    n = _e(),
    o = sFe
      .filter((e) => t.settings[e] === void 0 && n[e] !== oY[e] && Ogd(e, n[e]))
      .map((e) => ({
        file: Gz(),
        path: e,
        message: yYo(e)
          ? "Not a valid value for this setting, so it is ignored and the setting counts as off"
          : "Not a valid value for this setting, so it is ignored and the setting counts as unset",
        severity: "warning",
        suggestion: "Set it with /config, or delete the key from this file",
      })),
    i = rs(),
    g = i.flatMap((e) => {
      if (e === "flagSettings" || (e === "projectSettings" && i.includes("userSettings") && Um()))
        return [];
      let E = ge(e)?.permissions,
        f = S.filter((m) => E?.[m] !== void 0);
      if (f.length === 0) return [];
      let p = En(e);
      return [
        {
          file: p,
          path: "permissions",
          message: `Claude Code ignores ${f.map((m) => `permissions.${m}`).join(", ")} in ${e === "policySettings" ? "managed settings" : (p ?? e)}: only the program that starts Claude Code can set ${f.length > 1 ? "these" : "this"}, in --settings.${f.includes("blockFileToolReadsOutsideWorkingDirectories") ? " In a settings file or managed settings, use permissions.blockReadsOutsideWorkingDirectories, which also covers shell commands." : ""}`,
          severity: "warning",
          statusOnly: !0,
        },
      ];
    }),
    l = Bdd(),
    d =
      l.length === 0
        ? []
        : [
            {
              path: "env",
              message: `This session was started with permissions.blockFileToolReadsOutsideWorkingDirectories, and something other than the program that started it (managed settings or a plugin, say) changed ${l.join(", ")}. For the rest of this session the file tools refuse Claude Code's own files (plans, memory, stored tool results) and every added folder. To avoid this, start Claude Code with that value already in its environment or in --settings.`,
              severity: "warning",
              statusOnly: !0,
            },
          ],
    c = vUi(),
    a = [...VKn().notices, ...O()].map((e) => ({
      path: "env",
      message: e,
      severity: "warning",
      statusOnly: !0,
    }));
  return {
    settings: t.settings,
    errors: [...t.errors, ...r, ...o, ...g, ...d, ...c.ignored, ...c.turnedOff, ...a],
  };
}
var S = [
    "blockFileToolReadsOutsideWorkingDirectories",
    "blockReadsExemptPaths",
    "workingDirectoriesAsGiven",
    "workingDirectoriesExclude",
  ],
  y = new Set(Yer);
function vUi() {
  let t = [],
    r = [],
    n = rs();
  for (let o of n) {
    if (!$W(o)) continue;
    if (o === "projectSettings" && n.includes("userSettings") && Um()) continue;
    let i = ge(o)?.env ?? {},
      g = [],
      l = [];
    for (let a of Object.keys(i)) {
      let e = a.toUpperCase();
      if (!y.has(e)) continue;
      if (Lss(a, i[a], UTa)) l.push(a);
      else g.push(a);
    }
    let d = En(o),
      c = pO(o);
    if (g.length > 0)
      t.push({
        file: d,
        path: "env",
        message: `Claude Code ignores these telemetry variables in ${c}: ${g.join(", ")}. A project's settings files can only turn telemetry off: set OTEL_LOGS_EXPORTER, OTEL_METRICS_EXPORTER, or OTEL_TRACES_EXPORTER to none, or a content variable such as OTEL_LOG_USER_PROMPTS to 0, with the name in upper case. That doesn't work for a variable that managed settings, a --settings file, or the environment you start Claude Code from already sets. If you set them on purpose, set them in your shell, your user settings (~/.claude/settings.json), or managed settings instead.`,
        severity: "warning",
        statusOnly: !0,
      });
    if (l.length > 0)
      r.push({
        file: d,
        path: "env",
        message: `${c} turns telemetry off with these variables: ${l.join(", ")}. Claude Code uses these values unless managed settings or a --settings file sets the same variable. Your user settings don't override this file. To keep one on, set it in the environment you start Claude Code from, in a --settings file, or in managed settings.`,
        severity: "warning",
        statusOnly: !0,
      });
  }
  return { ignored: t, turnedOff: r };
}
function kRo() {
  return Nrn().filter((t) => !t.preserveOnWrite);
}
function tgn() {
  let t = En("localSettings");
  return [
    ...VDe().errors.filter(
      (n) => !n.mcpErrorMetadata && n.severity !== "warning" && n.file !== t && !_in(n),
    ),
    ...kRo(),
  ];
}
export { VDe, vUi, kRo, tgn };
