// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Nfe, yy } from "/$bunfs/root/chunk-j1694q4f.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { XTe, hA, Kfe } from "/$bunfs/root/chunk-4ja1j94k.js";
import { AW } from "/$bunfs/root/chunk-789n3rpq.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var l = 1500;
class a {
  buffer = "";
  seeded = "";
  leadingText = null;
  capturing = !1;
  readableHandler = null;
  hasField = !1;
  fieldKeyAt = 0;
  fieldKeys = 0;
  fieldClosedAt = null;
  isFieldQueued = !1;
  queuedPrompt = null;
  endsInReturn = !1;
  isPromptFromField = !1;
  hasLaunchWarning = !1;
}
var d = new W(() => new a());
function r() {
  return d.of(F().host);
}
function Lqd() {
  let e = r();
  if (!process.stdin.isTTY || e.capturing || hA("-p") || hA("--print")) return;
  let t = Kfe((n) => n === "-h" || n === "--help");
  if (t !== -1 && !XTe(process.argv[t - 1] ?? "") && !process.stdout.isTTY) return;
  (e.capturing = !0),
    (e.buffer = ""),
    (e.seeded = ""),
    (e.hasField = !1),
    (e.fieldKeyAt = 0),
    (e.fieldKeys = 0),
    (e.isFieldQueued = !1),
    (e.endsInReturn = !1),
    (e.queuedPrompt = null),
    (e.hasLaunchWarning = !1);
  try {
    process.stdin.setEncoding("utf8"),
      process.stdin.setRawMode(!0),
      process.stdin.ref(),
      (e.readableHandler = () => {
        let n = process.stdin.read();
        while (n !== null) {
          if (typeof n === "string") f(n);
          n = process.stdin.read();
        }
      }),
      process.stdin.on("readable", e.readableHandler);
  } catch {
    e.capturing = !1;
  }
}
function f(e) {
  let t = r();
  t.endsInReturn = /^\r+$/.test(e);
  let n = 0;
  while (n < e.length) {
    let u = e.charAt(n),
      o = u.charCodeAt(0);
    if (o === 3) {
      FR(), process.exit(130);
      return;
    }
    if (o === 4) {
      FR();
      return;
    }
    if (o === 127 || o === 8) {
      if ((t.fieldKeys++, t.buffer.length > 0)) {
        let i = AW(t.buffer);
        t.buffer = t.buffer.slice(0, -(i.length || 1));
      }
      n++;
      continue;
    }
    if (o === 27) {
      n++;
      let i = n < e.length ? e.charCodeAt(n) : -1;
      if (i === 91) {
        n++;
        while (n < e.length && e.charCodeAt(n) < 64) n++;
        if (n < e.length) n++;
      } else if (i === 93 || i === 80 || i === 88 || i === 94 || i === 95) {
        n++;
        while (n < e.length) {
          let s = e.charCodeAt(n);
          if (s === 7) {
            n++;
            break;
          }
          if (s === 27 && n + 1 < e.length && e.charCodeAt(n + 1) === 92) {
            n += 2;
            break;
          }
          n++;
        }
      } else if (i === 79) n += 2;
      else if (i !== -1 && i !== 27) n++;
      continue;
    }
    if (o < 32 && o !== 9 && o !== 10 && o !== 13) {
      n++;
      continue;
    }
    if (o === 13) {
      (t.buffer += `
`),
        n++;
      continue;
    }
    (t.buffer += u), n++;
  }
}
function FR() {
  let e = r();
  if (!e.capturing) return;
  if (((e.capturing = !1), e.readableHandler))
    process.stdin.removeListener("readable", e.readableHandler), (e.readableHandler = null);
}
function utn() {
  FR();
  let e = r(),
    t = e.buffer.trim(),
    n = e.hasField && !e.isFieldQueued && /\S +$/.test(e.buffer),
    u = [e.leadingText, n ? `${t} ` : t].filter(Boolean).join(`
`);
  if (((e.buffer = ""), (e.seeded = ""), (e.leadingText &&= ""), e.hasField))
    e.fieldClosedAt = Date.now();
  if (e.isFieldQueued) e.queuedPrompt = u;
  return (
    (e.isPromptFromField = e.hasField),
    (e.hasField = !1),
    (e.fieldKeyAt = 0),
    (e.isFieldQueued = !1),
    u
  );
}
function ftn() {
  return r().buffer.trim().length > 0;
}
function ptn(e) {
  let t = r();
  (t.buffer = e), (t.seeded = e);
}
function gIn() {
  return Boolean(r().leadingText);
}
function sAa() {
  return r().seeded !== "";
}
function xK() {
  let { buffer: e, seeded: t } = r();
  return e !== t;
}
function lso() {
  let e = r();
  if (!e.capturing) e.endsInReturn = !1;
  if ((FR(), !e.hasField && xK())) C9e();
  return ((e.hasField = !0), e.buffer);
}
function dso() {
  let e = r(),
    t = e.buffer.trim(),
    n =
      t !== "" &&
      !t.includes(`
`),
    u = e.endsInReturn && n && !t.endsWith("\\");
  return ((e.endsInReturn = !1), u);
}
function hie(e) {
  let t = r();
  (t.buffer = e), (t.isFieldQueued = !1), C9e();
}
function HQ() {
  return r().buffer;
}
function iAa() {
  r().isFieldQueued = !0;
}
function aAa() {
  r().hasLaunchWarning = !0;
}
function lAa() {
  let e = r(),
    t = e.hasLaunchWarning;
  return ((e.hasLaunchWarning = !1), t);
}
function CYr() {
  return r().isFieldQueued;
}
function dAa() {
  return r().isPromptFromField;
}
function cAa() {
  return r().queuedPrompt !== null;
}
function uAa() {
  let e = r(),
    t = e.queuedPrompt;
  return ((e.queuedPrompt = null), t);
}
function C9e() {
  (r().fieldKeyAt = Date.now()), r().fieldKeys++;
}
function bXs() {
  return r().fieldKeys;
}
function xat() {
  let e = r();
  if (!e.hasField || !xK()) return "";
  let t = e.buffer.trim();
  return ((e.buffer = ""), (e.seeded = ""), (e.isFieldQueued = !1), t);
}
function z$t() {
  return r().hasField;
}
function mtn() {
  let { hasField: e, fieldClosedAt: t, leadingText: n } = r();
  return e || t !== null || n !== null;
}
function fAa() {
  let { fieldClosedAt: e } = r();
  return e === null ? 1 / 0 : Date.now() - e;
}
function cso() {
  let e = Date.now() - r().fieldKeyAt;
  return e < 0 ? 0 : Math.max(0, l - e);
}
async function htn(e) {
  for (;;) {
    let t = cso();
    if (t === 0 || e.aborted) return;
    await G(t, e);
  }
}
async function pAa() {
  for (;;) {
    Nfe();
    let e = Date.now() - yy();
    if (e >= l) return;
    if (e < 0) {
      await G(l);
      return;
    }
    await G(l - e);
  }
}
export {
  Lqd,
  FR,
  utn,
  ftn,
  ptn,
  gIn,
  sAa,
  xK,
  lso,
  dso,
  hie,
  HQ,
  iAa,
  aAa,
  lAa,
  CYr,
  dAa,
  cAa,
  uAa,
  C9e,
  bXs,
  xat,
  z$t,
  mtn,
  fAa,
  cso,
  htn,
  pAa,
};
