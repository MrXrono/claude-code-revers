// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Py } from "/$bunfs/root/chunk-we8hdwty.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { FJs, If, Pfd } from "/$bunfs/root/chunk-4he3ta8c.js";
import { Bd, mt, VP, uD } from "/$bunfs/root/chunk-n8pccja5.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { _r } from "/$bunfs/root/chunk-xzkd689e.js";
import { Sc } from "/$bunfs/root/chunk-t7bdwc06.js";
import { sid } from "/$bunfs/root/chunk-asgxtdqc.js";
import { QAr, jxs, T5, M2, D2, Mje, mHs, hHs, x5i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { vG } from "/$bunfs/root/chunk-2h5gz4dh.js";
import { MBe } from "/$bunfs/root/chunk-hrnqk66g.js";
import { rq } from "/$bunfs/root/chunk-s334373v.js";
import { cFe } from "/$bunfs/root/chunk-s02aawpc.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
var qfe = () => MBe({ promptSuggestionEnabled: !1 });
var d = new Set([Ee, xe, st, Bt, vo, sr, si, kt]),
  lft = new Set([nl]),
  rQe = jxs;
function Dhi(e, o) {
  return e.coerceInput?.(hn(o, rQe))?.input;
}
function Lhi(e, o) {
  return Dhi(e, o) ?? hn(o, rQe);
}
function dft(e, o) {
  return e.inputSchema.safeParse(Lhi(e, o));
}
function Hhi(e) {
  return e === "http" ? rQe : QAr;
}
function ydn(e) {
  return `[serve-mode] Stripped client-supplied privilege field(s): ${e.join(", ")}`;
}
function E(e, o) {
  if (e.properties === void 0 || o.length === 0) return e;
  let n = { ...e.properties };
  for (let i of o) delete n[i];
  let s = Array.isArray(e.required) ? e.required.filter((i) => !o.includes(i)) : e.required;
  return { ...e, properties: n, required: s };
}
function ERt(e, { skipSearchToolRestore: o = !1 } = {}) {
  Py();
  let n = rq(Bd(), {
    skipReplFilter: !0,
    skipSimpleModeFilter: e,
    ...(e && { onlyNames: d }),
  }).filter((t) => !uD(t) && t.name !== cFe);
  if (!e) return n;
  let s = n.filter((t) => d.has(t.name));
  if (o) return s;
  let i = T5(),
    p = [M2, D2].filter((t) => i.has(t.name) && d.has(t.name) && !s.includes(t) && t.isEnabled());
  return [...s, ...p];
}
var _ = new Set([
  "remoteExecution",
  "outputSchemaAcrossProcesses",
  "outputSchema",
  "registryToolId",
]);
async function UYa(e, o = {}, n) {
  let s = e === "http",
    i = Bd(),
    p = ERt(s, o),
    t = o.agentDefinitions ?? { activeAgents: [], allAgents: [] },
    u = s ? [] : await Mje(t.activeAgents, t.allowedAgentTypes, i),
    T =
      u.length > 0
        ? `Available agent types:
${u
  .map((r) => mHs(r, !1))
  .join(`
`)}`
        : "",
    a = () =>
      Promise.all(
        p.map(async (r) => {
          let f = vG(r.inputSchema),
            S = Object.fromEntries(
              Object.keys(r)
                .filter((m) => !_.has(m))
                .map((m) => [m, Reflect.get(r, m)]),
            ),
            l = await r.prompt({
              getToolPermissionContext: async () => i,
              tools: p,
              agents: t.activeAgents,
              ...(n !== void 0 && {
                model: n.model,
                leanPrompt: n.leanPrompt,
                bashFirstTrimmed: !1,
              }),
            });
          return {
            ...S,
            name: r.name,
            description: mt(r, Sc)
              ? sid(l)
              : mt(r, wt)
                ? l.replace(l.includes(hHs) ? hHs : x5i, () => T)
                : l,
            inputSchema: E(f, [...Hhi(e), ...(VP(r).supported ? [_r] : [])]),
          };
        }),
      );
  if (!s) return a();
  let c = If();
  if (
    c.backgroundTasksDisabled &&
    c.unsandboxedCommandsDisabled &&
    !c.backgroundShellsKeptElsewhere
  )
    return a();
  for (let r of p) r.inputSchema;
  return Pfd(Nhi(), a);
}
function Nhi(e = new FJs()) {
  return (e.disableBackgroundTasks(), e.disableUnsandboxedCommands(), e);
}
export { qfe, lft, rQe, Dhi, Lhi, dft, Hhi, ydn, ERt, UYa, Nhi };
