// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { qWt, YWt } from "/$bunfs/root/chunk-9vsf23pf.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ns } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Js } from "/$bunfs/root/chunk-jcvt2azr.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { SHt, sYl, Ebe, hAn } from "/$bunfs/root/chunk-m1qxtex9.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function iIt(e) {
  return e.replace(SHt, "");
}
var v = /[\u02D1\u0971\u119E\u11A2\u1427\u318D\uA78F]/u,
  T = new RegExp(
    `${/[^\p{L}\p{M}0-9 ._\-()[\]&+,'!@#$%=~\u2026]|\u02CB/u.source}|${v.source}`,
    "gu",
  ),
  D = new RegExp(`${/[^\p{L}\p{M}0-9 .\-()&+,'!\u2026]|\u02CB/u.source}|${v.source}`, "gu");
function w(e) {
  return sYl(e);
}
function Aht(e) {
  return w(Ebe(e))
    .replace(qWt, "'")
    .replace(D, "-")
    .replace(YWt, "")
    .replace(/\bwww\./giu, "www-");
}
function S(e) {
  return b(hAn(e));
}
function b(e) {
  return w(e.replaceAll("`", "'").replace(T, "-").replace(YWt, ""));
}
function iTr(e) {
  return e.replace(qWt, "'").replace(YWt, "");
}
function U1e(e) {
  return w(iTr(S(e)));
}
function zEl(e) {
  return w(iTr(b(Ff(Ebe(e))))).replace(/\bwww\./giu, "www-");
}
function KEl(e) {
  return hAn(e.name) || "(no name)";
}
var E = 10;
function aTr(e) {
  return e === "" ? "" : `"${e}"`;
}
function ERs(e, l, a) {
  let n = e.filter(
      (o) =>
        o.direction === "fetching" &&
        (o.state === "running" || o.state === "done" || o.state === "kept"),
    ),
    [r] = n;
  if (r === void 0) return;
  let c = C(n.map((o) => a(o.connectorName) || "a connector")),
    f = r.state === "running" ? "will be" : n.length === 1 ? "was" : "were";
  return [
    n.length === 1 ? l(r.fileName) || "The file" : `${n.length} files`,
    ` ${f} saved from `,
    new Intl.ListFormat("en", { type: "conjunction" }).format(c),
    ". Download from apps you trust.",
  ];
}
function k(e, l, a) {
  let [n] = e;
  if (
    n === void 0 ||
    !e.every(
      ({ connectorName: f, direction: o, state: g }) =>
        o === "fetching" && g === "done" && f === n.connectorName,
    )
  )
    return {};
  let r = e.length === 1 ? l(n.fileName) : "",
    c = a(n.connectorName);
  return {
    saved_from: { files: e.length, ...(r !== "" && { file: r }), ...(c !== "" && { app: c }) },
  };
}
function Qji(e, l, a) {
  let n = (r) => l(r).replace(/\bwww\./giu, "www-");
  try {
    let r = [],
      c = e.filter((i) => i.direction === "fetching" && i.state === "done"),
      f = new Set(c.length > E + 1 ? c.slice(E) : []),
      o = e
        .filter((i) => !f.has(i))
        .map(
          (
            {
              connectorName: i,
              direction: L,
              fileName: F,
              fileIndex: x,
              fileCount: m,
              groupedFiles: h,
              savedAs: p,
              state: u,
            },
            O,
          ) => {
            let N = n(F),
              d = `${N === "" ? "the file" : `"${N}"`}${m > 1 ? ` (${x} of ${m})` : ""}`;
            if (L === "sending") {
              let _ = a(i);
              return `sent ${d} to ${_ === "" ? "the connector" : `"${_}"`}`;
            }
            let s = p === void 0 ? void 0 : jr(p),
              y =
                s === void 0
                  ? "Part or all of the file may have been left behind."
                  : `Part or all of the file may remain at ${s}.`;
            if (u === "done") {
              if (p !== void 0 && s !== void 0) r.push({ line: O, path: p, shown: s });
              return `saved ${d}${s === void 0 ? "" : ` to ${s}`}`;
            }
            if (u === "kept")
              return `kept ${d} under a temporary name${s === void 0 ? "" : ` at ${s}`}`;
            if (typeof u === "string")
              return `stopped downloading ${d}. ${u === "stopped-maybe-saved" ? y : "The file was not saved."}`;
            return `${h === void 0 ? `${d} was` : `${h}${h < m ? ` of the ${m}` : ""} files were`} not downloaded${u.refused === "" ? "" : `: ${u.refused}`}.${u.leftBehind ? ` ${y}` : ""}`;
          },
        );
    if (f.size > 0) o.push(`saved ${f.size} more files`);
    let g = ERs(
      e,
      (i) => aTr(n(i)),
      (i) => aTr(a(i)),
    );
    if (g !== void 0) o.push(g.join(""));
    if (o.length > 0)
      Js({
        type: "system",
        subtype: "informational",
        content: o.map(Ns).join(`
`),
        level: "notice",
        tag: "connector_files",
        ...(r.length > 0 && { saved_files: r }),
        ...k(e, n, a),
      });
  } catch (r) {
    t(`connector files notice failed: ${r}`, { level: "error" });
  }
}
export { iIt, Aht, iTr, U1e, zEl, KEl, aTr, ERs, Qji };
