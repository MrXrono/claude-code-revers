// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qXr, Sue, Pe, YXr, Q2e } from "/$bunfs/root/chunk-d8nsajt0.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { iza, MAt } from "/$bunfs/root/chunk-592bdwx6.js";
import { au } from "/$bunfs/root/chunk-ztabswsf.js";
import { _x } from "/$bunfs/root/chunk-wfkqs3a1.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var k = {
    black: !0,
    red: !0,
    green: !0,
    yellow: !0,
    blue: !0,
    magenta: !0,
    cyan: !0,
    white: !0,
    blackBright: !0,
    redBright: !0,
    greenBright: !0,
    yellowBright: !0,
    blueBright: !0,
    magentaBright: !0,
    cyanBright: !0,
    whiteBright: !0,
  },
  u = new Set(Object.keys(k));
var R = au(30, "m"),
  E = au(37, "m");
function i1s(r) {
  return r === E || r === R;
}
var y = /^\x1b\[([34]8);2;(\d+);(\d+);(\d+)m$/;
function BBl(r) {
  if (YXr() >= 3 || r.length === 0) return r;
  let e;
  for (let i = 0; i < r.length; i++) {
    let n = L(r, i),
      g = y.exec(n.code);
    if (g)
      (e ??= r.slice(0, i)),
        e.push({
          type: "ansi",
          code: `\x1B[${g[1]};5;${C(+g[2], +g[3], +g[4])}m`,
          endCode: n.endCode,
        });
    else if (e) e.push(n);
  }
  return e ?? r;
}
var h = "\x1B[23m";
function jBl(r) {
  for (let e of r)
    if (e.endCode === h) return _x.rendersItalicAsStandout() ? r.filter((i) => i.endCode !== h) : r;
  return r;
}
var m = [0, 95, 135, 175, 215, 255];
function C(r, e, i) {
  let n = (b) => (b < 48 ? 0 : b < 115 ? 1 : b < 155 ? 2 : b < 195 ? 3 : b < 235 ? 4 : 5),
    g = n(r),
    o = n(e),
    a = n(i),
    t = 16 + 36 * g + 6 * o + a,
    d = Math.round((r + e + i) / 3);
  if (d < 5) return 16;
  if (d > 244 && g === o && o === a) return t;
  let _ = Math.max(0, Math.min(23, Math.round((d - 8) / 10))),
    p = 232 + _,
    l = 8 + _ * 10,
    N = m[g],
    O = m[o],
    T = m[a],
    A = (r - N) ** 2 + (e - O) ** 2 + (i - T) ** 2;
  return (r - l) ** 2 + (e - l) ** 2 + (i - l) ** 2 < A ? p : t;
}
var v = /^rgb\(\s?(\d+),\s?(\d+),\s?(\d+)\s?\)$/,
  Y = /^ansi256\(\s?(\d+)\s?\)$/,
  uot = (r, e, i) => (e ? (M.get(e, i)?.(r) ?? r) : r),
  F = 1024;
class f {
  level = -1;
  byType = { foreground: new Map(), background: new Map() };
  get(r, e) {
    let i = this.byType[e],
      n = YXr();
    if (n !== this.level)
      (this.level = n), this.byType.foreground.clear(), this.byType.background.clear();
    let g = i.get(r);
    if (g === void 0) {
      if (i.size >= F) i.clear();
      (g = G(r, e)), i.set(r, g);
    }
    return g;
  }
}
var M = new f();
function G(r, e) {
  if (r.startsWith("ansi:"))
    switch (r.substring(5)) {
      case "black":
        return e === "foreground" ? Pe.black : Pe.bgBlack;
      case "red":
        return e === "foreground" ? Pe.red : Pe.bgRed;
      case "green":
        return e === "foreground" ? Pe.green : Pe.bgGreen;
      case "yellow":
        return e === "foreground" ? Pe.yellow : Pe.bgYellow;
      case "blue":
        return e === "foreground" ? Pe.blue : Pe.bgBlue;
      case "magenta":
        return e === "foreground" ? Pe.magenta : Pe.bgMagenta;
      case "cyan":
        return e === "foreground" ? Pe.cyan : Pe.bgCyan;
      case "white":
        return e === "foreground" ? Pe.white : Pe.bgWhite;
      case "blackBright":
        return e === "foreground" ? Pe.blackBright : Pe.bgBlackBright;
      case "redBright":
        return e === "foreground" ? Pe.redBright : Pe.bgRedBright;
      case "greenBright":
        return e === "foreground" ? Pe.greenBright : Pe.bgGreenBright;
      case "yellowBright":
        return e === "foreground" ? Pe.yellowBright : Pe.bgYellowBright;
      case "blueBright":
        return e === "foreground" ? Pe.blueBright : Pe.bgBlueBright;
      case "magentaBright":
        return e === "foreground" ? Pe.magentaBright : Pe.bgMagentaBright;
      case "cyanBright":
        return e === "foreground" ? Pe.cyanBright : Pe.bgCyanBright;
      case "whiteBright":
        return e === "foreground" ? Pe.whiteBright : Pe.bgWhiteBright;
    }
  if (r.startsWith("#")) return e === "foreground" ? Pe.hex(r) : Pe.bgHex(r);
  if (r.startsWith("ansi256")) {
    let i = Y.exec(r);
    if (!i) return;
    let n = Number(i[1]);
    return e === "foreground" ? Pe.ansi256(n) : Pe.bgAnsi256(n);
  }
  if (r.startsWith("rgb")) {
    let i = v.exec(r);
    if (!i) return;
    let n = Number(i[1]),
      g = Number(i[2]),
      o = Number(i[3]);
    return e === "foreground" ? Pe.rgb(n, g, o) : Pe.bgRgb(n, g, o);
  }
  return;
}
function qkn(r, e) {
  let i = r;
  if (e.inverse) i = Sue(i);
  if (e.strikethrough) i = Pe.strikethrough(i);
  if (e.underline) i = Pe.underline(i);
  if (e.italic) i = Pe.italic(i);
  if (e.bold) i = Pe.bold(i);
  if (e.dim) i = Pe.dim(i);
  if (
    e.faintInk &&
    e.faintInk === e.color &&
    !e.bold &&
    !e.dim &&
    !e.inverse &&
    c.has(e.color) &&
    (!e.backgroundColor || c.has(e.backgroundColor))
  )
    i = Pe.dim(i);
  if (e.color) i = uot(i, e.color, "foreground");
  if (e.backgroundColor) i = uot(i, e.backgroundColor, "background");
  return i;
}
function o_t(r, e) {
  if (!e) return r;
  return uot(r, e, "foreground");
}
var U = 256;
class B {
  generation = -1;
  level = -1;
  byColor = new Map();
  has(r) {
    let e = Q2e(),
      i = YXr();
    if (e !== this.generation || i !== this.level)
      (this.generation = e), (this.level = i), this.byColor.clear();
    let n = this.byColor.get(r);
    if (n === void 0) {
      if (this.byColor.size >= U) this.byColor.clear();
      (n = i1s(qe(uot(" ", r, "foreground"), " "))), this.byColor.set(r, n);
    }
    return n;
  }
}
var c = new B();
class S {
  byColorAndLevel = new Map();
  sequenceFor(r) {
    let e = `${r}|${YXr()}`,
      i = this.byColorAndLevel.get(e);
    if (i === void 0)
      (i = qe(uot("\x00", r, "background"), "\x00")), this.byColorAndLevel.set(e, i);
    return i;
  }
}
var x = new S();
function a1s(r, e) {
  let i = x.sequenceFor(e);
  if (i === "") return r;
  return (
    i +
    r
      .replaceAll("\x1B[0m", `\x1B[0m${i}`)
      .replaceAll("\x1B[49m", i)
      .replaceAll(
        `
`,
        `
${i}`,
      )
  );
}
function _Re(r) {
  return r.startsWith("light");
}
function yHr(r) {
  return typeof r === "string" && iza.includes(r);
}
function I9n(r) {
  return Object.hasOwn(w, r);
}
function Z5e(r, e) {
  if (!r) return;
  if (
    r.startsWith("rgb(") ||
    r.startsWith("#") ||
    r.startsWith("ansi256(") ||
    r.startsWith("ansi:")
  )
    return r;
  return I9n(r) ? e[r] : void 0;
}
function Ykn(r) {
  return typeof r === "string" && (MAt.includes(r) || r.startsWith("custom:"));
}
var I = {
    autoAccept: "rgb(135,0,255)",
    autoAcceptShimmer: "rgb(208,180,255)",
    skill: "rgb(135,0,255)",
    bashBorder: "rgb(255,0,135)",
    claude: "rgb(215,119,87)",
    claudeShimmer: "rgb(245,149,117)",
    claudeBlue_FOR_SYSTEM_SPINNER: "rgb(87,105,247)",
    claudeBlueShimmer_FOR_SYSTEM_SPINNER: "rgb(117,135,255)",
    permission: "rgb(87,105,247)",
    permissionShimmer: "rgb(137,155,255)",
    planMode: "rgb(0,102,102)",
    ide: "rgb(71,130,200)",
    promptBorder: "rgb(138,138,138)",
    promptBorderShimmer: "rgb(183,183,183)",
    text: "rgb(0,0,0)",
    inverseText: "rgb(255,255,255)",
    inactive: "rgb(102,102,102)",
    inactiveShimmer: "rgb(142,142,142)",
    subtle: "rgb(175,175,175)",
    suggestion: "rgb(87,105,247)",
    remember: "rgb(0,0,255)",
    background: "rgb(0,153,153)",
    success: "rgb(44,122,57)",
    error: "rgb(171,43,63)",
    warning: "rgb(150,108,30)",
    merged: "rgb(135,0,255)",
    warningShimmer: "rgb(200,158,80)",
    diffAdded: "rgb(105,219,124)",
    diffRemoved: "rgb(255,168,180)",
    diffAddedDimmed: "rgb(199,225,203)",
    diffRemovedDimmed: "rgb(253,210,216)",
    diffAddedWord: "rgb(47,157,68)",
    diffRemovedWord: "rgb(209,69,75)",
    red_FOR_SUBAGENTS_ONLY: "rgb(220,38,38)",
    blue_FOR_SUBAGENTS_ONLY: "rgb(106,155,204)",
    green_FOR_SUBAGENTS_ONLY: "rgb(22,163,74)",
    yellow_FOR_SUBAGENTS_ONLY: "rgb(202,138,4)",
    purple_FOR_SUBAGENTS_ONLY: "rgb(130,125,189)",
    orange_FOR_SUBAGENTS_ONLY: "rgb(217,119,87)",
    pink_FOR_SUBAGENTS_ONLY: "rgb(196,102,134)",
    cyan_FOR_SUBAGENTS_ONLY: "rgb(8,145,178)",
    professionalBlue: "rgb(106,155,204)",
    chromeYellow: "rgb(251,188,4)",
    clawd_body: "rgb(215,119,87)",
    clawd_background: "rgb(0,0,0)",
    userMessageBackground: "rgb(240, 240, 240)",
    userMessageBackgroundHover: "rgb(252, 252, 252)",
    composerSidebarBackground: "rgb(245, 245, 245)",
    selectionBg: "rgb(180, 213, 255)",
    bashMessageBackgroundColor: "rgb(250, 245, 250)",
    memoryBackgroundColor: "rgb(230, 245, 250)",
    rate_limit_fill: "rgb(87,105,247)",
    rate_limit_empty: "rgb(213,218,253)",
    fastMode: "rgb(255,106,0)",
    fastModeShimmer: "rgb(255,150,50)",
    effortUltra: "rgb(135,0,255)",
    briefLabelYou: "rgb(37,99,235)",
    briefLabelClaude: "rgb(215,119,87)",
    rainbow_red: "rgb(235,95,87)",
    rainbow_orange: "rgb(245,139,87)",
    rainbow_yellow: "rgb(250,195,95)",
    rainbow_green: "rgb(145,200,130)",
    rainbow_blue: "rgb(130,170,220)",
    rainbow_indigo: "rgb(155,130,200)",
    rainbow_violet: "rgb(200,130,180)",
    rainbow_red_shimmer: "rgb(250,155,147)",
    rainbow_orange_shimmer: "rgb(255,185,137)",
    rainbow_yellow_shimmer: "rgb(255,225,155)",
    rainbow_green_shimmer: "rgb(185,230,180)",
    rainbow_blue_shimmer: "rgb(180,205,240)",
    rainbow_indigo_shimmer: "rgb(195,180,230)",
    rainbow_violet_shimmer: "rgb(230,180,210)",
  },
  W = {
    autoAccept: "ansi:magenta",
    autoAcceptShimmer: "ansi:magentaBright",
    skill: "ansi:magenta",
    bashBorder: "ansi:magenta",
    claude: "ansi:redBright",
    claudeShimmer: "ansi:yellowBright",
    claudeBlue_FOR_SYSTEM_SPINNER: "ansi:blue",
    claudeBlueShimmer_FOR_SYSTEM_SPINNER: "ansi:blueBright",
    permission: "ansi:blue",
    permissionShimmer: "ansi:blueBright",
    planMode: "ansi:cyan",
    ide: "ansi:blueBright",
    promptBorder: "ansi:white",
    promptBorderShimmer: "ansi:whiteBright",
    text: "ansi:black",
    inverseText: "ansi:white",
    inactive: "ansi:blackBright",
    inactiveShimmer: "ansi:white",
    subtle: "ansi:blackBright",
    suggestion: "ansi:blue",
    remember: "ansi:blue",
    background: "ansi:cyan",
    success: "ansi:green",
    error: "ansi:red",
    warning: "ansi:yellow",
    merged: "ansi:magenta",
    warningShimmer: "ansi:yellowBright",
    diffAdded: "ansi:green",
    diffRemoved: "ansi:red",
    diffAddedDimmed: "ansi:green",
    diffRemovedDimmed: "ansi:red",
    diffAddedWord: "ansi:greenBright",
    diffRemovedWord: "ansi:redBright",
    red_FOR_SUBAGENTS_ONLY: "ansi:red",
    blue_FOR_SUBAGENTS_ONLY: "ansi:blue",
    green_FOR_SUBAGENTS_ONLY: "ansi:green",
    yellow_FOR_SUBAGENTS_ONLY: "ansi:yellow",
    purple_FOR_SUBAGENTS_ONLY: "ansi:magenta",
    orange_FOR_SUBAGENTS_ONLY: "ansi:redBright",
    pink_FOR_SUBAGENTS_ONLY: "ansi:magentaBright",
    cyan_FOR_SUBAGENTS_ONLY: "ansi:cyan",
    professionalBlue: "ansi:blueBright",
    chromeYellow: "ansi:yellow",
    clawd_body: "ansi:redBright",
    clawd_background: "ansi:black",
    userMessageBackground: "ansi:white",
    userMessageBackgroundHover: "ansi:whiteBright",
    composerSidebarBackground: "ansi:white",
    selectionBg: "ansi:cyan",
    bashMessageBackgroundColor: "ansi:whiteBright",
    memoryBackgroundColor: "ansi:white",
    rate_limit_fill: "ansi:blue",
    rate_limit_empty: "ansi:white",
    fastMode: "ansi:red",
    fastModeShimmer: "ansi:redBright",
    effortUltra: "ansi:magenta",
    briefLabelYou: "ansi:blue",
    briefLabelClaude: "ansi:redBright",
    rainbow_red: "ansi:red",
    rainbow_orange: "ansi:redBright",
    rainbow_yellow: "ansi:yellow",
    rainbow_green: "ansi:green",
    rainbow_blue: "ansi:cyan",
    rainbow_indigo: "ansi:blue",
    rainbow_violet: "ansi:magenta",
    rainbow_red_shimmer: "ansi:redBright",
    rainbow_orange_shimmer: "ansi:yellow",
    rainbow_yellow_shimmer: "ansi:yellowBright",
    rainbow_green_shimmer: "ansi:greenBright",
    rainbow_blue_shimmer: "ansi:cyanBright",
    rainbow_indigo_shimmer: "ansi:blueBright",
    rainbow_violet_shimmer: "ansi:magentaBright",
  },
  P = {
    autoAccept: "ansi:magentaBright",
    autoAcceptShimmer: "ansi:magentaBright",
    skill: "ansi:magentaBright",
    bashBorder: "ansi:magentaBright",
    claude: "ansi:redBright",
    claudeShimmer: "ansi:yellowBright",
    claudeBlue_FOR_SYSTEM_SPINNER: "ansi:blueBright",
    claudeBlueShimmer_FOR_SYSTEM_SPINNER: "ansi:blueBright",
    permission: "ansi:blueBright",
    permissionShimmer: "ansi:blueBright",
    planMode: "ansi:cyanBright",
    ide: "ansi:blue",
    promptBorder: "ansi:white",
    promptBorderShimmer: "ansi:whiteBright",
    text: "ansi:whiteBright",
    inverseText: "ansi:black",
    inactive: "ansi:white",
    inactiveShimmer: "ansi:whiteBright",
    subtle: "ansi:white",
    suggestion: "ansi:blueBright",
    remember: "ansi:blueBright",
    background: "ansi:cyanBright",
    success: "ansi:greenBright",
    error: "ansi:redBright",
    warning: "ansi:yellowBright",
    merged: "ansi:magentaBright",
    warningShimmer: "ansi:yellowBright",
    diffAdded: "ansi:green",
    diffRemoved: "ansi:red",
    diffAddedDimmed: "ansi:green",
    diffRemovedDimmed: "ansi:red",
    diffAddedWord: "ansi:greenBright",
    diffRemovedWord: "ansi:redBright",
    red_FOR_SUBAGENTS_ONLY: "ansi:redBright",
    blue_FOR_SUBAGENTS_ONLY: "ansi:blueBright",
    green_FOR_SUBAGENTS_ONLY: "ansi:greenBright",
    yellow_FOR_SUBAGENTS_ONLY: "ansi:yellowBright",
    purple_FOR_SUBAGENTS_ONLY: "ansi:magentaBright",
    orange_FOR_SUBAGENTS_ONLY: "ansi:redBright",
    pink_FOR_SUBAGENTS_ONLY: "ansi:magentaBright",
    cyan_FOR_SUBAGENTS_ONLY: "ansi:cyanBright",
    professionalBlue: "rgb(106,155,204)",
    chromeYellow: "ansi:yellowBright",
    clawd_body: "ansi:redBright",
    clawd_background: "ansi:black",
    userMessageBackground: "ansi:blackBright",
    userMessageBackgroundHover: "ansi:black",
    composerSidebarBackground: "ansi:blackBright",
    selectionBg: "ansi:blue",
    bashMessageBackgroundColor: "ansi:black",
    memoryBackgroundColor: "ansi:blackBright",
    rate_limit_fill: "ansi:yellow",
    rate_limit_empty: "ansi:blackBright",
    fastMode: "ansi:redBright",
    fastModeShimmer: "ansi:redBright",
    effortUltra: "ansi:magentaBright",
    briefLabelYou: "ansi:whiteBright",
    briefLabelClaude: "ansi:redBright",
    rainbow_red: "ansi:red",
    rainbow_orange: "ansi:redBright",
    rainbow_yellow: "ansi:yellow",
    rainbow_green: "ansi:green",
    rainbow_blue: "ansi:cyan",
    rainbow_indigo: "ansi:blue",
    rainbow_violet: "ansi:magenta",
    rainbow_red_shimmer: "ansi:redBright",
    rainbow_orange_shimmer: "ansi:yellow",
    rainbow_yellow_shimmer: "ansi:yellowBright",
    rainbow_green_shimmer: "ansi:greenBright",
    rainbow_blue_shimmer: "ansi:cyanBright",
    rainbow_indigo_shimmer: "ansi:blueBright",
    rainbow_violet_shimmer: "ansi:magentaBright",
  },
  D = {
    autoAccept: "rgb(135,0,255)",
    autoAcceptShimmer: "rgb(208,180,255)",
    skill: "rgb(135,0,255)",
    bashBorder: "rgb(0,102,204)",
    claude: "rgb(255,153,51)",
    claudeShimmer: "rgb(255,183,101)",
    claudeBlue_FOR_SYSTEM_SPINNER: "rgb(51,102,255)",
    claudeBlueShimmer_FOR_SYSTEM_SPINNER: "rgb(101,152,255)",
    permission: "rgb(51,102,255)",
    permissionShimmer: "rgb(101,152,255)",
    planMode: "rgb(51,102,102)",
    ide: "rgb(71,130,200)",
    promptBorder: "rgb(138,138,138)",
    promptBorderShimmer: "rgb(183,183,183)",
    text: "rgb(0,0,0)",
    inverseText: "rgb(255,255,255)",
    inactive: "rgb(102,102,102)",
    inactiveShimmer: "rgb(142,142,142)",
    subtle: "rgb(175,175,175)",
    suggestion: "rgb(51,102,255)",
    remember: "rgb(51,102,255)",
    background: "rgb(0,153,153)",
    success: "rgb(0,102,153)",
    error: "rgb(204,0,0)",
    warning: "rgb(255,153,0)",
    merged: "rgb(135,0,255)",
    warningShimmer: "rgb(255,183,50)",
    diffAdded: "rgb(153,204,255)",
    diffRemoved: "rgb(255,204,204)",
    diffAddedDimmed: "rgb(209,231,253)",
    diffRemovedDimmed: "rgb(255,233,233)",
    diffAddedWord: "rgb(51,102,204)",
    diffRemovedWord: "rgb(153,51,51)",
    red_FOR_SUBAGENTS_ONLY: "rgb(204,0,0)",
    blue_FOR_SUBAGENTS_ONLY: "rgb(0,102,204)",
    green_FOR_SUBAGENTS_ONLY: "rgb(0,204,0)",
    yellow_FOR_SUBAGENTS_ONLY: "rgb(255,204,0)",
    purple_FOR_SUBAGENTS_ONLY: "rgb(128,0,128)",
    orange_FOR_SUBAGENTS_ONLY: "rgb(255,128,0)",
    pink_FOR_SUBAGENTS_ONLY: "rgb(255,102,178)",
    cyan_FOR_SUBAGENTS_ONLY: "rgb(0,178,178)",
    professionalBlue: "rgb(106,155,204)",
    chromeYellow: "rgb(251,188,4)",
    clawd_body: "rgb(215,119,87)",
    clawd_background: "rgb(0,0,0)",
    userMessageBackground: "rgb(220, 220, 220)",
    userMessageBackgroundHover: "rgb(232, 232, 232)",
    composerSidebarBackground: "rgb(235, 235, 235)",
    selectionBg: "rgb(180, 213, 255)",
    bashMessageBackgroundColor: "rgb(250, 245, 250)",
    memoryBackgroundColor: "rgb(230, 245, 250)",
    rate_limit_fill: "rgb(51,102,255)",
    rate_limit_empty: "rgb(204,217,255)",
    fastMode: "rgb(255,106,0)",
    fastModeShimmer: "rgb(255,150,50)",
    effortUltra: "rgb(135,0,255)",
    briefLabelYou: "rgb(37,99,235)",
    briefLabelClaude: "rgb(255,153,51)",
    rainbow_red: "rgb(235,95,87)",
    rainbow_orange: "rgb(245,139,87)",
    rainbow_yellow: "rgb(250,195,95)",
    rainbow_green: "rgb(145,200,130)",
    rainbow_blue: "rgb(130,170,220)",
    rainbow_indigo: "rgb(155,130,200)",
    rainbow_violet: "rgb(200,130,180)",
    rainbow_red_shimmer: "rgb(250,155,147)",
    rainbow_orange_shimmer: "rgb(255,185,137)",
    rainbow_yellow_shimmer: "rgb(255,225,155)",
    rainbow_green_shimmer: "rgb(185,230,180)",
    rainbow_blue_shimmer: "rgb(180,205,240)",
    rainbow_indigo_shimmer: "rgb(195,180,230)",
    rainbow_violet_shimmer: "rgb(230,180,210)",
  },
  w = {
    autoAccept: "rgb(175,135,255)",
    autoAcceptShimmer: "rgb(208,180,255)",
    skill: "rgb(175,135,255)",
    bashBorder: "rgb(253,93,177)",
    claude: "rgb(215,119,87)",
    claudeShimmer: "rgb(235,159,127)",
    claudeBlue_FOR_SYSTEM_SPINNER: "rgb(147,165,255)",
    claudeBlueShimmer_FOR_SYSTEM_SPINNER: "rgb(177,195,255)",
    permission: "rgb(177,185,249)",
    permissionShimmer: "rgb(207,215,255)",
    planMode: "rgb(72,150,140)",
    ide: "rgb(71,130,200)",
    promptBorder: "rgb(136,136,136)",
    promptBorderShimmer: "rgb(166,166,166)",
    text: "rgb(255,255,255)",
    inverseText: "rgb(0,0,0)",
    inactive: "rgb(153,153,153)",
    inactiveShimmer: "rgb(193,193,193)",
    subtle: "rgb(80,80,80)",
    suggestion: "rgb(177,185,249)",
    remember: "rgb(177,185,249)",
    background: "rgb(0,204,204)",
    success: "rgb(78,186,101)",
    error: "rgb(255,107,128)",
    warning: "rgb(255,193,7)",
    merged: "rgb(175,135,255)",
    warningShimmer: "rgb(255,223,57)",
    diffAdded: "rgb(34,92,43)",
    diffRemoved: "rgb(122,41,54)",
    diffAddedDimmed: "rgb(71,88,74)",
    diffRemovedDimmed: "rgb(105,72,77)",
    diffAddedWord: "rgb(56,166,96)",
    diffRemovedWord: "rgb(179,89,107)",
    red_FOR_SUBAGENTS_ONLY: "rgb(220,38,38)",
    blue_FOR_SUBAGENTS_ONLY: "rgb(106,155,204)",
    green_FOR_SUBAGENTS_ONLY: "rgb(22,163,74)",
    yellow_FOR_SUBAGENTS_ONLY: "rgb(202,138,4)",
    purple_FOR_SUBAGENTS_ONLY: "rgb(130,125,189)",
    orange_FOR_SUBAGENTS_ONLY: "rgb(217,119,87)",
    pink_FOR_SUBAGENTS_ONLY: "rgb(196,102,134)",
    cyan_FOR_SUBAGENTS_ONLY: "rgb(8,145,178)",
    professionalBlue: "rgb(106,155,204)",
    chromeYellow: "rgb(251,188,4)",
    clawd_body: "rgb(215,119,87)",
    clawd_background: "rgb(0,0,0)",
    userMessageBackground: "rgb(55, 55, 55)",
    userMessageBackgroundHover: "rgb(70, 70, 70)",
    composerSidebarBackground: "rgb(38, 38, 38)",
    selectionBg: "rgb(38, 79, 120)",
    bashMessageBackgroundColor: "rgb(65, 60, 65)",
    memoryBackgroundColor: "rgb(55, 65, 70)",
    rate_limit_fill: "rgb(177,185,249)",
    rate_limit_empty: "rgb(80,83,112)",
    fastMode: "rgb(255,120,20)",
    fastModeShimmer: "rgb(255,165,70)",
    effortUltra: "rgb(175,135,255)",
    briefLabelYou: "rgb(122,180,232)",
    briefLabelClaude: "rgb(215,119,87)",
    rainbow_red: "rgb(235,95,87)",
    rainbow_orange: "rgb(245,139,87)",
    rainbow_yellow: "rgb(250,195,95)",
    rainbow_green: "rgb(145,200,130)",
    rainbow_blue: "rgb(130,170,220)",
    rainbow_indigo: "rgb(155,130,200)",
    rainbow_violet: "rgb(200,130,180)",
    rainbow_red_shimmer: "rgb(250,155,147)",
    rainbow_orange_shimmer: "rgb(255,185,137)",
    rainbow_yellow_shimmer: "rgb(255,225,155)",
    rainbow_green_shimmer: "rgb(185,230,180)",
    rainbow_blue_shimmer: "rgb(180,205,240)",
    rainbow_indigo_shimmer: "rgb(195,180,230)",
    rainbow_violet_shimmer: "rgb(230,180,210)",
  },
  H = {
    autoAccept: "rgb(175,135,255)",
    autoAcceptShimmer: "rgb(208,180,255)",
    skill: "rgb(175,135,255)",
    bashBorder: "rgb(51,153,255)",
    claude: "rgb(255,153,51)",
    claudeShimmer: "rgb(255,183,101)",
    claudeBlue_FOR_SYSTEM_SPINNER: "rgb(153,204,255)",
    claudeBlueShimmer_FOR_SYSTEM_SPINNER: "rgb(183,224,255)",
    permission: "rgb(153,204,255)",
    permissionShimmer: "rgb(183,224,255)",
    planMode: "rgb(102,153,153)",
    ide: "rgb(71,130,200)",
    promptBorder: "rgb(136,136,136)",
    promptBorderShimmer: "rgb(166,166,166)",
    text: "rgb(255,255,255)",
    inverseText: "rgb(0,0,0)",
    inactive: "rgb(153,153,153)",
    inactiveShimmer: "rgb(193,193,193)",
    subtle: "rgb(80,80,80)",
    suggestion: "rgb(153,204,255)",
    remember: "rgb(153,204,255)",
    background: "rgb(0,204,204)",
    success: "rgb(51,153,255)",
    error: "rgb(255,102,102)",
    warning: "rgb(255,204,0)",
    merged: "rgb(175,135,255)",
    warningShimmer: "rgb(255,234,50)",
    diffAdded: "rgb(0,68,102)",
    diffRemoved: "rgb(102,0,0)",
    diffAddedDimmed: "rgb(62,81,91)",
    diffRemovedDimmed: "rgb(62,44,44)",
    diffAddedWord: "rgb(0,119,179)",
    diffRemovedWord: "rgb(179,0,0)",
    red_FOR_SUBAGENTS_ONLY: "rgb(255,102,102)",
    blue_FOR_SUBAGENTS_ONLY: "rgb(102,178,255)",
    green_FOR_SUBAGENTS_ONLY: "rgb(102,255,102)",
    yellow_FOR_SUBAGENTS_ONLY: "rgb(255,255,102)",
    purple_FOR_SUBAGENTS_ONLY: "rgb(178,102,255)",
    orange_FOR_SUBAGENTS_ONLY: "rgb(255,178,102)",
    pink_FOR_SUBAGENTS_ONLY: "rgb(255,153,204)",
    cyan_FOR_SUBAGENTS_ONLY: "rgb(102,204,204)",
    professionalBlue: "rgb(106,155,204)",
    chromeYellow: "rgb(251,188,4)",
    clawd_body: "rgb(215,119,87)",
    clawd_background: "rgb(0,0,0)",
    userMessageBackground: "rgb(55, 55, 55)",
    userMessageBackgroundHover: "rgb(70, 70, 70)",
    composerSidebarBackground: "rgb(38, 38, 38)",
    selectionBg: "rgb(38, 79, 120)",
    bashMessageBackgroundColor: "rgb(65, 60, 65)",
    memoryBackgroundColor: "rgb(55, 65, 70)",
    rate_limit_fill: "rgb(153,204,255)",
    rate_limit_empty: "rgb(69,92,115)",
    fastMode: "rgb(255,120,20)",
    fastModeShimmer: "rgb(255,165,70)",
    effortUltra: "rgb(175,135,255)",
    briefLabelYou: "rgb(122,180,232)",
    briefLabelClaude: "rgb(255,153,51)",
    rainbow_red: "rgb(235,95,87)",
    rainbow_orange: "rgb(245,139,87)",
    rainbow_yellow: "rgb(250,195,95)",
    rainbow_green: "rgb(145,200,130)",
    rainbow_blue: "rgb(130,170,220)",
    rainbow_indigo: "rgb(155,130,200)",
    rainbow_violet: "rgb(200,130,180)",
    rainbow_red_shimmer: "rgb(250,155,147)",
    rainbow_orange_shimmer: "rgb(255,185,137)",
    rainbow_yellow_shimmer: "rgb(255,225,155)",
    rainbow_green_shimmer: "rgb(185,230,180)",
    rainbow_blue_shimmer: "rgb(180,205,240)",
    rainbow_indigo_shimmer: "rgb(195,180,230)",
    rainbow_violet_shimmer: "rgb(230,180,210)",
  };
function tse(r) {
  switch (r) {
    case "light":
      return I;
    case "light-ansi":
      return W;
    case "dark-ansi":
      return P;
    case "light-daltonized":
      return D;
    case "dark-daltonized":
      return H;
    default:
      return w;
  }
}
function Xwe(r) {
  if (typeof r !== "string") return !1;
  if (/^rgb\(\s?\d{1,3},\s?\d{1,3},\s?\d{1,3}\s?\)$/.test(r)) return !0;
  if (/^#[0-9a-fA-F]{6}$/.test(r) || /^#[0-9a-fA-F]{3}$/.test(r)) return !0;
  if (/^ansi256\(\d{1,3}\)$/.test(r)) return !0;
  if (r.startsWith("ansi:")) return u.has(r.slice(5));
  return !1;
}
function GNo(r, e) {
  if (!e) return r;
  let i = { ...r };
  for (let [n, g] of Object.entries(e)) if (Object.hasOwn(r, n) && Xwe(g)) i[n] = g;
  return i;
}
var q = s.terminal === "Apple_Terminal" ? new qXr({ level: 2 }) : Pe;
function l1s(r) {
  let e = r.match(/rgb\(\s?(\d+),\s?(\d+),\s?(\d+)\s?\)/);
  if (e) {
    let g = parseInt(e[1], 10),
      o = parseInt(e[2], 10),
      a = parseInt(e[3], 10),
      t = q.rgb(g, o, a)("X");
    return t.slice(0, t.indexOf("X"));
  }
  if (Pe.level === 0) return "";
  let i = uot("X", r, "foreground"),
    n = i.indexOf("X");
  return n > 0 ? i.slice(0, n) : "\x1B[35m";
}
export { i1s, BBl, jBl, uot, qkn, o_t, a1s, _Re, yHr, I9n, Z5e, Ykn, tse, Xwe, GNo, l1s };
