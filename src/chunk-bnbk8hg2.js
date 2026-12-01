// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ys, In, S, Fx, Mnn, uh } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Uo } from "/$bunfs/root/chunk-we8hdwty.js";
async function t() {
  try {
    return await Fx("tengu_violin_strad");
  } catch {
    return !1;
  }
}
function r() {
  try {
    return S("tengu_violin_strad", !1);
  } catch {
    return !1;
  }
}
async function FB() {
  try {
    return await Fx("tengu_violin_wood");
  } catch {
    return !1;
  }
}
function zw() {
  try {
    return S("tengu_violin_wood", !1);
  } catch {
    return !1;
  }
}
var n = "tengu_violin_maple";
async function Qso() {
  try {
    return (await FB()) || (await Mnn(n));
  } catch {
    return !1;
  }
}
function Kw() {
  try {
    return zw() || S(n, !1);
  } catch {
    return !1;
  }
}
async function jQ() {
  return (await FB()) && (await t());
}
function Mne() {
  return zw() && r();
}
function V9e(e) {
  return e && !Uo("ldr") ? null : "flag_off";
}
function vie(e) {
  return V9e(e) === null;
}
function wUt() {
  try {
    let { value: e, source: o } = In("tengu_violin_wood", !1);
    return e === !1 && uh(o);
  } catch {
    return !1;
  }
}
function ZCa() {
  return wUt() && i(n);
}
function f5o() {
  return zw() && WFd("tengu_violin_wood");
}
async function Zso() {
  let e = performance.now();
  return (await ys().catch(() => null), Math.round(performance.now() - e));
}
function i(e) {
  try {
    let { value: o, source: a } = In(e, !1);
    return o === !1 && uh(a);
  } catch {
    return !1;
  }
}
function WFd(e) {
  try {
    return uh(In(e, !1).source);
  } catch {
    return !1;
  }
}
async function GFd() {
  try {
    return await Fx("tengu_violin_amati");
  } catch {
    return !1;
  }
}
function VJs() {
  try {
    return S("tengu_violin_amati", !1);
  } catch {
    return !1;
  }
}
function p5o() {
  return zw() && VJs();
}
async function eio() {
  let [e, o] = await Promise.all([FB(), GFd()]);
  return e && o;
}
export { FB, zw, Qso, Kw, jQ, Mne, V9e, vie, wUt, ZCa, f5o, Zso, WFd, GFd, VJs, p5o, eio };
