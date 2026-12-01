// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { au } from "/$bunfs/root/chunk-ztabswsf.js";
var JE = {
  AUTO_WRAP: 7,
  CURSOR_VISIBLE: 25,
  ALT_SCREEN: 47,
  ALT_SCREEN_CLEAR: 1049,
  MOUSE_NORMAL: 1000,
  MOUSE_BUTTON: 1002,
  MOUSE_ANY: 1003,
  MOUSE_SGR: 1006,
  MOUSE_SGR_PIXELS: 1016,
  FOCUS_EVENTS: 1004,
  BRACKETED_PASTE: 2004,
  THEME_NOTIFY: 2031,
  SYNCHRONIZED_UPDATE: 2026,
  WIN32_INPUT_MODE: 9001,
};
function fte(E) {
  return au(`?${E}h`);
}
function ohe(E) {
  return au(`?${E}l`);
}
var aBl = fte(JE.SYNCHRONIZED_UPDATE),
  G0r = ohe(JE.SYNCHRONIZED_UPDATE),
  lBl = fte(JE.BRACKETED_PASTE),
  z0r = ohe(JE.BRACKETED_PASTE),
  K0r = fte(JE.FOCUS_EVENTS),
  w9n = ohe(JE.FOCUS_EVENTS),
  dBl = fte(JE.THEME_NOTIFY),
  V0r = ohe(JE.THEME_NOTIFY),
  iot = fte(JE.AUTO_WRAP),
  IBs = ohe(JE.AUTO_WRAP),
  AJ = fte(JE.CURSOR_VISIBLE),
  ese = ohe(JE.CURSOR_VISIBLE),
  Okn = fte(JE.ALT_SCREEN_CLEAR),
  s8t = ohe(JE.ALT_SCREEN_CLEAR),
  q0r = ohe(JE.WIN32_INPUT_MODE),
  _ = fte(JE.MOUSE_NORMAL) + fte(JE.MOUSE_BUTTON) + fte(JE.MOUSE_ANY) + fte(JE.MOUSE_SGR),
  S = fte(JE.MOUSE_NORMAL) + fte(JE.MOUSE_SGR),
  aot = ohe(JE.MOUSE_SGR) + ohe(JE.MOUSE_ANY) + ohe(JE.MOUSE_BUTTON) + ohe(JE.MOUSE_NORMAL),
  cBl = fte(JE.MOUSE_SGR_PIXELS),
  Y0r = ohe(JE.MOUSE_SGR_PIXELS) + fte(JE.MOUSE_SGR);
function X0r(E) {
  switch (E) {
    case "full":
      return _;
    case "scroll":
      return S;
    case "off":
      return "";
  }
}
export {
  JE,
  fte,
  ohe,
  aBl,
  G0r,
  lBl,
  z0r,
  K0r,
  w9n,
  dBl,
  V0r,
  iot,
  IBs,
  AJ,
  ese,
  Okn,
  s8t,
  q0r,
  aot,
  cBl,
  Y0r,
  X0r,
};
