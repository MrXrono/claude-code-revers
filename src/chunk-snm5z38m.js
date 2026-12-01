// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { BCt } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Hf } from "/$bunfs/root/chunk-09sg9z2y.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Yi } from "/$bunfs/root/chunk-16659z4r.js";
import { _V, m_e, Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { Tm } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { G0e } from "/$bunfs/root/chunk-g2q6t19a.js";
import { mgn } from "/$bunfs/root/chunk-pettn1vc.js";
import { uAr, V1e, Iht, hyn } from "/$bunfs/root/chunk-dv2z4mbg.js";
import { wrr, vdn } from "/$bunfs/root/chunk-jm1y1n38.js";
import { OUn, IUn, prr, mrr } from "/$bunfs/root/chunk-dvmg281m.js";
import { iEn } from "/$bunfs/root/chunk-nmxv13n0.js";
import { _4 } from "/$bunfs/root/chunk-afpj92cd.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { xk } from "/$bunfs/root/chunk-c2tms4qc.js";
import { constants as A } from "fs";
import { lstat as v, open as H, realpath as U, unlink as W } from "fs/promises";
import { posix as R } from "path";
var j = 3000,
  Srr = 134217728,
  z = new Set([
    "csv",
    "docx",
    "jsonl",
    "log",
    "md",
    "ndjson",
    "ods",
    "odt",
    "parquet",
    "pdf",
    "pptx",
    "rtf",
    "tsv",
    "txt",
    "xls",
    "xlsm",
    "xlsx",
    "zip",
  ]),
  k = new Set([
    "cmakecache.txt",
    "cmakelists.txt",
    "conanfile.txt",
    "constraints.txt",
    "requirements.txt",
  ]),
  X = /^test.*\.txt$/;
function lds(e) {
  if (e.includes(R.sep)) return "has_directory";
  if (Buffer.byteLength(e) > uAr) return "too_long";
  if (!Hf(e)) return "odd_spelling";
  let d = V1e(e);
  if (d !== void 0) return d;
  let o = Aa(e),
    f = o.lastIndexOf(".");
  if (f <= 0) return "no_suffix";
  if (!z.has(o.slice(f + 1))) return "not_data";
  return k.has(o) || X.test(o) ? "project_file" : void 0;
}
async function K(e, { fileUuid: d, name: o }, f) {
  let r = await Iht(e, o);
  if (r !== void 0)
    return { outcome: r.outcome === "refused_name" ? `refused_${r.refusal}` : r.outcome, bytes: 0 };
  let t = mgn(d, void 0);
  if (t === void 0) return { outcome: "source_missing", bytes: 0 };
  if (t.size > f) return { outcome: "over_byte_budget", bytes: 0 };
  let i = await G0e(t.path, t.size);
  if (i === null) return { outcome: "source_unreadable", bytes: 0 };
  if (Qe(i) !== t.sha256) return { outcome: "source_changed", bytes: 0 };
  let u = await dds(e, o, i, void 0);
  if (u.outcome === "placed") await uds(e, { fileUuid: d, name: o }, t);
  return u.outcome === "refused_name"
    ? { outcome: `refused_${u.refusal}`, bytes: 0 }
    : { outcome: u.outcome, bytes: u.outcome === "placed" ? i.length : 0 };
}
async function dds(e, d, o, f) {
  return await cds(e, d, o, (r) => hyn(r, e, d, f));
}
async function cds(e, d, o, f) {
  let r = R.join(e, `${wrr(d)}${Date.now()}.${Math.random().toString(36).slice(2)}`),
    t = await H(r, A.O_WRONLY | A.O_CREAT | A.O_EXCL | Ho, 384);
  try {
    try {
      await t.writeFile(o);
    } finally {
      await t.close();
    }
    return await f(r);
  } finally {
    await W(r).catch(() => {});
  }
}
async function uds(e, { fileUuid: d, name: o }, { size: f, sha256: r }) {
  let t = BCt(),
    i = IUn(o),
    u = R.join(e, o),
    b = t.get(i);
  t.delete(i);
  let h = await v(u).catch(() => {
    return;
  });
  if (h === void 0) return;
  let S = t.size >= OUn && t.keys().next().value;
  if (typeof S === "string") t.delete(S);
  t.set(i, {
    path: u,
    fileUuid: d.toLowerCase(),
    dev: h.dev,
    ino: h.ino,
    mtimeMs: Math.floor(h.mtimeMs),
    size: f,
    sha256: r,
    ...(b !== void 0 && b.path !== u && { ambiguous: !0 }),
  });
}
var N = {
  filesWait: "not_reached",
  filesWaitMs: 0,
  copiedBytes: 0,
  namedInCall: 0,
  namedInCallPlaced: 0,
  namedInCallAlreadyPresent: 0,
  counts: {},
};
async function v1d(e, d, o = j, f = Srr) {
  let { fileNames: r } = e;
  if (r === void 0) return;
  let t = performance.now(),
    {
      outcome: i,
      filesWait: u,
      counts: b,
      lastErrorCode: h,
      ...S
    } = r === "malformed"
      ? { ...N, outcome: "malformed" }
      : await Y(r, e, d, o, f).catch((g) => ({
          ...N,
          outcome: "failed",
          lastErrorCode: Zo(g) ?? w("unknown"),
        })),
    C = r === "malformed" ? 0 : r.length,
    F = {
      outcome: p(i),
      files_wait: p(u),
      files_wait_ms: S.filesWaitMs,
      duration_ms: Math.round(performance.now() - t),
      approx_copied_bytes: Number(S.copiedBytes.toPrecision(2)),
      files_listed: C,
      files_named_in_call: S.namedInCall,
      files_named_in_call_placed: S.namedInCallPlaced,
      files_named_in_call_already_present: S.namedInCallAlreadyPresent,
      ...xk(b, (g, E) => `files_${E}`),
      ...(h !== void 0 && { last_error_code: h }),
    };
  l("tengu_turn_handoff_files_by_name", F),
    J(h !== void 0 || i === "malformed" ? "warn" : "info", "turn_handoff_files_by_name", F);
  let I = (b.placed ?? 0) + (b.already_present ?? 0) + (b.present_under_another_name ?? 0),
    T = Tm(Object.entries(b), ([g, E]) =>
      g.startsWith("refused_") || g === "repeated_name" || g === "path_occupied" ? E : 0,
    );
  if (i === "aborted");
  else if (i === "not_applicable") a("ccr_turn_handoff_files_by_name", i);
  else if (i !== "finished") m("ccr_turn_handoff_files_by_name", i);
  else if (T === C) a("ccr_turn_handoff_files_by_name", "all_skipped_by_rule");
  else if (I + T === C) c("ccr_turn_handoff_files_by_name");
  else if (I > 0) a("ccr_turn_handoff_files_by_name", "some_files_absent");
  else m("ccr_turn_handoff_files_by_name", "all_files_absent");
}
async function Y(e, d, o, f, r) {
  let t = m_e(),
    [i, u] = await Promise.all(
      [fe(), t].map((n) =>
        U(n).catch(() => {
          return;
        }),
      ),
    );
  if (
    !Yi() ||
    !_4(s.CLAUDE_CODE_REMOTE_SESSION_ID, s.CLAUDE_CODE_ENVIRONMENT_KIND) ||
    u === void 0 ||
    i !== u
  )
    return { ...N, outcome: "not_applicable" };
  let b = performance.now(),
    h = await iEn(o),
    S = Math.round(performance.now() - b);
  await vdn(t, _V), await mrr();
  let C = d.messages.at(-1),
    F =
      C?.type === "assistant" && Array.isArray(C.message.content)
        ? C.message.content.flatMap((n) =>
            n.type === "tool_use" &&
            d.toolUseIDs.includes(n.id) &&
            typeof n.input === "object" &&
            n.input !== null
              ? Object.values(n.input).flatMap((y) =>
                  typeof y === "string" ? [y, y.replaceAll("\\", "")] : [],
                )
              : [],
          )
        : [],
    I = new Set(e.filter(({ name: n }) => n !== "" && F.some((y) => y.includes(n)))),
    T = new Map();
  for (let { name: n, fileUuid: y } of e) T.set(n, (T.get(n) ?? new Set()).add(y.toLowerCase()));
  let g = {},
    E = new Set(),
    O = 0,
    M = 0,
    L = 0,
    x,
    B = !1,
    D = performance.now() + f;
  for (let n of e.toSorted((y, _) => Number(I.has(_)) - Number(I.has(y)))) {
    if (o.aborted) {
      B = !0;
      break;
    }
    let y = lds(n.name),
      _;
    if (y !== void 0) _ = `refused_${y}`;
    else if (T.get(n.name)?.size !== 1) _ = "repeated_name";
    else if (E.has(n.fileUuid.toLowerCase())) _ = "present_under_another_name";
    else if (performance.now() > D) _ = "over_time_budget";
    else
      try {
        let P = await K(t, n, r - O);
        (_ = P.outcome), (O += P.bytes);
      } catch (P) {
        (x = Zo(P) ?? w("unknown")), (_ = "copy_failed");
      }
    if (((g[_] = (g[_] ?? 0) + 1), _ === "placed" || _ === "already_present"))
      E.add(n.fileUuid.toLowerCase());
    if (I.has(n) && _ === "placed") M++;
    else if (I.has(n) && _ === "already_present") L++;
  }
  if ((g.placed ?? 0) > 0) await prr();
  return {
    outcome: B ? "aborted" : "finished",
    filesWait: h,
    filesWaitMs: S,
    copiedBytes: O,
    namedInCall: I.size,
    namedInCallPlaced: M,
    namedInCallAlreadyPresent: L,
    counts: g,
    ...(x !== void 0 && { lastErrorCode: x }),
  };
}
export { Srr, lds, dds, cds, uds, v1d };
