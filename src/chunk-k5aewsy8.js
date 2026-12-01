// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { FIn, SFe } from "/$bunfs/root/chunk-jq8mffvc.js";
import { VU, FOs, Awn, cDt, T3t, U0s, $8, Pme, Be, eE } from "/$bunfs/root/chunk-80fdvzwc.js";
import { _Ut } from "/$bunfs/root/chunk-51v8sggp.js";
import { bbe, oxe } from "/$bunfs/root/chunk-xwmvshwe.js";
import { ks, z3e } from "/$bunfs/root/chunk-s10z1ywp.js";
import { GX } from "/$bunfs/root/chunk-y60xka6n.js";
import { Smt } from "/$bunfs/root/chunk-tx8adgt7.js";
import { sS } from "/$bunfs/root/chunk-j0gnzk0e.js";
import { ds, Ia } from "/$bunfs/root/chunk-qtqktx6d.js";
import { ePe, wVr, B9, hbt, l4, sE } from "/$bunfs/root/chunk-emxvxqz4.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
function Qjd(n) {
  let { inputString: e, context: r, uuid: i, origin: t, verifiedSlackHumanTurn: a } = n,
    o = S(e, [...r.options.commands, ...Pme()], !1);
  if (o === void 0) return { kind: "none" };
  let { folded: s, effectiveCmd: u } = o,
    f = cDt(u, { origin: t, relayAuthored: a === !0 });
  if (Awn(u) && f)
    return { kind: "updated", effectiveSkipSlash: !1, effectiveInput: e, effectiveContext: r };
  let d = T3t(u);
  if (d && !o.isUnlisted && Ia(u)) {
    let c = { ...d, isEnabled: () => Ia(u) };
    return {
      kind: "updated",
      effectiveSkipSlash: !1,
      effectiveInput: s
        ? `/${d.name}${s.args ? ` ${s.args}` : ""}`
        : e.replace(/^\/\S+/, `/${d.name}`),
      effectiveContext: { ...r, options: { ...r.options, commands: [c, ...r.options.commands] } },
      bridgeRewrite: c,
    };
  }
  return {
    kind: "blocked",
    result: p({ target: o, inputString: e, uuid: i, origin: t, surface: "bridge" }),
  };
}
var _ = new Set([ePe, wVr, B9, hbt, l4, sE]),
  y = "bot_protected_tengu_iridescent_clover";
function C(n, e) {
  let r = e.inboundOrigin === FIn || e.inboundOrigin === SFe;
  if (
    !r &&
    n.type === "prompt" &&
    n.source === "bundled" &&
    _.has(n.name) &&
    (n.name !== B9 || X(y, { safe: !0 })) &&
    (e.relayAuthored || (e.origin?.kind !== "human" && !_Ut(e.origin)))
  )
    return !1;
  if (!e.relayAuthored && !e.bridgeCarried) return !0;
  if (!cDt(n, { origin: e.origin, relayAuthored: e.relayAuthored })) return !1;
  if (n === e.bridgeRewrite) return !0;
  if (n.type === "local" && n.loadedFrom === "plugin" && !n.supportsNonInteractive) return !1;
  return (r && !e.bridgeCarried) || U0s(n);
}
function Zjd(n) {
  let { inputString: e, context: r, uuid: i, origin: t, inboundOrigin: a } = n,
    o = S(e, r.options.commands, !0);
  if (
    o === void 0 ||
    C(o.effectiveCmd, {
      origin: t,
      relayAuthored: !0,
      inboundOrigin: a,
      bridgeCarried: !1,
      bridgeRewrite: void 0,
    })
  )
    return { kind: "none" };
  return {
    kind: "blocked",
    result: p({ target: o, inputString: e, uuid: i, origin: t, surface: "relay" }),
  };
}
function eWd(n) {
  let { cmd: e, commandName: r, args: i, inputString: t, uuid: a, author: o } = n;
  if (C(e, o)) return;
  let s = sS(t);
  return p({
    target: {
      parsed: { commandName: s?.commandName ?? r, args: i, isMcp: !1 },
      cmd: e,
      folded: void 0,
      effectiveCmd: e,
    },
    inputString: t,
    uuid: a,
    origin: o.origin,
    surface: o.bridgeCarried ? "bridge" : "relay",
  });
}
function p({
  target: { parsed: n, cmd: e, folded: r, effectiveCmd: i },
  inputString: t,
  uuid: a,
  origin: o,
  surface: s,
}) {
  let { sanitizedName: u, skillNameHash: f } = bbe({
    rawName: e.name,
    canonicalName: e.name,
    isMcp: e.loadedFrom === "mcp",
    isBuiltIn: $8().has(e.name),
    isBundled: e.type === "prompt" && e.source === "bundled",
    isOfficial: e.type === "prompt" && oxe(e),
  });
  l("tengu_slash_command_unavailable", {
    command_name: u,
    ...f,
    surface: s === "bridge" ? w("bridge") : w("relay"),
    reason:
      s === "bridge" ? w("unavailable_over_remote_control") : w("withheld_from_relay_participant"),
  }),
    m("cmd_dispatch", "cmd_unavailable_bridge");
  let d = r ? `/${ds(e)} ${r.consumedToken}` : `/${ds(i)}`,
    c =
      s === "bridge"
        ? `${d} isn't available over Remote Control.`
        : `${d} isn't available to a relay participant.`,
    g = z3e(e, n.args) || z3e(i, r ? r.args : n.args) ? `/${n.commandName} ***` : t,
    b = Be({ content: g, uuid: a, origin: o });
  return (
    (b.queueSkipSlashCommands = !0),
    {
      messages: [b, eE(`<local-command-stdout>${GX(c)}</local-command-stdout>`)],
      shouldQuery: !1,
      resultText: c,
    }
  );
}
function S(n, e, r) {
  let i = sS(n);
  if (i === null) return;
  let t = ks(i.commandName, e),
    a = i.args;
  if (r && (t === void 0 || !Ia(t))) {
    let f = a.trimStart(),
      d = f.search(/\s/),
      c = d === -1 ? f : f.slice(0, d),
      g = c ? ks(`${i.commandName}:${c}`, e) : void 0;
    if (g) (t = g), (a = d === -1 ? "" : f.slice(d + 1).trimStart());
  }
  if (!t) {
    let f = VU.spelledAs(i.commandName);
    if (f?.spec.isTerminalOnly !== !0) return;
    return ((t = FOs(f)), { parsed: i, cmd: t, folded: void 0, effectiveCmd: t, isUnlisted: !0 });
  }
  let o = Smt(t, a),
    s = o ? ks(o.targetName, e) : void 0,
    u =
      o && s && Ia(s)
        ? { command: s, consumedToken: o.consumedToken, args: o.remainingArgs }
        : void 0;
  return {
    parsed: a === i.args ? i : { ...i, args: a },
    cmd: t,
    folded: u,
    effectiveCmd: u ? u.command : t,
  };
}
function wCi(n, e) {
  let r = S(n, e, !1);
  if (r === void 0) return !0;
  let { effectiveCmd: i } = r;
  return i.type === "prompt" && Awn(i);
}
export { Qjd, Zjd, eWd, wCi };
