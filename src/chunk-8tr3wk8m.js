// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Xo, Yd } from "/$bunfs/root/chunk-3e8h0aht.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import {
  N5r,
  $5r,
  T4,
  qP,
  S$t,
  MPe,
  DPe,
  Uce,
  YG,
  lat,
  dE,
  LPe,
  Mze,
  a9e,
  Dze,
  G5r,
  HPe,
  v$t,
  L3,
  cEa,
  POn,
  p4o,
} from "/$bunfs/root/chunk-e4ay5vyt.js";
import { ht } from "/$bunfs/root/chunk-jcvt2azr.js";
import { rRo } from "/$bunfs/root/chunk-heyxvsct.js";
var R = {
    low: "Quick, straightforward implementation",
    medium: "Balanced approach with standard testing",
    high: "Comprehensive implementation with extensive testing",
    xhigh: "Extended reasoning with thorough analysis (on supported models)",
    max: "Maximum capability with deepest reasoning (on supported models)",
  },
  Gzn = "dynamic workflows on every task";
function T() {
  return "- auto: Use the default effort level for your model";
}
function Gyr() {
  let e = ht(),
    t = T4(e),
    n = MPe(e);
  return (
    `Usage: /effort [${n.join("|")}|auto${t ? "|ultracode [on|off]" : ""}]

Effort levels:
` +
    n
      .map(
        (r) => `- ${r}: ${R[r]}
`,
      )
      .join("") +
    T() +
    (t
      ? `

Ultracode (any effort level, this session only):
- ultracode [on|off]: ${Gzn}`
      : "")
  );
}
function g(e) {
  let t = MPe(e),
    n = T4(e) ? ", ultracode [on|off]" : "";
  return `${t.join(", ")}, auto${n}`;
}
function nDi({ effortUpdate: e }) {
  return e !== void 0 && e.ultracode === void 0 && e.value === void 0;
}
function x(e) {
  let t = e.toLowerCase();
  return t === "auto" || t === "unset" || $5r(t);
}
function Kbs(e) {
  if (x(e)) return { value: void 0 };
  let t = YG(e);
  return t ? { value: t } : null;
}
function b(e) {
  if (!Xo()) return null;
  if (!Yd())
    return " (applied here only \u2014 this connection can\u2019t change the remote session\u2019s settings)";
  return (Xo()?.sendControlRequest({ subtype: "apply_flag_settings", settings: e }).catch(i), null);
}
function zyr() {
  return Xo() !== null && Yd();
}
function O(e) {
  return zyr() ? (e.ultracodeConfirmed ?? !1) : void 0;
}
function k(e, t) {
  let n = Xo();
  if (!n) return null;
  if (!Yd()) return b({ effortLevel: e, ultracode: !1 });
  return (
    rRo(n, { subtype: "apply_flag_settings", settings: { effortLevel: e, ultracode: !1 } })
      .then(() =>
        t === !0 ? rRo(n, { subtype: "apply_flag_settings", settings: { ultracode: !0 } }) : void 0,
      )
      .catch(i),
    null
  );
}
async function F(e, t, n, r, f) {
  let a = ht(),
    o = typeof e === "string" ? DPe(e, a) : e,
    c = o !== e,
    d = n && !c,
    u = lat(o);
  if (Yd() && u === void 0)
    return {
      message: `${o} can't be set on a remote session. Use low, medium, high, or xhigh instead.`,
    };
  let m = HPe(o, a, d, f);
  r?.({ value: o });
  let E = O(t),
    h = E === !1 && t.ultracode === !0;
  if (E !== void 0 && E !== (t.ultracode === !0)) r?.({ ultracode: E });
  let v = k(u ?? null, E),
    y = await m;
  if (y) return { message: `Couldn't set effort level: ${y.message}` };
  l("tengu_effort_command", {
    effort: typeof o === "number" ? o : p(o),
    from_level: me(L3(a, t.effort)),
    route: p(t.route),
    is_remote: Xo() !== null,
  });
  let S = Xo() ? void 0 : dE();
  if (S !== void 0 && S !== o) {
    let _ = s.CLAUDE_CODE_EFFORT_LEVEL;
    if (u === void 0)
      return {
        message: `Not applied: CLAUDE_CODE_EFFORT_LEVEL=${_} overrides effort this session, and ${Uce(o)} is session-only (nothing saved)`,
        effortUpdate: { value: o },
      };
    return {
      message: `CLAUDE_CODE_EFFORT_LEVEL=${_} overrides this session \u2014 clear it and ${Uce(o)} takes over`,
      effortUpdate: { value: o },
    };
  }
  let C = cEa(o),
    L = G5r(a),
    U =
      u !== void 0 && d && !Xo()
        ? L !== null
          ? ` (saved, though your organization starts new sessions on ${a} at ${L} effort)`
          : " (saved as your default for new sessions)"
        : " (this session only)";
  if (c)
    return {
      message: `Effort '${e}' exceeds the cap for ${a} set by your settings or organization; set to '${o}' instead${U}: ${C}${h ? " \xB7 Ultracode off" : ""}${v ?? ""}`,
      effortUpdate: { value: o },
    };
  return {
    message: `Set effort level to ${Uce(o)}${U}: ${C}${h ? " \xB7 Ultracode off" : ""}${v ?? ""}`,
    effortUpdate: { value: o },
  };
}
function zzn({ asDefault: e, levelChanged: t, chosen: n, model: r }) {
  return e && (t || LPe(n) !== void 0 || POn(r) === void 0);
}
function QEo(e, t, n) {
  let r = qP(n, t) ? " \xB7 Ultracode on" : "",
    f = LPe(e);
  if (f === void 0) {
    let o = v$t(t, e);
    if (o === void 0) return { message: `Effort level: auto${r}` };
    let c = S$t(t) !== null && POn(t) === void 0 ? ", set by your organization" : "";
    return { message: `Effort level: auto (currently ${Uce(o)}${c})${r}` };
  }
  let a = cEa(f);
  return { message: `Current effort level: ${Uce(f)} (${a})${r}` };
}
async function D(e, t, n, r) {
  n?.({ value: void 0 });
  let f = O(e),
    a = f === !1 && e.ultracode === !0;
  if (f !== void 0 && f !== (e.ultracode === !0)) n?.({ ultracode: f });
  let o = k(null, f),
    c = await HPe(void 0, ht(), t, r);
  if (c) return { message: `Couldn't set effort level: ${c.message}` };
  l("tengu_effort_command", {
    effort: w("auto"),
    from_level: me(L3(ht(), e.effort)),
    route: p(e.route),
    is_remote: Xo() !== null,
  });
  let d = t ? "" : " (this session only)",
    u = Xo() ? void 0 : dE();
  if (u !== void 0 && u !== null) {
    let m = s.CLAUDE_CODE_EFFORT_LEVEL;
    return {
      message: `${t ? "Cleared effort from settings, but" : "Effort set to auto for this session, but"} CLAUDE_CODE_EFFORT_LEVEL=${m} still controls this session`,
      effortUpdate: { value: void 0 },
    };
  }
  return {
    message: `Effort level set to auto${d}${a ? " \xB7 Ultracode off" : ""}${o ?? ""}`,
    effortUpdate: { value: void 0 },
  };
}
function N(e, t, n) {
  let r = ht();
  if (e && !T4())
    return {
      message: `Ultracode needs dynamic workflows turned on (see /config). Options: ${g(r)}`,
    };
  if (e && !T4(r)) return { message: `Ultracode isn't available on ${r}. Options: ${g(r)}` };
  n?.({ ultracode: e });
  let f = b({ ultracode: e });
  l("tengu_effort_command", {
    effort: e ? w("ultracode") : w("ultracode_off"),
    from_level: me(L3(r, t.effort)),
    route: p(t.route),
    is_remote: Xo() !== null,
  });
  let a = p4o(t.effort, r) ?? LPe(t.effort) ?? v$t(r, t.effort) ?? "auto";
  return {
    message: e
      ? `Ultracode on (this session only): ${Gzn}. Effort stays ${a}.${f ?? ""}`
      : `Ultracode off. Effort stays ${a}.${f ?? ""}`,
    effortUpdate: { ultracode: e },
  };
}
function W(e) {
  let [t, n, ...r] = e.split(/\s+/);
  if (t !== "ultracode" || r.length > 0) return;
  if (n === void 0 || n === "on") return !0;
  return n === "off" ? !1 : void 0;
}
async function P(e, t, n = !0, r, f) {
  let a = e.toLowerCase();
  if (x(e)) return D(t, n, r, f);
  let o = W(a);
  if (o !== void 0) return N(o, t, r);
  let c = YG(e);
  if (!c) return { message: `Unknown option: ${e}. Options: ${g(ht())}` };
  return F(c, t, n, r, f);
}
function A(e, t) {
  return (
    Dze(e.sessionEffort, t.sessionEffort) &&
    a9e(e.sessionEffort) === a9e(t.sessionEffort) &&
    (e.ultracode ?? !1) === (t.ultracode ?? !1)
  );
}
async function b4e(e, t, n, r = !0, f) {
  let a = !1,
    o = null,
    c = await P(
      e,
      t,
      r,
      (d) => {
        if (((a = !0), d.ultracode === void 0)) N5r();
        n((u) => {
          o ??= { sessionEffort: u.sessionEffort, ultracode: u.ultracode ?? !1 };
          let m = d.ultracode === void 0 ? Mze(d.value, t.steppedFrom) : u.sessionEffort,
            E = d.ultracode ?? u.ultracode ?? !1;
          return A(u, { sessionEffort: m, ultracode: E })
            ? u
            : { ...u, sessionEffort: m, ultracode: E };
        });
      },
      f,
    );
  if (a && !c.effortUpdate)
    n((d) => {
      if (o === null) return d;
      if (A(d, o)) return d;
      return { ...d, sessionEffort: o.sessionEffort, ultracode: o.ultracode };
    });
  return c;
}
export { Gzn, Gyr, nDi, Kbs, zyr, zzn, QEo, b4e };
