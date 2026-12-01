// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { xVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { dr, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { _m } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { VP } from "/$bunfs/root/chunk-n8pccja5.js";
import { rOn } from "/$bunfs/root/chunk-xzkd689e.js";
import { Ih, V6e, yyt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { iHe } from "/$bunfs/root/chunk-n78ecyxc.js";
import { _cr } from "/$bunfs/root/chunk-4a6pp4bk.js";
import { ZQe } from "/$bunfs/root/chunk-fb9jpkpk.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
function a() {
  try {
    return S("tengu_violin_table", !1) === !0;
  } catch {
    return !1;
  }
}
var u = "tengu_temporal_raven";
function Mel(e) {
  return e.outcome === "needs_approval" ? (e.suggestions ?? []) : [];
}
function Evi(e, o) {
  let [n, ...r] = e;
  if (n === void 0 || r.length > 0 || !ZQe(o)) return;
  let { toolName: t, ruleContent: s } = dr(n);
  return t === o &&
    s !== void 0 &&
    An({ toolName: o, ruleContent: s }) === n &&
    xVe(s).type !== "exact"
    ? { toolName: o, ruleContent: s }
    : void 0;
}
function Nms() {
  return a() && !d();
}
function Tvi() {
  return X(u, { safe: !0 });
}
function Del() {
  try {
    return d() && (_m().errors.length > 0 || Me.isAutoAllowBashIfSandboxedEnabled());
  } catch (e) {
    return (i(e), !0);
  }
}
function Avi(e, o) {
  try {
    return Ih({
      command: typeof o.command === "string" ? o.command : void 0,
      dangerouslyDisableSandbox: !1,
      shellType: e === kt ? "powershell" : void 0,
    });
  } catch (n) {
    i(n);
    return;
  }
}
function d() {
  try {
    return _m().errors.length > 0 || Me.isSandboxEnabledInSettings() || Me.isSandboxingEnabled();
  } catch (e) {
    return (i(e), !0);
  }
}
function Lel(e, o) {
  let n = Evi(o.offered, o.toolName);
  return Nms() && n !== void 0 && e.toolName === n.toolName && e.ruleContent === n.ruleContent;
}
function Hel(e, o, n) {
  let r =
      e.offeredStandingUpdates.length > 0 && Nms()
        ? [...e.sessionPermissionUpdates, ...e.offeredStandingUpdates]
        : e.sessionPermissionUpdates,
    t = m(e.sandboxedStandingUpdates, o, n);
  return t.length === 0 ? r : [...r, ...t];
}
function m(e, o, n) {
  if (e.length === 0) return [];
  if (!Tvi()) return e.map((t) => t.update);
  let r = Avi(o.name, n);
  if (r === void 0 || V6e(o, n)) return [];
  return e.filter((t) => r || !t.givenForSandboxedRun).map((t) => t.update);
}
var p = 50000,
  c = rOn,
  f = 4,
  g = 45000,
  l = {
    sandbox: "tool_default",
    background: "forbidden",
    pinCwd: !0,
    scrubCredentialEnv: !0,
    maxTimeoutMs: g,
    get additionalDenyRead() {
      return yyt();
    },
    get additionalDenyWrite() {
      return yyt();
    },
  },
  _ =
    "Approvals are asked in this session. This machine's rules and hooks still apply. Commands run as they would locally in that folder (sandboxed when its settings sandbox them), foreground only, from the project directory, without credential variables, up to 45 s each.",
  Awo = new Set(["dangerouslyDisableSandbox", ...[]]);
function Nel(e = {}) {
  return {
    name: "interim_floor",
    kind: "personal_machine",
    requireEnvelope: !0,
    admission: "device_binding",
    stance: {
      mode: "session",
      honorLocalRules: !0,
      onAsk: "session",
      askOnDestructive: e.askOnDestructive ?? !1,
      unattended: "own_record",
    },
    limits: {
      max_call_ms: p,
      max_command_ms: l.maxTimeoutMs,
      max_request_bytes: c,
      max_in_flight: f,
    },
    serves: (n) => iHe.has(n.name) && VP(n).supported,
    constraints: (n, r) => {
      let t = VP(n);
      return _cr(l, t.supported ? t.tighten : void 0);
    },
    refusedInputFields: (n) => {
      let r = VP(n);
      return (r.supported ? (r.refusedInputFields ?? []) : []).filter((s) => !Awo.has(s));
    },
    notes: () => _,
  };
}
var tfn = 8,
  Ujn = 512;
function Vqe() {
  try {
    return S("tengu_violin_fhole", !1) === !0;
  } catch {
    return !1;
  }
}
export { Mel, Evi, Nms, Tvi, Del, Avi, Lel, Hel, Awo, Nel, tfn, Ujn, Vqe };
