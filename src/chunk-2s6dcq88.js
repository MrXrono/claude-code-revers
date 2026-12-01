// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { TM, Xa } from "/$bunfs/root/chunk-09sg9z2y.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { tEe } from "/$bunfs/root/chunk-146dcaqz.js";
import { dze } from "/$bunfs/root/chunk-2h34ry6c.js";
import { cAt } from "/$bunfs/root/chunk-km97xqf9.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var h = ["note", "lang"],
  A = `Note: \`label\` was longer than ${tEe} characters and was cut to that length; only its start was kept. A label is a few words naming the version, not a description of the changes.`,
  _ = {
    key: "prompt",
    note: "Note: `prompt` was ignored. Only a read of the page itself takes it; a file or asset is not summarized.",
  },
  g = {
    key: "limit",
    note: "Note: `limit` was ignored. It does not apply to a listing of files or assets, so this listing was not shortened.",
  },
  b = {
    key: "label",
    note: "Note: `label` was ignored. It names a published version, and an asset upload makes none.",
  },
  E = new Map([
    ["read_file", _],
    ["read_asset", _],
    ["list_files", g],
    ["list_assets", g],
    ["upload_asset", b],
  ]);
function Mhr(e) {
  if (!k(e)) return null;
  let f = h.filter((n) => n in e),
    u = dze(e),
    l = k(u) ? E.get(u.action) : void 0,
    i = l !== void 0 && e[l.key] !== void 0 ? l : void 0,
    s;
  if (i !== b && typeof e.label === "string" && TM(e.label) > tEe) {
    let n = e.label
        .replaceAll(
          `\r
`,
          `
`,
        )
        .trim(),
      m = TM(n) > tEe;
    s = { value: m ? Xa(n, tEe).trimEnd() : n, cut: m };
  }
  let d, p;
  if (e.action === "call_endpoint" && typeof e.body === "string") {
    let n = cAt(tt(e.body, !1)).stripped;
    if (Array.isArray(n)) d = "array";
    else if (n !== null && typeof n === "object") d = "object";
    p = n;
  }
  let a;
  if (e.action === "write_db" && typeof e.data === "string") {
    let n = cAt(tt(e.data, !1)).stripped;
    if (k(n)) a = n;
  }
  let r =
      (e.action === void 0 || e.action === "publish") &&
      Array.isArray(e.files) &&
      e.files.some((n) => typeof n === "string")
        ? e.files.map((n) => (typeof n === "string" ? { path: n } : n))
        : void 0,
    c =
      (e.action === void 0 || e.action === "publish") &&
      Array.isArray(e.edits) &&
      e.edits.length === 0;
  if (
    f.length === 0 &&
    d === void 0 &&
    a === void 0 &&
    r === void 0 &&
    !c &&
    s === void 0 &&
    i === void 0
  )
    return null;
  let t = { ...e },
    o = [];
  for (let n of f) delete t[n], o.push(`legacy_${n}`);
  if (d !== void 0) (t.body = p), o.push(`body_json_string_to_${d}`);
  if (a !== void 0) (t.data = a), o.push("data_json_string_to_object");
  if (r !== void 0) (t.files = r), o.push("files_string_list");
  if (c) delete t.edits, o.push("edits_empty");
  if (s !== void 0) (t.label = s.value), o.push(s.cut ? "label_clamped" : "label_trimmed");
  if (i !== void 0) delete t[i.key], o.push(`${i.key}_unread`);
  let y = i?.note ?? (s?.cut ? A : void 0);
  return { input: t, shapeClass: o.join("+"), ...(y !== void 0 && { resultNote: y }) };
}
export { Mhr };
