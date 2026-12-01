// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ioe } from "/$bunfs/root/chunk-0y35wvft.js";
var pJe = [
    "claude-3-5-haiku",
    "claude-3-5-sonnet",
    "claude-3-7-sonnet",
    "claude-fable-5",
    "claude-fable-5-1",
    "claude-fable-5-2",
    "claude-haiku-4-5",
    "claude-haiku-5-5",
    "claude-mythos-5",
    "claude-mythos-5-1",
    "claude-mythos-5-2",
    "claude-opus-4-0",
    "claude-opus-4-1",
    "claude-opus-4-5",
    "claude-opus-4-6",
    "claude-opus-4-7",
    "claude-opus-4-8",
    "claude-opus-5",
    "claude-opus-5-5",
    "claude-sonnet-4-0",
    "claude-sonnet-4-5",
    "claude-sonnet-4-6",
    "claude-sonnet-5",
    "claude-sonnet-5-5",
  ],
  v_e = [
    "sonnet",
    "opus",
    "haiku",
    "fable",
    "best",
    "sonnet[1m]",
    "opus[1m]",
    "fable[1m]",
    "opusplan",
  ],
  gfe = ["sonnet", "opus", "haiku", "fable"];
var Ran = "claude-mythos-preview";
function Gv(e) {
  return v_e.includes(e);
}
function yUe(e) {
  if (Gv(e)) return !0;
  let r = Kt(e);
  return r !== e && Kt(r) === r && Gv(r);
}
function Kt(e) {
  return e.replace(/\[1m\]$/i, "");
}
function _M(e, r) {
  return Kt(e).toLowerCase() === Kt(r).toLowerCase();
}
function Do(e) {
  return e.replace(/\[(1|2)m\]/gi, "");
}
function iC(e) {
  return !1;
}
function IH(e) {
  return iC(e) ? "claude-opus-5-5" : e;
}
function eb(e) {
  return gfe.includes(e);
}
function cc(e) {
  let r = e.trim().toLowerCase();
  if (r === "" || /\s/.test(r)) return null;
  r = r.replace(/\[[12]m\]$/, "");
  let s = r.lastIndexOf("/");
  if (s !== -1) r = r.slice(s + 1);
  let t = /^(?:([a-z-]+)\.)?anthropic\.(claude-.*)$/.exec(r);
  if (t) {
    let [, i, l = ""] = t;
    if (i !== void 0 && !Ioe.includes(i)) return null;
    r = l;
  }
  let n = c(r);
  if (!n) return null;
  let o = r.slice(n.base.length);
  if (o !== "" && !/^[-@]/.test(o)) return null;
  let a = {
    family: n.family,
    major: n.major,
    legacyVersionFirst: n.legacyVersionFirst,
    base: n.base,
  };
  if (n.minor !== void 0) a.minor = n.minor;
  if (!xza(o)) a.trailer = o;
  else {
    let i = /(?:-v\d+@|[-@])(\d{8})/.exec(o)?.[1];
    if (i !== void 0) a.date = i;
  }
  return a;
}
function Mer(e) {
  return e.replace(/(claude-(?:[a-z]+-)?\d{1,2})\.(?=\d)/g, "$1-");
}
function xza(e) {
  return /^(?:-fast|-latest)?(?:-v\d{1,3}@\d{8}|[-@]\d{8})?(?:-v\d{1,3}(?::\d{1,3})?)?$/.test(e);
}
function u(e) {
  return ["experimental", "internal", "prefixlock", "preview", "prod", "snapshot", "test"].includes(
    e,
  );
}
function hxd(e) {
  return (
    /^[a-z]{1,24}((?:-[a-z0-9]{1,16}){1,6})(?:\[[12]m\])?$/.exec(e)?.[1]?.split("-").some(u) === !0
  );
}
function gxd(e) {
  return /-v\d+(?::\d+)?$/.test(e);
}
function yO(e) {
  return e !== null && e.trailer === void 0;
}
function mJe(e, r) {
  return e.major - r.major || (e.minor ?? 0) - (r.minor ?? 0);
}
function CFn(e, r) {
  return e.family === r.family && e.legacyVersionFirst === r.legacyVersionFirst && mJe(e, r) === 0;
}
function eut(e) {
  switch (e) {
    case "haiku":
      return 0;
    case "sonnet":
      return 1;
    case "opus":
      return 2;
    case "fable":
    case "mythos":
      return 3;
    default:
      return;
  }
}
function Der(e, r) {
  if (typeof e !== "string") return !1;
  let s = cc(e),
    t = cc(r);
  if (!yO(s) || !yO(t)) return !1;
  let n = eut(s.family),
    o = eut(t.family);
  if (n === void 0 || o === void 0) return !1;
  return o >= n && mJe(d(t), s) >= 0;
}
function d(e) {
  return (e.family === "fable" || e.family === "mythos") && e.major === 5 && e.minor === 2
    ? { major: 5, minor: 5 }
    : e;
}
function c(e) {
  let r = /^claude-([a-z]+)-(\d{1,2})(?!\d)(?:-(\d{1,2})(?!\d))?/.exec(e);
  if (r) {
    let [t, n = "", o = "", a] = r;
    return {
      family: n,
      major: Number(o),
      minor: a === void 0 ? void 0 : Number(a),
      legacyVersionFirst: !1,
      base: t,
    };
  }
  let s = /^claude-(\d{1,2})(?!\d)(?:-(\d{1,2})(?!\d))?-([a-z]+)/.exec(e);
  if (s) {
    let [t, n = "", o, a = ""] = s;
    return {
      family: a,
      major: Number(n),
      minor: o === void 0 ? void 0 : Number(o),
      legacyVersionFirst: !0,
      base: t,
    };
  }
  return null;
}
export {
  pJe,
  v_e,
  gfe,
  Ran,
  Gv,
  yUe,
  Kt,
  _M,
  Do,
  iC,
  IH,
  eb,
  cc,
  Mer,
  xza,
  hxd,
  gxd,
  yO,
  mJe,
  CFn,
  eut,
  Der,
};
