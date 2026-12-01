// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Hr } from "/$bunfs/root/chunk-damdrea3.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { uk } from "/$bunfs/root/chunk-6jg5rae5.js";
import { ih, pka, i$t, ly } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { RCl, pCr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { DAo } from "/$bunfs/root/chunk-wa22zrzv.js";
import { Iq } from "/$bunfs/root/chunk-7qap8k6e.js";
import { UA, lqo } from "/$bunfs/root/chunk-adw1e4aw.js";
import { TH, uNn } from "/$bunfs/root/chunk-92yg74mg.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstat as k, mkdir as D, readFile as w } from "fs/promises";
import { basename as L, dirname as R, join as N, sep as F } from "path";
var f = 524288;
function rhn(e) {
  return {
    scoping: e.replace(/\.jsonl$/, ".forked-skill.json"),
    provenanceMarker: e.replace(/\.jsonl$/, ".forked-skill.marker.json"),
  };
}
function v(e) {
  return rhn(ly(e));
}
function M(e) {
  if (e === void 0) return;
  let r = DAo(e, ".forked-skill.json"),
    n = DAo(e, ".forked-skill.marker.json");
  return r !== void 0 && n !== void 0 ? { scoping: r, provenanceMarker: n } : void 0;
}
function j(e) {
  return y({ forkedSkill: !0, ...(e !== void 0 && { skillName: e }) });
}
function p(e) {
  let r = pka();
  if (typeof r !== "string") {
    let u = M(i$t(e));
    return u && h(u);
  }
  if (R(r) !== ih()) return;
  let n = L(r),
    i = B(),
    o = N(r, i) + F,
    a = ly(e);
  if (!a.startsWith(o)) return;
  let s = a.slice(o.length).split(F),
    d = s.at(-1);
  if (d === void 0 || !d.endsWith(".jsonl") || ![n, i, ...s].every(Hr)) return;
  let I = s.slice(0, -1),
    m = (u) => ({ namespace: "sidecar", projectKey: n, sessionId: i, relPath: [...I, u] }),
    g = m(d.replace(/\.jsonl$/, ".forked-skill.json")),
    S = m(d.replace(/\.jsonl$/, ".forked-skill.marker.json"));
  return uk(g) === void 0 && uk(S) === void 0 ? { scoping: g, provenanceMarker: S } : void 0;
}
function h(e) {
  let r = lqo(e.scoping),
    n = lqo(e.provenanceMarker);
  return r && n ? { scoping: r, provenanceMarker: n } : void 0;
}
async function P(e, r) {
  let n = await e.statMeta(r);
  if (!n.ok)
    return n.error.code === "NotFound" ? { kind: "absent" } : { kind: "unusable", ...l(n.error) };
  if (n.value.size > f) return { kind: "unusable" };
  let i = await e.read([r]);
  if (!i.ok) return { kind: "unusable", ...l(i.error) };
  let o = i.value.items[0];
  return o.found
    ? { kind: "text", text: Buffer.from(o.value).toString("utf8") }
    : { kind: "absent" };
}
async function _(e, r) {
  let n = await e.statMeta(r);
  if (n.ok) return { present: !0 };
  return n.error.code === "NotFound" ? { present: !1 } : { present: !0, ...l(n.error) };
}
function c(e) {
  return e === !0 ? { transientRead: !0 } : {};
}
function l(e) {
  return c(uNn(e));
}
async function E(e, r, n) {
  let i = await e.write(r, j(n), { mode: 438 & ~process.umask() });
  if (!i.ok)
    throw (
      t(`forked-skill provenance marker write: ${i.error.code}`),
      Error("forked-skill provenance marker write failed")
    );
}
function A() {
  if (K())
    throw Error(
      "forked-skill sidecar write refused: diskless session with no storage backend or key for the path",
    );
}
async function Dvs(e, r, n) {
  let i = ae() && n ? UA(e) : void 0;
  if (n && i) return E(n, i, r);
  A(), await Po(e, j(r));
}
async function lyl(e, r, n) {
  let i = ae() && n ? p(e) : void 0;
  if (n && i) {
    await E(n, i.provenanceMarker, r.skillName);
    let a = await n.write(i.scoping, y(r), { mode: 438 & ~process.umask() });
    if (!a.ok)
      throw (
        t(`forked-skill scoping write: ${a.error.code}`),
        Error("forked-skill scoping record write failed")
      );
    return;
  }
  A();
  let o = v(e);
  await D(R(o.scoping), { recursive: !0 }),
    await Dvs(o.provenanceMarker, r.skillName),
    await Po(o.scoping, y(r));
}
async function ZSr(e, r) {
  let n = ae() && r ? p(e) : void 0;
  if (r && n) return T(r, n);
  let i = M(i$t(e));
  return i === void 0 ? { status: "diskless" } : EAo(i);
}
async function EAo(e, r) {
  let n = ae() && r ? h(e) : void 0;
  if (r && n) return T(r, n);
  let i = Iq(e.scoping),
    o = Iq(e.provenanceMarker);
  if (i === void 0 || o === void 0) return { status: "diskless" };
  let a;
  try {
    let s = await k(i);
    if (!s.isFile() || s.size > f) return { status: "malformed" };
    a = await w(i, "utf-8");
  } catch (s) {
    if (q(s)) return await O(o);
    return { status: "malformed", ...c(TH(b(s))) };
  }
  return x(a);
}
function x(e) {
  let r;
  try {
    r = te(e);
  } catch {
    return { status: "malformed" };
  }
  let n = pCr().safeParse(r);
  return n.success ? { status: "valid", scoping: n.data } : { status: "malformed" };
}
async function T(e, r) {
  let n = await P(e, r.scoping);
  switch (n.kind) {
    case "text":
      return x(n.text);
    case "unusable":
      return { status: "malformed", ...c(n.transientRead) };
    case "absent": {
      let i = await _(e, r.provenanceMarker);
      return i.present
        ? { status: "absent-but-marked", ...c(i.transientRead) }
        : { status: "absent" };
    }
  }
}
async function O(e) {
  try {
    return (await k(e), { status: "absent-but-marked" });
  } catch (r) {
    return q(r) ? { status: "absent" } : { status: "absent-but-marked", ...c(TH(b(r))) };
  }
}
async function ewr(e, r) {
  let n,
    i = ae() && r ? p(e) : void 0;
  if (r && i) {
    let s = await P(r, i.provenanceMarker);
    if (s.kind !== "text") return;
    n = s.text;
  } else if (K()) return;
  else {
    let { provenanceMarker: s } = v(e);
    try {
      let d = await k(s);
      if (!d.isFile() || d.size > f) return;
      n = await w(s, "utf-8");
    } catch {
      return;
    }
  }
  let o;
  try {
    o = te(n);
  } catch {
    return;
  }
  let a = RCl().safeParse(o);
  return a.success ? a.data.skillName : void 0;
}
export { rhn, Dvs, lyl, ZSr, EAo, ewr };
