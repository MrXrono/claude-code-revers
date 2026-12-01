// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { X_e } from "/$bunfs/root/chunk-cvwep0y9.js";
import { vg } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { um } from "/$bunfs/root/chunk-xzkd689e.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { aMa, U8o } from "/$bunfs/root/chunk-4011cz61.js";
import { dIt } from "/$bunfs/root/chunk-dsq13ze4.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var a = "office_device.uploaded_files",
  f = 2700000,
  u = /^wd_[0-9a-hjkmnp-tv-z]{26}$/;
function d(e) {
  return e.split("/").every((n) => dIt(n) && n.trim() !== "") && vg(um(e)) === e;
}
function l({ root: e, path: n }) {
  return typeof e === "string" &&
    u.test(e) &&
    typeof n === "string" &&
    `${U8o}${e}/${n}`.length <= 1024 &&
    d(n)
    ? { root: e, path: n }
    : void 0;
}
function s(e) {
  return typeof e === "number" && Number.isSafeInteger(e) && e >= 0;
}
function m(e) {
  return (
    k(e) &&
    typeof e.path === "string" &&
    e.path.length <= 255 &&
    d(e.path) &&
    typeof e.file_uuid === "string" &&
    X_e(e.file_uuid) &&
    s(e.size) &&
    typeof e.sha256 === "string" &&
    /^[0-9a-f]{64}$/.test(e.sha256)
  );
}
function c({ companion_files: e }) {
  return Array.isArray(e) && e.length > 0 && e.length <= 16 && e.every(m)
    ? e.map(({ path: n, file_uuid: o, size: t, sha256: i }) => ({
        path: n,
        file_uuid: o,
        size: t,
        sha256: i,
      }))
    : void 0;
}
function _(e) {
  if (!k(e)) return;
  let { ref: n, file_uuid: o, name: t, size: i, is_image: r } = e;
  return e.ok === !0 &&
    typeof n === "string" &&
    aMa.test(n) &&
    typeof o === "string" &&
    X_e(o) &&
    typeof t === "string" &&
    dIt(t) &&
    !/^\s*$|^\.{1,2}$/.test(um(t)) &&
    s(i) &&
    typeof r === "boolean"
    ? { ref: n, file_uuid: o, name: t, size: i, is_image: r, place: l(e), companion_files: c(e) }
    : void 0;
}
class p {
  #o = () => {
    return;
  };
  #e = () => {};
  #n = new Map();
  bind(e, n) {
    (this.#o = e), (this.#e = n);
  }
  reportsOn(e) {
    return e.mcpInfo?.listedAsDeliveringFiles === !0 && e.mcpInfo.serverName === this.#o();
  }
  keep(e, n) {
    if (this.reportsOn(e)) {
      this.#e(this.#t(n));
      return;
    }
    this.#e(e.mcpInfo?.serverName === Wn && this.#o() === void 0 ? "no_bridge" : "not_the_bridge");
  }
  keepFromAnswer(e) {
    this.#e(this.#t(e));
  }
  #t(e) {
    if (e === void 0) return "no_report";
    if (!k(e) || e.v !== 1 || !Array.isArray(e.files)) return "report_unreadable";
    let n = "none_uploaded";
    for (let o of e.files) {
      let t = _(o);
      if (t !== void 0) {
        this.#n.set(t.ref, { file: t, at: Date.now() });
        let i = t.place === void 0 && k(o) && (o.root !== void 0 || o.path !== void 0),
          r =
            t.companion_files === void 0 &&
            k(o) &&
            o.companion_files !== void 0 &&
            !(Array.isArray(o.companion_files) && o.companion_files.length === 0);
        if (n === "none_uploaded" || n === "kept")
          n = i ? "place_dropped" : r ? "companions_dropped" : "kept";
      } else if (k(o) && typeof o.ref === "string")
        this.#n.delete(o.ref), (n = o.ok === !1 ? n : "entry_unreadable");
      else n = "entry_unreadable";
    }
    return n;
  }
  fresh(e) {
    let n = this.#n.get(e);
    if (n !== void 0 && Date.now() - n.at >= f) {
      this.#n.delete(e);
      return;
    }
    return n?.file;
  }
}
var vvs = new Ue(() => new p());
function szd(e, n, o) {
  vvs.peek(e)?.keep(n, o?._meta?.[a]);
}
export { vvs, szd };
