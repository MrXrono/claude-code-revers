// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Su, Mmo, jut } from "/$bunfs/root/chunk-j1694q4f.js";
import { Oq } from "/$bunfs/root/chunk-b3827sr6.js";
var s = 1500;
function fqt(n) {
  if (!n || n.length === 0) return "";
  return n
    .map((e) => {
      let i = `${e.id ?? e.label}:${e.doneAt ?? "-"}:${e.failed ? "x" : ""}`;
      return e.kind === "todo" ? `${i}:${e.startedAt ?? "-"}` : i;
    })
    .join("|");
}
function Qzn() {
  let { tasks: n, queued: e, kinds: i, drainableMonitors: o, wake: t } = Zzn();
  return {
    tasks: n,
    queued: e,
    kinds: i,
    ...(o !== void 0 && { drainableMonitors: o }),
    ...(t !== void 0 && { wake: t }),
  };
}
function wDi(n) {
  if (n.items.length <= s) {
    Oq().publishInFlightSnapshot(n);
    return;
  }
  let e = n.items.filter((t) => t.doneAt === void 0 && !t.failed),
    i = new Set([
      ...["shell", "agent"].flatMap(
        (t) => n.items.find((r) => r.kind === t && r.doneAt === void 0) ?? [],
      ),
      ...e.filter((t) => t.kind !== "workflow" && t.kind !== "todo"),
      ...e,
      ...n.items.filter((t) => t.kind === "todo"),
      ...n.items,
    ]),
    o = new Set([...i].slice(0, s));
  Oq().publishInFlightSnapshot({ ...n, items: n.items.filter((t) => o.has(t)) });
}
function Zzn() {
  let n = Oq().inFlightSnapshot,
    e = Su().length;
  if (e === 0) return { ...n };
  let i = d();
  return {
    ...n,
    tasks: n.tasks + e,
    kinds: [...n.kinds, "session_cron"],
    ...(i !== void 0 && { wake: i }),
  };
}
function d() {
  let n = Su().find((e) => e.kind === "loop");
  if (n === void 0) return;
  return {
    at: n.scheduledFor,
    reason: n.reason,
    fires: Mmo(),
    ...(n.keepalive && { keepalive: !0 }),
  };
}
function eml(n) {
  let e = Oq().inFlightSnapshotChanged.subscribe(n),
    i = jut(() => {
      try {
        n();
      } catch {}
    });
  return () => {
    e(), i();
  };
}
export { fqt, Qzn, wDi, Zzn, eml };
