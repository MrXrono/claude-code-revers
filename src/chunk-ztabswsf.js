// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var Y7 = {
    NUL: 0,
    SOH: 1,
    STX: 2,
    ETX: 3,
    EOT: 4,
    ENQ: 5,
    ACK: 6,
    BEL: 7,
    BS: 8,
    HT: 9,
    LF: 10,
    VT: 11,
    FF: 12,
    CR: 13,
    SO: 14,
    SI: 15,
    DLE: 16,
    DC1: 17,
    DC2: 18,
    DC3: 19,
    DC4: 20,
    NAK: 21,
    SYN: 22,
    ETB: 23,
    CAN: 24,
    EM: 25,
    SUB: 26,
    ESC: 27,
    FS: 28,
    GS: 29,
    RS: 30,
    US: 31,
    DEL: 127,
  },
  bk = "\x1B",
  TW = "\x07",
  qHn = ";",
  jli = "\x1B(B\x0F",
  OIe = { CSI: 91, OSC: 93, DCS: 80, APC: 95, PM: 94, SOS: 88, ST: 92 };
function vBa(t) {
  return t >= 48 && t <= 126;
}
var boe = bk + String.fromCharCode(OIe.CSI),
  o = {
    PARAM_START: 48,
    PARAM_END: 63,
    INTERMEDIATE_START: 32,
    INTERMEDIATE_END: 47,
    FINAL_START: 64,
    FINAL_END: 126,
  };
function oAd(t) {
  return t >= o.PARAM_START && t <= o.PARAM_END;
}
function yQo(t) {
  return t >= o.INTERMEDIATE_START && t <= o.INTERMEDIATE_END;
}
function rAd(t) {
  return t >= o.FINAL_START && t <= o.FINAL_END;
}
function au(...t) {
  if (t.length === 0) return boe;
  if (t.length === 1) return `${boe}${t[0]}`;
  let r = t.slice(0, -1),
    n = t.at(-1);
  return `${boe}${r.join(qHn)}${n}`;
}
var dF = {
    CUU: 65,
    CUD: 66,
    CUF: 67,
    CUB: 68,
    CNL: 69,
    CPL: 70,
    CHA: 71,
    CUP: 72,
    CHT: 73,
    HPA: 96,
    HPR: 97,
    VPA: 100,
    VPR: 101,
    HVP: 102,
    ED: 74,
    EL: 75,
    ECH: 88,
    IL: 76,
    DL: 77,
    ICH: 64,
    DCH: 80,
    SU: 83,
    SD: 84,
    SM: 104,
    RM: 108,
    SGR: 109,
    DSR: 110,
    DECSCUSR: 113,
    DECSTBM: 114,
    SCOSC: 115,
    SCORC: 117,
    CBT: 90,
  },
  sAd = ["toEnd", "toStart", "all", "scrollback"],
  iAd = ["toEnd", "toStart", "all"],
  EBa = [
    { style: "block", blinking: !0 },
    { style: "block", blinking: !0 },
    { style: "block", blinking: !1 },
    { style: "underline", blinking: !0 },
    { style: "underline", blinking: !1 },
    { style: "bar", blinking: !0 },
    { style: "bar", blinking: !1 },
  ];
function e(t = 1) {
  return t === 0 ? "" : `${boe}${t}A`;
}
function Wli(t = 1) {
  return t === 0 ? "" : `${boe}${t}B`;
}
function x(t = 1) {
  return t === 0 ? "" : `${boe}${t}C`;
}
function s(t = 1) {
  return t === 0 ? "" : `${boe}${t}D`;
}
function IEe(t) {
  return `${boe}${t}G`;
}
var TBa = au("G");
function IIe(t, r) {
  return `${boe}${t}${qHn}${r}H`;
}
var cM = au("H");
function PZ(t, r) {
  let n = "";
  if (t < 0) n += s(-t);
  else if (t > 0) n += x(t);
  if (r < 0) n += e(-r);
  else if (r > 0) n += Wli(r);
  return n;
}
function Nuo() {
  return au("K");
}
var mVe = au(2, "K"),
  c1 = au(2, "J"),
  aAd = au(3, "J");
function YHn(t) {
  if (t <= 0) return "";
  let r = "";
  for (let n = 0; n < t; n++) if (((r += mVe), n < t - 1)) r += e(1);
  return ((r += TBa), r);
}
function lAd(t = 1) {
  return t === 0 ? "" : au(t, "S");
}
function dAd(t = 1) {
  return t === 0 ? "" : au(t, "T");
}
function cAd(t, r) {
  return au(t, r, "r");
}
var oin = au("r"),
  Fuo = au("200~"),
  $uo = au("201~"),
  Uuo = au("I"),
  Buo = au("O"),
  uAd = au(">5u"),
  fAd = au(">1u"),
  ABa = au("<u"),
  pAd = au(">4;2m"),
  mAd = au(">4m");
export {
  Y7,
  bk,
  TW,
  qHn,
  jli,
  OIe,
  vBa,
  boe,
  oAd,
  yQo,
  rAd,
  au,
  dF,
  sAd,
  iAd,
  EBa,
  Wli,
  IEe,
  TBa,
  IIe,
  cM,
  PZ,
  Nuo,
  mVe,
  c1,
  aAd,
  YHn,
  lAd,
  dAd,
  cAd,
  oin,
  Fuo,
  $uo,
  Uuo,
  Buo,
  uAd,
  fAd,
  ABa,
  pAd,
  mAd,
};
