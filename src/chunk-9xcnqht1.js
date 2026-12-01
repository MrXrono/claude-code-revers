// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { Kdo } from "/$bunfs/root/chunk-xs6bnakv.js";
import { o, aC, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { d5 } from "/$bunfs/root/chunk-t446q6w4.js";
import { qs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { DFn, WZ } from "/$bunfs/root/chunk-fec5znh0.js";
import { k, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readFile as g, stat as p } from "fs/promises";
import { dirname as w } from "path";
var hwo = 1048576;
async function Sms(i) {
  let e;
  try {
    e = await l(i);
  } catch (n) {
    return { kind: "threw", error: n };
  }
  if (!e.ok) {
    let n = "telemetryCode" in e.error ? e.error.telemetryCode : void 0;
    if (n === "ENXIO" || n === "EISDIR" || n === "EFBIG") return { kind: "refused" };
    return { kind: "failed", error: e.error };
  }
  let r = e.value.items[0];
  if (!r.found) return { kind: "absent" };
  if (r.totalBytes > hwo) return { kind: "refused" };
  return { kind: "text", text: Buffer.from(r.value).toString("utf8") };
}
function l(i) {
  return i.read([{ key: ut.state("daemon-config"), offset: 0, length: hwo + 1 }]);
}
var h = 1e4,
  S = 15000;
async function gwo(i, e) {
  let r = i ?? d5(),
    n;
  if (ae() && e !== void 0 && r === d5()) n = await D(e, r);
  else
    try {
      let d = await p(r);
      if (!d.isFile() || d.size > hwo)
        throw Error(`${r} is not a regular file (or exceeds 1MiB); refusing read-modify-write`);
      n = await g(r, "utf8");
    } catch (d) {
      if (!q(d)) throw d;
    }
  if (n === void 0 || n.trim() === "") return {};
  let a;
  try {
    a = JSON.parse(qs(n));
  } catch {
    throw Error(`daemon.json is malformed: ${r}`);
  }
  if (k(a)) return a;
  return {};
}
async function D(i, e) {
  let r = await Sms(i);
  switch (r.kind) {
    case "text":
      return r.text;
    case "absent":
      return;
    case "refused": {
      let n = `${e} is not a regular file (or exceeds 1MiB); refusing read-modify-write`;
      throw Error(n);
    }
    case "failed":
      throw Object.assign(
        new A(`daemon.json read failed: ${r.error.code}`, "daemon.json v5 read failed"),
        { cause: "cause" in r.error ? r.error.cause : r.error },
      );
    case "threw":
      throw r.error;
  }
}
async function kKt(i, e, r) {
  let n = e ?? d5();
  await Kdo(n, (a) => C(i, n, a, r), {
    staleMs: h,
    acquireTimeoutMs: S,
    createParent: !1,
    forgoIf: (a) => a.kind === "absent" || (a.kind === "fs" && !DFn(a.error)),
    onForgone: (a) =>
      t(`[daemon-config] lock unavailable (${WZ(a)}); changing ${n} without it`, { level: "warn" }),
    ifReentrant: () => {
      throw new A("daemon.json was changed from inside another change to it");
    },
    ifContended: (a) => {
      throw new A(
        a.kind === "contended"
          ? `${n} is being changed by another Claude Code process. Nothing was saved. Try again, or delete ${n}.lock if no other Claude Code process is running.`
          : `Couldn't lock ${n} (${WZ(a)}). Nothing was saved. Try again.`,
        "daemon.json lock not acquired",
      );
    },
  });
}
async function C(i, e, r, n) {
  let a = await gwo(e, n);
  if ((await i(a)) === !1) return;
  if (r.suspect())
    throw new A(
      `The lock on ${e} was lost before the change could be saved. Nothing was saved. Try again.`,
      "daemon.json lock lost before the write",
    );
  if (ae() && n !== void 0 && e === d5()) {
    let s = await n.write(
      ut.state("daemon-config"),
      y(a, null, 2) +
        `
`,
      { publishDiscipline: "atomic", mode: 438 & ~process.umask() },
    );
    if (!s.ok)
      throw Object.assign(
        new A(`daemon.json write failed: ${s.error.code}`, "daemon.json v5 write failed"),
        { cause: "cause" in s.error ? s.error.cause : s.error },
      );
    return;
  }
  await Xn().mkdir(w(e)),
    await Po(
      e,
      y(a, null, 2) +
        `
`,
    );
}
function dvi(i) {
  if (Array.isArray(i)) return i.filter((e) => !!e && typeof it(e, "dir") === "string");
  if (i && typeof it(i, "dir") === "string") return [i];
  return [];
}
var ywo = "scheduledDeletes",
  m = f(() => u({ id: o().min(1), requestedAt: aC.datetime() }));
function c(i) {
  let e = i[ywo];
  return Array.isArray(e) ? e : [];
}
function uel(i, e) {
  let r = { id: e, requestedAt: new Date().toISOString() };
  i[ywo] = [...c(i), r];
}
async function scr(i) {
  let e = await gwo(void 0, i);
  return c(e).flatMap((r) => {
    let n = m().safeParse(r);
    return n.success ? [n.data] : [];
  });
}
async function fel(i, e) {
  await kKt(
    (r) => {
      let n = c(r),
        a = n.filter((d) => {
          let s = m().safeParse(d);
          return !(s.success && s.data.id === i.id && s.data.requestedAt === i.requestedAt);
        });
      if (a.length === n.length) return !1;
      if (a.length === 0) delete r[ywo];
      else r[ywo] = a;
    },
    void 0,
    e,
  );
}
export { hwo, Sms, gwo, kKt, dvi, ywo, uel, scr, fel };
