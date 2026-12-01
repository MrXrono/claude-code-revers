// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { anr, qqa, Jqa, Qqa, _u, ET, Zqa, api, WJe, ppi } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, q, G6 } from "/$bunfs/root/chunk-xjthbgqx.js";
import { hl } from "/$bunfs/root/chunk-8e8ebty4.js";
import { BUe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, Ao, xfe, GD, ifi, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Qn } from "/$bunfs/root/chunk-65c7tjb8.js";
import { by, hA, J_e } from "/$bunfs/root/chunk-4ja1j94k.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f0 } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Cs } from "/$bunfs/root/chunk-j85bstts.js";
import { cs } from "/$bunfs/root/chunk-qfz87zr9.js";
import { oct } from "/$bunfs/root/chunk-y3ygk339.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { HQo, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Yid } from "/$bunfs/root/chunk-awh06bvs.js";
import { VAd, jm, QR } from "/$bunfs/root/chunk-92yg74mg.js";
import { kfe, Bz } from "/$bunfs/root/chunk-7jg200t7.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { basename as E, isAbsolute as h } from "path";
var nen = "apply-project-settings",
  qid = "Review and accept settings changes for cloud sessions that use this computer";
function f9s(e = process.argv) {
  return e[2] === "apply-project-settings";
}
import { createHash as S } from "crypto";
function p9s(e, r) {
  return `${S("sha256").update(r).digest("hex")}:${e}`;
}
function T6r(e) {
  return y(e).replace(
    /[\u007f-\u009f]/g,
    (r) => "\\u" + r.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0"),
  );
}
function m9s(e) {
  try {
    let r = e.trim(),
      g = r.startsWith("{") && r.endsWith("}"),
      c;
    if (g) {
      let o = tt(r);
      if (!o) return Qn("Error: Invalid JSON provided to --settings");
      let i = T6r(o);
      (c = oct("claude-settings", ".json", { contentHash: i })), Jqa(i);
    } else {
      let o = e,
        i = e,
        f;
      try {
        if (QR(e)) (o = Ao(re(), e).resolvedPath), (i = o);
        else {
          let n = GD(re(), e);
          (o = n.resolvedPath), (i = v(n.linksResolvedPath ?? n.resolvedPath));
        }
        f = Bz(o, jm);
      } catch (n) {
        if (ifi(n)) return Qn(`Error: Cannot use settings file ${e}: ${d(n)}`);
        if (q(n)) return Qn(`Error: Settings file not found: ${o}`);
        if (b(n) === "ERR_FILE_TOO_LARGE")
          return Qn(`Error: Settings file exceeds the ${jm / 1048576}MiB limit: ${o}`);
        if (kfe(n) || G6(n)) return Qn(`Error: Cannot use settings file (${d(n)}): ${o}`);
        throw n;
      }
      let a = s.CLAUDE_CODE_BRIDGE_SETTINGS_BINDING,
        l = a?.slice(a.indexOf(":") + 1) ?? "",
        u = E(s.CLAUDE_JOB_DIR ?? ""),
        p =
          s.CLAUDE_CODE_SESSION_KIND === "bg" && /^[0-9a-f]{8}$/.test(u)
            ? `Run \`claude respawn ${u}\` in a terminal`
            : "Restart `claude remote-control`";
      if (a !== void 0 && !(/^[0-9a-f]{64}:/.test(a) && h(l)))
        return Qn(
          `Error: The settings file ${e} can't be checked, because what Remote Control recorded of it is damaged, so this session did not start. ${p} to use it as it is now.`,
        );
      if ((e === l || i === l) && p9s(i, f) !== a)
        return Qn(
          `Error: The settings file ${e} has changed since Remote Control started, so this session did not start. ${p} to use it as it is now.`,
        );
      (c = i), Qqa(f);
    }
    qqa(c), Bo();
  } catch (r) {
    if (r instanceof Error) t(`Error processing --settings: ${d(r)}`, { level: "error" });
    return Qn(`Error processing settings: ${d(r)}`);
  }
}
function h9s(e) {
  let r = tt(e.trim(), !1);
  if (!k(r)) {
    t("--managed-settings ignored: invalid JSON object", { level: "warn" }), api(!0);
    return;
  }
  let { document: g, inForce: c, refusal: o } = VAd(r, J_e);
  if (o !== void 0) return Qn(o);
  let { tier: i, organization: f, memberLost: a } = Yid(g);
  if (a) api(!0);
  Zqa(i, f, c), Bo();
}
function m(e) {
  try {
    let r = HQo(e);
    ppi(r), Bo();
  } catch (r) {
    if (r instanceof Error) t(`Invalid --setting-sources flag: ${d(r)}`, { level: "error" });
    return Qn(`Error processing --setting-sources: ${d(r)}`);
  }
}
function jka() {
  let e = performance.now();
  Cs("eagerLoadSettings_start");
  let r = by("--settings");
  if (r) m9s(r);
  let g = by("--managed-settings");
  if (g) h9s(g);
  g9s(), _(), Cs("eagerLoadSettings_end"), cs("settings_load_ms", performance.now() - e, e);
}
function _() {
  let e = by("--fast-mode");
  if (e !== "on" && e !== "off") return;
  ET({ ...(_u() ?? {}), fastMode: e === "on" }), Bo();
}
function g9s() {
  let e = by("--setting-sources");
  if (e !== void 0) m(e);
  if (hA("--restricted") || BUe()) m(""), anr(!0);
  if (f0()) m("");
  if (f9s()) y9s();
}
function y9s() {
  let e = WJe();
  return (ppi(e.filter((r) => !kf.has(r))), Bo(), e.filter((r) => kf.has(r)));
}
function v(e) {
  if (hl(e)) return e;
  try {
    let r = xfe(re(), e);
    return r.toLowerCase() === e.toLowerCase() ? r : e;
  } catch {
    return e;
  }
}
export { nen, qid, f9s, p9s, T6r, m9s, h9s, jka, g9s, y9s };
