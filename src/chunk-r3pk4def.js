// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { DV } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Xo } from "/$bunfs/root/chunk-3e8h0aht.js";
import { DDn, Ul } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { pu } from "/$bunfs/root/chunk-dkyakv15.js";
import { wDo, Ii } from "/$bunfs/root/chunk-80fdvzwc.js";
import { xhn } from "/$bunfs/root/chunk-5qsxc72n.js";
import { Jhn } from "/$bunfs/root/chunk-dy7t60bv.js";
import { tht } from "/$bunfs/root/chunk-456tf0t2.js";
function kDd(s, e = s) {
  let i = DV(s),
    a = DV(e);
  return Ii(
    e === s
      ? `The user named this session "${i}". This may indicate the session's focus or intent.`
      : `The user asked to name this session "${a}"; another live session on this machine already holds that name, so this session is "${i}". The requested name may indicate the session's focus or intent.`,
  );
}
function hFi(s, e) {
  return `Another live session on this machine goes by "${Ul(s)}", so this session is now "${Ul(e)}". Use /rename to pick a different name.`;
}
async function VEs(s, e, i) {
  if (pu())
    return { message: "Can't rename a teammate session. The team leader sets teammate names." };
  let a = !s || s.trim() === "",
    o;
  if (a) {
    let r = await DDn(() =>
      xhn(e.messages, e.abortController.signal, { preferFork: !0, credentials: e.credentials }),
    );
    if (!r)
      return { message: "Couldn't generate a name: no conversation yet. Usage: /rename <name>" };
    o = r;
  } else o = s.trim();
  let t = await wDo(o, "user", e.storageV5, i && !a, !0, e.credentials, Jhn(e));
  if (t === null)
    return {
      message: a
        ? "Couldn't generate a name: no conversation yet. Usage: /rename <name>"
        : "That name is empty once invisible characters are removed. Usage: /rename <name>",
    };
  let n = t.name;
  if ((e.setAppState((r) => tht(r, { name: n })), Xo()?.sessionId !== void 0))
    e.setAppState((r) => (r.remoteSessionName === n ? r : { ...r, remoteSessionName: n }));
  let m = Ul(o),
    d =
      t.outcome === "yielded"
        ? `Session renamed to: ${n} ("${m}" is held by another live session on this machine)`
        : t.outcome === "superseded"
          ? `Session is named: ${n} (a newer rename landed first)`
          : `Session renamed to: ${n}`,
    l = [
      ...(t.transcriptUpdated
        ? []
        : ["The new name may not last: the session transcript could not be updated"]),
      ...(t.registryUpdated
        ? []
        : ["Other sessions may still show the old name: the session list couldn't be updated"]),
    ],
    p = t.transcriptUpdated ? "" : `. Run /rename ${t.registryUpdated ? m : n} to try again`;
  return {
    message: l.length === 0 ? d : `${d}. ${l.join(". ")}${p} (run with --debug for the cause)`,
    requestedName: t.outcome === "yielded" ? m : n,
    newName: n,
    isGenerated: a,
  };
}
async function uzd(s, e, i) {
  let { message: a, newName: o, requestedName: t, isGenerated: n } = await VEs(i, e, !0);
  return (s(a, { display: "system", metaMessages: o && !n ? [kDd(o, t)] : void 0 }), null);
}
export { kDd, hFi, VEs, uzd };
