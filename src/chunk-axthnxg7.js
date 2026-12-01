// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PL } from "/$bunfs/root/chunk-a324zahr.js";
import { w, p, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ut, t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe, Cc } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { LH } from "/$bunfs/root/chunk-16659z4r.js";
import { o, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Dct } from "/$bunfs/root/chunk-km97xqf9.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { CY, FTd, Bjt, rBa, UTd, Auo, OTt, fli } from "/$bunfs/root/chunk-thm4dr08.js";
import { Vk } from "/$bunfs/root/chunk-q6qb8qfn.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readFileSync as dn } from "fs";
import { readFile as Nn, stat as Dn } from "fs/promises";
import { dirname as jn, join as On } from "path";
function yhe(n) {
  let i = n.split("+"),
    e = { key: "", ctrl: !1, alt: !1, shift: !1, meta: !1, super: !1 };
  for (let r of i) {
    let g = r.toLowerCase();
    switch (g) {
      case "ctrl":
      case "control":
        e.ctrl = !0;
        break;
      case "alt":
      case "opt":
      case "option":
        e.alt = !0;
        break;
      case "shift":
        e.shift = !0;
        break;
      case "meta":
        e.meta = !0;
        break;
      case "cmd":
      case "command":
      case "super":
      case "win":
        e.super = !0;
        break;
      case "esc":
        e.key = "escape";
        break;
      case "return":
        e.key = "enter";
        break;
      case "del":
        e.key = "delete";
        break;
      case "space":
        e.key = " ";
        break;
      case "\u2191":
        e.key = "up";
        break;
      case "\u2193":
        e.key = "down";
        break;
      case "\u2190":
        e.key = "left";
        break;
      case "\u2192":
        e.key = "right";
        break;
      default:
        e.key = g;
        break;
    }
  }
  return e;
}
function L0e(n) {
  if (n === " ") return [yhe("space")];
  return n.trim().split(/\s+/).map(yhe);
}
function U(n) {
  let i = n.split("+"),
    e = i.findLastIndex((r) => yhe(r).key !== "");
  return i.map((r, g) => ({ part: r, lost: g !== e && yhe(r).key !== "" }));
}
function D(n) {
  return n
    .trim()
    .split(/\s+/)
    .some((i) => U(i).some(({ lost: e }) => e));
}
function Kn(n) {
  let i = [];
  if (n.ctrl) i.push("ctrl");
  if (n.alt) i.push("alt");
  if (n.shift) i.push("shift");
  if (n.meta) i.push("meta");
  if (n.super) i.push("cmd");
  let e = en(n.key);
  return (i.push(e), i.join("+"));
}
function en(n) {
  switch (n) {
    case "escape":
      return "Esc";
    case " ":
      return "space";
    case "tab":
      return "tab";
    case "enter":
      return "Enter";
    case "backspace":
      return "Backspace";
    case "delete":
      return "Delete";
    case "up":
      return "\u2191";
    case "down":
      return "\u2193";
    case "left":
      return "\u2190";
    case "right":
      return "\u2192";
    case "pageup":
      return "PageUp";
    case "pagedown":
      return "PageDown";
    case "home":
      return "Home";
    case "end":
      return "End";
    default:
      return n;
  }
}
function iB(n) {
  return n.map(Kn).join(" ");
}
function xn(n, i = "linux") {
  let e = [];
  if (n.ctrl) e.push("ctrl");
  if (n.alt || n.meta) e.push(i === "macos" ? "opt" : "alt");
  if (n.shift) e.push("shift");
  if (n.super) e.push(i === "macos" ? "cmd" : "super");
  let r = en(n.key);
  return (e.push(r), e.join("+"));
}
function MJ(n, i = "linux") {
  return n.map((e) => xn(e, i)).join(" ");
}
function dbe(n) {
  let i = [];
  for (let e of n)
    for (let [r, g] of Object.entries(e.bindings))
      i.push({ chord: L0e(r), action: g, context: e.context });
  return i;
}
function Y(n) {
  return n.map((i) => ({
    context: i.context,
    bindings: Vk(i.bindings, Object.keys(i.bindings).filter(D)),
  }));
}
function T(n) {
  return dbe(UTd(Y(n))).filter((i) => i.action === null || fli(i.action));
}
var vn = f(() => u({ context: o(), bindings: Te(o(), o().nullable()) }));
function Bn(n) {
  return vn().safeParse(n).success;
}
function A(n) {
  return Array.isArray(n) && n.every(Bn);
}
var on = Auo,
  tn = [
    { name: "ctrl", aliases: ["control"] },
    { name: "alt", aliases: ["opt", "option"] },
    { name: "shift" },
    { name: "meta" },
    { name: "cmd", aliases: ["command", "super", "win"] },
  ],
  rn = ["ctrl", "alt", "shift", "meta", "super"],
  sn = 3,
  j = 80;
