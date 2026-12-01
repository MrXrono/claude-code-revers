// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Dw } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ar, a$n } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Ys, Ly } from "/$bunfs/root/chunk-43b9tehq.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Iw, uJe, Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { oMo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $_t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { $3e } from "/$bunfs/root/chunk-zp6z0yzh.js";
import { Mp } from "/$bunfs/root/chunk-3z3czdbc.js";
var O = 1e5,
  M = /[^\s'"`<>]+/g,
  F = new RegExp(`(?![\\n\\t\\u200c\\u200d\\ufe0f])[\\p{Cc}\\p{Cf}${a$n}]`, "gu"),
  m3a = 3,
  z = f(() => {
    let t = o()
        .transform(H)
        .optional()
        .catch(void 0),
      e = T()
        .optional()
        .catch(void 0);
    return I(
      u({ file_path: t, start_line: e, end_line: e, severity: t, pr_comment: t, reasoning: t }),
    );
  });
function ZTe(t, e) {
  let r = t.slice(0, O);
  return Xt(
    Mor(
      t.length <= O
        ? t
        : r.slice(
            0,
            Math.max(
              r.lastIndexOf(" "),
              r.lastIndexOf(`
`),
            ) + 1,
          ),
    ),
    e,
  );
}
function Mor(t) {
  return lls(Iw(lls(t)));
}
function b(t) {
  return z().safeParse(tt(t, !1)).data ?? null;
}
function Wmi(t, e) {
  return Po(
    t,
    `${y(e, null, 2)}
`,
    384,
  );
}
function H(t) {
  return uJe(Dw(t))
    .replace(
      /\r\n?|[\x85\u2028\u2029]/g,
      `
`,
    )
    .replace(F, "");
}
function lls(t) {
  return Ys(Ly(t).replace(M, V)).replaceAll("://[REDACTED]@", "://");
}
function V(t) {
  let e = t.replace(/^\/\//, ""),
    r = /^\\|(?:^|\W)[A-Za-z]:\\/.test(e) ? e.indexOf("\\") : e.indexOf("/"),
    s = r === -1 ? e : e.slice(0, r),
    d = Math.max(s.lastIndexOf("@"), [...s.matchAll(/%(?:25)*40/g)].at(-1)?.index ?? -1),
    m = [...s.slice(0, Math.max(d, 0)).matchAll(/:|%(?:25)*3a/gi)].at(-1)?.index ?? -1;
  return m === -1 ||
    s[m + 1] === "@" ||
    /\bmailto$/i.test(s.slice(0, m)) ||
    s.startsWith("@sha256:", d)
    ? t
    : `\u2026${e.slice(d)}`;
}
import { readFile as q } from "fs/promises";
var k = 10,
  B = 67108864,
  L = 1000,
  j = 2000,
  Gmi = "This command stopped waiting.",
  zmi = "Ultrareview could not launch:",
  Kmi =
    "The local process for this review ended without saying why. If the review had already launched, it may be billed.";
async function h3a(t, e, r, s, d, m) {
  let { cmd: S, prefixArgs: D } = Mp({ pinToCurrentBinary: !0 }),
    w = $_t(),
    U = Date.now(),
    R = dt(
      S,
      [...D, "ultrareview", e, "--no-post", "--trust-workspace", "--json", "--timeout", String(w)],
      {
        cwd: t,
        env: {
          ...es(void 0, { userLocale: !0 }),
          ...$3e,
          CLAUDE_CODE_ULTRAREVIEW_LAUNCH_RECORD: r,
          CLAUDE_CODE_ULTRAREVIEW_PR_AS_MERGED: "1",
          CLAUDE_CODE_ULTRAREVIEW_REVIEW_MD_FILE: m ?? void 0,
          CLAUDECODE: void 0,
        },
        abortSignal: s,
        timeout: (w + k) * 60 * 1000,
        preserveOutputOnError: !0,
        maxBuffer: B,
        stdin: "ignore",
        toolCgroupClass: "agent",
        waitForExitAfterKill: !0,
      },
    ),
    g = new AbortController();
  R.finally(() => g.abort());
  let n = null,
    E = !1;
  while (n === null && !E)
    if (
      ((E = g.signal.aborted),
      (n = ZTe(await q(r, "utf8").catch(() => "")) || null),
      n === null && !E)
    )
      await G(j, g.signal);
  if (n !== null) d(n);
  let { stdout: A, stderr: N, exitCode: l, timedOut: W } = await R,
    x = b(A);
  if (x !== null)
    return {
      session_id: n,
      minutes: Math.max(1, Math.ceil((Date.now() - U) / 60000)),
      findings: x,
      outcome: "reviewed",
      outcome_detail: "",
    };
  let h = n === null ? "" : ` Its session id, for tracing it or its bill, is ${n}.`,
    p =
      n === null
        ? " If the review had already launched, it may be billed."
        : ` The review may still be running in the cloud, and may be billed.${h}`,
    a = { session_id: n, minutes: null, findings: [] };
  if (s.aborted) return { ...a, outcome: "pending", outcome_detail: `The run was stopped.${p}` };
  if (W) return { ...a, outcome: "timed_out", outcome_detail: `No result came in time.${p}` };
  let C = ar(N)
      .trimEnd()
      .split(`
`),
    c = C.slice(C.findLastIndex((i) => i.startsWith("Ultrareview ")));
  if (c.some((i) => i.startsWith(Gmi)))
    return {
      ...a,
      outcome: "timed_out",
      outcome_detail: `${ZTe(c[0] ?? "", L).replace(/\.$/, "")}.${p}`,
    };
  let v = oMo(A)?.error,
    _ = ZTe(
      v ?? c.map((i, P) => (P < c.length - 1 && /[\p{L}\p{N})]$/u.test(i) ? `${i}.` : i)).join(" "),
      L,
    );
  if (n !== null || v !== void 0) {
    let i =
      _ !== "" &&
      (v !== void 0 || (l !== void 0 && l <= 128 && c[0]?.startsWith("Ultrareview ") === !0));
    return {
      ...a,
      outcome: i || l === 0 || n === null ? "failed" : "timed_out",
      outcome_detail: i
        ? `${_.replace(/\.$/, "")}. The review may still be billed.${h}`
        : l === 0
          ? `The review ended, but it gave no list of findings. It may still be billed.${h}`
          : `The local process for this review ended without saying why.${p}`,
    };
  }
  return l !== void 0 && c[0]?.startsWith(zmi)
    ? { ...a, outcome: "not_started", outcome_detail: _ }
    : {
        ...a,
        outcome: "failed",
        outcome_detail: l !== void 0 && _ !== "" ? `${_.replace(/\.$/, "")}.${p}` : Kmi,
      };
}
export { m3a, ZTe, Mor, Wmi, lls, Gmi, zmi, Kmi, h3a };
