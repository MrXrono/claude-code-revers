// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var wWr = (t, e) => !Ni(t.ino) && t.dev === e.dev && t.ino === e.ino;
function WAn() {
  return X("bot_protected_tengu_velvety_gadget", { safe: !0 });
}
async function s(t) {
  if (!WAn()) return At("wslpath", t, { useCwd: !1 });
  let e = await At("/usr/bin/wslpath", t, { useCwd: !1 });
  return e.code === 0 ? e : At("/bin/wslpath", t, { useCwd: !1 });
}
async function a() {
  let t = await re()
    .readFile("/proc/self/mountinfo", { encoding: "utf8" })
    .catch(() => "");
  return WAn() ? t : "";
}
function Sxe(t) {
  let e = t.match(/^([A-Z]):(.*)$/i);
  if (e?.[1] === void 0 || e[2] === void 0) return null;
  return `/mnt/${e[1].toLowerCase()}${e[2].replaceAll("\\", "/")}`;
}
class NHt {
  wslDistroName;
  localPaths = new Map();
  constructor(t) {
    this.wslDistroName = t;
  }
  async toLocalPath(t) {
    if (!t) return t;
    if (this.wslDistroName) {
      let i = t.match(/^\\\\wsl(?:\.localhost|\$)\\([^\\]+)(.*)$/);
      if (i && i[1] !== this.wslDistroName) return t;
    }
    let e = await a(),
      n = this.localPaths.get(t);
    if (n?.mounts === e) return n.path;
    let { stdout: r, code: c } = await s(["-u", t]),
      o = r.trim();
    if (c === 0 && o) {
      if (e && e === (await a())) this.localPaths.set(t, { mounts: e, path: o });
      return o;
    }
    return Sxe(t) ?? t.replaceAll("\\", "/");
  }
  async toIDEPath(t) {
    if (!t) return t;
    let { stdout: e, code: n } = await s(["-w", t]),
      r = e.trim();
    if (n === 0 && r) return r;
    return t;
  }
}
function i8l(t, e) {
  let n = t.match(/^\\\\wsl(?:\.localhost|\$)\\([^\\]+)(.*)$/);
  if (n) return n[1] === e;
  return !0;
}
export { WAn, Sxe, NHt, i8l, wWr };
