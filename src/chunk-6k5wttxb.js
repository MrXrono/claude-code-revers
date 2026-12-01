// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { uct, G7, lF, OUa } from "/$bunfs/root/chunk-551rmmxf.js";
import { Szn } from "/$bunfs/root/chunk-n1mrhy88.js";
import { VNo } from "/$bunfs/root/chunk-tsb49zfq.js";
import { Ug } from "/$bunfs/root/chunk-va6jkwmn.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var EIi = Object.freeze(["attachment", "hook-context", "compaction"]);
function TIi(o) {
  return o !== void 0 && o.length > 0 && o.every((r) => EIi.includes(r))
    ? o.map((r) => `session.append{door=${r}}`)
    : [];
}
var AIi = Object.freeze([
  "prompt.section",
  "prompt.context",
  "prompt.attachment",
  "prompt.compose",
  "skill.prompt",
  "attribution.text",
  "session.compact",
  "settings.read",
  "session.info",
  "session.redact",
  "telemetry.log",
  "session.identity",
]);
function CIi(o) {
  return o.flatMap((s) => {
    let r = uct.filter((e) => lF(s, e)),
      t = r.length > 0 && r.every((e) => e.startsWith("classic.") || AIi.includes(e)),
      n = s !== "classic.*" && G7(s.replace("*", "_"));
    return t ? (n ? r : [s]) : [];
  });
}
var RIi = (o, s) =>
  o.slice(0, Math.max(o.findIndex(Ug), 0)).flatMap((r) => {
    let t = Szn(
        r
          .standingFor("session.append")
          .filter((e) => r.args.scan.toUserOn?.includes(e.pattern))
          .map((e) => e.matcher),
      ),
      n = s
        .filter(
          (e) =>
            !e.includes("{") || t === void 0 || t.some((p) => e === `session.append{door=${p}}`),
        )
        .flatMap((e) => {
          let p = uct.filter((i) => lF(qe(e, "{"), i)),
            a = p.filter((i) => OUa(r.args.scan, i));
          return a.length === p.length ? [e] : a;
        });
    return n.length > 0 ? [{ plugin: r.name, patterns: n }] : [];
  });
function ibs(o) {
  return (o.some(Ug) ? o.filter((t) => t.tier === "user") : []).flatMap((t) => {
    let n = t.registrationsFor("session.append"),
      e = C([
        ...CIi(t.patterns),
        ...n.flatMap((d) =>
          TIi(
            Szn(
              t.matcherFor(
                "session.append",
                n.filter((m) => m !== d),
              ),
            ),
          ),
        ),
      ]),
      p = VNo(t) ? ["http.fetch{origin=engine}"] : [],
      a = e.length + p.length > 0,
      i = a ? RIi(o, e) : [];
    return a
      ? [
          {
            type: "hooks-passed-over",
            source: t.args.pluginStorageId,
            patterns: [...e, ...p],
            ...(i.length > 0 && { reopened: i }),
          },
        ]
      : [];
  });
}
export { EIi, TIi, AIi, CIi, RIi, ibs };