function Cn(n) {
  return on.includes(n);
}
function Pn(n, i) {
  let e = n.trim(),
    r = n === " " ? [] : e.split(/\s+/),
    g = n !== " " && n.split("+").some((B) => !B.trim()),
    y = /\s\+|\+\s/.test(e) && r.some((B) => yhe(B).key === "");
  if (g || y) {
    let B = Cc(n, j);
    return {
      type: "parse_error",
      severity: "error",
      message: g
        ? `Empty key part in "${B}"`
        : `A space next to "+" splits "${B}" into separate presses, and one of them has no key`,
      key: n,
      suggestion: g ? 'Remove extra "+" characters' : 'Remove the spaces next to "+"',
    };
  }
  let b = [],
    k = [],
    h = !0;
  for (let B of r) {
    let Q = yhe(B),
      R = [];
    for (let { part: W, lost: _n } of U(B)) {
      if (!_n) {
        R.push(W);
        continue;
      }
      b.push(W);
      let z = Dct(W.toLowerCase(), tn);
      if (z === void 0) {
        h = !1;
        continue;
      }
      let nn = yhe(z);
      if (rn.some((L) => Q[L] && nn[L])) continue;
      R.push(z);
      for (let L of rn) Q[L] ||= nn[L];
    }
    k.push(R.join("+"));
  }
  if (b.length === 0) return null;
  let _ = C(b),
    K = _.length > sn + 1 ? sn : _.length,
    x = _.slice(0, K).map((B) => `"${Cc(B, j)}"`);
  if (_.length > K) x.push(`${_.length - K} more`);
  let v = new Intl.ListFormat("en", { type: "conjunction" }).format(x),
    N = new Intl.ListFormat("en", { type: "disjunction" }).format(tn.map((B) => B.name)),
    hn = _.length === 1 ? "is not a modifier" : "are not modifiers",
    kn = i ? ` in ${i}` : "",
    wn = Cc(n, j),
    Z = k.join(" ");
  return {
    type: "parse_error",
    severity: "error",
    message: `${v} ${hn}, so the binding "${wn}"${kn} is ignored`,
    key: n,
    suggestion:
      h && Z.length <= j
        ? `Did you mean "${Z}"?`
        : `Use ${N} before "+"; for keys pressed one after another, put a space between them, as in "ctrl+x ctrl+s"`,
  };
}
function Sn(n, i) {
  let e = [];
  if (typeof n !== "object" || n === null)
    return (
      e.push({
        type: "parse_error",
        severity: "error",
        message: `Keybinding block ${i + 1} is not an object`,
      }),
      e
    );
  let r = n,
    g = r.context,
    y;
  if (typeof g !== "string")
    e.push({
      type: "parse_error",
      severity: "error",
      message: `Keybinding block ${i + 1} missing "context" field`,
    });
  else if (!Cn(g))
    e.push({
      type: "invalid_context",
      severity: "error",
      message: `Unknown context "${g}"`,
      context: g,
      suggestion: `Valid contexts: ${on.join(", ")}`,
    });
  else y = g;
  if (typeof r.bindings !== "object" || r.bindings === null)
    return (
      e.push({
        type: "parse_error",
        severity: "error",
        message: `Keybinding block ${i + 1} missing "bindings" field`,
      }),
      e
    );
  let b = r.bindings;
  for (let [k, h] of Object.entries(b)) {
    let _ = Pn(k, y);
    if (_) (_.context = y), e.push(_);
    if (h !== null && typeof h !== "string")
      e.push({
        type: "invalid_action",
        severity: "error",
        message: `Invalid action for "${k}": must be a string or null`,
        key: k,
        context: y,
      });
    else if (typeof h === "string" && h.startsWith("command:")) {
      if (!/^command:[a-zA-Z0-9:\-_]+$/.test(h))
        e.push({
          type: "invalid_action",
          severity: "warning",
          message: `Command binding "${h}" for "${k}": a command name can only contain letters, numbers, colons, hyphens, and underscores`,
          key: k,
          context: y,
          action: h,
        });
      if (y && y !== "Chat")
        e.push({
          type: "invalid_action",
          severity: "warning",
          message: `Command binding "${h}" must be in "Chat" context, not "${y}"`,
          key: k,
          context: y,
          action: h,
          suggestion: 'Move this binding to a block with "context": "Chat"',
        });
    } else if (typeof h === "string" && !fli(h) && !rBa(h))
      e.push({
        type: "invalid_action",
        severity: "error",
        message: `Unknown action "${h}" for "${k}"${y ? ` in ${y}` : ""} \u2014 this binding is ignored`,
        key: k,
        context: y,
        action: h,
        suggestion: En(h),
      });
    else if (h === "voice:pushToTalk" && !D(k)) {
      let K = L0e(k)[0];
      if (K && !K.ctrl && !K.alt && !K.shift && !K.meta && !K.super && /^[a-z]$/.test(K.key))
        e.push({
          type: "invalid_action",
          severity: "warning",
          message: `Binding "${k}" to voice:pushToTalk prints into the input during warmup; use space or a modifier combo like meta+k`,
          key: k,
          context: y,
          action: h,
        });
    }
  }
  return e;
}
function En(n) {
  let i,
    e = 1 / 0;
  for (let b of OTt) {
    let k = An(n.toLowerCase(), b.toLowerCase());
    if (k < e) (e = k), (i = b);
  }
  if (i && e <= 2) return `Did you mean "${i}"?`;
  let r = qe(n, ":"),
    g = OTt.filter((b) => b.startsWith(`${r}:`));
  if (g.length > 0) return `Valid "${r}:" actions: ${g.join(", ")}`;
  return `Valid action namespaces: ${C(OTt.map((b) => qe(b, ":")))
    .map((b) => `${b}:`)
    .join(", ")}`;
}
function An(n, i) {
  let e = Array.from({ length: i.length + 1 }, (r, g) => g);
  for (let r = 1; r <= n.length; r++) {
    let g = [r];
    for (let y = 1; y <= i.length; y++) {
      let b = n[r - 1] === i[y - 1] ? 0 : 1;
      g[y] = Math.min((e[y] ?? 0) + 1, (g[y - 1] ?? 0) + 1, (e[y - 1] ?? 0) + b);
    }
    e = g;
  }
  return e[i.length] ?? 0;
}
function O(n) {
  let i = [],
    e = /"bindings"\s*:\s*\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g,
    r;
  while ((r = e.exec(n)) !== null) {
    let g = r[1];
    if (!g) continue;
    let k = n.slice(0, r.index).match(/"context"\s*:\s*"([^"]+)"[^{]*$/)?.[1] ?? "unknown",
      h = /"([^"]+)"\s*:/g,
      _ = new Map(),
      K;
    while ((K = h.exec(g)) !== null) {
      let x = K[1];
      if (!x) continue;
      let v = (_.get(x) ?? 0) + 1;
      if ((_.set(x, v), v === 2))
        i.push({
          type: "duplicate",
          severity: "warning",
          message: `Duplicate key "${x}" in ${k} bindings`,
          key: x,
          context: k,
          suggestion:
            "This key appears multiple times in the same context. JSON uses the last value, earlier values are ignored.",
        });
    }
  }
  return i;
}
function $n(n) {
  let i = [];
  if (!Array.isArray(n))
    return (
      i.push({
        type: "parse_error",
        severity: "error",
        message: "keybindings.json must contain an array",
        suggestion: "Wrap your bindings in [ ]",
      }),
      i
    );
  for (let e = 0; e < n.length; e++) i.push(...Sn(n[e], e));
  return i;
}
function Ln(n) {
  let i = [],
    e = new Map();
  for (let r of n) {
    let g = e.get(r.context) ?? new Map();
    e.set(r.context, g);
    for (let [y, b] of Object.entries(r.bindings)) {
      let k = Bjt(y),
        h = g.get(k);
      if (h && h !== b)
        i.push({
          type: "duplicate",
          severity: "warning",
          message: `Duplicate binding "${y}" in ${r.context} context`,
          key: y,
          context: r.context,
          action: b ?? "null (unbind)",
          suggestion: `Previously bound to "${h}". Only the last binding will be used.`,
        });
      g.set(k, b ?? "null");
    }
  }
  return i;
}
function Tn(n) {
  let i = [],
    e = FTd();
  for (let r of n) {
    let g = iB(r.chord),
      y = Bjt(g);
    for (let b of e)
      if (Bjt(b.key) === y)
        i.push({
          type: "reserved",
          severity: b.severity,
          message: `"${g}" may not work: ${b.reason}`,
          key: g,
          context: r.context,
          action: r.action ?? void 0,
        });
  }
  return i;
}
function Mn(n) {
  let i = [];
  for (let e of n)
    for (let [r, g] of Object.entries(e.bindings)) {
      let y = r.split(" ").map((b) => yhe(b));
      i.push({ chord: y, action: g, context: e.context });
    }
  return i;
}
function F(n, i) {
  let e = [];
  if ((e.push(...$n(n)), A(n))) {
    let g = Y(n);
    e.push(...Ln(g));
    let y = Mn(g);
    e.push(...Tn(y));
  }
  let r = new Set();
  return e.filter((g) => {
    let y = `${g.type}:${g.key}:${g.context}`;
    if (r.has(y)) return !1;
    return (r.add(y), !0);
  });
}
function ORe() {
  return S("tengu_keybinding_customization_release", !0);
}
var Fn = 500,
  In = 200;
