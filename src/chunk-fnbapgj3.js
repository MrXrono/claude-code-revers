// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var $od = 10485760,
  Uod = 2000,
  Bod = 2000,
  eZt = 3000,
  lne = 512000;
var I = { imageMaxRawBytes: 307200, wholePdfMaxRawBytes: 0, pdfMaxPagesPerRead: 3 },
  a = { imageMaxRawBytes: 512000, wholePdfMaxRawBytes: 2500000, pdfMaxPagesPerRead: 6 };
function fYs(e) {
  switch (e) {
    case "session":
    case "relay":
      return a;
    case "bridge":
    case "direct":
      return I;
    default: {
      let _ = e;
      return I;
    }
  }
}
var Iqr = 28;
function wke(e, _) {
  if (e <= 0 || _ <= 0) return 0;
  return Math.ceil(e / Iqr) * Math.ceil(_ / Iqr);
}
function eno(e, _, t = 1568, o = 1568) {
  if (e <= t && _ <= t && wke(e, _) <= o) return [e, _];
  if (_ > e) {
    let [E, n] = eno(_, e, t, o);
    return [n, E];
  }
  let M = e / _,
    r = 1,
    A = e;
  while (r + 1 < A) {
    let E = Math.floor((r + A) / 2),
      n = Math.max(s(E / M), 1);
    if (E <= t && wke(E, n) <= o) r = E;
    else A = E;
  }
  return [r, Math.max(s(r / M), 1)];
}
function s(e) {
  let _ = Math.floor(e),
    t = e - _;
  return t > 0.5 || (t === 0.5 && _ % 2 === 1) ? _ + 1 : _;
}
var UT = { maxWidth: 2000, maxHeight: 2000, maxBase64Size: 5242880, targetRawSize: 3932160 },
  tZt = 33554432,
  tno = 20971520,
  jod = 100,
  nno = 104857600,
  fge = 20,
  nZt = 10,
  Wod = 100,
  Mqr = 600,
  qSa = 20,
  God = [510, 255, 127],
  zod = 78643200,
  YSa = tZt - 8388608,
  Kod = 25165824,
  XSa = 10485760,
  FKo = 64000,
  Vod = 65536;
export {
  $od,
  Uod,
  Bod,
  eZt,
  lne,
  fYs,
  Iqr,
  wke,
  eno,
  UT,
  tZt,
  tno,
  jod,
  nno,
  fge,
  nZt,
  Wod,
  Mqr,
  qSa,
  God,
  zod,
  YSa,
  Kod,
  XSa,
  FKo,
  Vod,
};