function Rn() {
  let n = {
    bindings: null,
    warmedFromBackend: !1,
    warmAttempted: !1,
    warnings: [],
    watcher: null,
    initialized: !1,
    disposed: !1,
    lastCustomBindingsLogDate: null,
    loggedShortcutFallbacks: new Set(),
    actionFiredLoggedAt: new Map(),
    changed: ze(),
    [Symbol.dispose]() {
      if (((n.disposed = !0), n.watcher)) n.watcher.close(), (n.watcher = null);
      n.changed.clear();
    },
  };
  return n;
}
var XM = Rn();
function H(n, i) {
  let e = new Date().toISOString().slice(0, 10);
  if (n.lastCustomBindingsLogDate === e) return;
  (n.lastCustomBindingsLogDate = e),
    l("tengu_custom_keybindings_loaded", { user_binding_count: i });
}
function Z$o() {
  return On(ot(), "keybindings.json");
}
var Zna = ut.state("keybindings");
function I() {
  return dbe(CY);
}
function G(n) {
  for (let i of n)
    t(
      `[keybindings] [${i.severity}] ${i.message}${i.suggestion ? ` \u2014 ${i.suggestion}` : ""}`,
      { level: "warn" },
    );
}
function P(n, i) {
  if (n?.suppressFeatureEvents) return;
  if (i === "ok") c("keybinding_load_user_config");
  else m("keybinding_load_user_config", i);
}
function V() {
  return !ORe() || or("keybindings");
}
function eoa(n) {
  let i = I();
  if (V()) return i;
  if (ae() && n !== void 0) return i;
  try {
    let e = dn(Z$o(), "utf-8"),
      r = te(e),
      g = typeof r === "object" && r !== null && "bindings" in r ? r.bindings : void 0;
    return A(g) ? [...i, ...T(g)] : i;
  } catch {
    return i;
  }
}
async function gn(n, i, e) {
  let r = I();
  if (!ORe() || or("keybindings")) return { bindings: r, warnings: [] };
  let g = Z$o();
  if (i) {
    let y = await i.read([Zna]);
    if (!y.ok) {
      let k = y.error,
        h = bn(k);
      if ((t(`[keybindings] Error loading ${g}: ${h}`), e?.suppressFeatureEvents))
        a("keybinding_load_user_config", "warm_backend_read_failed_fell_back");
      return (
        P(e, "keybinding_config_parse_error"),
        {
          bindings: r,
          warnings: [
            {
              type: "parse_error",
              severity: "error",
              message: `Couldn't read keybindings.json: ${h}`,
            },
          ],
        }
      );
    }
    let b = y.value.items[0];
    if (!b.found) return (P(e, "ok"), { bindings: r, warnings: [] });
    return Wn(Buffer.from(b.value).toString("utf-8"), n, r, g, e);
  }
  try {
    let y = await Nn(g, "utf-8"),
      b = te(y),
      k;
    if (typeof b === "object" && b !== null && "bindings" in b) k = b.bindings;
    else
      return (
        t('[keybindings] Invalid keybindings.json: keybindings.json must have a "bindings" array'),
        P(e, "keybinding_config_invalid_format"),
        {
          bindings: r,
          warnings: [
            {
              type: "parse_error",
              severity: "error",
              message: 'keybindings.json must have a "bindings" array',
              suggestion: 'Use format: { "bindings": [ ... ] }',
            },
          ],
        }
      );
    if (!A(k)) {
      let v = !Array.isArray(k)
          ? '"bindings" must be an array'
          : "keybindings.json contains invalid block structure",
        N = !Array.isArray(k)
          ? 'Set "bindings" to an array of keybinding blocks'
          : 'Each block must have "context" (string) and "bindings" (object mapping keys to a string action or null)';
      return (
        t(`[keybindings] Invalid keybindings.json: ${v}`),
        P(e, "keybinding_config_invalid_structure"),
        {
          bindings: r,
          warnings: [{ type: "parse_error", severity: "error", message: v, suggestion: N }],
        }
      );
    }
    let h = T(k);
    t(`[keybindings] Loaded ${h.length} user bindings from ${g}`);
    let _ = [...r, ...h];
    H(n, h.length);
    let x = [...O(y), ...F(k, _)];
    if (x.length > 0) t(`[keybindings] Found ${x.length} validation issue(s)`), G(x);
    return (P(e, "ok"), { bindings: _, warnings: x });
  } catch (y) {
    if (q(y)) return (P(e, "ok"), { bindings: r, warnings: [] });
    return (
      t(`[keybindings] Error loading ${g}: ${d(y)}`),
      P(e, "keybinding_config_parse_error"),
      {
        bindings: r,
        warnings: [
          {
            type: "parse_error",
            severity: "error",
            message: `Couldn't read keybindings.json: ${d(y)}`,
          },
        ],
      }
    );
  }
}
function Wn(n, i, e, r, g) {
  try {
    let y = te(n),
      b;
    if (typeof y === "object" && y !== null && "bindings" in y) b = y.bindings;
    else
      return (
        t('[keybindings] Invalid keybindings.json: keybindings.json must have a "bindings" array'),
        P(g, "keybinding_config_invalid_format"),
        {
          bindings: e,
          warnings: [
            {
              type: "parse_error",
              severity: "error",
              message: 'keybindings.json must have a "bindings" array',
              suggestion: 'Use format: { "bindings": [ ... ] }',
            },
          ],
        }
      );
    if (!A(b)) {
      let x = !Array.isArray(b)
          ? '"bindings" must be an array'
          : "keybindings.json contains invalid block structure",
        v = !Array.isArray(b)
          ? 'Set "bindings" to an array of keybinding blocks'
          : 'Each block must have "context" (string) and "bindings" (object mapping keys to a string action or null)';
      return (
        t(`[keybindings] Invalid keybindings.json: ${x}`),
        P(g, "keybinding_config_invalid_structure"),
        {
          bindings: e,
          warnings: [{ type: "parse_error", severity: "error", message: x, suggestion: v }],
        }
      );
    }
    let k = T(b);
    t(`[keybindings] Loaded ${k.length} user bindings from ${r}`);
    let h = [...e, ...k];
    H(i, k.length);
    let K = [...O(n), ...F(b, h)];
    if (K.length > 0) t(`[keybindings] Found ${K.length} validation issue(s)`), G(K);
    return (P(g, "ok"), { bindings: h, warnings: K });
  } catch (y) {
    return (
      t(`[keybindings] Error loading ${r}: ${d(y)}`),
      P(g, "keybinding_config_parse_error"),
      {
        bindings: e,
        warnings: [
          {
            type: "parse_error",
            severity: "error",
            message: `Couldn't read keybindings.json: ${d(y)}`,
          },
        ],
      }
    );
  }
}
async function X2l(n, i) {
  if (n.bindings) return n.bindings;
  if (n.warmAttempted) return;
  if (ye()) return;
  if (V()) return;
  let e = await gn(n, i, { suppressFeatureEvents: !0 });
  if (((n.warmAttempted = !0), e.warnings.length > 0)) return e.bindings;
  if (!n.bindings)
    (n.bindings = e.bindings),
      (n.warnings = []),
      (n.warmedFromBackend = !0),
      c("keybinding_load_user_config");
  return n.bindings;
}
function cn(n) {
  if (!n.warmedFromBackend) return !1;
  if (V()) return ((n.bindings = null), (n.warnings = []), (n.warmedFromBackend = !1), !0);
  return ((n.warmedFromBackend = !1), !1);
}
function G$r(n) {
  if (n.bindings && !cn(n)) return n.bindings;
  return iXn(n).bindings;
}
function iXn(n) {
  if (n.bindings && !cn(n)) return { bindings: n.bindings, warnings: n.warnings };
  n.warmedFromBackend = !1;
  let i = I();
  if (!ORe() || or("keybindings"))
    return ((n.bindings = i), (n.warnings = []), { bindings: n.bindings, warnings: n.warnings });
  let e = Z$o();
  try {
    let r = dn(e, "utf-8"),
      g = te(r),
      y;
    if (typeof g === "object" && g !== null && "bindings" in g) y = g.bindings;
    else
      return (
        m("keybinding_load_user_config", "keybinding_config_invalid_format"),
        (n.bindings = i),
        (n.warnings = [
          {
            type: "parse_error",
            severity: "error",
            message: 'keybindings.json must have a "bindings" array',
            suggestion: 'Use format: { "bindings": [ ... ] }',
          },
        ]),
        { bindings: n.bindings, warnings: n.warnings }
      );
    if (!A(y)) {
      let h = !Array.isArray(y)
          ? '"bindings" must be an array'
          : "keybindings.json contains invalid block structure",
        _ = !Array.isArray(y)
          ? 'Set "bindings" to an array of keybinding blocks'
          : 'Each block must have "context" (string) and "bindings" (object mapping keys to a string action or null)';
      return (
        m("keybinding_load_user_config", "keybinding_config_invalid_structure"),
        (n.bindings = i),
        (n.warnings = [{ type: "parse_error", severity: "error", message: h, suggestion: _ }]),
        { bindings: n.bindings, warnings: n.warnings }
      );
    }
    let b = T(y);
    t(`[keybindings] Loaded ${b.length} user bindings from ${e}`),
      (n.bindings = [...i, ...b]),
      H(n, b.length);
    let k = O(r);
    if (((n.warnings = [...k, ...F(y, n.bindings)]), n.warnings.length > 0))
      t(`[keybindings] Found ${n.warnings.length} validation issue(s)`), G(n.warnings);
    return (c("keybinding_load_user_config"), { bindings: n.bindings, warnings: n.warnings });
  } catch (r) {
    if (q(r))
      return (
        c("keybinding_load_user_config"),
        (n.bindings = i),
        (n.warnings = []),
        { bindings: n.bindings, warnings: n.warnings }
      );
    return (
      t(`[keybindings] Error loading ${e}: ${d(r)}`),
      m("keybinding_load_user_config", "keybinding_config_parse_error"),
      (n.bindings = i),
      (n.warnings = [
        {
          type: "parse_error",
          severity: "error",
          message: `Couldn't read keybindings.json: ${d(r)}`,
        },
      ]),
      { bindings: n.bindings, warnings: n.warnings }
    );
  }
}
async function J2l(n) {
  if (n.initialized || n.disposed) return;
  if (!ORe() || or("keybindings")) {
    t("[keybindings] Skipping file watcher - user customization disabled");
    return;
  }
  let i = Z$o(),
    e = jn(i);
  try {
    if (!(await Dn(e)).isDirectory()) {
      t(`[keybindings] Not watching: ${e} is not a directory`),
        a("keybinding_watcher_init", "watch_dir_inaccessible");
      return;
    }
  } catch {
    t(`[keybindings] Not watching: ${e} does not exist`),
      a("keybinding_watcher_init", "watch_dir_inaccessible");
    return;
  }
  (n.initialized = !0),
    t(`[keybindings] Watching for changes to ${i}`),
    (n.watcher = PL.watch(i, {
      persistent: !0,
      ignoreInitial: !0,
      awaitWriteFinish: { stabilityThreshold: Fn, pollInterval: In },
      ignorePermissionErrors: !0,
      usePolling: !0,
      interval: 2000,
      atomic: !0,
    })),
    n.watcher.on("add", (r) => an(n, r)),
    n.watcher.on("change", (r) => an(n, r)),
    n.watcher.on("unlink", (r) => zn(n, r)),
    n.watcher.on("error", (r) => t(`[keybindings] watcher error: ${d(r)}`, { level: "warn" })),
    Ut(n),
    c("keybinding_watcher_init");
}
async function an(n, i) {
  t(`[keybindings] Detected change to ${i}`);
  try {
    let e = await gn(n);
    (n.bindings = e.bindings),
      (n.warnings = e.warnings),
      (n.warmedFromBackend = !1),
      n.changed.emit(e),
      c("keybinding_hot_reload");
  } catch (e) {
    t(`[keybindings] Error reloading: ${d(e)}`),
      a("keybinding_hot_reload", "keybinding_reload_failed");
  }
}
function zn(n, i) {
  t(`[keybindings] Detected deletion of ${i}`);
  let e = I();
  (n.bindings = e),
    (n.warnings = []),
    (n.warmedFromBackend = !1),
    n.changed.emit({ bindings: e, warnings: [] });
}
var X = { "\u2020": "t" };
function ln(n) {
  return Object.hasOwn(X, n);
}
var iGs = { \u{3c0}: "alt+p", \u{f8}: "alt+o" };
function toa(n) {
  return Object.hasOwn(iGs, n);
}
function dj() {
  let n = E();
  if (n === "macos") return n;
  if (
    s.LC_TERMINAL === "iTerm2" ||
    s.TERM_PROGRAM === "Apple_Terminal" ||
    s.TERM_PROGRAM === "iTerm.app" ||
    LH() !== null
  )
    return "macos";
  return n;
}
var Un = {
  escape: "escape",
  return: "enter",
  tab: "tab",
  backspace: "backspace",
  delete: "delete",
  up: "up",
  down: "down",
  left: "left",
  right: "right",
  pageup: "pageup",
  pagedown: "pagedown",
  wheelup: "wheelup",
  wheeldown: "wheeldown",
  home: "home",
  end: "end",
};
function eUo(n, i, e) {
  let r = !1,
    g;
  for (let y = 0; y < e.length; y++) {
    let b = e[y];
    if (!b || b.context !== i || b.action !== n) continue;
    if (((r = !0), !fn(e, y))) g = b.chord;
  }
  if (g) return g;
  return r ? null : void 0;
}
function cbe(n, i, e) {
  let r = [];
  return (
    e.forEach((g, y) => {
      if (g.context === i && g.action === n && !fn(e, y)) r.push(g.chord);
    }),
    r
  );
}
function Q2l(n, i, e) {
  let r = e.filter((g) => g.context === i && g.action === n);
  return (
    r.length > 0 &&
    r.every((g) => e.findLast((y) => y.context === i && M(y.chord, g.chord))?.action === null)
  );
}
function z$r(n, i, e, r) {
  let g,
    y = -1;
  for (let b of cbe(n, i, e)) {
    let k = r.some((v) => v.context === i && v.action === n && M(v.chord, b)),
      h = b.length === 1 ? b[0] : void 0,
      _ = h !== void 0 && !h.ctrl && !h.alt && !h.meta && !h.super,
      K = 0;
    if (_ && Yn.has(h.key)) K = ["up", "down", "left", "right"].includes(h.key) ? 3 : 2;
    else if (_ && h.key.length === 1) K = 1;
    let x = (k ? 0 : 4) + K;
    if (x > y) (g = b), (y = x);
  }
  return g;
}
var Yn = new Set([
  "up",
  "down",
  "left",
  "right",
  "enter",
  "escape",
  "tab",
  " ",
  "pageup",
  "pagedown",
  "home",
  "end",
  "backspace",
  "delete",
]);
function fn(n, i) {
  let e = n[i];
  if (!e) return !1;
  for (let r = i + 1; r < n.length; r++) {
    let g = n[r];
    if (g && g.context === e.context && M(g.chord, e.chord)) return !0;
  }
  return !1;
}
function noa(n, i, e) {
  let r = null;
  for (let g of e) {
    if (g.context !== i || g.chord.length !== 1) continue;
    let y = g.chord[0];
    if (y && qWe(y, n)) r = g.action;
  }
  return r;
}
function K$r(n, i, e) {
  let r;
  for (let g of e) {
    if (g.chord.length !== 1 || !i.includes(g.context)) continue;
    let y = g.chord[0];
    if (y && qWe(y, n)) r = g.action;
  }
  return r;
}
function Z2l(n, i, e) {
  let r = new Set();
  for (let g of e) {
    let y = g.chord[0];
    if (g.context !== n || g.chord.length !== 1 || g.action === null || !y) continue;
    let b = K$r(y, [n, "Global"], e),
      k = K$r(y, [i, "Global"], e);
    if (b === g.action && k && k !== b) r.add(k);
  }
  return r;
}
function M(n, i) {
  if (n.length !== i.length) return !1;
  for (let e = 0; e < n.length; e++) {
    let r = n[e],
      g = i[e];
    if (!r || !g || !qWe(r, g)) return !1;
  }
  return !0;
}
function I9t(n, i, e) {
  let r = eUo(n, i, e);
  return r ? MJ(r, dj()) : r;
}
function IRe(n) {
  let i =
      n.name === "enter"
        ? `
`
        : (n.shortcutKey ?? n.key),
    e = n.meta;
  if (!n.meta && !n.ctrl && ln(i) && dj() === "macos") (i = X[i]), (e = !0);
  let r = Un[n.name] ?? (i.length === 1 ? i.toLowerCase() : null);
  if (!r) return null;
  let y =
    !(
      n.shift &&
      i.length === 1 &&
      n.name.length === 1 &&
      i !== n.name &&
      i.toLowerCase() === i.toUpperCase()
    ) &&
    (n.shift || (i.length === 1 && i !== i.toLowerCase() && i === i.toUpperCase()));
  return { key: r, ctrl: n.ctrl, alt: e, shift: y, meta: e, super: n.superKey };
}
function qWe(n, i) {
  return (
    n.key === i.key &&
    n.ctrl === i.ctrl &&
    n.shift === i.shift &&
    (n.alt || n.meta) === (i.alt || i.meta) &&
    n.super === i.super
  );
}
var un = new WeakMap();
function J(n, i) {
  let e = un.get(i);
  if (!e) (e = Map.groupBy(i, (r) => r.chord[0]?.key ?? "")), un.set(i, e);
  return e.get(n) ?? [];
}
function tUo(n, i) {
  let e = IRe(n);
  return e ? J(e.key, i).filter(({ chord: [r] }) => r && qWe(r, e)) : [];
}
function yn(n, i) {
  if (n.length >= i.chord.length) return !1;
  for (let e = 0; e < n.length; e++) {
    let r = n[e],
      g = i.chord[e];
    if (!r || !g) return !1;
    if (!qWe(r, g)) return !1;
  }
  return !0;
}
function pn(n) {
  return iB(n.map((i) => ({ ...i, alt: i.alt || i.meta, meta: !1 })));
}
function qot(n, i, e, r) {
  if (n.name === "escape" && r !== null) return { type: "chord_cancelled" };
  let g = IRe(n);
  if (!g) {
    if (r !== null) return { type: "chord_cancelled" };
    return { type: "none" };
  }
  let y = r ? [...r, g] : [g],
    b = null,
    k;
  for (let h of J((r?.[0] ?? g).key, e)) {
    if (!i.includes(h.context)) continue;
    if (h.chord.length > y.length) {
      if (yn(y, h)) (b ??= new Map()), b.set(pn(h.chord), h.action);
    } else if (M(y, h.chord)) k = h;
  }
  if (b !== null) {
    for (let h of b.values()) if (h !== null) return { type: "chord_started", pending: y };
  }
  if (k) {
    if (k.action === null) return { type: "unbound" };
    return { type: "match", action: k.action };
  }
  if (r !== null) return { type: "chord_cancelled" };
  return { type: "none" };
}
function aGs(n, i, e, r) {
  if (n.name === "escape" && r !== null) return { type: "chord_cancelled" };
  let g = IRe(n);
  if (!g) {
    if (r !== null) return { type: "chord_cancelled" };
    return { type: "none" };
  }
  let y = r ? [...r, g] : [g],
    b = new Set(i),
    k = new Map(),
    h = new Map();
  for (let _ of J((r?.[0] ?? g).key, e)) {
    if (!b.has(_.context)) continue;
    if (_.chord.length > y.length) {
      if (yn(y, _)) k.set(pn(_.chord), _.action);
    } else if (M(y, _.chord)) h.set(_.context, _);
  }
  for (let _ of k.values()) if (_ !== null) return { type: "chord_started", pending: y };
  for (let _ of i) {
    let K = h.get(_);
    if (K) {
      if (K.action === null) return { type: "unbound" };
      return { type: "match", action: K.action };
    }
  }
  if (r !== null) return { type: "chord_cancelled" };
  return { type: "none" };
}
var Hn = new Set(OTt);
function mn(n) {
  if (n.startsWith("command:")) return w("command:custom");
  if (Hn.has(n)) return ur(n);
  return w("unknown");
}
var Gn = /^[A-Za-z0-9 +\-_/[\]\u2191\u2193\u2190\u2192]{1,32}$/u;
function Vn(n) {
  return Gn.test(n) ? ur(n) : w("invalid");
}
var qn = 1000;
function nUo(n) {
  let i = Date.now(),
    e = XM.actionFiredLoggedAt,
    r = e.get(n);
  if (r !== void 0 && i - r < qn) return;
  e.set(n, i), l("tengu_keybinding_fired", { action_id: mn(n) });
}
function AEn(n, i, e, r) {
  l("tengu_keybinding_fallback_used", {
    action: mn(n),
    context: p(i),
    fallback: Vn(e),
    reason: p(r),
  });
}
export {
  yhe,
  L0e,
  iB,
  MJ,
  dbe,
  ORe,
  XM,
  Z$o,
  Zna,
  eoa,
  X2l,
  G$r,
  iXn,
  J2l,
  iGs,
  toa,
  dj,
  eUo,
  cbe,
  Q2l,
  z$r,
  noa,
  K$r,
  Z2l,
  I9t,
  IRe,
  qWe,
  tUo,
  qot,
  aGs,
  nUo,
  AEn,
};
